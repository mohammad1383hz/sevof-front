import React, { useEffect, useId, useRef, useState } from "react";
import { Check, Copy, ExternalLink, Eye, EyeOff, Link2, Loader2 } from "lucide-react";
import type { ShopifyAccess, ShopifyStatus } from "../../services/api";
import { useShopifyInstall } from "../../hooks/useShopifyInstall";
import { normalizeShop, recallOwnApp, rememberOwnApp } from "../../utils/shopify";
import { t } from "../../i18n";

// Connect Shopify through a private app the merchant creates on dev.shopify.com:
// copy three values there, paste Client ID + Secret here, approve on Shopify, come back.

const DEV_DASHBOARD_URL = "https://dev.shopify.com/dashboard";

const inputClass =
  "w-full rounded-xl border border-[#E4E5F0] bg-white px-3.5 py-2.5 text-left text-sm text-[#0D0F23] placeholder:text-[#9A9DB8] focus:border-[#5B47FB] focus:outline-none focus:ring-2 focus:ring-[#5B47FB]/30 disabled:opacity-60 aria-[invalid=true]:border-rose-400";

const ACCESS_LEVELS: ShopifyAccess[] = ["full", "blog"];

/** A value to paste into Shopify. */
export const ShopifyCopyRow: React.FC<{ label: string; value: string }> = ({ label, value }) => {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 1800);
    } catch {
      // clipboard blocked: the value can still be selected by hand
    }
  };

  return (
    <div className="flex items-center gap-2 rounded-xl border border-[#E4E5F0] bg-[#F6F6FB] py-1.5 pe-1.5 ps-3">
      <div className="min-w-0 flex-1">
        <p className="text-[11px] font-medium text-[#6C7193]">{label}</p>
        <code dir="ltr" className="block break-all text-start font-mono text-xs text-[#0D0F23]">{value}</code>
      </div>
      <button
        type="button"
        onClick={copy}
        aria-label={t("dashboard.wp.copy", { label })}
        className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] transition-colors ${
          copied ? "bg-[#E0FAF2] text-[#0A8F6D]" : "bg-white text-[#5B47FB] shadow-sv hover:bg-[#EFEDFF]"
        }`}
      >
        {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
      </button>
    </div>
  );
};

const Step: React.FC<{ number: number; title: string; body: string; last?: boolean; children?: React.ReactNode }> = ({ number, title, body, last, children }) => (
  <li className="relative flex gap-3 sm:gap-4">
    {!last && <span aria-hidden className="absolute bottom-0 start-[15px] top-9 w-px bg-[#E4E5F0]" />}
    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[10px] bg-[#EFEDFF] text-sm font-extrabold text-[#5B47FB]">{number}</span>
    <div className={`min-w-0 flex-1 ${last ? "" : "pb-6"}`}>
      <h3 className="pt-1.5 text-sm font-bold text-[#0D0F23]">{title}</h3>
      <p className="mt-1 text-[13px] leading-relaxed text-[#3B3F5C]">{body}</p>
      {children && <div className="mt-3">{children}</div>}
    </div>
  </li>
);

interface ShopifyOwnAppFormProps {
  siteId: number | string;
  values: ShopifyStatus["own_app"];
  /** The store that is already connected, when its app details are being replaced */
  connectedShop?: string;
  connectedAccess?: ShopifyAccess;
  onCancel?: () => void;
}

type Errors = Partial<Record<"shop" | "clientId" | "secret" | "form", string>>;

const ShopifyOwnAppForm: React.FC<ShopifyOwnAppFormProps> = ({ siteId, values, connectedShop, connectedAccess, onCancel }) => {
  const id = useId();
  const { installingId, install } = useShopifyInstall();
  const busy = installingId !== null;

  // Typed before going to Shopify; brought back when that attempt failed. The secret is never kept in the browser.
  const [draft] = useState(() => recallOwnApp(siteId));
  const [access, setAccess] = useState<ShopifyAccess>(draft?.access ?? connectedAccess ?? "full");
  const [shop, setShop] = useState(draft?.shop ?? connectedShop ?? "");
  const [clientId, setClientId] = useState(draft?.clientId ?? "");
  const [secret, setSecret] = useState("");
  const [showSecret, setShowSecret] = useState(false);
  const [errors, setErrors] = useState<Errors>({});

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const normalized = normalizeShop(shop);
    const found: Errors = {};
    if (!normalized) found.shop = t("dashboard.shopify.invalidShop");
    if (!/^[A-Za-z0-9_-]{16,100}$/.test(clientId.trim())) found.clientId = t("dashboard.shopify.own.clientIdInvalid");
    if (!/^shpss_[A-Za-z0-9]{16,200}$/.test(secret.trim())) found.secret = t("dashboard.shopify.own.secretInvalid");
    setErrors(found);
    if (!normalized || Object.keys(found).length > 0) return;

    rememberOwnApp(siteId, { shop, clientId: clientId.trim(), access });
    const error = await install(siteId, { shop: normalized, client_id: clientId.trim(), client_secret: secret.trim(), access });
    if (error) setErrors({ form: error });
  };

  const field = (name: "shop" | "clientId" | "secret", hint?: string) => ({
    input: {
      id: `${id}-${name}`,
      dir: "ltr" as const,
      autoComplete: "off",
      spellCheck: false,
      disabled: busy,
      "aria-invalid": !!errors[name],
      "aria-describedby": errors[name] || hint ? `${id}-${name}-note` : undefined,
    },
    note: errors[name] ? (
      <p id={`${id}-${name}-note`} role="alert" className="mt-1 text-xs text-rose-600">{errors[name]}</p>
    ) : hint ? (
      <p id={`${id}-${name}-note`} className="mt-1 text-xs text-[#6C7193]">{hint}</p>
    ) : null,
  });
  const clearError = (name: keyof Errors) => setErrors((prev) => ({ ...prev, [name]: undefined, form: undefined }));

  const shopField = field("shop", t("dashboard.shopify.own.shopHint"));
  const clientField = field("clientId");
  const secretField = field("secret", t("dashboard.shopify.own.secretHint"));

  return (
    <form onSubmit={submit} noValidate className="space-y-5">
      <p className="text-[13px] leading-relaxed text-[#3B3F5C]">{t("dashboard.shopify.own.intro")}</p>

      <fieldset disabled={busy}>
        <legend className="mb-2 text-xs font-bold text-[#0D0F23]">{t("dashboard.shopify.own.accessLabel")}</legend>
        <div className="grid gap-2 sm:grid-cols-2">
          {ACCESS_LEVELS.map((level) => (
            <label
              key={level}
              className={`flex cursor-pointer items-start gap-2.5 rounded-[14px] border p-3 transition-colors focus-within:ring-2 focus-within:ring-[#5B47FB]/30 ${
                access === level ? "border-[#5B47FB] bg-[#EFEDFF]/60" : "border-[#E4E5F0] bg-white hover:border-[#5B47FB]/40"
              }`}
            >
              <input
                type="radio"
                name={`${id}-access`}
                checked={access === level}
                onChange={() => setAccess(level)}
                className="mt-0.5 h-4 w-4 shrink-0 accent-[#5B47FB]"
              />
              <span className="min-w-0">
                <span className="block text-[13px] font-bold text-[#0D0F23]">{t(`dashboard.shopify.own.access.${level}`)}</span>
                <span className="mt-0.5 block text-xs leading-relaxed text-[#6C7193]">{t(`dashboard.shopify.own.accessHint.${level}`)}</span>
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <ol>
        <Step number={1} title={t("dashboard.shopify.own.step1Title")} body={t("dashboard.shopify.own.step1Body")}>
          <a
            href={DEV_DASHBOARD_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#E4E5F0] bg-white px-3.5 py-2 text-xs font-bold text-[#5B47FB] shadow-sv transition-colors hover:border-[#5B47FB]/40 hover:bg-[#EFEDFF]"
          >
            <span dir="ltr">dev.shopify.com</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </Step>

        <Step number={2} title={t("dashboard.shopify.own.step2Title")} body={t("dashboard.shopify.own.step2Body")}>
          <div className="space-y-2">
            <ShopifyCopyRow label={t("dashboard.shopify.own.appUrl")} value={values.app_url} />
            <ShopifyCopyRow label={t("dashboard.shopify.own.scopes")} value={values.scopes[access]} />
            <ShopifyCopyRow label={t("dashboard.shopify.own.redirectUrl")} value={values.redirect_url} />
          </div>
        </Step>

        <Step number={3} last title={t("dashboard.shopify.own.step3Title")} body={t("dashboard.shopify.own.step3Body")}>
          <div className="space-y-3">
            <div>
              <label htmlFor={shopField.input.id} className="mb-1.5 block text-xs font-bold text-[#0D0F23]">{t("dashboard.shopify.own.shopLabel")}</label>
              <input
                {...shopField.input}
                type="text"
                inputMode="url"
                value={shop}
                onChange={(e) => {
                  setShop(e.target.value);
                  clearError("shop");
                }}
                placeholder="https://admin.shopify.com/store/your-store"
                className={inputClass}
              />
              {shopField.note}
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label htmlFor={clientField.input.id} className="mb-1.5 block text-xs font-bold text-[#0D0F23]">Client ID</label>
                <input
                  {...clientField.input}
                  type="text"
                  value={clientId}
                  onChange={(e) => {
                    setClientId(e.target.value);
                    clearError("clientId");
                  }}
                  className={`${inputClass} font-mono`}
                />
                {clientField.note}
              </div>
              <div>
                <label htmlFor={secretField.input.id} className="mb-1.5 block text-xs font-bold text-[#0D0F23]">Client Secret</label>
                <div className="relative" dir="ltr">
                  <input
                    {...secretField.input}
                    autoComplete="new-password"
                    type={showSecret ? "text" : "password"}
                    value={secret}
                    onChange={(e) => {
                      setSecret(e.target.value);
                      clearError("secret");
                    }}
                    placeholder="shpss_…"
                    className={`${inputClass} pr-11 font-mono`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowSecret((shown) => !shown)}
                    aria-label={showSecret ? t("dashboard.shopify.own.hideSecret") : t("dashboard.shopify.own.showSecret")}
                    className="absolute inset-y-0 right-0 inline-flex w-10 items-center justify-center rounded-xl text-[#6C7193] hover:text-[#5B47FB]"
                  >
                    {showSecret ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
                {secretField.note}
              </div>
            </div>

            {errors.form && <p role="alert" className="rounded-xl border border-rose-200 bg-rose-50 p-3 text-xs text-rose-600">{errors.form}</p>}

            <div className="flex flex-wrap items-center gap-2 pt-1">
              <button
                type="submit"
                disabled={busy}
                className="inline-flex w-full items-center justify-center gap-2 rounded-[14px] bg-[#5B47FB] px-6 py-3 text-sm font-bold text-white shadow-sv-cta transition-colors hover:bg-[#4733E6] disabled:opacity-60 sm:w-auto"
              >
                {busy ? <Loader2 className="h-4 w-4 animate-spin motion-reduce:animate-none" /> : <Link2 className="h-4 w-4" />}
                {busy ? t("dashboard.shopify.redirecting") : t("dashboard.shopify.connect")}
              </button>
              {onCancel && (
                <button type="button" onClick={onCancel} disabled={busy} className="w-full rounded-[14px] border border-[#E4E5F0] bg-white px-5 py-3 text-sm font-bold text-[#3B3F5C] hover:bg-[#F6F6FB] disabled:opacity-60 sm:w-auto">
                  {t("dashboard.shopify.cancel")}
                </button>
              )}
            </div>
            <p className="text-xs leading-relaxed text-[#6C7193]">{t("dashboard.shopify.own.after")}</p>
          </div>
        </Step>
      </ol>
    </form>
  );
};

export default ShopifyOwnAppForm;
