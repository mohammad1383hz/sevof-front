import React, { useEffect, useState } from "react";
import Layout from "../components/Layout";
import { getLastSite } from "../utils/lastSite";
import { useNavigate } from "react-router-dom";
import { referralService, type ReferralInfo, type ReferralRequestItem } from "../services/api";
import { t, tMaybe, formatNumber, formatDate as fmtDate } from "../i18n";

const DESCRIPTION_MIN = 20;
const DESCRIPTION_MAX = 2000;

const steps = () =>
  ([1, 2, 3] as const).map((n) => ({ title: t(`growth.referral.step${n}Title`), text: t(`growth.referral.step${n}Text`) }));

const toLatinDigits = (value: string) => value.replace(/[۰-۹]/g, (d) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(d))).replace(/[٠-٩]/g, (d) => String("٠١٢٣٤٥٦٧٨٩".indexOf(d)));

/** Same rule as the server: international number with country code (E.164), 00 prefix allowed. */
const isValidPhone = (value: string) => /^\+[1-9]\d{6,14}$/.test(toLatinDigits(value).replace(/[\s\-().]/g, "").replace(/^00/, "+"));

const formatDate = (value: string | null) => (value ? fmtDate(value) : "");

/**
 * «کسب درآمد با معرفی»: فعلاً فقط فرم درخواست همکاری؛ بعد از بررسی تیم با کاربر تماس می‌گیرد (کد معرف داده نمی‌شود).
 */
