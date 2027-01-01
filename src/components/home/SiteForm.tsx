import React, { useId, useState } from "react";
import { useNavigate } from "react-router-dom";
import { isValidDomain } from "../../pages/AnalyzePage/utils/helpers";
import { savePendingSite } from "../../utils/pendingSite";
import { t } from "../../i18n";

/** "Enter your website": keeps the address through sign-in, so it is only typed once. */
const SiteForm: React.FC<{ className?: string }> = ({ className = "" }) => {
  const navigate = useNavigate();
  const id = useId();
  const [value, setValue] = useState("");
  const [invalid, setInvalid] = useState(false);

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    const domain = value.trim().replace(/^https?:\/\//i, "").replace(/\/.*$/, "");
    // Empty is fine: they want to sign up first and add the site later.
    if (domain && !isValidDomain(domain)) return setInvalid(true);
    savePendingSite(domain);
    navigate("/signup");
  };

  return (
    <form action="/signup" onSubmit={submit} noValidate className={className}>
      <div className="flex items-center gap-1.5 rounded-xl border border-line-strong bg-surface p-1.5 shadow-card transition-colors focus-within:border-ink">
        <label htmlFor={id} className="sr-only">{t("home.form.label")}</label>
        <input
          id={id}
          type="text"
          dir="ltr"
          inputMode="url"
          autoComplete="url"
          autoCapitalize="none"
          spellCheck={false}
          placeholder={t("home.form.placeholder")}
          value={value}
          aria-invalid={invalid}
          aria-describedby={invalid ? `${id}-error` : undefined}
          onChange={(event) => {
            setValue(event.target.value);
            setInvalid(false);
          }}
          className="h-11 w-full min-w-0 bg-transparent px-3 text-base text-ink placeholder:text-muted focus:outline-none"
        />
        <button type="submit" className="press h-11 shrink-0 rounded-lg bg-signal px-4 text-sm font-semibold text-on-signal hover:bg-signal-hover sm:px-5">
          {t("home.cta.start")}
        </button>
      </div>
      {invalid && (
        <p id={`${id}-error`} role="alert" className="mt-2 text-sm text-brick-600">{t("analyze.errors.domainInvalid")}</p>
      )}
    </form>
  );
};

export default SiteForm;
