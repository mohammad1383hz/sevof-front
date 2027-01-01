import type en from "../en/dashboard";

const dashboard: typeof en = {
  "view": "Voir",
  "noResults": "Aucun résultat pour cette recherche.",
  "page": {
    "subtitle": "Ce que Sevof fait pour ce site",
    "noSiteTitle": "Aucun site ajouté pour l'instant",
    "noSiteBody": "Ajoutez un site pour voir ses idées, ses articles et l'activité du pilote automatique.",
    "tabs": "Sections du pilote automatique",
    "tabOverview": "Vue d'ensemble",
    "tabTopics": "Sujets à venir",
    "tabGoogle": "Résultats Google",
    "tabConnection": "Connexion du site",
    "notConnectedTitle": "Votre site n'est pas encore connecté",
    "notConnectedBody": "Sevof peut rédiger, mais il lui faut une connexion pour publier sur votre site.",
    "connect": "Connecter votre site",
    "connected": "Connecté",
    "needsConnecting": "Non connecté"
  },
  "errors": {
    "load": "Impossible de charger le tableau de bord.",
    "network": "Problème de connexion : le tableau de bord n'a pas pu se charger.",
    "autopilot": "Impossible de mettre à jour le pilote automatique.",
    "ideas": "Un problème est survenu pendant la génération des idées.",
    "invalidSite": "Ce lien de site n'est pas valide.",
    "ideasLoad": "Impossible de charger les idées de contenu.",
    "writtenLoad": "Impossible de charger les articles rédigés.",
    "publishedLoad": "Impossible de charger les articles publiés.",
    "keywordsLoad": "Impossible de charger les mots-clés."
  },
  "articleStatus": {
    "completed": "Terminé",
    "failed": "Échec",
    "pending": "En file d'attente",
    "generating": "Rédaction…"
  },
  "ideaStatus": {
    "approved": "Validée",
    "rejected": "Refusée",
    "used": "Utilisée",
    "recommended": "Suggérée"
  },
  "publishStatus": {
    "published": "Publié",
    "draft": "Brouillon",
    "failed": "Échec"
  },
  "stats": {
    "totalArticles": "Total des articles",
    "published": "Publiés",
    "generating": "En cours",
    "failed": "En échec",
    "avgSeo": "Score SEO moyen",
    "totalWords": "Mots rédigés"
  },
  "recent": {
    "title": "Derniers articles",
    "empty": "Aucun article pour l'instant.",
    "publishedOn": "Publié le {date}"
  },
  "connection": {
    "checking": "Vérification de la connexion à votre site…",
    "switchBack": "Revenir à {platform}",
    "connectVia": "Se connecter plutôt avec {platform}",
    "apiTitle": "Se connecter via l'API publique",
    "apiBody": "Créez et lisez des articles depuis votre propre application, même sans WordPress ni Shopify. Documentation complète, exemples de code et guide des clés API.",
    "docs": "Docs",
    "platform": "Plateforme de publication",
    "comingSoon": "Bientôt disponible",
    "soon": "bientôt"
  },
  "opportunities": {
    "title": "Nouvelles opportunités",
    "discovering": "Recherche…",
    "discover": "Trouver de nouvelles opportunités",
    "empty": "Aucune opportunité pour l'instant. Cliquez sur « Trouver de nouvelles opportunités » pour commencer.",
    "generatedHint": "Article prêt : retrouvez-le dans votre liste d'articles",
    "generated": "Rédigé",
    "generate": "Rédiger l'article",
    "keywords": "Mots-clés trouvés",
    "entities": "Thèmes identifiés"
  },
  "opportunitiesPage": {
    "title": "Opportunités de contenu",
    "subtitle": "Des idées d'articles choisies pour votre site",
    "topic": "Sujet",
    "entity": "Entité principale",
    "competitor": "Concurrence",
    "search": "Rechercher un sujet ou une entité…",
    "empty": "Aucune idée de contenu pour l'instant."
  },
  "gap": {
    "uncovered": "Pas encore traité",
    "covered": "Déjà traité",
    "reviewing": "Vérification"
  },
  "columns": {
    "title": "Titre de l'article",
    "keyword": "Mot-clé cible",
    "words": "Mots",
    "status": "Statut",
    "publishStatus": "Publication",
    "date": "Date",
    "url": "URL en ligne"
  },
  "written": {
    "title": "Articles rédigés",
    "subtitle": "Tout ce que le pilote automatique a rédigé pour votre site jusqu'ici",
    "empty": "Aucun article rédigé pour l'instant."
  },
  "published": {
    "title": "Articles publiés",
    "subtitleShort": "Toutes les tentatives de publication de votre agent",
    "subtitle": "Toutes les tentatives de publication de votre agent : publiés, enregistrés en brouillon ou en échec",
    "empty": "Rien n'a encore été publié.",
    "errorDetails": "Afficher le détail de l'erreur"
  },
  "keywords": {
    "title": "Mots-clés",
    "subtitle": "Les mots-clés trouvés par le pilote automatique pour votre site",
    "keyword": "Mot-clé",
    "primary": "Principal",
    "difficulty": "Difficulté",
    "analyzing": "Nous analysons votre site pour trouver des mots-clés. Cela peut prendre un moment…",
    "empty": "Aucun mot-clé trouvé pour l'instant.",
    "saveFailed": "Impossible d'enregistrer les mots-clés.",
    "added": {
      "one": "{count} mot-clé ajouté.",
      "other": "{count} mots-clés ajoutés."
    },
    "deleteFailed": "Suppression impossible.",
    "manualTitle": "Mots-clés cibles de votre site",
    "stats": "{count} sur {max} · {pending} en attente de rédaction",
    "body": "Écrivez les expressions pour lesquelles votre site doit être trouvé sur Google (une par ligne). Auto Pilot rédige un article pour chaque expression avant les autres sujets et le relie aux pages pertinentes de votre site.",
    "placeholder": "Mot-clé 1\nMot-clé 2\nMot-clé 3",
    "aria": "Mots-clés cibles, une expression par ligne",
    "saving": "Enregistrement…",
    "addCount": {
      "one": "Ajouter {count} expression",
      "other": "Ajouter {count} expressions"
    },
    "add": "Ajouter",
    "written": "· rédigé",
    "queued": "· en file d'attente",
    "remove": "Supprimer « {keyword} »"
  },
  "difficulty": {
    "Low": "Facile",
    "Medium": "Moyenne",
    "High": "Difficile",
    "Unknown": "Inconnue"
  },
  "agent": {
    "status": {
      "idle": "En veille",
      "working": "Au travail",
      "generatingIdeas": "Trouve des idées",
      "writing": "Rédige un article",
      "waitingIdeas": "Attend des idées notées",
      "dailyLimit": "Limite quotidienne atteinte",
      "needsAnalysis": "Une analyse du site est d'abord nécessaire",
      "unknown": "Inconnu"
    },
    "features": {
      "research": "Recherche de concurrents et de mots-clés",
      "daily": "Nouvelles idées et nouveaux articles chaque jour",
      "autoPublish": "Publication automatique",
      "scheduling": "Planification intelligente",
      "wordpress": "Publication WordPress en un clic"
    },
    "pipeline": {
      "badge": "Comment fonctionne le pilote automatique",
      "intro": "Le pilote automatique enchaîne ces quatre étapes, sans aucune intervention de votre part.",
      "keywordsTitle": "Trouver les mots-clés",
      "keywordsDesc": "Analyse votre site et repère les mots-clés qui comptent",
      "ideasTitle": "Planifier les idées",
      "ideasDesc": "Transforme chaque opportunité en idée d'article",
      "writeTitle": "Rédiger les articles",
      "writeDesc": "Rédige des articles complets et optimisés pour le SEO",
      "publishTitle": "Publier",
      "publishDesc": "Publie les articles sur votre site WordPress"
    },
    "stats": {
      "keywords": "Mots-clés trouvés",
      "opportunities": "Opportunités trouvées",
      "written": "Articles rédigés",
      "published": "Articles publiés"
    },
    "locked": {
      "badge": "Fonction Pro",
      "title": "Avec Pro, votre SEO passe en pilote automatique",
      "body": "Surveille votre site 24 h/24, étudie concurrents et mots-clés, puis rédige et publie pour vous des articles optimisés pour le SEO.",
      "cta": "Passer à Pro"
    },
    "enableTitle": "Activer le pilote automatique",
    "enable": "Activer",
    "enabling": "Activation…",
    "onTitle": "Le pilote automatique est activé",
    "settings": "Réglages",
    "discovering": "Exploration…",
    "updatingKeywords": "Mise à jour des mots-clés",
    "researchingKeywords": "Analyse de votre site et recherche de mots-clés"
  },
  "settings": {
    "title": "Réglages du pilote automatique",
    "publishStatus": "Quand un article est prêt",
    "publishHint": "Les articles sont mis en ligne dès qu'ils sont rédigés.",
    "draftHint": "Les articles restent en brouillon jusqu'à ce que vous les relisiez et les publiiez.",
    "publishOptions": {
      "draft": "Enregistrer en brouillon",
      "publish": "Publier automatiquement"
    },
    "perCycle": "Articles par cycle",
    "perCycleHint": "Le nombre d'articles rédigés à chaque cycle.",
    "schedule": "Fréquence",
    "scheduleHint": "À quelle fréquence le pilote automatique doit-il tourner ?",
    "customInterval": "Tous les combien de jours",
    "customIntervalHint": "Par exemple, 5 signifie une fois tous les 5 jours.",
    "startTime": "Heure de début",
    "startTimeHint": "Le pilote automatique se met au travail à cette heure-là.",
    "sectionCount": "Longueur de l'article",
    "sectionCountHint": "Définit la structure générale de chaque article.",
    "sections": {
      "short": "6 à 8 sections (court)",
      "medium": "8 à 10 sections (moyen)",
      "long": "10 à 12 sections (long)"
    },
    "intervalOptions": {
      "d1": "Tous les jours",
      "d2": "Un jour sur deux",
      "d3": "Tous les 3 jours",
      "d7": "Une fois par semaine",
      "custom": "Personnalisé"
    },
    "interval": {
      "everyDay": "chaque jour",
      "everyOtherDay": "un jour sur deux",
      "everyWeek": "une fois par semaine",
      "everyNDays": "tous les {days} jours"
    },
    "preview": {
      "short": "Votre planning : {count} articles {interval}",
      "publish": "Le pilote automatique démarre à {time} et, {interval}, rédige {count} articles qu'il publie automatiquement.",
      "draft": "Le pilote automatique démarre à {time} et, {interval}, rédige {count} articles qu'il enregistre en brouillon pour que vous les relisiez.",
      "publishWithImages": "Le pilote automatique démarre à {time} et, {interval}, rédige {count} articles de {images} images chacun, qu'il publie automatiquement.",
      "draftWithImages": "Le pilote automatique démarre à {time} et, {interval}, rédige {count} articles de {images} images chacun, qu'il enregistre en brouillon pour que vous les relisiez."
    },
    "articleModel": "Modèle de rédaction",
    "imagesTitle": "Images de vos articles",
    "imageModel": "Modèle d'image",
    "imagesPerArticle": "Images par article",
    "perImage": "par image",
    "perArticle": "par article",
    "credits": "{count} crédits",
    "recommended": "Recommandé",
    "decrease": "Diminuer",
    "increase": "Augmenter",
    "advanced": "Avancé",
    "advancedHint": "Vos propres consignes pour les articles et les images (facultatif)",
    "articlePrompt": "Consignes pour l'article",
    "articlePromptHint": "Laissez vide pour une rédaction classique.",
    "articlePromptPlaceholder": "ex. Un ton chaleureux et décontracté, pour les débutants",
    "imagePrompt": "Consignes pour l'image à la une",
    "imagePromptHint": "Laissez vide et la consigne sera créée à partir de l'article.",
    "imagePromptPlaceholder": "ex. Couleurs chaudes, aucun texte sur l'image",
    "summary": "En bref",
    "save": "Enregistrer les réglages",
    "approveTopicsAria": "Valider les sujets avant la rédaction des articles",
    "approveTopics": "Me laisser valider les sujets avant leur rédaction",
    "approveTopicsOn": "Les nouveaux sujets attendent votre validation dans « Opportunités de contenu » ; seuls les sujets activés sont rédigés.",
    "approveTopicsOff": "Auto Pilot choisit le meilleur sujet et le rédige tout seul.",
    "productReference": "Utiliser la vraie photo du produit",
    "productReferenceHint": "Si l'article porte sur un produit de votre boutique, sa vraie photo sert de référence d'image pour que la forme, la couleur et l'emballage correspondent à l'original (offres payantes uniquement).",
    "noImagesHint": "Les articles sont créés et publiés sans images ; ajoutez vous-même des images sur votre site."
  },
  "wp": {
    "title": "Connexion WordPress",
    "subtitle": "Publiez vos articles directement sur votre site WordPress",
    "status": {
      "connected": "Connecté",
      "pending": "Configuration en attente",
      "disconnected": "Non connecté"
    },
    "health": {
      "healthy": "Opérationnel",
      "unhealthy": "Erreur",
      "unreachable": "Injoignable"
    },
    "verified": "Référencée sur WordPress.org",
    "shownOnce": "Affiché une seule fois",
    "copy": "Copier {label}",
    "downloadLatest": "Télécharger la dernière version de l'extension",
    "plugin": "Extension WordPress",
    "pluginBody": "Installez l'extension sur votre site. Une fois connectée, vos articles sont rédigés et publiés pour vous.",
    "download": "Télécharger l'extension",
    "credentials": {
      "title": "Vos identifiants de connexion",
      "body": "Collez ces trois valeurs dans les réglages de l'extension sur votre site : c'est tout ce qu'il faut pour publier automatiquement.",
      "warning": "Une fois cette fenêtre fermée, le Client Secret ne sera plus affiché. Si vous le perdez, utilisez « Reconnecter » pour obtenir de nouveaux identifiants.",
      "done": "Je les ai enregistrés"
    },
    "checking": "Vérification de la connexion…",
    "empty": "Aucun site WordPress connecté pour l'instant",
    "emptyBody": "La connexion vous fournit un Client ID et un Client Secret à saisir dans l'extension WordPress de votre site.",
    "connect": "Connecter WordPress",
    "waiting": "En attente de la connexion de l'extension WordPress",
    "waitingBody": "Saisissez votre Client ID, votre API Key et votre Client Secret dans les réglages de l'extension pour terminer. Identifiants perdus ? Cliquez sur « Reconnecter » pour en obtenir de nouveaux.",
    "check": "Vérifier la connexion",
    "newCredentials": "Générer de nouveaux identifiants",
    "siteUrl": "URL du site",
    "versions": "Version de WordPress / de l'extension",
    "pluginVersion": "extension {version}",
    "healthTitle": "État",
    "lastCheck": "Dernière vérification",
    "test": "Tester la connexion",
    "reconnect": "Reconnecter",
    "disconnect": "Déconnecter",
    "disconnected": "WordPress déconnecté",
    "testOk": "Tout fonctionne : votre site WordPress est joignable.",
    "testBad": "Votre site WordPress n'a pas répondu comme prévu.",
    "confirmReconnectTitle": "Générer de nouveaux identifiants ?",
    "confirmReconnectBody": "Vos identifiants actuels ne fonctionneront plus et vous devrez saisir les nouveaux dans l'extension WordPress.",
    "confirmDisconnectTitle": "Déconnecter WordPress ?",
    "confirmDisconnectBody": "Vos articles ne seront plus publiés automatiquement sur ce site. Pour vous reconnecter, il faudra refaire la configuration.",
    "errors": {
      "load": "Impossible de vérifier votre connexion WordPress.",
      "loadNetwork": "Problème de connexion lors de la vérification de WordPress.",
      "connect": "Impossible de se connecter à WordPress.",
      "reconnect": "La reconnexion a échoué.",
      "disconnect": "Impossible de se déconnecter.",
      "testNetwork": "Problème de connexion pendant le test."
    }
  },
  "mixin": {
    "title": "Connexion Mixin",
    "subtitle": "Publiez vos articles directement sur votre boutique Mixin",
    "connected": "Mixin connecté",
    "disconnected": "Mixin déconnecté",
    "testOk": "Tout fonctionne : Mixin est joignable.",
    "testBad": "Mixin n'a pas répondu comme prévu.",
    "changeIntro": "Saisissez un nouveau jeton. Nous le testons avant de l'enregistrer : votre jeton actuel reste actif si le test échoue.",
    "connectIntro": "Saisissez votre jeton Mixin. Nous testons la connexion à votre boutique avant d'enregistrer et vous prévenons en cas de problème.",
    "siteUrl": "URL de la boutique",
    "currentToken": "Jeton actuel",
    "token": "Jeton Mixin",
    "tokenShort": "Jeton",
    "newToken": "Nouveau jeton",
    "tokenPlaceholder": "Collez votre jeton ici",
    "newTokenPlaceholder": "Collez votre nouveau jeton ici",
    "hideToken": "Masquer le jeton",
    "showToken": "Afficher le jeton",
    "testing": "Test de la connexion…",
    "testAndConnect": "Tester et connecter",
    "changeToken": "Changer de jeton",
    "confirmTitle": "Déconnecter Mixin ?",
    "confirmBody": "Vos articles ne seront plus publiés automatiquement sur Mixin. Pour vous reconnecter, il faudra saisir à nouveau votre jeton.",
    "errors": {
      "load": "Impossible de vérifier votre connexion Mixin.",
      "loadNetwork": "Problème de connexion lors de la vérification de Mixin.",
      "tokenShort": "Veuillez coller le jeton complet.",
      "connect": "Impossible de se connecter à Mixin. Vérifiez l'URL de la boutique et le jeton."
    }
  },
  "kwAnalysis": {
    "title": "Recherche de mot-clé",
    "steps": {
      "pending": "Demande reçue",
      "processing": "Récupération des données Google Trends",
      "selecting": "L'IA choisit le meilleur mot-clé",
      "done": "Préparation de vos résultats"
    },
    "progress": "Analyse des mots-clés ({done}/{total} vérifiés)",
    "starting": "Démarrage…",
    "note": "À noter : Google Trends limite les requêtes, chaque mot-clé peut donc prendre jusqu'à une minute.",
    "processing": "En cours…",
    "completed": "Terminé",
    "failed": "L'analyse des mots-clés a échoué",
    "finalBadge": "Votre mot-clé",
    "suggestedTitle": "Titre suggéré",
    "checked": "Mots-clés vérifiés ({count})",
    "finalSelection": "Retenu",
    "fetched": "Données reçues",
    "fetchError": "Données indisponibles",
    "topQueries": "Principales recherches associées",
    "risingQueries": "Recherches en hausse",
    "noData": "Aucune donnée",
    "breakout": "Forte hausse",
    "backToAnalysis": "Retour à l'analyse du site",
    "errors": {
      "status": "Impossible d'obtenir le statut de l'analyse.",
      "start": "Impossible de lancer l'analyse des mots-clés.",
      "site": "Impossible de charger les informations du site."
    }
  },
  "shopify": {
    "title": "Connexion Shopify",
    "subtitle": "Publiez articles de blog et corrections SEO produits directement sur votre boutique Shopify",
    "connected": "Connecté",
    "loadFailed": "Impossible de charger la connexion Shopify.",
    "connectedBanner": "Votre boutique Shopify est connectée. Vérifiez le blog et l'auteur ci-dessous pour terminer.",
    "invalidShop": "Saisissez l'adresse de votre boutique, par ex. votre-boutique.myshopify.com.",
    "installFailed": "Impossible de lancer la connexion Shopify. Veuillez réessayer.",
    "testOk": "Tout va bien — votre boutique est joignable.",
    "testBad": "Shopify n'a pas répondu comme prévu.",
    "disconnected": "Boutique Shopify déconnectée.",
    "disconnectFailed": "Impossible de déconnecter la boutique.",
    "store": "Boutique",
    "storefront": "Vitrine",
    "connectedHelp": "Les articles sont publiés sur le blog de votre boutique, et les corrections produits validées mettent à jour vos produits Shopify. Vos produits se synchronisent automatiquement chaque nuit.",
    "confirmTitle": "Déconnecter Shopify ?",
    "confirmBody": "L'app sera retirée de votre boutique. Les articles déjà publiés restent sur votre blog.",
    "disconnecting": "Déconnexion…",
    "disconnect": "Déconnecter",
    "cancel": "Annuler",
    "test": "Tester la connexion",
    "redirecting": "Ouverture de Shopify…",
    "connect": "Connecter Shopify",
    "own": {
      "intro": "Sevof publie via une petite app privée que vous créez dans votre compte Shopify. Vous seul la contrôlez et pouvez la retirer à tout moment.",
      "accessLabel": "Que doit gérer Sevof ?",
      "access": {
        "full": "Blog et produits",
        "blog": "Blog uniquement"
      },
      "accessHint": {
        "full": "Les articles, plus le SEO des produits et des collections.",
        "blog": "Les articles uniquement. Les images des articles sont chargées depuis les serveurs de Sevof."
      },
      "step1Title": "Créez l'app",
      "step1Body": "Ouvrez le Dev Dashboard de Shopify (dans l'admin Shopify : Paramètres → Apps → Build apps in Dev Dashboard), saisissez un nom comme « Sevof » et cliquez sur Create app.",
      "step2Title": "Collez ces réglages",
      "step2Body": "Décochez « Embed app in Shopify admin », collez les trois valeurs dans les champs correspondants, puis cliquez sur Release.",
      "appUrl": "URL de l'app",
      "scopes": "Scopes",
      "redirectUrl": "URL de redirection",
      "step3Title": "Connectez-la à Sevof",
      "step3Body": "Ouvrez l'onglet Settings de l'app dans Shopify et copiez le Client ID et le Secret.",
      "shopLabel": "Adresse de l'admin Shopify",
      "shopHint": "Copiez-la depuis votre navigateur quand l'admin Shopify est ouvert. votre-boutique.myshopify.com fonctionne aussi.",
      "secretHint": "Commence par shpss_. Nous le stockons chiffré.",
      "clientIdInvalid": "Copiez le Client ID depuis l'onglet Settings de l'app.",
      "secretInvalid": "Le Secret commence par shpss_. Copiez-le depuis l'onglet Settings de l'app.",
      "showSecret": "Afficher le secret",
      "hideSecret": "Masquer le secret",
      "after": "Shopify vous demandera d'installer l'app. Vous reviendrez ensuite ici pour choisir votre blog.",
      "edit": "Modifier les infos de l'app"
    },
    "failure": {
      "signature": "Le Client Secret ne correspond pas à cette app. Copiez-le à nouveau depuis l'onglet Settings de l'app.",
      "expired": "L'autorisation a expiré ou ne correspond pas à votre boutique. Veuillez vous reconnecter.",
      "scope": "Il manque le scope write_content à l'app. Ajoutez-lui les scopes ci-dessous, publiez une nouvelle version et reconnectez-vous.",
      "token": "Shopify n'a pas accepté les infos de l'app. Vérifiez le Client ID et le Secret, puis réessayez.",
      "failed": "Impossible de connecter la boutique. Veuillez réessayer."
    },
    "blogOnly": {
      "title": "Le SEO des produits et collections est désactivé : votre app n'a accès qu'au blog",
      "body": "Pour l'activer, ajoutez ces scopes à votre app dans Shopify, publiez une nouvelle version, puis approuvez-la à nouveau.",
      "action": "Approuver l'accès aux produits"
    },
    "settings": {
      "title": "Réglages de publication",
      "blog": "Blog",
      "chooseBlog": "Choisissez un blog",
      "author": "Nom de l'auteur",
      "hint": "Utilisé pour les nouveaux articles. Si vous modifiez l'auteur ou les tags dans Shopify, vos changements sont conservés.",
      "autoPublish": "Publier automatiquement les articles terminés",
      "autoPublishHint": "Chaque article terminé est mis en ligne sur votre blog, y compris ceux du pilote automatique. Si l'option est désactivée, le pilote automatique enregistre des brouillons et vous publiez le reste vous-même.",
      "save": "Enregistrer",
      "saved": "Réglages Shopify enregistrés.",
      "blogsFailed": "Impossible de charger vos blogs.",
      "saveFailed": "Impossible d'enregistrer les réglages. Veuillez réessayer."
    }
  }
};

export default dashboard;
