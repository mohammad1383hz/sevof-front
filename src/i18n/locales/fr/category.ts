import type en from "../en/category";

const category: typeof en = {
  "field": {
    "intro": "Texte court en haut de la page",
    "description": "Texte SEO complet (sous les produits)",
    "faq": "FAQ",
    "seo_title": "Titre SEO",
    "meta_description": "Méta-description",
    "focus_keyword": "Mot-clé principal"
  },
  "hint": {
    "intro": "Une ou deux phrases affichées en haut de la page, au-dessus de la liste des produits.",
    "description": "Le texte SEO principal. Il s'affiche sous la liste des produits pour que les acheteurs voient d'abord les produits.",
    "faq": "Affichée en accordéon en bas de la page et balisée avec le schéma FAQPage pour Google."
  },
  "status": {
    "pending": "En file d'attente",
    "analyzing": "Rédaction",
    "ready": "Prêt à relire",
    "approved": "Envoi",
    "published": "Publié sur votre site",
    "failed": "Erreur"
  },
  "filter": {
    "all": "Tous",
    "no_text": "Sans texte",
    "has_text": "Avec texte",
    "optimized": "Rédigé"
  },
  "sort": {
    "items": "Le plus de produits",
    "impressions": "Le plus d'impressions Google",
    "name": "Nom (A–Z)"
  },
  "msg": {
    "loadFailed": "Impossible de charger la liste des catégories.",
    "syncFailed": "Impossible de mettre à jour la liste.",
    "syncStarted": "Mise à jour de la liste lancée.",
    "queriesFailed": "Impossible de charger les recherches de cette page.",
    "startFailed": "Impossible de lancer la rédaction.",
    "started": "Rédaction lancée.",
    "readFailed": "Impossible de charger le résultat.",
    "saveFailed": "Impossible d'enregistrer vos modifications.",
    "pickOne": "Cochez au moins un élément.",
    "sendFailed": "Impossible de l'envoyer à votre site.",
    "sending": "Envoi vers votre site en cours."
  },
  "page": {
    "title": "SEO des catégories et des marques",
    "intro": "Pour chaque page de catégorie, de collection ou de marque, Sevof rédige un texte SEO, un titre et une méta-description Google ainsi qu'une FAQ — à partir des produits qu'elle contient et des recherches pour lesquelles Google affiche déjà la page. Rien n'est mis en ligne sans votre validation.",
    "freeTrial": "Avec la formule gratuite, vous pouvez essayer sur {count} catégories",
    "freeLeft": " ({count} restantes)",
    "list": "Catégories",
    "reading": "Lecture depuis votre site…",
    "lastSynced": "Liste mise à jour le {date}",
    "neverSynced": "La liste n'a pas encore été lue depuis votre site",
    "syncButton": "Mettre à jour la liste depuis le site",
    "search": "Rechercher une catégorie…",
    "noGsc": "La Search Console n'est pas connectée pour ce site : le texte est donc rédigé sans vraies recherches Google. Connectez la Search Console pour couvrir les expressions exactes pour lesquelles votre site apparaît.",
    "loading": "Chargement…",
    "empty": "Aucune catégorie trouvée. Cliquez sur « Mettre à jour la liste depuis le site ».",
    "written": "Rédigé",
    "inProgress": "En cours",
    "products": {
      "one": "{count} produit",
      "other": "{count} produits"
    },
    "noText": "Aucun texte",
    "words": {
      "one": "{count} mot de texte",
      "other": "{count} mots de texte"
    },
    "noSeoTitle": "Pas de titre SEO",
    "noMeta": "Pas de méta-description",
    "impressions": {
      "one": "{count} impression",
      "other": "{count} impressions"
    },
    "position": " · position {count}",
    "googleSearches": "Recherches Google",
    "prev": "Précédent",
    "pageOf": "Page {page} sur {last}",
    "next": "Suivant",
    "promptPlaceholder": "Instructions personnalisées pour « {name} » (facultatif) : ton, points à inclure, éléments à éviter…",
    "selected": {
      "one": "{count} catégorie sélectionnée",
      "other": "{count} catégories sélectionnées"
    },
    "tooMany": " — plus que ce que permet la formule gratuite",
    "pickQueries": "Choisir les recherches cibles",
    "write": "Rédiger le texte SEO",
    "results": "Résultats",
    "refresh": "Actualiser",
    "noResults": "Rien n'a encore été rédigé. Choisissez quelques catégories dans la liste ci-dessus.",
    "missing": "Il manquait à cette page : {fields}",
    "retry": "Réessayer",
    "view": "Voir le texte",
    "review": "Relire et valider"
  },
  "queries": {
    "title": "Recherches Google pour « {name} »",
    "intro": "Voici les expressions pour lesquelles Google a affiché cette page. Chaque expression cochée est couverte dans le texte. Ne cochez pas celles qui cannibalisent une autre page de votre site.",
    "none": "Aucune donnée Search Console pour cette page (ou la Search Console n'est pas connectée). Le texte s'appuiera sur le nom de la catégorie, ses sous-catégories et ses produits.",
    "stats": "{impressions} impressions · {clicks} clics",
    "picked": {
      "one": "{count} expression sélectionnée",
      "other": "{count} expressions sélectionnées"
    },
    "start": "Rédiger le texte avec ces expressions"
  },
  "detail": {
    "published": "Ce texte est en ligne sur votre site. Le texte court apparaît en haut de la page et le texte complet sous la liste des produits.",
    "uncovered": "Ces expressions ne sont pas couvertes dans le texte : {list}. Si elles comptent, ajoutez-les vous-même.",
    "sellerInput": "Informations que vous seul connaissez et qui ne figurent pas dans le texte : {list}",
    "current": {
      "one": "Texte actuel de cette page sur votre site ({count} mot) — la validation le remplace par le nouveau texte (la version précédente est conservée sur votre site)",
      "other": "Texte actuel de cette page sur votre site ({count} mots) — la validation le remplace par le nouveau texte (la version précédente est conservée sur votre site)"
    },
    "yourEdit": "Votre modification",
    "preview": {
      "one": "Aperçu ({count} mot)",
      "other": "Aperçu ({count} mots)"
    },
    "chars": {
      "one": "{count} caractère",
      "other": "{count} caractères"
    },
    "titleTip": "· Google recommande jusqu'à 60 caractères",
    "metaTip": "· Google recommande jusqu'à 155 caractères",
    "currentOnSite": "· Actuellement sur le site : {value}",
    "ticked": {
      "one": "{count} élément coché",
      "other": "{count} éléments cochés"
    },
    "save": "Enregistrer les modifications",
    "approve": "Valider et publier",
    "removeQuestion": "Supprimer cette question",
    "addQuestion": "Ajouter une question"
  },
  "taxonomy": {
    "collections": "Collections",
    "productCategories": "Catégories de produits",
    "brand": "Marques",
    "productTag": "Étiquettes de produits",
    "postCategories": "Catégories d'articles",
    "postTag": "Étiquettes d'articles"
  },
  "hintShopify": {
    "intro": "Affiché au début de la description de la collection.",
    "description": "Le texte SEO principal, placé dans la description de la collection ; son emplacement sur la page dépend de votre thème Shopify.",
    "faq": "Ajoutée à la fin de la description de la collection sous forme de questions-réponses."
  }
};

export default category;
