import React, { useEffect, useState } from "react";
import Layout from "../components/Layout";
import { getLastSite } from "../utils/lastSite";
import { flushSync } from "react-dom";
import { useNavigate } from "react-router-dom";
import { authService, profileService, subscriptionService } from "../services/api";
import type { UserPayment } from "../services/api";
import type { User } from "../types";
import { t, formatDate, formatDateTime } from "../i18n";
import { formatMoney } from "../utils/priceUnit";
import { ThemePicker } from "../components/ThemeToggle";

/** Converts Persian/Arabic-Indic digits so pasted codes still verify. */
const toLatinDigits = (value: string) =>
  value.replace(/[۰-۹]/g, (d) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(d))).replace(/[٠-٩]/g, (d) => String("٠١٢٣٤٥٦٧٨٩".indexOf(d)));

const inputClass =
  // min-w-0 + sm:flex-1: shrink next to the buttons instead of pushing them out of the box
  "w-full min-w-0 rounded-xl border border-line bg-surface px-3 py-2.5 text-sm outline-none transition-colors focus:border-accent sm:flex-1";
const primaryBtn =
  "h-10 shrink-0 rounded-xl bg-signal px-4 text-xs font-semibold text-on-signal transition-colors hover:bg-signal-hover disabled:opacity-50 sm:text-sm";
const ghostBtn =
  "h-10 shrink-0 rounded-xl border border-line bg-surface px-4 text-xs font-medium text-ink-soft transition-colors hover:bg-sunken sm:text-sm";

/** Changing the email: new address → code sent to that address → saved only after the code is verified. */
const EmailField: React.FC<{ current?: string | null; verified: boolean; onChanged: (user: User) => void }> = ({ current, verified, onChanged }) => {
  const [editing, setEditing] = useState(false);
  const [value, setValue] = useState("");
  const [code, setCode] = useState("");
  const [codeSent, setCodeSent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const reset = () => {
    setEditing(false);
    setValue("");
    setCode("");
    setCodeSent(false);
    setError("");
  };

  const send = async (e?: React.FormEvent) => {
    e?.preventDefault();
    setBusy(true);
    setError("");
    const res = await profileService.sendCode(value.trim());
    setBusy(false);
    if (res.success) {
      setCodeSent(true);
      setNotice(res.message || "");
    } else {
      setError(res.message || t("auth.profile.sendFailed"));
    }
  };

  const verify = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError("");
    const res = await profileService.verifyCode(value.trim(), toLatinDigits(code).trim());
    setBusy(false);
    if (res.success && res.data?.user) {
      onChanged(res.data.user);
      reset();
      setNotice(res.message || t("auth.profile.saved"));
    } else {
      setError(res.message || t("auth.profile.verifyFailed"));
    }
  };

  return (
    <div className="rounded-2xl border border-line bg-surface p-4 sm:p-5">
      <div className="flex items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="text-sm font-medium text-muted">{t("auth.profile.email")}</p>
          <p dir="ltr" className="mt-1 truncate text-start text-sm font-semibold text-ink rtl:text-end">
            {current || <span className="font-medium text-muted">{t("auth.profile.notSet")}</span>}
          </p>
          {current && (
            <p className={`mt-1 text-sm font-medium ${verified ? "text-moss-700" : "text-amber-600"}`}>
              {verified ? t("auth.profile.verified") : t("auth.profile.unverified")}
            </p>
          )}
        </div>
        {!editing && (
          <button type="button" className={ghostBtn} onClick={() => { setEditing(true); setNotice(""); }}>
            {current ? t("auth.profile.change") : t("auth.profile.add")}
          </button>
        )}
      </div>

      {editing && !codeSent && (
        <form onSubmit={send} className="mt-4 flex flex-col gap-2 sm:flex-row">
          <input
            dir="ltr"
            type="email"
            inputMode="email"
            autoComplete="email"
            aria-label={t("auth.profile.newEmail")}
            placeholder="you@example.com"
            className={inputClass}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            required
            autoFocus
          />
          <div className="flex gap-2 [&>button]:flex-1 sm:[&>button]:flex-none">
            <button type="submit" className={primaryBtn} disabled={busy || !value.trim()}>
              {busy ? t("auth.profile.sending") : t("auth.profile.sendCode")}
            </button>
            <button type="button" className={ghostBtn} onClick={reset}>{t("auth.profile.cancel")}</button>
          </div>
        </form>
      )}

      {editing && codeSent && (
        <form onSubmit={verify} className="mt-4 space-y-2">
          <p className="text-sm leading-6 text-ink-soft">
            {t("auth.profile.enterCode", { email: value.trim() })}
          </p>
          <div className="flex flex-col gap-2 sm:flex-row">
            <input
              dir="ltr"
              inputMode="numeric"
              autoComplete="one-time-code"
              aria-label={t("auth.profile.code")}
              maxLength={6}
              className={`${inputClass} tracking-[0.4em]`}
              value={code}
              onChange={(e) => setCode(e.target.value)}
              required
              autoFocus
            />
            <div className="flex gap-2 [&>button]:flex-1 sm:[&>button]:flex-none">
              <button type="submit" className={primaryBtn} disabled={busy || toLatinDigits(code).trim().length !== 6}>
                {busy ? t("auth.profile.checking") : t("auth.profile.verifySave")}
              </button>
              <button type="button" className={ghostBtn} onClick={() => { setCodeSent(false); setCode(""); setError(""); }}>
                {t("auth.profile.edit")}
              </button>
            </div>
          </div>
          <button type="button" className="text-sm font-medium text-accent disabled:opacity-50" disabled={busy} onClick={() => send()}>
            {t("auth.profile.resend")}
          </button>
        </form>
      )}

      {error && <p role="alert" className="mt-3 text-sm font-medium text-brick-600">{error}</p>}
      {!error && notice && <p role="status" className="mt-3 text-sm font-medium text-accent">{notice}</p>}
    </div>
  );
};