const ReferralPage: React.FC = () => {
  const navigate = useNavigate();
  const [info, setInfo] = useState<ReferralInfo | null>(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [phone, setPhone] = useState("");
  const [channels, setChannels] = useState<string[]>([]);
  const [audience, setAudience] = useState("");
  const [description, setDescription] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState<ReferralRequestItem | null>(null);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    referralService.get().then((res) => {
      if (res.success && res.data) {
        setInfo(res.data);
        setPhone(res.data.default_phone ?? "");
      } else {
        setLoadError(res.message || t("growth.referral.loadFailed"));
      }
      setLoading(false);
    });
  }, []);

  const current = submitted ?? info?.request ?? null;
  const canSubmitNew = !current || current.status === "rejected";

  const toggleChannel = (key: string) => setChannels((list) => (list.includes(key) ? list.filter((c) => c !== key) : [...list, key]));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const next: Record<string, string> = {};
    if (!isValidPhone(phone)) next.phone = t("growth.referral.phoneInvalid");
    if (channels.length === 0) next.channels = t("growth.referral.channelsRequired");
    if (description.trim().length < DESCRIPTION_MIN) next.description = t("growth.referral.descriptionShort", { min: DESCRIPTION_MIN });
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    setSubmitting(true);
    const res = await referralService.submit({ phone, channels, audience_size: audience || null, description: description.trim() });
    setSubmitting(false);

    if (res.success && res.data?.request) {
      setSubmitted(res.data.request);
      setShowForm(false);
      return;
    }

    const serverRequest = (res.data as { request?: ReferralRequestItem } | undefined)?.request;
    if (serverRequest) {
      setSubmitted(serverRequest);
      return;
    }

    const fieldErrors = (res.errors ?? {}) as Record<string, string[]>;
    setErrors({
      phone: fieldErrors.phone?.[0] ?? "",
      channels: fieldErrors.channels?.[0] ?? fieldErrors["channels.0"]?.[0] ?? "",
      description: fieldErrors.description?.[0] ?? "",
      form: Object.keys(fieldErrors).length === 0 ? res.message || t("growth.referral.submitFailed") : "",
    });
  };

  const inputClass = (field: string) =>
    `w-full rounded-xl border bg-surface px-3 py-2.5 text-sm outline-none transition-colors focus:border-accent ${errors[field] ? "border-brick-200" : "border-line"}`;

  return (
    <Layout activeView="plans" onChangeView={() => {}} siteId={getLastSite()}>
    <div className="bg-canvas pb-6">
      <div>
        <div className="mx-auto flex max-w-3xl items-center px-3 pt-3 sm:px-4 sm:pt-4">
          <button
            type="button"
            onClick={() => (window.history.length > 1 ? navigate(-1) : navigate("/subscription", { replace: true }))}
            className="flex items-center gap-1.5 rounded-lg border border-line bg-surface px-3 py-1.5 text-sm font-semibold text-ink-soft shadow-sm transition-colors hover:bg-sunken sm:px-3.5 sm:py-2 sm:text-[13px]"
          >
            <svg viewBox="0 0 20 20" fill="none" className="h-3.5 w-3.5 shrink-0 rtl:-scale-x-100 sm:h-4 sm:w-4" aria-hidden="true">
              <path d="M12.5 15L7.5 10L12.5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            {t("growth.referral.back")}
          </button>
        </div>
      </div>

      <div className="mx-auto max-w-3xl space-y-4 p-3 sm:p-4 lg:p-5">
        <div className="pt-2">
          <h1 className="page-title">{t("billing.referral.title")}</h1>
          <p className="mt-2 text-sm leading-7 text-muted ">
            {t("growth.referral.intro")}
          </p>
        </div>

        <ol className="grid gap-2 sm:grid-cols-3">
          {steps().map((step, i) => (
            <li key={step.title} className="rounded-2xl border border-line bg-surface p-3">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-signal-soft text-xs font-semibold text-signal-text">{formatNumber(i + 1)}</span>
              <p className="mt-2 text-sm font-medium text-ink ">{step.title}</p>
              <p className="mt-1 text-sm leading-5 text-muted">{step.text}</p>
            </li>
          ))}
        </ol>

        {loading && <div className="h-64 animate-pulse rounded-2xl bg-sunken motion-reduce:animate-none" aria-busy="true" />}

        {!loading && loadError && (
          <div role="alert" className="rounded-2xl border border-brick-200 bg-brick-50 p-4 text-sm text-brick-600 ">
            {loadError}
          </div>
        )}

        {!loading && info && current && !showForm && (
          <div
            className={`rounded-2xl border p-4 sm:p-5 ${
              current.status === "approved" ? "border-accent/30 bg-accent-soft/50" : current.status === "rejected" ? "border-line bg-surface" : "border-amber-300 bg-amber-100"
            }`}
            role="status"
          >
            <p className="text-sm font-semibold text-ink">
              {current.status === "approved" && t("growth.referral.approvedTitle")}
              {current.status === "pending" && t("growth.referral.pendingTitle")}
              {current.status === "rejected" && t("growth.referral.rejectedTitle")}
            </p>
            <p className="mt-1.5 text-sm leading-6 text-ink-soft">
              {current.status === "approved" && t("growth.referral.approvedBody")}
              {current.status === "pending" && t("growth.referral.pendingBody", { phone: current.phone })}
              {current.status === "rejected" && t("growth.referral.rejectedBody")}
            </p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {current.channels.map((c) => (
                <span key={c} className="rounded-full bg-surface/80 px-2.5 py-1 text-xs text-ink-soft">
                  {info.channels[c] ?? c}
                </span>
              ))}
            </div>
            {current.created_at && <p className="mt-2 text-sm text-muted">{t("growth.referral.submittedOn", { date: formatDate(current.created_at) })}</p>}
            {current.status === "rejected" && (
              <button type="button" onClick={() => setShowForm(true)} className="mt-3 rounded-xl bg-signal px-4 py-2 text-sm font-semibold text-on-signal hover:bg-signal-hover">
                {t("growth.referral.newRequest")}
              </button>
            )}
          </div>
        )}

        {!loading && info && canSubmitNew && (!current || showForm) && (
          <form onSubmit={submit} noValidate className="space-y-4 rounded-2xl border border-line bg-surface p-4 sm:p-5">
            <h2 className="text-sm font-semibold text-ink sm:text-base">{t("growth.referral.formTitle")}</h2>

            <div>
              <label htmlFor="referral-phone" className="mb-1.5 block text-sm font-medium text-ink">
                {t("growth.referral.phone")}
              </label>
              <input
                id="referral-phone"
                type="tel"
                inputMode="tel"
                dir="ltr"
                autoComplete="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+1 415 555 0123"
                aria-invalid={!!errors.phone}
                aria-describedby={errors.phone ? "referral-phone-error" : undefined}
                className={`${inputClass("phone")} text-left`}
              />
              {errors.phone && (
                <p id="referral-phone-error" className="mt-1 text-sm text-brick-600">
                  {errors.phone}
                </p>
              )}
            </div>

            <fieldset>
              <legend className="mb-1.5 text-sm font-medium text-ink">{t("growth.referral.where")}</legend>
              <div className="flex flex-wrap gap-2">
                {Object.entries(info.channels).map(([key, label]) => {
                  const checked = channels.includes(key);
                  return (
                    <label
                      key={key}
                      className={`cursor-pointer rounded-xl border px-3 py-2 text-sm transition-colors ${
 checked ? "border-signal bg-accent-soft font-medium text-accent-hover" : "border-line bg-surface text-ink-soft hover:border-accent/50"
 }`}
                    >
                      <input type="checkbox" className="sr-only" checked={checked} onChange={() => toggleChannel(key)} />
                      {tMaybe(`growth.referral.channel.${key}`, label)}
                    </label>
                  );
                })}
              </div>
              {errors.channels && <p className="mt-1 text-sm text-brick-600">{errors.channels}</p>}
            </fieldset>

            <div>
              <label htmlFor="referral-audience" className="mb-1.5 block text-sm font-medium text-ink">
                {t("growth.referral.audience")} <span className="font-normal text-muted">({t("growth.referral.optional")})</span>
              </label>
              <select id="referral-audience" value={audience} onChange={(e) => setAudience(e.target.value)} className={inputClass("audience")}>
                <option value="">{t("growth.referral.choose")}</option>
                {Object.entries(info.audience_sizes).map(([key, label]) => (
                  <option key={key} value={key}>
                    {tMaybe(`growth.referral.audienceSize.${key}`, label)}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="referral-description" className="mb-1.5 block text-sm font-medium text-ink">
                {t("growth.referral.description")}
              </label>
              <textarea
                id="referral-description"
                rows={5}
                maxLength={DESCRIPTION_MAX}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder={t("growth.referral.descriptionPlaceholder")}
                aria-invalid={!!errors.description}
                aria-describedby="referral-description-hint"
                className={`${inputClass("description")} leading-7`}
              />
              <div id="referral-description-hint" className="mt-1 flex justify-between gap-2 text-sm">
                <span className="text-brick-600">{errors.description}</span>
                <span className="shrink-0 text-muted">
                  {formatNumber(description.trim().length)} / {formatNumber(DESCRIPTION_MAX)}
                </span>
              </div>
              <p className="mt-1 text-sm leading-5 text-muted">{t("growth.referral.descriptionHint")}</p>
            </div>

            {errors.form && (
              <p role="alert" className="rounded-xl border border-brick-200 bg-brick-50 p-2.5 text-sm text-brick-600">
                {errors.form}
              </p>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="w-full rounded-xl bg-signal px-4 py-3 text-sm font-semibold text-on-signal shadow-sm hover:bg-signal-hover disabled:opacity-60 sm:w-auto"
            >
              {submitting ? t("growth.referral.submitting") : t("growth.referral.submit")}
            </button>
          </form>
        )}
      </div>
    </div>
    </Layout>
  );
};

export default ReferralPage;
