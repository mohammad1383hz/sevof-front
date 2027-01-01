import type en from "../en/category";

const category: typeof en = {
  "field": {
    "intro": "Texto breve en la parte superior de la página",
    "description": "Texto SEO completo (debajo de los productos)",
    "faq": "Preguntas frecuentes",
    "seo_title": "Título SEO",
    "meta_description": "Meta descripción",
    "focus_keyword": "Palabra clave principal"
  },
  "hint": {
    "intro": "Una o dos frases que se muestran en la parte superior de la página, encima de la lista de productos.",
    "description": "El texto SEO principal. Se muestra debajo de la lista de productos para que los compradores vean primero los productos.",
    "faq": "Se muestra como acordeón al final de la página y se marca con el esquema FAQPage para Google."
  },
  "status": {
    "pending": "En cola",
    "analyzing": "Escribiendo",
    "ready": "Listo para revisar",
    "approved": "Enviando",
    "published": "Publicado en tu sitio",
    "failed": "Error"
  },
  "filter": {
    "all": "Todas",
    "no_text": "Sin texto",
    "has_text": "Con texto",
    "optimized": "Escritas"
  },
  "sort": {
    "items": "Más productos",
    "impressions": "Más impresiones en Google",
    "name": "Nombre (A–Z)"
  },
  "msg": {
    "loadFailed": "No se pudo cargar la lista de categorías.",
    "syncFailed": "No se pudo actualizar la lista.",
    "syncStarted": "Actualización de la lista iniciada.",
    "queriesFailed": "No se pudieron cargar las búsquedas de esta página.",
    "startFailed": "No se pudo empezar a escribir.",
    "started": "Redacción iniciada.",
    "readFailed": "No se pudo cargar el resultado.",
    "saveFailed": "No se pudieron guardar tus cambios.",
    "pickOne": "Marca al menos un elemento.",
    "sendFailed": "No se pudo enviar a tu sitio.",
    "sending": "Enviando a tu sitio."
  },
  "page": {
    "title": "Páginas de categorías y marcas",
    "intro": "Para cada página de categoría, colección o marca, Sevof escribe texto SEO, un título y una meta descripción para Google y preguntas frecuentes, basándose en sus productos y en las búsquedas para las que Google ya muestra la página. Nada se publica sin tu aprobación.",
    "freeTrial": "En el plan gratuito puedes probarlo en {count} categorías",
    "freeLeft": " (quedan {count})",
    "list": "Categorías",
    "reading": "Leyendo desde tu sitio…",
    "lastSynced": "Lista actualizada por última vez: {date}",
    "neverSynced": "La lista aún no se ha leído desde tu sitio",
    "syncButton": "Actualizar lista desde el sitio",
    "search": "Buscar categorías…",
    "noGsc": "Search Console no está conectado para este sitio, así que el texto se escribe sin búsquedas reales de Google. Conecta Search Console para cubrir las frases exactas por las que se ve tu sitio.",
    "loading": "Cargando…",
    "empty": "No se encontraron categorías. Haz clic en «Actualizar lista desde el sitio».",
    "written": "Escrito",
    "inProgress": "En curso",
    "products": {
      "one": "{count} producto",
      "other": "{count} productos"
    },
    "noText": "Sin texto",
    "words": {
      "one": "{count} palabra de texto",
      "other": "{count} palabras de texto"
    },
    "noSeoTitle": "Sin título SEO",
    "noMeta": "Sin meta descripción",
    "impressions": {
      "one": "{count} impresión",
      "other": "{count} impresiones"
    },
    "position": " · posición {count}",
    "googleSearches": "Búsquedas de Google",
    "prev": "Anterior",
    "pageOf": "Página {page} de {last}",
    "next": "Siguiente",
    "promptPlaceholder": "Instrucciones personalizadas para «{name}» (opcional): tono, puntos que deben aparecer, cosas que evitar…",
    "selected": {
      "one": "{count} categoría seleccionada",
      "other": "{count} categorías seleccionadas"
    },
    "tooMany": " — más de lo que permite el plan gratuito",
    "pickQueries": "Elegir búsquedas objetivo",
    "write": "Escribir texto SEO",
    "results": "Resultados",
    "refresh": "Actualizar",
    "noResults": "Aún no se ha escrito nada. Elige algunas categorías de la lista de arriba.",
    "missing": "A esta página le faltaba: {fields}",
    "retry": "Reintentar",
    "view": "Ver texto",
    "review": "Revisar y aprobar"
  },
  "queries": {
    "title": "Búsquedas de Google para «{name}»",
    "intro": "Estas son las frases para las que Google ha mostrado esta página. Cada frase que marques se cubre en el texto. No marques frases que canibalicen otra página de tu sitio.",
    "none": "No hay datos de Search Console para esta página (o Search Console no está conectado). El texto se basará en el nombre de la categoría, sus subcategorías y sus productos.",
    "stats": "{impressions} impresiones · {clicks} clics",
    "picked": {
      "one": "{count} frase seleccionada",
      "other": "{count} frases seleccionadas"
    },
    "start": "Escribir texto con estas frases"
  },
  "detail": {
    "published": "Este texto está publicado en tu sitio. El texto breve aparece en la parte superior de la página y el texto completo debajo de la lista de productos.",
    "uncovered": "Estas frases no están cubiertas en el texto: {list}. Si son importantes, añádelas tú.",
    "sellerInput": "Información que solo tú conoces y que no aparece en el texto: {list}",
    "current": {
      "one": "Texto actual de esta página en tu sitio ({count} palabra): al aprobar se sustituye por el texto nuevo (la versión anterior se conserva en tu sitio)",
      "other": "Texto actual de esta página en tu sitio ({count} palabras): al aprobar se sustituye por el texto nuevo (la versión anterior se conserva en tu sitio)"
    },
    "yourEdit": "Tu edición",
    "preview": {
      "one": "Vista previa ({count} palabra)",
      "other": "Vista previa ({count} palabras)"
    },
    "chars": {
      "one": "{count} carácter",
      "other": "{count} caracteres"
    },
    "titleTip": "· Google recomienda hasta 60 caracteres",
    "metaTip": "· Google recomienda hasta 155 caracteres",
    "currentOnSite": "· Actualmente en el sitio: {value}",
    "ticked": {
      "one": "{count} elemento marcado",
      "other": "{count} elementos marcados"
    },
    "save": "Guardar cambios",
    "approve": "Aprobar y publicar",
    "removeQuestion": "Eliminar esta pregunta",
    "addQuestion": "Añadir pregunta"
  },
  "taxonomy": {
    "collections": "Colecciones",
    "productCategories": "Categorías de productos",
    "brand": "Marcas",
    "productTag": "Etiquetas de productos",
    "postCategories": "Categorías de entradas",
    "postTag": "Etiquetas de entradas"
  },
  "hintShopify": {
    "intro": "Se muestra al principio de la descripción de la colección.",
    "description": "El texto SEO principal, dentro de la descripción de la colección; dónde aparece en la página depende de tu tema de Shopify.",
    "faq": "Se añade al final de la descripción de la colección como preguntas y respuestas."
  }
};

export default category;
