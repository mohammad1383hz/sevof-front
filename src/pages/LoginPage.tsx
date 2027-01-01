// src/pages/LoginPage.tsx
import React, { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";
import { authService } from "../services/api";
import GoogleButton from "../components/GoogleButton";
import OtpInput from "../components/OtpInput";
import { isAllowedEmailProvider } from "../utils/emailProviders";
import LanguageSwitcher from "../components/LanguageSwitcher";
import { ThemeButton } from "../components/ThemeToggle";
import DotFigure from "../components/home/DotFigure";
import { prefersReducedMotion, type Glyph } from "../components/home/dots";
import { GOOGLE_CLIENT_ID } from "../utils/googleSignIn";
import { readPendingSite } from "../utils/pendingSite";
import { t } from "../i18n";
import { tx } from "../i18n/rich";

/* ────────────────────────────────────────────────────────────────────────────
 * Types & constants
 * ──────────────────────────────────────────────────────────────────────────── */

type Mode = "login" | "signup";
type Step = "form" | "verify";

const RESEND_SECONDS = 60;
/** The server's own minimum. */
const MIN_PASSWORD = 8;

interface LoginPageProps {
  /** "/login" and "/signup" are the same page with different words and rules. */
  mode: Mode;
  onLogin: (token: string) => void;
}

/* ────────────────────────────────────────────────────────────────────────────
 * Small shared UI pieces
 * ──────────────────────────────────────────────────────────────────────────── */

const ErrorMessage: React.FC<{ text: string | null }> = ({ text }) =>
  text ? (
    <p
      role="alert"
      className="text-sm text-brick-600 bg-brick-50 border border-brick-200 rounded-lg px-3 py-2"
    >
      {text}
    </p>
  ) : null;

const SubmitButton: React.FC<{
  loading: boolean;
  idle: string;
  busy: string;
}> = ({ loading, idle, busy }) => (
  <button
    type="submit"
    disabled={loading}
    className="press h-11 w-full rounded-lg bg-signal text-sm font-semibold text-on-signal hover:bg-signal-hover disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
  >
    {loading ? busy : idle}
  </button>
);

const StepHeading: React.FC<{
  title: string;
  children: React.ReactNode;
}> = ({ title, children }) => (
  <>
    <h1 className="display mb-3 text-3xl text-ink sm:text-4xl">
      {title}
    </h1>
    <p className="mb-6 text-sm leading-6 text-muted">
      {children}
    </p>
  </>
);

const inputBase =
  "h-11 w-full rounded-lg border border-line-strong bg-surface px-3 text-ink focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent read-only:opacity-70 read-only:cursor-not-allowed";
// ورودی‌ها dir="ltr" هستند؛ text-start باعث می‌شود متن راهنما در صفحه‌ی راست‌به‌چپ، راست‌چین بماند
const textInput = `${inputBase} text-sm text-start placeholder:text-muted`;
const labelCls = "block text-sm font-medium text-ink-soft mb-1.5";

const STORY: Glyph[] = ["find", "write", "publish", "refresh"];

/** The product in one picture: the dots redraw as each step comes round. */
const StoryPanel: React.FC = () => {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const timer = setInterval(() => setIndex((value) => (value + 1) % STORY.length), 4500);
    return () => clearInterval(timer);
  }, []);
  return (
    <aside className="hidden min-h-0 flex-col justify-between rounded-3xl bg-night theme-dark p-12 lg:flex">
      <DotFigure glyph={STORY[index]} size={37} className="min-h-0 w-full flex-1" />
      <p key={index} className="display mt-10 animate-fade-in text-4xl text-ink xl:text-5xl">{t(`home.loop.${STORY[index]}.title`)}</p>
    </aside>
  );
};

/* ────────────────────────────────────────────────────────────────────────────
 * LoginPage
 * ──────────────────────────────────────────────────────────────────────────── */

