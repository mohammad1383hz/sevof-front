import React, { useEffect, useRef, useState } from "react";
import { getLang, t } from "../i18n";
import { resolvedTheme } from "../theme/theme";
import { GOOGLE_CLIENT_ID, loadGoogle } from "../utils/googleSignIn";

/** Google's four-colour mark; its colours are fixed by Google. */
const GoogleMark: React.FC = () => (
  <svg viewBox="0 0 18 18" className="h-[18px] w-[18px] shrink-0" aria-hidden="true">
    <path fill="#4285F4" d="M17.64 9.2c0-.64-.06-1.25-.16-1.84H9v3.48h4.84a4.14 4.14 0 0 1-1.8 2.72v2.26h2.92c1.7-1.57 2.68-3.88 2.68-6.62z" />
    <path fill="#34A853" d="M9 18c2.43 0 4.47-.8 5.96-2.18l-2.92-2.26c-.8.54-1.84.86-3.04.86-2.34 0-4.32-1.58-5.03-3.7H.96v2.33A9 9 0 0 0 9 18z" />
    <path fill="#FBBC05" d="M3.97 10.72a5.4 5.4 0 0 1 0-3.44V4.95H.96a9 9 0 0 0 0 8.1l3.01-2.33z" />
    <path fill="#EA4335" d="M9 3.58c1.32 0 2.5.45 3.44 1.35l2.58-2.58A9 9 0 0 0 .96 4.95l3.01 2.33C4.68 5.16 6.66 3.58 9 3.58z" />
  </svg>
);

interface GoogleButtonProps {
  mode: "login" | "signup";
  onCredential: (idToken: string) => void;
  onError: (message: string) => void;
}

/**
 * Google draws the real button itself once its script is in. Until then, or when the script is blocked,
 * a button of the same size stands in its place and a press tries again.
 */
const GoogleButton: React.FC<GoogleButtonProps> = ({ mode, onCredential, onError }) => {
  const slotRef = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  const [pending, setPending] = useState(false);
  const callbackRef = useRef(onCredential);
  useEffect(() => {
    callbackRef.current = onCredential;
  });

  const draw = () => {
    const slot = slotRef.current;
    if (!window.google || !slot) return;
    slot.replaceChildren();
    window.google.accounts.id.initialize({
      client_id: GOOGLE_CLIENT_ID,
      callback: (response) => callbackRef.current(response.credential),
    });
    window.google.accounts.id.renderButton(slot, {
      type: "standard",
      theme: resolvedTheme() === "dark" ? "filled_black" : "outline",
      size: "large",
      text: mode === "signup" ? "signup_with" : "signin_with",
      shape: "rectangular",
      logo_alignment: "center",
      width: Math.min(400, slot.parentElement?.clientWidth || 320),
      locale: getLang(),
    });
    setReady(true);
  };

  useEffect(() => {
    let active = true;
    loadGoogle().then(() => active && draw()).catch(() => undefined);
    return () => {
      active = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode]);

  const retry = async () => {
    setPending(true);
    try {
      await loadGoogle();
      draw();
    } catch {
      onError(t("auth.errors.googleUnavailable"));
    } finally {
      setPending(false);
    }
  };

  return (
    <div className="min-h-10">
      <div ref={slotRef} className={ready ? "flex justify-center" : "hidden"} />
      {!ready && (
        <button
          type="button"
          onClick={retry}
          disabled={pending}
          className="press flex h-10 w-full items-center justify-center gap-3 rounded-lg border border-line-strong bg-surface text-sm font-medium text-ink hover:bg-sunken disabled:opacity-60"
        >
          <GoogleMark />
          {t(mode === "signup" ? "auth.signup.google" : "auth.login.google")}
        </button>
      )}
    </div>
  );
};

export default GoogleButton;
