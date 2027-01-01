import type en from "../en/home";
import { plural } from "../../plural";

const home: typeof en = {
  "nav": {
    "label": "Sections",
    "how": "Fonctionnement",
    "features": "Fonctions",
    "worksWith": "Compatible avec",
    "pricing": "Tarifs",
    "questions": "Questions",
    "open": "Ouvrir le menu",
    "close": "Fermer le menu",
    "skip": "Aller au contenu"
  },
  "footer": {
    "label": "Pied de page",
    "product": "Produit",
    "start": "Commencer",
    "soon": "Bientôt",
    "plugin": "Extension WordPress",
    "check": "Analyser votre site gratuitement",
    "privacy": "Politique de confidentialité"
  },
  "cta": {
    "start": "Essai gratuit",
    "logIn": "Connexion"
  },
  "form": {
    "label": "Adresse de votre site",
    "placeholder": "votresite.fr"
  },
  "hero": {
    "title": "Un article par jour, {figure} publié pour vous",
    "body": "Sevof étudie votre site, repère ce que vos clients recherchent, puis rédige la réponse et la publie chez vous.",
    "note": "La première analyse de votre site est gratuite"
  },
  "window": {
    "a1": "Garder son pain au levain frais une semaine",
    "a2": "Seigle ou blé : quel pain vous convient",
    "a3": "Votre premier levain, jour après jour",
    "a4": "Pourquoi le pain rassit, et comment le ralentir",
    "a5": "Pain pour un événement : quelle quantité",
    "live": "Publié",
    "writing": "En rédaction",
    "planned": "Prévu",
    "caption": "L’écran de pilote automatique de Sevof pour le site d’une boulangerie fictive, avec cinq articles pour la semaine",
    "note": "Données d’exemple. Bramble & Rye est une boulangerie fictive."
  },
  "statement": {
    "text": "Vous connaissez vos clients et votre métier. {quiet}",
    "quiet": "Sevof se charge de ce qu’il faut faire chaque jour, sans exception."
  },
  "loop": {
    "title": "Quatre étapes, en boucle",
    "find": {
      "title": "Trouve ce que l’on demande",
      "body": "Sevof lit vos pages pour comprendre ce que vous vendez, puis cherche les requêtes auxquelles vous pourriez répondre et ne répondez pas encore."
    },
    "write": {
      "title": "Rédige la réponse",
      "body": "Un article complet avec titres, images, description pour Google et liens vers vos autres pages, dans la langue de votre site."
    },
    "publish": {
      "title": "Le met en ligne chez vous",
      "body": "Directement sur WordPress ou Shopify, à l’heure de votre choix. Ou en brouillon, si vous préférez le lire d’abord."
    },
    "refresh": {
      "title": "Y revient pour l’améliorer",
      "body": "Une fois Google Search Console connectée, Sevof suit chaque article et met à jour ceux qui commencent à reculer."
    }
  },
  "features": {
    "title": "Et il s’occupe du reste",
    "doctor": {
      "title": "SEO Doctor",
      "body": "Analyse gratuitement tout votre site et liste ce qui le freine. Avec un forfait, Sevof corrige ce qui peut l’être.",
      "one": "12 pages sans description",
      "two": "Images sans texte alternatif",
      "three": "Deux pages avec le même titre",
      "four": "Page d’accueil lente",
      "fixed": "Corrigé",
      "fixing": "En cours",
      "open": "À vous de jouer"
    },
    "products": {
      "title": "Pages produits et catégories",
      "body": "Repère les manques dans les pages de votre boutique et rédige ce qu’il faut. Vous vérifiez, puis publiez en un clic.",
      "before": "Avant",
      "after": "Après",
      "beforeTitle": "Pain de seigle 800 g",
      "beforeBody": "Aucune description",
      "afterTitle": "Pain de seigle noir, 800 g, cuit chaque jour",
      "afterBody": "Un pain dense et légèrement acidulé, au seigle complet. Se garde cinq jours et se tranche finement pour les tartines."
    },
    "past": {
      "title": "Vos articles existants",
      "body": "Vos anciens billets peuvent aussi être remis à jour : nouvelles questions, meilleurs liens entre pages, texte toujours exact.",
      "article": "Comment conserver le pain",
      "clicks": "Clics depuis Google, exemple",
      "marker": "Mis à jour ici"
    },
    "chat": {
      "title": "Modifiez en demandant",
      "body": "Chaque article a sa discussion. Dites ce qui doit changer et Sevof réécrit le passage.",
      "ask": "Rends le deuxième paragraphe plus court et plus chaleureux",
      "reply": "C’est fait. Voici la nouvelle version :",
      "edit": "Vous avez oublié de le nourrir ? Rien de grave. Mélangez, nourrissez-le et laissez-le une nuit au chaud."
    }
  },
  "works": {
    "title": "Votre site reste le vôtre",
    "body": "Rien à déplacer, rien à refaire. Sevof se connecte à vos outils actuels et peut analyser n’importe quel site.",
    "wordpress": "Publie articles et textes produits via l’extension Sevof Connector. WooCommerce compris.",
    "shopify": "Publie sur votre blog et vos fiches produits via une application privée que vous créez et contrôlez.",
    "google": "Affiche clics et positions par article et indique à Sevof lesquels mettre à jour.",
    "soon": "Bientôt disponibles. En attendant, copiez vos articles en Markdown."
  },
  "pricing": {
    "title": "Une seule offre payante",
    "body": "Payez une fois pour la durée voulue. Rien ne se renouvelle tout seul.",
    "period": "Nombre de mois",
    "months": plural({"one":"{count} mois","other":"{count} mois"}),
    "perMonth": "par mois",
    "total": "{amount} en une fois, pour {months}",
    "articles": plural({"one":"{count} article","other":"{count} articles, un par jour"}),
    "freeArticles": plural({"one":"{count} article pour essayer","other":"{count} articles pour essayer"}),
    "sites": plural({"one":"{count} site web","other":"{count} sites web"}),
    "freeScan": "Analyse complète avec SEO Doctor",
    "autopilot": "Pilote automatique : rédige et publie à l’heure prévue",
    "refresh": "Met à jour les anciens articles avec les données Search Console",
    "shop": "Pages produits et catégories pour les boutiques",
    "freeName": "Gratuit",
    "freeBody": "Voyez ce que Sevof fait de votre site avant de payer quoi que ce soit",
    "freeCta": "Essayer sur votre site",
    "proCta": "Passer en pilote automatique",
    "failed": "Les tarifs n’ont pas pu être chargés. Vous les trouverez aussi dans votre compte."
  },
  "faq": {
    "title": "Questions légitimes",
    "review": {
      "q": "Puis-je lire un article avant sa mise en ligne ?",
      "a": "Oui. Réglez le pilote automatique sur brouillon : rien n’apparaît sans votre accord. Vous pourrez passer à la publication automatique plus tard."
    },
    "language": {
      "q": "Dans quelle langue écrit-il ?",
      "a": "Dans celle de votre site, détectée lors de la première analyse. Le tableau de bord existe en huit langues."
    },
    "ranking": {
      "q": "Serai-je premier sur Google ?",
      "a": "Personne ne peut le promettre, et nous ne le faisons pas. Vous obtenez un site qui répond à plus de recherches, tenu à jour, et les chiffres pour juger."
    },
    "billing": {
      "q": "Est-ce un abonnement ?",
      "a": "Non. Vous achetez 1, 6 ou 12 mois, payés une fois par carte via Stripe. À la fin, rien n’est débité sauf nouvel achat."
    },
    "access": {
      "q": "À quoi Sevof a-t-il accès sur mon site ?",
      "a": "Seulement à ce qu’exige la publication. L’extension WordPress atteint la partie publication ; l’application Shopify demande les droits blog, produits et fichiers. Les connexions sont chiffrées."
    },
    "own": {
      "q": "Que deviennent les articles si j’arrête ?",
      "a": "Ils restent en place. Les articles publiés vivent sur votre site, pas sur le nôtre."
    }
  },
  "begin": {
    "title": "Votre premier jour avec Sevof",
    "body": "Commencer est gratuit. Voici ce qui se passe ensuite.",
    "address": {
      "title": "Vous donnez une adresse",
      "body": "Créez un compte et saisissez votre site. Rien à installer pour l’instant, aucune carte à fournir."
    },
    "read": {
      "title": "Sevof lit votre site",
      "body": "Sevof parcourt vos pages, puis vous montre ce qu’il a compris : le sujet de votre site et sa langue."
    },
    "ideas": {
      "title": "Vous recevez des idées",
      "body": "Une liste d’articles pour votre site, tirée de ce que les gens recherchent. Faites-en écrire un et jugez par vous-même."
    },
    "decide": {
      "title": "Vous décidez jusqu’où aller",
      "body": "Connectez WordPress ou Shopify pour publier. Avec la formule, le pilote automatique enregistre des brouillons à relire ou publie selon votre calendrier."
    }
  },
  "signIn": {
    "pending": "Nous commencerons par {domain}"
  }
};

export default home;
