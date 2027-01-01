import { env } from "../env";
import { getLang } from "../i18n";

declare global {
  interface Window {
    google?: {
      accounts: {
        id: {
          initialize: (config: { client_id: string; callback: (response: { credential: string }) => void }) => void;
          renderButton: (parent: HTMLElement, options: Record<string, unknown>) => void;
        };
      };
    };
  }
}

export const GOOGLE_CLIENT_ID = env("VITE_GOOGLE_CLIENT_ID") || "";

let loading: Promise<void> | null = null;
/** Adds Google's sign-in script once; a failed try can be repeated. */
export const loadGoogle = (): Promise<void> => {
  if (window.google) return Promise.resolve();
  loading ??= new Promise<void>((resolve, reject) => {
    const script = document.createElement("script");
    script.src = `https://accounts.google.com/gsi/client?hl=${getLang()}`;
    script.async = true;
    script.onload = () => resolve();
    script.onerror = () => {
      // Forget the failed try, so pressing the button can start a new one.
      script.remove();
      loading = null;
      reject(new Error("Google sign-in did not load"));
    };
    document.head.appendChild(script);
  });
  return loading;
};
