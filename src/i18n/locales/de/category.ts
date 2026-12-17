import type en from "../en/category";

const category: typeof en = {
  "field": {
    "intro": "Kurzer Text oben auf der Seite",
    "description": "Vollständiger SEO-Text (unter den Produkten)",
    "faq": "FAQ",
    "seo_title": "SEO-Titel",
    "meta_description": "Meta-Beschreibung",
    "focus_keyword": "Fokus-Keyword"
  },
  "hint": {
    "intro": "Ein oder zwei Sätze oben auf der Seite, über der Produktliste.",
    "description": "Der Haupt-SEO-Text. Er erscheint unter der Produktliste, damit Käufer zuerst die Produkte sehen.",
    "faq": "Wird als Akkordeon unten auf der Seite angezeigt und für Google mit FAQPage-Schema ausgezeichnet."
  },
  "status": {
    "pending": "In der Warteschlange",
    "analyzing": "Wird geschrieben",
    "ready": "Bereit zur Prüfung",
    "approved": "Wird gesendet",
    "published": "Auf Ihrer Website veröffentlicht",
    "failed": "Fehler"
  },
  "filter": {
    "all": "Alle",
    "no_text": "Ohne Text",
    "has_text": "Mit Text",
    "optimized": "Geschrieben"
  },
  "sort": {
    "items": "Meiste Produkte",
    "impressions": "Meiste Google-Impressionen",
    "name": "Name (A–Z)"
  },
  "msg": {
    "loadFailed": "Die Kategorieliste konnte nicht geladen werden.",
    "syncFailed": "Die Liste konnte nicht aktualisiert werden.",
    "syncStarted": "Aktualisierung der Liste gestartet.",
    "queriesFailed": "Die Suchanfragen dieser Seite konnten nicht geladen werden.",
    "startFailed": "Das Schreiben konnte nicht gestartet werden.",
    "started": "Schreiben gestartet.",
    "readFailed": "Das Ergebnis konnte nicht geladen werden.",
    "saveFailed": "Ihre Änderungen konnten nicht gespeichert werden.",
    "pickOne": "Wählen Sie mindestens einen Eintrag aus.",
    "sendFailed": "Konnte nicht an Ihre Website gesendet werden.",
    "sending": "Wird an Ihre Website gesendet."
  },
  "page": {
    "title": "SEO für Kategorien und Marken",
    "intro": "Für jede Kategorie-, Kollektions- oder Markenseite schreibt Sevof SEO-Text, einen Google-Titel und eine Meta-Beschreibung sowie FAQs – auf Basis der enthaltenen Produkte und der Suchanfragen, für die Google die Seite bereits anzeigt. Nichts geht ohne Ihre Freigabe live.",
    "freeTrial": "Im kostenlosen Tarif können Sie das bei {count} Kategorien ausprobieren",
    "freeLeft": " (noch {count})",
    "list": "Kategorien",
    "reading": "Wird von Ihrer Website gelesen…",
    "lastSynced": "Liste zuletzt aktualisiert: {date}",
    "neverSynced": "Die Liste wurde noch nicht von Ihrer Website gelesen",
    "syncButton": "Liste von der Website aktualisieren",
    "search": "Kategorien durchsuchen…",
    "noGsc": "Die Search Console ist für diese Website nicht verbunden, daher wird der Text ohne echte Google-Suchanfragen geschrieben. Verbinden Sie die Search Console, um genau die Phrasen abzudecken, für die Ihre Website angezeigt wird.",
    "loading": "Wird geladen…",
    "empty": "Keine Kategorien gefunden. Klicken Sie auf „Liste von der Website aktualisieren“.",
    "written": "Geschrieben",
    "inProgress": "In Arbeit",
    "products": {
      "one": "{count} Produkt",
      "other": "{count} Produkte"
    },
    "noText": "Kein Text",
    "words": {
      "one": "{count} Wort Text",
      "other": "{count} Wörter Text"
    },
    "noSeoTitle": "Kein SEO-Titel",
    "noMeta": "Keine Meta-Beschreibung",
    "impressions": {
      "one": "{count} Impression",
      "other": "{count} Impressionen"
    },
    "position": " · Position {count}",
    "googleSearches": "Google-Suchanfragen",
    "prev": "Zurück",
    "pageOf": "Seite {page} von {last}",
    "next": "Weiter",
    "promptPlaceholder": "Eigene Anweisungen für „{name}“ (optional): Ton, Punkte, die rein sollen, Dinge, die vermieden werden sollen…",
    "selected": {
      "one": "{count} Kategorie ausgewählt",
      "other": "{count} Kategorien ausgewählt"
    },
    "tooMany": " – mehr als im kostenlosen Tarif erlaubt",
    "pickQueries": "Ziel-Suchanfragen wählen",
    "write": "SEO-Text schreiben",
    "results": "Ergebnisse",
    "refresh": "Aktualisieren",
    "noResults": "Noch nichts geschrieben. Wählen Sie oben einige Kategorien aus.",
    "missing": "Dieser Seite fehlte: {fields}",
    "retry": "Erneut versuchen",
    "view": "Text ansehen",
    "review": "Prüfen und freigeben"
  },
  "queries": {
    "title": "Google-Suchanfragen für „{name}“",
    "intro": "Das sind die Phrasen, für die Google diese Seite angezeigt hat. Jede angehakte Phrase wird im Text abgedeckt. Haken Sie keine Phrasen an, die mit einer anderen Seite Ihrer Website konkurrieren (Kannibalisierung).",
    "none": "Für diese Seite gibt es keine Search-Console-Daten (oder die Search Console ist nicht verbunden). Der Text basiert auf dem Kategorienamen, den Unterkategorien und den Produkten.",
    "stats": "{impressions} Impressionen · {clicks} Klicks",
    "picked": {
      "one": "{count} Phrase ausgewählt",
      "other": "{count} Phrasen ausgewählt"
    },
    "start": "Text mit diesen Phrasen schreiben"
  },
  "detail": {
    "published": "Dieser Text ist auf Ihrer Website live. Der Kurztext erscheint oben auf der Seite, der vollständige Text unter der Produktliste.",
    "uncovered": "Diese Phrasen sind im Text nicht abgedeckt: {list}. Wenn sie wichtig sind, ergänzen Sie sie selbst.",
    "sellerInput": "Informationen, die nur Sie kennen und die nicht im Text stehen: {list}",
    "current": {
      "one": "Aktueller Text dieser Seite auf Ihrer Website ({count} Wort) – mit der Freigabe wird er durch den neuen Text ersetzt (die vorherige Version bleibt auf Ihrer Website erhalten)",
      "other": "Aktueller Text dieser Seite auf Ihrer Website ({count} Wörter) – mit der Freigabe wird er durch den neuen Text ersetzt (die vorherige Version bleibt auf Ihrer Website erhalten)"
    },
    "yourEdit": "Ihre Änderung",
    "preview": {
      "one": "Vorschau ({count} Wort)",
      "other": "Vorschau ({count} Wörter)"
    },
    "chars": {
      "one": "{count} Zeichen",
      "other": "{count} Zeichen"
    },
    "titleTip": "· Google empfiehlt bis zu 60 Zeichen",
    "metaTip": "· Google empfiehlt bis zu 155 Zeichen",
    "currentOnSite": "· Aktuell auf der Website: {value}",
    "ticked": {
      "one": "{count} Eintrag angehakt",
      "other": "{count} Einträge angehakt"
    },
    "save": "Änderungen speichern",
    "approve": "Freigeben und veröffentlichen",
    "removeQuestion": "Diese Frage entfernen",
    "addQuestion": "Frage hinzufügen"
  },
  "taxonomy": {
    "collections": "Kollektionen",
    "productCategories": "Produktkategorien",
    "brand": "Marken",
    "productTag": "Produkt-Tags",
    "postCategories": "Beitragskategorien",
    "postTag": "Beitrags-Tags"
  },
  "hintShopify": {
    "intro": "Wird am Anfang der Kollektionsbeschreibung angezeigt.",
    "description": "Der Haupt-SEO-Text in der Kollektionsbeschreibung; wo er auf der Seite erscheint, hängt von Ihrem Shopify-Theme ab.",
    "faq": "Wird am Ende der Kollektionsbeschreibung als Fragen und Antworten hinzugefügt."
  }
};

export default category;
