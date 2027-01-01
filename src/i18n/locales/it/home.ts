import type en from "../en/home";
import { plural } from "../../plural";

const home: typeof en = {
  "nav": {
    "label": "Sezioni",
    "how": "Come funziona",
    "features": "Funzioni",
    "worksWith": "Compatibile con",
    "pricing": "Prezzi",
    "questions": "Domande",
    "open": "Apri menu",
    "close": "Chiudi menu",
    "skip": "Vai al contenuto"
  },
  "footer": {
    "label": "Piè di pagina",
    "product": "Prodotto",
    "start": "Inizia",
    "soon": "Presto",
    "plugin": "Plugin WordPress",
    "check": "Analizza il tuo sito gratis",
    "privacy": "Informativa sulla privacy"
  },
  "cta": {
    "start": "Inizia gratis",
    "logIn": "Accedi"
  },
  "form": {
    "label": "Indirizzo del tuo sito",
    "placeholder": "iltuosito.it"
  },
  "hero": {
    "title": "Un articolo al giorno, {figure} pubblicato per te",
    "body": "Sevof studia il tuo sito, scopre cosa cercano i tuoi clienti, poi scrive la risposta e la pubblica sul tuo sito.",
    "note": "La prima analisi del tuo sito è gratuita"
  },
  "window": {
    "a1": "Come conservare il pane a lievito madre",
    "a2": "Segale o grano: quale pane fa per te",
    "a3": "Il tuo primo lievito madre, giorno per giorno",
    "a4": "Perché il pane diventa raffermo",
    "a5": "Pane per un evento: quanto ordinarne",
    "live": "Pubblicato",
    "writing": "In scrittura",
    "planned": "Pianificato",
    "caption": "Schermata del pilota automatico di Sevof per il sito di un panificio di esempio, con cinque articoli per la settimana",
    "note": "Dati di esempio. Bramble & Rye è un panificio inventato."
  },
  "statement": {
    "text": "Tu conosci i tuoi clienti e il tuo mestiere. {quiet}",
    "quiet": "Sevof fa la parte che va fatta ogni singolo giorno."
  },
  "loop": {
    "title": "Quattro passi, a ripetizione",
    "find": {
      "title": "Trova ciò che la gente chiede",
      "body": "Sevof legge le tue pagine per capire cosa vendi, poi cerca le ricerche a cui potresti rispondere e ancora non rispondi."
    },
    "write": {
      "title": "Scrive la risposta",
      "body": "Un articolo completo con titoli, immagini, descrizione per Google e link alle altre tue pagine, nella lingua del tuo sito."
    },
    "publish": {
      "title": "Lo mette sul tuo sito",
      "body": "Direttamente su WordPress o Shopify all’ora che scegli. Oppure come bozza, se vuoi leggerlo prima."
    },
    "refresh": {
      "title": "Torna indietro e lo migliora",
      "body": "Con Google Search Console collegata, Sevof segue ogni articolo e aggiorna quelli che iniziano a calare."
    }
  },
  "features": {
    "title": "E poi pensa al resto",
    "doctor": {
      "title": "SEO Doctor",
      "body": "Analizza gratis tutto il sito ed elenca ciò che lo frena. Con un piano, Sevof corregge quello che può.",
      "one": "12 pagine senza descrizione",
      "two": "Immagini senza testo alternativo",
      "three": "Due pagine con lo stesso titolo",
      "four": "Home page lenta",
      "fixed": "Corretto",
      "fixing": "In corso",
      "open": "Tocca a te"
    },
    "products": {
      "title": "Pagine prodotto e categoria",
      "body": "Trova le lacune nelle pagine del tuo negozio e scrive ciò che manca. Tu controlli e pubblichi con un clic.",
      "before": "Prima",
      "after": "Dopo",
      "beforeTitle": "Pane di segale 800 g",
      "beforeBody": "Nessuna descrizione",
      "afterTitle": "Pane di segale scuro, 800 g, sfornato ogni giorno",
      "afterBody": "Un pane compatto e leggermente acidulo, di segale integrale. Dura cinque giorni e si affetta sottile."
    },
    "past": {
      "title": "Gli articoli che hai già",
      "body": "Anche i vecchi post si possono aggiornare: nuove domande, link migliori tra le pagine, testi ancora corretti.",
      "article": "Come conservare il pane",
      "clicks": "Clic da Google, esempio",
      "marker": "Aggiornato qui"
    },
    "chat": {
      "title": "Modificalo chiedendo",
      "body": "Ogni articolo ha una chat accanto. Di’ cosa deve cambiare e Sevof riscrive quella parte.",
      "ask": "Rendi il secondo paragrafo più breve e cordiale",
      "reply": "Fatto. Ecco la nuova versione:",
      "edit": "Hai dimenticato di rinfrescarlo? Niente di grave. Mescola, rinfrescalo una volta e lascialo al caldo per una notte."
    }
  },
  "works": {
    "title": "Il tuo sito resta tuo",
    "body": "Niente da spostare, niente da rifare. Sevof si collega a ciò che usi già e può analizzare qualsiasi sito.",
    "wordpress": "Pubblica articoli e testi prodotto con il plugin Sevof Connector. WooCommerce incluso.",
    "shopify": "Pubblica sul blog e sulle pagine prodotto tramite un’app privata che crei e controlli tu.",
    "google": "Mostra clic e posizioni per articolo e indica a Sevof quali aggiornare.",
    "soon": "In arrivo. Nel frattempo puoi copiare ogni articolo in Markdown."
  },
  "pricing": {
    "title": "Un solo piano a pagamento",
    "body": "Paghi una volta per i mesi che vuoi. Non si rinnova mai da solo.",
    "period": "Quanti mesi",
    "months": plural({"one":"{count} mese","other":"{count} mesi"}),
    "perMonth": "al mese",
    "total": "{amount} una tantum, per {months}",
    "articles": plural({"one":"{count} articolo","other":"{count} articoli, uno al giorno"}),
    "freeArticles": plural({"one":"{count} articolo di prova","other":"{count} articoli di prova"}),
    "sites": plural({"one":"{count} sito web","other":"{count} siti web"}),
    "freeScan": "Analisi completa con SEO Doctor",
    "autopilot": "Pilota automatico: scrive e pubblica secondo programma",
    "refresh": "Aggiorna gli articoli meno recenti con i dati di Search Console",
    "shop": "Pagine prodotto e categoria per i negozi",
    "freeName": "Gratuito",
    "freeBody": "Guarda cosa fa Sevof con il tuo sito prima di pagare",
    "freeCta": "Provalo sul tuo sito",
    "proCta": "Attiva il pilota automatico",
    "failed": "I prezzi non si sono caricati. Li trovi anche nel tuo account."
  },
  "faq": {
    "title": "Domande lecite",
    "review": {
      "q": "Posso leggere un articolo prima che vada online?",
      "a": "Sì. Imposta il pilota automatico su bozza e nulla appare finché non pubblichi tu. Potrai passare alla pubblicazione automatica in seguito."
    },
    "language": {
      "q": "In che lingua scrive?",
      "a": "In quella del tuo sito, rilevata alla prima analisi. Il pannello è disponibile in otto lingue."
    },
    "ranking": {
      "q": "Sarò primo su Google?",
      "a": "Nessuno può prometterlo, e noi non lo facciamo. Avrai un sito che risponde a più ricerche, sempre aggiornato, e i numeri per capire se funziona."
    },
    "billing": {
      "q": "È un abbonamento?",
      "a": "No. Acquisti 1, 6 o 12 mesi e paghi una volta con carta tramite Stripe. Alla scadenza non viene addebitato nulla, salvo un nuovo acquisto."
    },
    "access": {
      "q": "A cosa può accedere Sevof sul mio sito?",
      "a": "Solo a ciò che serve per pubblicare. Il plugin WordPress raggiunge la parte di pubblicazione; l’app Shopify chiede i permessi per blog, prodotti e file. Le connessioni sono cifrate."
    },
    "own": {
      "q": "Che fine fanno gli articoli se smetto?",
      "a": "Restano dove sono. Gli articoli pubblicati stanno sul tuo sito, non sul nostro."
    }
  },
  "begin": {
    "title": "Il tuo primo giorno con Sevof",
    "body": "Iniziare è gratis. Ecco cosa succede dopo.",
    "address": {
      "title": "Inserisci un indirizzo",
      "body": "Crea un account e scrivi il tuo sito. Non c’è ancora nulla da installare né carte da inserire."
    },
    "read": {
      "title": "Legge il tuo sito",
      "body": "Sevof scorre le tue pagine e ti mostra cosa ha capito: di cosa parla il sito e in che lingua è."
    },
    "ideas": {
      "title": "Ricevi idee",
      "body": "Un elenco di articoli per il tuo sito, basato su ciò che le persone cercano. Fanne scrivere uno e guarda come si legge."
    },
    "decide": {
      "title": "Decidi tu fin dove arriva",
      "body": "Collega WordPress o Shopify per pubblicare. Con il piano, il pilota automatico salva bozze da leggere o pubblica secondo il calendario."
    }
  },
  "signIn": {
    "pending": "Inizieremo da {domain}"
  }
};

export default home;
