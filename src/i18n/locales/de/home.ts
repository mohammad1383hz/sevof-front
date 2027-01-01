import type en from "../en/home";
import { plural } from "../../plural";

const home: typeof en = {
  "nav": {
    "label": "Abschnitte",
    "how": "So funktioniert’s",
    "features": "Funktionen",
    "worksWith": "Kompatibel mit",
    "pricing": "Preise",
    "questions": "Fragen",
    "open": "Menü öffnen",
    "close": "Menü schließen",
    "skip": "Zum Inhalt springen"
  },
  "footer": {
    "label": "Fußzeile",
    "product": "Produkt",
    "start": "Loslegen",
    "soon": "Bald",
    "plugin": "WordPress-Plugin",
    "check": "Website gratis prüfen",
    "privacy": "Datenschutzerklärung"
  },
  "cta": {
    "start": "Gratis starten",
    "logIn": "Anmelden"
  },
  "form": {
    "label": "Adresse Ihrer Website",
    "placeholder": "ihre-website.de"
  },
  "hero": {
    "title": "Jeden Tag ein Artikel, {figure} für Sie veröffentlicht",
    "body": "Sevof analysiert Ihre Website, findet heraus, wonach Ihre Kundschaft sucht, schreibt die Antwort und veröffentlicht sie auf Ihrer Website.",
    "note": "Die erste Analyse Ihrer Website ist kostenlos"
  },
  "window": {
    "a1": "So bleibt Sauerteigbrot eine Woche frisch",
    "a2": "Roggen oder Weizen: welches Brot passt zu Ihnen",
    "a3": "Ihr erster Sauerteig, Tag für Tag",
    "a4": "Warum Brot altbacken wird und was dagegen hilft",
    "a5": "Brot für eine Feier: wie viel bestellen",
    "live": "Veröffentlicht",
    "writing": "Wird geschrieben",
    "planned": "Geplant",
    "caption": "Autopilot-Ansicht von Sevof für die Beispiel-Website einer Bäckerei mit fünf Artikeln für die Woche",
    "note": "Beispieldaten. Bramble & Rye ist eine erfundene Bäckerei."
  },
  "statement": {
    "text": "Sie kennen Ihre Kundschaft und Ihr Handwerk. {quiet}",
    "quiet": "Sevof übernimmt den Teil, der jeden einzelnen Tag anfällt."
  },
  "loop": {
    "title": "Vier Schritte, immer wieder",
    "find": {
      "title": "Findet, was Menschen fragen",
      "body": "Sevof liest Ihre Seiten, versteht Ihr Angebot und sucht nach Suchanfragen, die Sie beantworten könnten, es aber noch nicht tun."
    },
    "write": {
      "title": "Schreibt die Antwort",
      "body": "Ein vollständiger Artikel mit Überschriften, Bildern, Beschreibung für Google und Links zu Ihren anderen Seiten, in der Sprache Ihrer Website."
    },
    "publish": {
      "title": "Stellt ihn auf Ihre Website",
      "body": "Direkt auf WordPress oder Shopify, zur Uhrzeit Ihrer Wahl. Oder als Entwurf, wenn Sie ihn zuerst lesen möchten."
    },
    "refresh": {
      "title": "Kehrt zurück und verbessert ihn",
      "body": "Mit verbundener Google Search Console beobachtet Sevof jeden Artikel und überarbeitet die, die nachlassen."
    }
  },
  "features": {
    "title": "Und kümmert sich um den Rest",
    "doctor": {
      "title": "SEO-Doktor",
      "body": "Prüft Ihre gesamte Website kostenlos und zeigt, was sie bremst. Mit einem Tarif behebt Sevof, was sich beheben lässt.",
      "one": "12 Seiten ohne Beschreibung",
      "two": "Bilder ohne Alternativtext",
      "three": "Zwei Seiten mit demselben Titel",
      "four": "Langsame Startseite",
      "fixed": "Behoben",
      "fixing": "Wird behoben",
      "open": "Ihre Aufgabe"
    },
    "products": {
      "title": "Produkt- und Kategorieseiten",
      "body": "Findet die Lücken auf den Seiten Ihres Shops und schreibt, was fehlt. Sie prüfen und veröffentlichen mit einem Klick.",
      "before": "Vorher",
      "after": "Nachher",
      "beforeTitle": "Roggenbrot 800 g",
      "beforeBody": "Keine Beschreibung",
      "afterTitle": "Dunkles Roggenbrot, 800 g, täglich gebacken",
      "afterBody": "Ein kräftiges, leicht säuerliches Brot aus Roggenvollkorn. Bleibt fünf Tage frisch und lässt sich dünn schneiden."
    },
    "past": {
      "title": "Artikel, die Sie schon haben",
      "body": "Auch ältere Beiträge lassen sich auffrischen: neue Fragen beantwortet, bessere interne Links, Texte, die noch stimmen.",
      "article": "Brot richtig lagern",
      "clicks": "Klicks von Google, Beispiel",
      "marker": "Hier aufgefrischt"
    },
    "chat": {
      "title": "Ändern, indem Sie fragen",
      "body": "Zu jedem Artikel gehört ein Chat. Sagen Sie, was anders sein soll, und Sevof schreibt die Stelle um.",
      "ask": "Mach den zweiten Absatz kürzer und freundlicher",
      "reply": "Erledigt. Hier ist die neue Fassung:",
      "edit": "Füttern vergessen? Nicht schlimm. Umrühren, einmal füttern und warm über Nacht stehen lassen."
    }
  },
  "works": {
    "title": "Ihre Website bleibt Ihre",
    "body": "Kein Umzug, kein Neubau. Sevof verbindet sich mit dem, was Sie schon nutzen, und kann jede Website analysieren.",
    "wordpress": "Veröffentlicht Beiträge und Produkttexte über das Plugin Sevof Connector. WooCommerce inklusive.",
    "shopify": "Veröffentlicht in Ihrem Blog und auf Produktseiten über eine private App, die Sie selbst anlegen und kontrollieren.",
    "google": "Zeigt Klicks und Positionen je Artikel und sagt Sevof, welche aufgefrischt werden sollten.",
    "soon": "Kommen als Nächstes. Bis dahin können Sie jeden Artikel als Markdown kopieren."
  },
  "pricing": {
    "title": "Ein bezahlter Plan",
    "body": "Einmal zahlen für die Monate, die Sie möchten. Nichts verlängert sich von selbst.",
    "period": "Wie viele Monate",
    "months": plural({"one":"{count} Monat","other":"{count} Monate"}),
    "perMonth": "pro Monat",
    "total": "{amount} einmalig, für {months}",
    "articles": plural({"one":"{count} Artikel","other":"{count} Artikel, einer pro Tag"}),
    "freeArticles": plural({"one":"{count} Artikel zum Testen","other":"{count} Artikel zum Testen"}),
    "sites": plural({"one":"{count} Website","other":"{count} Websites"}),
    "freeScan": "Vollständiger Scan mit dem SEO-Doktor",
    "autopilot": "Autopilot: schreibt und veröffentlicht nach Plan",
    "refresh": "Frischt ältere Artikel mit Search-Console-Daten auf",
    "shop": "Produkt- und Kategorieseiten für Shops",
    "freeName": "Kostenlos",
    "freeBody": "Sehen Sie, was Sevof aus Ihrer Website macht, bevor Sie etwas bezahlen",
    "freeCta": "Auf Ihrer Website testen",
    "proCta": "Autopilot einschalten",
    "failed": "Die Preise konnten nicht geladen werden. Sie finden sie auch in Ihrem Konto."
  },
  "faq": {
    "title": "Berechtigte Fragen",
    "review": {
      "q": "Kann ich einen Artikel lesen, bevor er online geht?",
      "a": "Ja. Stellen Sie den Autopiloten auf Entwürfe, dann erscheint nichts ohne Ihre Freigabe. Automatisch veröffentlichen können Sie später einschalten."
    },
    "language": {
      "q": "In welcher Sprache schreibt Sevof?",
      "a": "In der Sprache Ihrer Website. Sevof erkennt sie bei der ersten Analyse. Das Dashboard gibt es in acht Sprachen."
    },
    "ranking": {
      "q": "Komme ich bei Google auf Platz eins?",
      "a": "Das kann niemand versprechen, und wir tun es nicht. Sie bekommen eine Website, die mehr Suchanfragen beantwortet, aktuell bleibt, und die Zahlen dazu."
    },
    "billing": {
      "q": "Ist das ein Abo?",
      "a": "Nein. Sie kaufen 1, 6 oder 12 Monate und zahlen einmal per Karte über Stripe. Danach wird nichts abgebucht, solange Sie nicht erneut kaufen."
    },
    "access": {
      "q": "Worauf hat Sevof auf meiner Website Zugriff?",
      "a": "Nur was zum Veröffentlichen nötig ist. Das WordPress-Plugin erreicht den Veröffentlichungsbereich; die Shopify-App fragt Rechte für Blog, Produkte und Dateien an. Verbindungen sind verschlüsselt."
    },
    "own": {
      "q": "Was passiert mit den Artikeln, wenn ich aufhöre?",
      "a": "Sie bleiben, wo sie sind. Veröffentlichte Artikel liegen auf Ihrer eigenen Website, nicht auf unserer."
    }
  },
  "begin": {
    "title": "Ihr erster Tag mit Sevof",
    "body": "Der Anfang ist kostenlos. So geht es danach weiter.",
    "address": {
      "title": "Sie geben eine Adresse ein",
      "body": "Konto erstellen, Website eintippen. Sie müssen noch nichts installieren und keine Karte angeben."
    },
    "read": {
      "title": "Sevof liest Ihre Website",
      "body": "Sevof geht Ihre Seiten durch und zeigt Ihnen, was es verstanden hat: worum es auf Ihrer Website geht und in welcher Sprache sie ist."
    },
    "ideas": {
      "title": "Sie bekommen Ideen",
      "body": "Eine Liste mit Artikeln für Ihre Website, ausgehend von dem, was Menschen suchen. Lassen Sie einen schreiben und lesen Sie selbst."
    },
    "decide": {
      "title": "Sie entscheiden, wie weit es geht",
      "body": "Verbinden Sie WordPress oder Shopify, um zu veröffentlichen. Mit dem Tarif speichert der Autopilot Entwürfe für Sie oder veröffentlicht nach Zeitplan."
    }
  },
  "signIn": {
    "pending": "Wir beginnen mit {domain}"
  }
};

export default home;
