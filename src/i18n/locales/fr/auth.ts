import type en from "../en/auth";

const auth: typeof en = {
  "signup": {
    "title": "Créez votre compte",
    "subtitle": "Commencez gratuitement avec votre adresse Gmail, Yahoo, Outlook ou iCloud.",
    "submit": "Créer le compte",
    "button": "S'inscrire",
    "google": "S'inscrire avec Google",
    "passwordHint": "Au moins 8 caractères",
    "haveAccount": "Vous avez déjà un compte ?"
  },
  "login": {
    "submit": "Se connecter",
    "google": "Se connecter avec Google",
    "noAccount": "Nouveau sur Sevof ?",
    "trustedBy": "Déjà plus de {count} clients nous font confiance",
    "trustedCount": "1 000",
    "googleSigningIn": "Connexion avec Google…",
    "eyebrow": "// Connexion ou inscription",
    "title": "Connectez-vous à votre compte",
    "subtitle": "Utilisez votre adresse Gmail, Yahoo, Outlook ou iCloud pour continuer.",
    "emailLabel": "Adresse e-mail",
    "emailPlaceholder": "vous@gmail.com",
    "checking": "Vérification…"
  },
  "otp": {
    "title": "Saisissez votre code de vérification",
    "codeLabel": "Code de vérification",
    "submit": "Se connecter",
    "resend": "Renvoyer le code",
    "resendIn": "Renvoyer dans {seconds} s",
    "digitAria": "Chiffre {index} sur {total}"
  },
  "email": {
    "showPassword": "Afficher le mot de passe",
    "hidePassword": "Masquer le mot de passe",
    "eyebrow": "// Continuer avec l'e-mail",
    "title": "Saisissez votre mot de passe",
    "forAccount": "pour {email}",
    "passwordLabel": "Mot de passe",
    "editEmail": "Utiliser une autre adresse"
  },
  "emailVerify": {
    "eyebrow": "// Confirmation de l'e-mail",
    "sentTo": "Nous avons envoyé un code de vérification à {email}.",
    "submit": "Vérifier et se connecter"
  },
  "admin": {
    "title": "Connexion administrateur",
    "phonePlaceholder": "Numéro de mobile de l'admin",
    "signingIn": "Connexion…",
    "impersonateTitle": "Ouvrir le compte d'un utilisateur",
    "goToDashboard": "Ouvrir le tableau de bord",
    "loginFailed": "La connexion administrateur a échoué.",
    "impersonateFailed": "Impossible d'ouvrir le compte de cet utilisateur.",
    "impersonating": "Ouverture du compte de l'utilisateur…"
  },
  "captcha": {
    "label": "Petite vérification de sécurité",
    "clickToChange": "Cliquez pour une nouvelle question",
    "answer": "Réponse",
    "newQuestion": "Nouvelle question",
    "required": "Veuillez répondre à la question de sécurité.",
    "wrong": "Ce n'est pas la bonne réponse. Essayez avec la nouvelle question."
  },
  "errors": {
    "googleFailed": "La connexion avec Google n'a pas fonctionné. Veuillez réessayer.",
    "invalidEmail": "Cette adresse e-mail ne semble pas valide.",
    "emailProvider": "Merci d'utiliser une adresse d'un fournisseur reconnu, comme Gmail, Yahoo, Outlook, Orange ou iCloud.",
    "emailCodeIncomplete": "Veuillez saisir les 6 chiffres du code.",
    "codeWrong": "Ce code est incorrect.",
    "resendFailed": "Impossible de renvoyer le code. Veuillez réessayer.",
    "passwordShort": "Votre mot de passe doit contenir au moins 8 caractères.",
    "accountExists": "Un compte existe déjà avec cette adresse. Connectez-vous plutôt, avec votre mot de passe ou avec Google.",
    "accountMissing": "Aucun compte ne correspond à cette adresse. Vérifiez-la ou inscrivez-vous.",
    "googleUnavailable": "La connexion Google ne s'est pas chargée. Vérifiez votre connexion ou votre bloqueur de publicités, puis appuyez à nouveau."
  },
  "profile": {
    "title": "Votre compte",
    "intro": "Consultez et modifiez ici les informations de votre compte. Pour changer d'adresse e-mail, nous envoyons un code de vérification à la nouvelle adresse.",
    "back": "Retour",
    "loadFailed": "Impossible de charger les informations de votre compte.",
    "name": "Nom complet",
    "optional": "(facultatif)",
    "save": "Enregistrer",
    "saving": "Enregistrement…",
    "saved": "Enregistré.",
    "saveFailed": "Enregistrement impossible.",
    "email": "E-mail",
    "newEmail": "Nouvel e-mail",
    "notSet": "Non renseigné",
    "verified": "Vérifié",
    "unverified": "Non vérifié",
    "change": "Modifier",
    "add": "Ajouter",
    "sendCode": "Envoyer le code de vérification",
    "sending": "Envoi…",
    "cancel": "Annuler",
    "sendFailed": "Impossible d'envoyer le code.",
    "verifyFailed": "Impossible de vérifier le code.",
    "enterCode": "Saisissez le code à 6 chiffres envoyé à {email}.",
    "code": "Code de vérification",
    "checking": "Vérification…",
    "verifySave": "Vérifier et enregistrer",
    "edit": "Modifier",
    "resend": "Renvoyer le code",
    "memberSince": "Membre depuis {date}",
    "billing": "Facturation et historique des paiements",
    "billingHint": "Pour chaque achat, vous pouvez imprimer le reçu ou choisir « Enregistrer au format PDF » dans la fenêtre d'impression.",
    "paymentsFailed": "Impossible de charger votre historique de paiements.",
    "noPayments": "Aucun achat pour le moment.",
    "getReceipt": "Obtenir le reçu",
    "purchase": "Formule {plan} — {months}",
    "months": {
      "one": "{count} mois",
      "other": "{count} mois"
    },
    "gatewayStripe": "Carte (Stripe)",
    "receipt": "Reçu de paiement",
    "paid": "Payé",
    "receiptNo": "Numéro de reçu",
    "paidOn": "Date de paiement",
    "buyer": "Client",
    "description": "Description",
    "method": "Moyen de paiement",
    "reference": "Référence",
    "amountPaid": "Montant payé",
    "receiptNote": "Ce reçu a été émis automatiquement depuis votre compte Sevof."
  }
};

export default auth;
