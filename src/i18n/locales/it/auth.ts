import type en from "../en/auth";

const auth: typeof en = {
  "signup": {
    "title": "Crea il tuo account",
    "subtitle": "Inizia gratis con il tuo indirizzo Gmail, Yahoo, Outlook o iCloud.",
    "submit": "Crea account",
    "button": "Registrati",
    "google": "Registrati con Google",
    "passwordHint": "Almeno 8 caratteri",
    "haveAccount": "Hai già un account?"
  },
  "login": {
    "submit": "Accedi",
    "google": "Accedi con Google",
    "noAccount": "È la prima volta su Sevof?",
    "trustedBy": "Oltre {count} clienti si fidano di noi",
    "trustedCount": "1.000",
    "googleSigningIn": "Accesso con Google in corso…",
    "eyebrow": "// Accedi o registrati",
    "title": "Accedi al tuo account",
    "subtitle": "Usa il tuo indirizzo Gmail, Yahoo, Outlook o iCloud per continuare.",
    "emailLabel": "Indirizzo email",
    "emailPlaceholder": "tu@gmail.com",
    "checking": "Verifica…"
  },
  "otp": {
    "title": "Inserisci il codice di verifica",
    "codeLabel": "Codice di verifica",
    "submit": "Accedi",
    "resend": "Invia di nuovo il codice",
    "resendIn": "Nuovo invio tra {seconds} s",
    "digitAria": "Cifra {index} di {total}"
  },
  "email": {
    "showPassword": "Mostra password",
    "hidePassword": "Nascondi password",
    "eyebrow": "// Continua con l'email",
    "title": "Inserisci la password",
    "forAccount": "per {email}",
    "passwordLabel": "Password",
    "editEmail": "Usa un'altra email"
  },
  "emailVerify": {
    "eyebrow": "// Conferma la tua email",
    "sentTo": "Abbiamo inviato un codice di verifica a {email}.",
    "submit": "Verifica e accedi"
  },
  "admin": {
    "title": "Accesso amministratore",
    "phonePlaceholder": "Cellulare dell'amministratore",
    "signingIn": "Accesso in corso…",
    "impersonateTitle": "Apri l'account di un utente",
    "goToDashboard": "Apri la dashboard",
    "loginFailed": "Accesso amministratore non riuscito.",
    "impersonateFailed": "Impossibile aprire l'account di questo utente.",
    "impersonating": "Apertura dell'account utente…"
  },
  "captcha": {
    "label": "Controllo di sicurezza veloce",
    "clickToChange": "Clicca per una nuova domanda",
    "answer": "Risposta",
    "newQuestion": "Nuova domanda",
    "required": "Rispondi alla domanda di sicurezza.",
    "wrong": "Risposta sbagliata. Prova con la nuova domanda."
  },
  "errors": {
    "googleFailed": "L'accesso con Google non è riuscito. Riprova.",
    "invalidEmail": "Questo indirizzo email non sembra corretto.",
    "emailProvider": "Usa un'email di un provider noto, come Gmail, Yahoo, Outlook, Libero o iCloud.",
    "emailCodeIncomplete": "Inserisci tutte e 6 le cifre del codice.",
    "codeWrong": "Il codice non è corretto.",
    "resendFailed": "Impossibile inviare di nuovo il codice. Riprova.",
    "passwordShort": "La password deve avere almeno 8 caratteri.",
    "accountExists": "Esiste già un account con questa email. Accedi con la password o con Google.",
    "accountMissing": "Non abbiamo trovato un account con questa email. Controlla l'indirizzo o registrati.",
    "googleUnavailable": "L'accesso con Google non si è caricato. Controlla la connessione o il blocco degli annunci, poi premi di nuovo."
  },
  "profile": {
    "title": "Il tuo account",
    "intro": "Qui puoi vedere e modificare i dati del tuo account. Per cambiare email, invieremo un codice di verifica al nuovo indirizzo.",
    "back": "Indietro",
    "loadFailed": "Impossibile caricare i dati del tuo account.",
    "name": "Nome e cognome",
    "optional": "(facoltativo)",
    "save": "Salva",
    "saving": "Salvataggio…",
    "saved": "Salvato.",
    "saveFailed": "Impossibile salvare.",
    "email": "Email",
    "newEmail": "Nuova email",
    "notSet": "Non impostata",
    "verified": "Verificata",
    "unverified": "Non verificata",
    "change": "Cambia",
    "add": "Aggiungi",
    "sendCode": "Invia codice di verifica",
    "sending": "Invio…",
    "cancel": "Annulla",
    "sendFailed": "Impossibile inviare il codice.",
    "verifyFailed": "Impossibile verificare il codice.",
    "enterCode": "Inserisci il codice a 6 cifre che abbiamo inviato a {email}.",
    "code": "Codice di verifica",
    "checking": "Verifica…",
    "verifySave": "Verifica e salva",
    "edit": "Modifica",
    "resend": "Invia di nuovo il codice",
    "memberSince": "Membro dal {date}",
    "billing": "Fatturazione e cronologia dei pagamenti",
    "billingHint": "Per ogni acquisto puoi stampare la ricevuta oppure scegliere «Salva come PDF» nella finestra di stampa.",
    "paymentsFailed": "Impossibile caricare la cronologia dei pagamenti.",
    "noPayments": "Ancora nessun acquisto.",
    "getReceipt": "Ottieni la ricevuta",
    "purchase": "Piano {plan} — {months}",
    "months": {
      "one": "{count} mese",
      "other": "{count} mesi"
    },
    "gatewayStripe": "Carta (Stripe)",
    "receipt": "Ricevuta di pagamento",
    "paid": "Pagato",
    "receiptNo": "Numero ricevuta",
    "paidOn": "Data del pagamento",
    "buyer": "Cliente",
    "description": "Descrizione",
    "method": "Metodo di pagamento",
    "reference": "Riferimento",
    "amountPaid": "Importo pagato",
    "receiptNote": "Questa ricevuta è stata emessa automaticamente dal tuo account Sevof."
  }
};

export default auth;