const LoginPage: React.FC<LoginPageProps> = ({ mode, onLogin }) => {
  const navigate = useNavigate();
  const pendingSite = readPendingSite();
  const signingUp = mode === "signup";
  const [step, setStep] = useState<Step>("form");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  /** The address belongs to the other form: no account yet, or one already. */
  const [wrongForm, setWrongForm] = useState(false);
  const [cooldown, setCooldown] = useState(0);
  const [googleLoading, setGoogleLoading] = useState(false);
  const sentRef = useRef("");
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  const handleGoogle = async (idToken: string) => {
    setError(null);
    setGoogleLoading(true);
    const res = await authService.loginWithGoogle({ id_token: idToken });
    setGoogleLoading(false);
    if (!res.success || !res.data?.token) {
      setError(res.message || t("auth.errors.googleFailed"));
      return;
    }
    onLogin(res.data.token);
  };

  const startCooldown = () => {
    setCooldown(RESEND_SECONDS);
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setCooldown((prev) => {
        if (prev <= 1 && timerRef.current) {
          clearInterval(timerRef.current);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  /** The address stays filled in, so nobody types it twice. */
  const switchMode = () => {
    setError(null);
    setWrongForm(false);
    setPassword("");
    navigate(signingUp ? "/login" : "/signup");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (loading) return;
    setError(null);
    setWrongForm(false);

    const value = email.trim().toLowerCase();
    setEmail(value);
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return setError(t("auth.errors.invalidEmail"));
    if (!isAllowedEmailProvider(value)) return setError(t("auth.errors.emailProvider"));
    if (password.length < MIN_PASSWORD) return setError(t("auth.errors.passwordShort"));

    // Came back from the code screen to check something: the code already sent still works.
    if (cooldown > 0 && sentRef.current === `${value} ${password}`) return setStep("verify");

    setLoading(true);
    const res = await authService.sendEmailLogin({ email: value, password, intent: mode });
    setLoading(false);

    if (!res.success) {
      const reason = (res.data as { code?: string } | undefined)?.code;
      if (reason === "account_exists" || reason === "account_missing") {
        setWrongForm(true);
        setError(t(reason === "account_exists" ? "auth.errors.accountExists" : "auth.errors.accountMissing"));
      } else {
        setError(res.message || t("common.errors.generic"));
      }
      return;
    }
    if (res.data?.status === "login" && res.data.token) {
      onLogin(res.data.token);
      return;
    }
    // "verification_required": a code is on its way.
    sentRef.current = `${value} ${password}`;
    setCode("");
    setStep("verify");
    startCooldown();
  };

  // مرحله سوم (ایمیل): تأیید کد ارسال‌شده به ایمیل
  const handleVerifyEmailCode = async (e: React.FormEvent) => {
    e.preventDefault();
    if (loading) return;
    setError(null);

    if (code.trim().length !== 6) {
      setError(t("auth.errors.emailCodeIncomplete"));
      return;
    }

    setLoading(true);
    const res = await authService.verifyEmail({ email, code });
    setLoading(false);

    if (!res.success || !res.data?.token) {
      setError(res.message || t("auth.errors.codeWrong"));
      return;
    }

    onLogin(res.data.token);
  };

  const handleResendEmailCode = async () => {
    if (cooldown > 0) return;
    setError(null);
    setLoading(true);
    const res = await authService.sendEmailLogin({ email, password, intent: mode });
    setLoading(false);

    if (!res.success) {
      setError(res.message || t("auth.errors.resendFailed"));
      return;
    }
    startCooldown();
  };

  const resendLabel = cooldown > 0 ? t("auth.otp.resendIn", { seconds: cooldown }) : t("auth.otp.resend");
  const linkBtn = "text-ink-soft hover:text-accent transition-colors disabled:opacity-60 disabled:cursor-not-allowed";
  const resendBtn =
    "text-accent hover:text-accent-hover disabled:text-muted disabled:cursor-not-allowed transition-colors";
  const ltrValue = (value: string) => (
    <span dir="ltr" className="font-medium text-ink">{value}</span>
  );

  return (
    <div className="grid min-h-dvh bg-canvas text-ink lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:p-3">
      <div className="flex min-h-dvh flex-col px-5 sm:px-8 lg:min-h-0">
        <header className="flex h-16 items-center justify-between">
          <Link to="/" className="flex items-center gap-2.5 rounded-lg">
            <img src="/logo.svg" alt="" className="h-8 w-8" />
            <span className="text-lg font-semibold text-ink">Sevof</span>
          </Link>
          <div className="flex items-center gap-1">
            <LanguageSwitcher compact />
            <ThemeButton />
          </div>
        </header>

        <main className="flex flex-1 items-center justify-center py-10">
          <div className="w-full max-w-sm">
              {pendingSite && step === "form" && (
                <p className="mb-6 rounded-xl bg-sunken px-4 py-3 text-sm text-ink-soft">
                  {tx("home.signIn.pending", { domain: ltrValue(pendingSite) })}
                </p>
              )}
              {step === "form" && (
                <>
                  <StepHeading title={t(signingUp ? "auth.signup.title" : "auth.login.title")}>
                    {t(signingUp ? "auth.signup.subtitle" : "auth.login.subtitle")}
                  </StepHeading>

                  {GOOGLE_CLIENT_ID && (
                    <>
                      <GoogleButton mode={mode} onCredential={handleGoogle} onError={setError} />
                      {googleLoading && (
                        <p role="status" className="mt-2 text-center text-xs text-muted">{t("auth.login.googleSigningIn")}</p>
                      )}
                      <div className="my-5 flex items-center gap-3" aria-hidden="true">
                        <div className="h-px flex-1 bg-line" />
                        <span className="text-xs text-muted">{t("landing.or")}</span>
                        <div className="h-px flex-1 bg-line" />
                      </div>
                    </>
                  )}

                  <form onSubmit={handleSubmit} noValidate className="space-y-4">
                    <div>
                      <label htmlFor="email" className={labelCls}>
                        {t("auth.login.emailLabel")}
                      </label>
                      <input
                        id="email"
                        type="email"
                        dir="ltr"
                        inputMode="email"
                        autoComplete="email"
                        placeholder={t("auth.login.emailPlaceholder")}
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        readOnly={loading}
                        className={textInput}
                      />
                    </div>
                    <div>
                      <label htmlFor="password" className={labelCls}>{t("auth.email.passwordLabel")}</label>
                      <div className="relative">
                        <input
                          id="password"
                          type={showPassword ? "text" : "password"}
                          dir="ltr"
                          autoComplete={signingUp ? "new-password" : "current-password"}
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          readOnly={loading}
                          aria-describedby={signingUp ? "password-hint" : undefined}
                          className={`${textInput} pe-12`}
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword((shown) => !shown)}
                          aria-label={t(showPassword ? "auth.email.hidePassword" : "auth.email.showPassword")}
                          className="absolute inset-y-0 end-0 flex w-11 items-center justify-center rounded-lg text-muted transition-colors hover:text-ink"
                        >
                          {showPassword ? <EyeOff className="h-4 w-4" strokeWidth={1.5} /> : <Eye className="h-4 w-4" strokeWidth={1.5} />}
                        </button>
                      </div>
                      {signingUp && <p id="password-hint" className="mt-1.5 text-xs text-muted">{t("auth.signup.passwordHint")}</p>}
                    </div>
                    <ErrorMessage text={error} />
                    <SubmitButton
                      loading={loading}
                      idle={t(signingUp ? "auth.signup.submit" : "auth.login.submit")}
                      busy={t("auth.login.checking")}
                    />
                  </form>

                  <div className="mt-8 border-t border-line pt-6">
                    <p className="mb-3 text-center text-sm text-muted">{t(signingUp ? "auth.signup.haveAccount" : "auth.login.noAccount")}</p>
                    <button
                      type="button"
                      onClick={switchMode}
                      className={`press h-11 w-full rounded-lg border bg-surface text-sm font-semibold text-ink hover:bg-sunken ${wrongForm ? "border-signal" : "border-line-strong"}`}
                    >
                      {t(signingUp ? "auth.login.submit" : "auth.signup.button")}
                    </button>
                  </div>
                </>
              )}

              {step === "verify" && (
                <>
                  <StepHeading title={t("auth.otp.title")}>
                    {tx("auth.emailVerify.sentTo", { email: ltrValue(email) })}
                  </StepHeading>

                  <form onSubmit={handleVerifyEmailCode} className="space-y-4">
                    <div>
                      <p id="emailCode-label" className={`${labelCls} text-center`}>{t("auth.otp.codeLabel")}</p>
                      <OtpInput
                        value={code}
                        onChange={setCode}
                        readOnly={loading}
                        hasError={!!error}
                        labelledBy="emailCode-label"
                        autoFocus
                      />
                    </div>
                    <ErrorMessage text={error} />
                    <SubmitButton loading={loading} idle={t("auth.emailVerify.submit")} busy={t("auth.login.checking")} />

                    <div className="flex items-center justify-between pt-1 text-xs sm:text-sm">
                      <button type="button" onClick={() => {
                        setStep("form");
                        setError(null);
                      }} disabled={loading} className={linkBtn}>
                        {t("common.actions.back")}
                      </button>
                      <button type="button" onClick={handleResendEmailCode} disabled={cooldown > 0} className={resendBtn}>
                        {resendLabel}
                      </button>
                    </div>
                  </form>
                </>
              )}
          </div>
        </main>

        <footer className="pb-6 text-xs text-muted">{t("landing.footer", { year: String(new Date().getFullYear()) })}</footer>
      </div>
      <StoryPanel />
    </div>
  );
};

export default LoginPage;
