import type en from "../en/privacy";

const privacy: typeof en = {
  "title": "Politique de confidentialité",
  "updated": "Dernière mise à jour : {date}",
  "intro": "Cette page explique ce que Sevof collecte, pourquoi, qui d’autre y a accès et ce que vous pouvez faire. Nous ne vendons pas vos données, et Sevof ne contient ni publicité ni traceur publicitaire.",
  "contents": "Sur cette page",
  "collect": {
    "title": "Ce que nous collectons",
    "account": {
      "name": "Votre compte",
      "text": "Votre adresse e-mail et une forme illisible (hachée) de votre mot de passe. Si vous vous connectez avec Google, aussi votre nom et votre photo de profil."
    },
    "site": {
      "name": "Votre site",
      "text": "Les pages, articles, produits et catégories que Sevof lit sur le site que vous ajoutez, ainsi que les articles, images et discussions que vous créez avec lui."
    },
    "keys": {
      "name": "Connexions",
      "text": "Les clés d’accès à WordPress, Shopify et Google Search Console. Elles sont stockées chiffrées."
    },
    "payment": {
      "name": "Paiements",
      "text": "Ce que vous avez acheté, le montant, la date et la référence de Stripe. Vous saisissez votre carte sur la page de Stripe : nous ne la voyons jamais."
    },
    "support": {
      "name": "Assistance",
      "text": "Vos messages et captures d’écran, et le numéro de téléphone que vous nous donnez avec un ticket ou une demande de partenariat."
    },
    "usage": {
      "name": "Utilisation de Sevof",
      "text": "L’heure, l’adresse IP et le navigateur de chaque connexion, et les parties de Sevof que vous utilisez."
    }
  },
  "use": {
    "title": "Pourquoi nous les utilisons",
    "run": "Pour faire ce que vous demandez : étudier votre site, écrire, publier et actualiser des articles",
    "protect": "Pour protéger les comptes et empêcher les abus",
    "reply": "Pour encaisser les paiements, vous répondre et vous envoyer les codes de connexion et les nouvelles de votre formule ou de vos tickets",
    "improve": "Pour voir ce qui fonctionne dans Sevof et corriger le reste"
  },
  "google": {
    "title": "Données de Google",
    "signIn": "La connexion avec Google nous donne votre adresse e-mail, votre nom et votre photo de profil. Nous ne les utilisons que pour votre compte.",
    "console": "Si vous connectez Google Search Console, nous obtenons un accès en lecture seule aux recherches, clics, impressions et positions de votre site. Nous vous les montrons et nous en servons pour choisir les articles à actualiser.",
    "ai": "Quand un article est actualisé, les recherches et les chiffres de cette page sont envoyés à OpenAI pour que le nouveau texte y réponde.",
    "policy": "L’utilisation par Sevof des informations reçues des API Google respecte la {policy}, y compris les exigences d’utilisation limitée (Limited Use).",
    "policyName": "Google API Services User Data Policy",
    "disconnect": "Vous pouvez déconnecter Search Console dans Sevof à tout moment. Notre accès prend fin et les clés enregistrées sont supprimées."
  },
  "share": {
    "title": "Qui d’autre y a accès",
    "intro": "Sevof s’appuie sur ces entreprises. Chacune ne reçoit que ce dont elle a besoin, et certaines travaillent hors de votre pays, notamment aux États-Unis.",
    "writing": "Écrit et analyse. Reçoit le contenu de votre site et vos consignes.",
    "images": "Créent des images. Reçoivent une description de l’image et la photo de votre produit si vous choisissez de l’utiliser.",
    "search": "Cherchent ce que les gens recherchent. Reçoivent des expressions de recherche, pas votre nom ni votre e-mail.",
    "payments": "Encaisse les paiements. Reçoit votre adresse e-mail et ce que vous achetez.",
    "google": "Vous connecte et fournit les données de Search Console, si vous le souhaitez.",
    "logo": "Trouvent le logo de votre site. Reçoivent son adresse.",
    "country": "Nous indiquent votre pays à la première visite, pour ouvrir Sevof dans votre langue. Ils voient votre adresse IP.",
    "others": "Notre équipe d’assistance peut ouvrir votre compte quand c’est nécessaire pour vous aider. Nous partageons aussi des données quand la loi l’exige."
  },
  "browser": {
    "title": "Ce qui reste dans votre navigateur",
    "body": "Sevof ne dépose aucun cookie publicitaire ou de suivi. Votre navigateur retient que vous êtes connecté, votre langue, votre pays, vos couleurs et les avis que vous avez fermés. Effacer les données du navigateur supprime tout cela.",
    "others": "Le bouton de connexion de Google et la page de paiement de Stripe peuvent déposer leurs propres cookies."
  },
  "keep": {
    "title": "Combien de temps nous les gardons",
    "account": "Nous gardons vos données tant que vous avez un compte.",
    "remove": "Retirer un site de Sevof arrête tout travail dessus et l’enlève de votre compte. Pour effacer définitivement ses données, ou tout votre compte, écrivez-nous.",
    "payments": "Les justificatifs de paiement sont conservés aussi longtemps que la loi fiscale l’exige."
  },
  "rights": {
    "title": "Vos choix",
    "ask": "Vous pouvez demander une copie de vos données, les faire corriger ou effacer, ou vous opposer à leur utilisation. Écrivez-nous depuis l’adresse e-mail de votre compte, nous répondrons sous un mois.",
    "complain": "Si notre réponse ne vous convient pas, vous pouvez saisir l’autorité de protection des données de votre lieu de résidence."
  },
  "contact": {
    "title": "Contact et modifications",
    "email": "Questions sur vos données : {email}",
    "changes": "Quand cette politique change, la date en haut change aussi. Nous vous écrivons avant si le changement compte pour vos données."
  }
};

export default privacy;