const receiptNo = (p: UserPayment) => `SVF-${p.id}`;
// updated_at is the moment the payment was confirmed
const paidAt = (p: UserPayment) => p.updated_at || p.created_at;
const amountText = (p: UserPayment, currency: string) => formatMoney(p.amount / 100, p.currency || currency) ?? "—";
const gatewayLabel = (g: string) => (g === "stripe" ? t("auth.profile.gatewayStripe") : g);
const periodText = (p: UserPayment) =>
  t("auth.profile.purchase", { plan: p.plan?.name ?? "", months: t("auth.profile.months", { count: p.period_months }) });

/** Printable receipt; only visible for window.print, so the user can save it as a PDF. */
const PaymentReceipt: React.FC<{ payment: UserPayment; user: User; currency: string }> = ({ payment, user, currency }) => {
  const rows: [string, React.ReactNode][] = [
    [t("auth.profile.receiptNo"), <span dir="ltr">{receiptNo(payment)}</span>],
    [t("auth.profile.paidOn"), formatDateTime(paidAt(payment))],
    [t("auth.profile.buyer"), user.name || "—"],
    [t("auth.profile.email"), user.email ? <span dir="ltr">{user.email}</span> : "—"],
    [t("auth.profile.description"), periodText(payment)],
    [t("auth.profile.method"), gatewayLabel(payment.gateway)],
    [t("auth.profile.reference"), payment.ref_id ? <span dir="ltr">{payment.ref_id}</span> : "—"],
  ];
  return (
    <div className="mx-auto max-w-xl p-8 text-ink">
      <div className="flex items-start justify-between border-b-2 border-ink pb-4">
        <div>
          <h1 className="text-2xl font-semibold">{t("auth.profile.receipt")}</h1>
          <p className="mt-1 text-sm">Sevof</p>
        </div>
        <p className="text-sm font-medium text-accent">{t("auth.profile.paid")}</p>
      </div>
      <table className="mt-6 w-full text-sm">
        <tbody>
          {rows.map(([k, v]) => (
            <tr key={k} className="border-b border-line">
              <th className="w-36 py-3 text-start font-medium text-muted">{k}</th>
              <td className="py-3 font-medium">{v}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="mt-6 flex items-center justify-between rounded-xl border-2 border-ink p-4">
        <span className="font-medium">{t("auth.profile.amountPaid")}</span>
        <span className="text-xl font-semibold">{amountText(payment, currency)}</span>
      </div>
      <p className="mt-8 text-sm leading-6 text-muted">{t("auth.profile.receiptNote")}</p>
    </div>
  );
};

/** Billing: successful purchases with a print / save-as-PDF receipt button. */
const FinanceSection: React.FC<{ onPrint: (p: UserPayment, currency: string) => void }> = ({ onPrint }) => {
  const [payments, setPayments] = useState<UserPayment[] | null>(null);
  const [currency, setCurrency] = useState("USD");
  const [error, setError] = useState("");

  useEffect(() => {
    subscriptionService.payments().then((res) => {
      if (res.success) {
        setPayments(res.data?.payments ?? []);
        if (res.data?.currency) setCurrency(res.data.currency);
      } else setError(res.message || t("auth.profile.paymentsFailed"));
    });
  }, []);

  return (
    <section aria-labelledby="finance-title" className="rounded-2xl border border-line bg-surface p-4 sm:p-5">
      <h2 id="finance-title" className="text-sm font-semibold text-ink">{t("auth.profile.billing")}</h2>
      <p className="mt-1 text-sm leading-6 text-muted">{t("auth.profile.billingHint")}</p>

      {!payments && !error && <div className="mt-4 h-20 animate-pulse rounded-xl bg-sunken motion-reduce:animate-none" aria-busy="true" />}
      {error && <p role="alert" className="mt-3 text-sm font-medium text-brick-600">{error}</p>}
      {payments?.length === 0 && <p className="mt-4 text-sm font-medium text-muted">{t("auth.profile.noPayments")}</p>}

      {!!payments?.length && (
        <ul className="mt-4 divide-y divide-sunken">
          {payments.map((p) => (
            <li key={p.id} className="flex flex-col gap-2 py-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="min-w-0">
                <p className="text-sm font-semibold text-ink">{periodText(p)}</p>
                <p className="mt-1 text-sm font-medium text-muted">
                  {formatDate(paidAt(p), { year: "numeric", month: "long", day: "numeric" })} · {amountText(p, currency)} · {gatewayLabel(p.gateway)}
                </p>
              </div>
              <button type="button" className={ghostBtn} onClick={() => onPrint(p, currency)}>
                {t("auth.profile.getReceipt")}
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
};

/** Account page: optional name, email change with verification, and billing history. */
const ProfilePage: React.FC = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState<User | null>(null);
  const [loadError, setLoadError] = useState("");
  const [name, setName] = useState("");
  const [savingName, setSavingName] = useState(false);
  const [nameMsg, setNameMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [receipt, setReceipt] = useState<{ payment: UserPayment; currency: string } | null>(null);

  const printReceipt = (payment: UserPayment, currency: string) => {
    flushSync(() => setReceipt({ payment, currency })); // render the receipt before the print dialog opens
    window.print();
  };

  useEffect(() => {
    authService.me().then((res) => {
      if (res.success && res.data?.user) {
        setUser(res.data.user);
        setName(res.data.user.name ?? "");
      } else {
        setLoadError(res.message || t("auth.profile.loadFailed"));
      }
    });
  }, []);

  const saveName = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingName(true);
    const res = await profileService.updateName(name.trim());
    setSavingName(false);
    if (res.success && res.data?.user) setUser(res.data.user);
    setNameMsg({ ok: res.success, text: res.message || (res.success ? t("auth.profile.saved") : t("auth.profile.saveFailed")) });
  };

  return (
    <>
    {/* The shell is as tall as the window, so the printed receipt lives outside it. */}
    <div className="print:hidden">
    <Layout activeView="account" onChangeView={() => {}} siteId={getLastSite()}>
    <div className="bg-canvas pb-6">
      <div>
        <div className="mx-auto flex max-w-2xl items-center px-3 pt-3 sm:px-4 sm:pt-4">
          <button
            type="button"
            onClick={() => (window.history.length > 1 ? navigate(-1) : navigate("/dashboard", { replace: true }))}
            className="flex items-center gap-1.5 rounded-lg border border-line bg-surface px-3 py-1.5 text-sm font-semibold text-ink-soft shadow-sm transition-colors hover:bg-sunken sm:px-3.5 sm:py-2 sm:text-[13px]"
          >
            <svg viewBox="0 0 20 20" fill="none" className="h-3.5 w-3.5 shrink-0 rtl:rotate-180 sm:h-4 sm:w-4" aria-hidden="true">
              <path d="M12.5 15L7.5 10L12.5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            {t("auth.profile.back")}
          </button>
        </div>
      </div>

      <div className="mx-auto max-w-2xl space-y-4 p-3 print:hidden sm:p-4 lg:p-5">
        <div className="pt-2">
          <h1 className="page-title">{t("auth.profile.title")}</h1>
          <p className="mt-2 text-sm leading-7 text-muted ">{t("auth.profile.intro")}</p>
        </div>

        {!user && !loadError && <div className="h-64 animate-pulse rounded-2xl bg-sunken motion-reduce:animate-none" aria-busy="true" />}
        {loadError && (
          <div role="alert" className="rounded-2xl border border-brick-200 bg-brick-50 p-4 text-sm text-brick-600 ">{loadError}</div>
        )}

        {user && (
          <>
            <form onSubmit={saveName} className="rounded-2xl border border-line bg-surface p-4 sm:p-5">
              <label htmlFor="profile-name" className="text-sm font-medium text-muted">
                {t("auth.profile.name")} <span className="font-normal text-muted">{t("auth.profile.optional")}</span>
              </label>
              <div className="mt-2 flex flex-col gap-2 sm:flex-row">
                <input
                  id="profile-name"
                  className={inputClass}
                  value={name}
                  maxLength={100}
                  autoComplete="name"
                  onChange={(e) => { setName(e.target.value); setNameMsg(null); }}
                />
                <button type="submit" className={primaryBtn} disabled={savingName || name.trim() === (user.name ?? "")}>
                  {savingName ? t("auth.profile.saving") : t("auth.profile.save")}
                </button>
              </div>
              {nameMsg && (
                <p role={nameMsg.ok ? "status" : "alert"} className={`mt-3 text-sm font-medium ${nameMsg.ok ? "text-accent" : "text-brick-600"}`}>
                  {nameMsg.text}
                </p>
              )}
            </form>

            <div className="rounded-2xl border border-line bg-surface p-4 sm:p-5">
              <p className="mb-3 text-sm font-medium text-muted">{t("common.theme.label")}</p>
              <ThemePicker />
            </div>

            <EmailField current={user.email} verified={!!user.email_verified_at} onChanged={setUser} />
            {user.created_at && (
              <p className="px-1 text-sm text-muted">{t("auth.profile.memberSince", { date: formatDate(user.created_at, { year: "numeric", month: "long" }) })}</p>
            )}
            <FinanceSection onPrint={printReceipt} />
          </>
        )}
      </div>
    </div>
    </Layout>
    </div>
      {user && receipt && (
        <div className="hidden print:block">
          <PaymentReceipt payment={receipt.payment} user={user} currency={receipt.currency} />
        </div>
      )}
    </>
  );
};

export default ProfilePage;
