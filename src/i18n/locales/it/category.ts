import type en from "../en/category";

const category: typeof en = {
  "field": {
    "intro": "Testo breve in cima alla pagina",
    "description": "Testo SEO completo (sotto i prodotti)",
    "faq": "FAQ",
    "seo_title": "Titolo SEO",
    "meta_description": "Meta description",
    "focus_keyword": "Parola chiave principale"
  },
  "hint": {
    "intro": "Una o due frasi mostrate in cima alla pagina, sopra l'elenco dei prodotti.",
    "description": "Il testo SEO principale. Viene mostrato sotto l'elenco dei prodotti così gli acquirenti vedono prima i prodotti.",
    "faq": "Mostrate come fisarmonica in fondo alla pagina e marcate con lo schema FAQPage per Google."
  },
  "status": {
    "pending": "In coda",
    "analyzing": "In scrittura",
    "ready": "Pronto da rivedere",
    "approved": "Invio in corso",
    "published": "Pubblicato sul tuo sito",
    "failed": "Errore"
  },
  "filter": {
    "all": "Tutte",
    "no_text": "Senza testo",
    "has_text": "Con testo",
    "optimized": "Scritte"
  },
  "sort": {
    "items": "Più prodotti",
    "impressions": "Più impressioni su Google",
    "name": "Nome (A–Z)"
  },
  "msg": {
    "loadFailed": "Impossibile caricare l'elenco delle categorie.",
    "syncFailed": "Impossibile aggiornare l'elenco.",
    "syncStarted": "Aggiornamento dell'elenco avviato.",
    "queriesFailed": "Impossibile caricare le ricerche di questa pagina.",
    "startFailed": "Impossibile avviare la scrittura.",
    "started": "Scrittura avviata.",
    "readFailed": "Impossibile caricare il risultato.",
    "saveFailed": "Impossibile salvare le modifiche.",
    "pickOne": "Seleziona almeno un elemento.",
    "sendFailed": "Impossibile inviarlo al tuo sito.",
    "sending": "Invio al tuo sito in corso."
  },
  "page": {
    "title": "Pagine di categorie e marchi",
    "intro": "Per ogni pagina di categoria, collezione o marchio, Sevof scrive testo SEO, un titolo e una meta description per Google e le FAQ, in base ai prodotti che contiene e alle ricerche per cui Google mostra già la pagina. Nulla va online senza la tua approvazione.",
    "freeTrial": "Con il piano gratuito puoi provarlo su {count} categorie",
    "freeLeft": " ({count} rimaste)",
    "list": "Categorie",
    "reading": "Lettura dal tuo sito…",
    "lastSynced": "Elenco aggiornato il {date}",
    "neverSynced": "L'elenco non è ancora stato letto dal tuo sito",
    "syncButton": "Aggiorna l'elenco dal sito",
    "search": "Cerca categorie…",
    "noGsc": "Search Console non è collegata per questo sito, quindi il testo viene scritto senza ricerche reali di Google. Collega Search Console per coprire le frasi esatte per cui il tuo sito viene visto.",
    "loading": "Caricamento…",
    "empty": "Nessuna categoria trovata. Fai clic su «Aggiorna l'elenco dal sito».",
    "written": "Scritto",
    "inProgress": "In corso",
    "products": {
      "one": "{count} prodotto",
      "other": "{count} prodotti"
    },
    "noText": "Nessun testo",
    "words": {
      "one": "{count} parola di testo",
      "other": "{count} parole di testo"
    },
    "noSeoTitle": "Nessun titolo SEO",
    "noMeta": "Nessuna meta description",
    "impressions": {
      "one": "{count} impressione",
      "other": "{count} impressioni"
    },
    "position": " · posizione {count}",
    "googleSearches": "Ricerche Google",
    "prev": "Precedente",
    "pageOf": "Pagina {page} di {last}",
    "next": "Successiva",
    "promptPlaceholder": "Istruzioni personalizzate per «{name}» (facoltative): tono, punti da includere, cose da evitare…",
    "selected": {
      "one": "{count} categoria selezionata",
      "other": "{count} categorie selezionate"
    },
    "tooMany": " — più di quanto consente il piano gratuito",
    "pickQueries": "Scegli le ricerche obiettivo",
    "write": "Scrivi il testo SEO",
    "results": "Risultati",
    "refresh": "Aggiorna",
    "noResults": "Non è stato ancora scritto nulla. Scegli alcune categorie dall'elenco qui sopra.",
    "missing": "A questa pagina mancava: {fields}",
    "retry": "Riprova",
    "view": "Vedi testo",
    "review": "Rivedi e approva"
  },
  "queries": {
    "title": "Ricerche Google per «{name}»",
    "intro": "Queste sono le frasi per cui Google ha mostrato questa pagina. Ogni frase selezionata viene coperta nel testo. Non selezionare frasi che cannibalizzano un'altra pagina del tuo sito.",
    "none": "Non ci sono dati di Search Console per questa pagina (oppure Search Console non è collegata). Il testo si baserà sul nome della categoria, sulle sottocategorie e sui prodotti.",
    "stats": "{impressions} impressioni · {clicks} clic",
    "picked": {
      "one": "{count} frase selezionata",
      "other": "{count} frasi selezionate"
    },
    "start": "Scrivi il testo con queste frasi"
  },
  "detail": {
    "published": "Questo testo è online sul tuo sito. Il testo breve appare in cima alla pagina e quello completo sotto l'elenco dei prodotti.",
    "uncovered": "Queste frasi non sono coperte nel testo: {list}. Se sono importanti, aggiungile tu.",
    "sellerInput": "Informazioni che conosci solo tu e che non sono nel testo: {list}",
    "current": {
      "one": "Testo attuale di questa pagina sul tuo sito ({count} parola): approvando viene sostituito dal nuovo testo (la versione precedente resta salvata sul tuo sito)",
      "other": "Testo attuale di questa pagina sul tuo sito ({count} parole): approvando viene sostituito dal nuovo testo (la versione precedente resta salvata sul tuo sito)"
    },
    "yourEdit": "La tua modifica",
    "preview": {
      "one": "Anteprima ({count} parola)",
      "other": "Anteprima ({count} parole)"
    },
    "chars": {
      "one": "{count} carattere",
      "other": "{count} caratteri"
    },
    "titleTip": "· Google consiglia fino a 60 caratteri",
    "metaTip": "· Google consiglia fino a 155 caratteri",
    "currentOnSite": "· Attualmente sul sito: {value}",
    "ticked": {
      "one": "{count} elemento selezionato",
      "other": "{count} elementi selezionati"
    },
    "save": "Salva le modifiche",
    "approve": "Approva e pubblica",
    "removeQuestion": "Rimuovi questa domanda",
    "addQuestion": "Aggiungi domanda"
  },
  "taxonomy": {
    "collections": "Collezioni",
    "productCategories": "Categorie di prodotti",
    "brand": "Marchi",
    "productTag": "Tag dei prodotti",
    "postCategories": "Categorie degli articoli",
    "postTag": "Tag degli articoli"
  },
  "hintShopify": {
    "intro": "Mostrata all'inizio della descrizione della collezione.",
    "description": "Il testo SEO principale, inserito nella descrizione della collezione; dove compare nella pagina dipende dal tuo tema Shopify.",
    "faq": "Aggiunte alla fine della descrizione della collezione come domande e risposte."
  }
};

export default category;
