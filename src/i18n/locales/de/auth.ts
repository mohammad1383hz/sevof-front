import type en from "../en/auth";

const auth: typeof en = {
  "signup": {
    "title": "Konto erstellen",
    "subtitle": "Kostenlos starten mit Ihrer Gmail-, Yahoo-, Outlook- oder iCloud-Adresse.",
    "submit": "Konto erstellen",
    "button": "Registrieren",
    "google": "Mit Google registrieren",
    "passwordHint": "Mindestens 8 Zeichen",
    "haveAccount": "Sie haben schon ein Konto?"
  },
  "login": {
    "submit": "Anmelden",
    "google": "Mit Google anmelden",
    "noAccount": "Neu bei Sevof?",
    "trustedBy": "Über {count} Kunden vertrauen uns",
    "trustedCount": "1.000",
    "googleSigningIn": "Anmeldung mit Google läuft …",
    "eyebrow": "// Anmelden oder registrieren",
    "title": "Bei Ihrem Konto anmelden",
    "subtitle": "Melden Sie sich mit Ihrer Gmail-, Yahoo-, Outlook- oder iCloud-Adresse an.",
    "emailLabel": "E-Mail-Adresse",
    "emailPlaceholder": "name@gmail.com",
    "checking": "Wird geprüft …"
  },
  "otp": {
    "title": "Bestätigungscode eingeben",
    "codeLabel": "Bestätigungscode",
    "submit": "Anmelden",
    "resend": "Code erneut senden",
    "resendIn": "Erneut senden in {seconds} s",
    "digitAria": "Ziffer {index} von {total}"
  },
  "email": {
    "showPassword": "Passwort anzeigen",
    "hidePassword": "Passwort verbergen",
    "eyebrow": "// Weiter mit E-Mail",
    "title": "Passwort eingeben",
    "forAccount": "für {email}",
    "passwordLabel": "Passwort",
    "editEmail": "Andere E-Mail verwenden"
  },
  "emailVerify": {
    "eyebrow": "// E-Mail-Adresse bestätigen",
    "sentTo": "Wir haben Ihnen einen Bestätigungscode an {email} geschickt.",
    "submit": "Bestätigen und anmelden"
  },
  "admin": {
    "title": "Admin-Anmeldung",
    "phonePlaceholder": "Handynummer des Admins",
    "signingIn": "Anmeldung läuft …",
    "impersonateTitle": "Nutzerkonto öffnen",
    "goToDashboard": "Zum Dashboard",
    "loginFailed": "Die Admin-Anmeldung ist fehlgeschlagen.",
    "impersonateFailed": "Das Nutzerkonto konnte nicht geöffnet werden.",
    "impersonating": "Nutzerkonto wird geöffnet …"
  },
  "captcha": {
    "label": "Kurze Sicherheitsprüfung",
    "clickToChange": "Klicken für eine neue Aufgabe",
    "answer": "Antwort",
    "newQuestion": "Neue Aufgabe",
    "required": "Bitte lösen Sie die Sicherheitsaufgabe.",
    "wrong": "Leider falsch. Versuchen Sie es mit der neuen Aufgabe."
  },
  "errors": {
    "googleFailed": "Die Anmeldung mit Google hat nicht geklappt. Bitte versuchen Sie es erneut.",
    "invalidEmail": "Diese E-Mail-Adresse scheint nicht korrekt zu sein.",
    "emailProvider": "Bitte verwenden Sie eine E-Mail-Adresse eines bekannten Anbieters wie Gmail, Yahoo, Outlook, GMX oder Web.de.",
    "emailCodeIncomplete": "Bitte geben Sie alle 6 Ziffern des Codes ein.",
    "codeWrong": "Dieser Code ist nicht korrekt.",
    "resendFailed": "Der Code konnte nicht erneut gesendet werden. Bitte versuchen Sie es noch einmal.",
    "passwordShort": "Ihr Passwort muss mindestens 8 Zeichen lang sein.",
    "accountExists": "Mit dieser E-Mail-Adresse gibt es schon ein Konto. Melden Sie sich stattdessen mit Ihrem Passwort oder mit Google an.",
    "accountMissing": "Zu dieser E-Mail-Adresse haben wir kein Konto gefunden. Prüfen Sie die Adresse oder registrieren Sie sich.",
    "googleUnavailable": "Die Google-Anmeldung wurde nicht geladen. Prüfen Sie Ihre Verbindung oder Ihren Werbeblocker und drücken Sie erneut."
  },
  "profile": {
    "title": "Ihr Konto",
    "intro": "Hier sehen und bearbeiten Sie Ihre Kontodaten. Um Ihre E-Mail zu ändern, senden wir einen Bestätigungscode an die neue Adresse.",
    "back": "Zurück",
    "loadFailed": "Ihre Kontodaten konnten nicht geladen werden.",
    "name": "Vollständiger Name",
    "optional": "(optional)",
    "save": "Speichern",
    "saving": "Wird gespeichert…",
    "saved": "Gespeichert.",
    "saveFailed": "Speichern fehlgeschlagen.",
    "email": "E-Mail",
    "newEmail": "Neue E-Mail",
    "notSet": "Nicht angegeben",
    "verified": "Bestätigt",
    "unverified": "Nicht bestätigt",
    "change": "Ändern",
    "add": "Hinzufügen",
    "sendCode": "Bestätigungscode senden",
    "sending": "Wird gesendet…",
    "cancel": "Abbrechen",
    "sendFailed": "Der Code konnte nicht gesendet werden.",
    "verifyFailed": "Der Code konnte nicht bestätigt werden.",
    "enterCode": "Geben Sie den 6-stelligen Code ein, den wir an {email} gesendet haben.",
    "code": "Bestätigungscode",
    "checking": "Wird geprüft…",
    "verifySave": "Bestätigen und speichern",
    "edit": "Bearbeiten",
    "resend": "Code erneut senden",
    "memberSince": "Mitglied seit {date}",
    "billing": "Abrechnung und Zahlungsverlauf",
    "billingHint": "Für jeden Kauf können Sie den Beleg drucken oder im Druckdialog „Als PDF speichern“ wählen.",
    "paymentsFailed": "Ihr Zahlungsverlauf konnte nicht geladen werden.",
    "noPayments": "Noch keine Käufe.",
    "getReceipt": "Beleg abrufen",
    "purchase": "Tarif {plan} – {months}",
    "months": {
      "one": "{count} Monat",
      "other": "{count} Monate"
    },
    "gatewayStripe": "Karte (Stripe)",
    "receipt": "Zahlungsbeleg",
    "paid": "Bezahlt",
    "receiptNo": "Belegnummer",
    "paidOn": "Zahlungsdatum",
    "buyer": "Kunde",
    "description": "Beschreibung",
    "method": "Zahlungsmethode",
    "reference": "Referenz",
    "amountPaid": "Gezahlter Betrag",
    "receiptNote": "Dieser Beleg wurde automatisch aus Ihrem Sevof-Konto erstellt."
  }
};

export default auth;
