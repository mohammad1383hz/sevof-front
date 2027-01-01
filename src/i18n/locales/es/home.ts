import type en from "../en/home";
import { plural } from "../../plural";

const home: typeof en = {
  "nav": {
    "label": "Secciones",
    "how": "Cómo funciona",
    "features": "Funciones",
    "worksWith": "Compatible con",
    "pricing": "Precios",
    "questions": "Preguntas",
    "open": "Abrir menú",
    "close": "Cerrar menú",
    "skip": "Ir al contenido"
  },
  "footer": {
    "label": "Pie de página",
    "product": "Producto",
    "start": "Empezar",
    "soon": "Pronto",
    "plugin": "Plugin de WordPress",
    "check": "Analiza tu sitio gratis",
    "privacy": "Política de privacidad"
  },
  "cta": {
    "start": "Empieza gratis",
    "logIn": "Entrar"
  },
  "form": {
    "label": "Dirección de tu web",
    "placeholder": "tuweb.com"
  },
  "hero": {
    "title": "Un artículo al día, {figure} publicado por ti",
    "body": "Sevof estudia tu web, descubre qué buscan tus clientes y escribe y publica la respuesta en tu propio sitio.",
    "note": "El primer análisis de tu web es gratis"
  },
  "window": {
    "a1": "Cómo conservar el pan de masa madre una semana",
    "a2": "Centeno o trigo: qué pan te conviene",
    "a3": "Tu primera masa madre, día a día",
    "a4": "Por qué se endurece el pan y cómo retrasarlo",
    "a5": "Pan para un evento: cuánto pedir",
    "live": "Publicado",
    "writing": "Escribiendo",
    "planned": "Previsto",
    "caption": "Pantalla del piloto automático de Sevof para la web de una panadería de ejemplo, con cinco artículos para la semana",
    "note": "Datos de ejemplo. Bramble & Rye es una panadería inventada."
  },
  "statement": {
    "text": "Tú conoces a tus clientes y tu oficio. {quiet}",
    "quiet": "Sevof hace la parte que hay que hacer todos los días."
  },
  "loop": {
    "title": "Cuatro pasos, sin parar",
    "find": {
      "title": "Encuentra lo que la gente pregunta",
      "body": "Sevof lee tus páginas para saber qué vendes y busca consultas que podrías responder y todavía no respondes."
    },
    "write": {
      "title": "Escribe la respuesta",
      "body": "Un artículo completo con títulos, imágenes, descripción para Google y enlaces a tus otras páginas, en el idioma de tu web."
    },
    "publish": {
      "title": "Lo publica en tu web",
      "body": "Directo a WordPress o Shopify a la hora que elijas. O como borrador, si prefieres leerlo antes."
    },
    "refresh": {
      "title": "Vuelve y lo mejora",
      "body": "Con Google Search Console conectado, Sevof sigue cada artículo y actualiza los que empiezan a bajar."
    }
  },
  "features": {
    "title": "Y se ocupa del resto",
    "doctor": {
      "title": "SEO Doctor",
      "body": "Revisa toda tu web gratis y te dice qué la frena. Con un plan, Sevof arregla lo que puede por ti.",
      "one": "12 páginas sin descripción",
      "two": "Imágenes sin texto alternativo",
      "three": "Dos páginas con el mismo título",
      "four": "Página de inicio lenta",
      "fixed": "Arreglado",
      "fixing": "Arreglando",
      "open": "Te toca a ti"
    },
    "products": {
      "title": "Páginas de producto y categoría",
      "body": "Detecta lo que falta en las páginas de tu tienda y lo escribe. Tú lo revisas y lo publicas con un clic.",
      "before": "Antes",
      "after": "Después",
      "beforeTitle": "Pan de centeno 800 g",
      "beforeBody": "Sin descripción",
      "afterTitle": "Pan de centeno integral, 800 g, horneado a diario",
      "afterBody": "Un pan denso y algo ácido, de centeno integral. Aguanta cinco días y se corta fino para tostas."
    },
    "past": {
      "title": "Los artículos que ya tienes",
      "body": "Las entradas antiguas también se renuevan: nuevas preguntas respondidas, mejores enlaces entre páginas y texto al día.",
      "article": "Cómo guardar el pan",
      "clicks": "Clics desde Google, ejemplo",
      "marker": "Actualizado aquí"
    },
    "chat": {
      "title": "Cámbialo con solo pedirlo",
      "body": "Cada artículo tiene un chat al lado. Di qué debe cambiar y Sevof reescribe esa parte.",
      "ask": "Haz el segundo párrafo más corto y cercano",
      "reply": "Hecho. Esta es la nueva versión:",
      "edit": "¿Olvidaste alimentarla? No pasa nada. Remueve, aliméntala una vez y déjala una noche en un sitio cálido."
    }
  },
  "works": {
    "title": "Tu web sigue siendo tuya",
    "body": "Nada que mover ni que rehacer. Sevof se conecta a lo que ya usas y puede analizar cualquier web.",
    "wordpress": "Publica entradas y textos de producto con el plugin Sevof Connector. Incluye WooCommerce.",
    "shopify": "Publica en tu blog y en tus productos mediante una app privada que tú creas y controlas.",
    "google": "Muestra clics y posiciones de cada artículo e indica a Sevof cuáles actualizar.",
    "soon": "Próximamente. Mientras tanto, copia cualquier artículo en Markdown."
  },
  "pricing": {
    "title": "Un solo plan de pago",
    "body": "Paga una vez por los meses que quieras. Nunca se renueva solo.",
    "period": "Cuántos meses",
    "months": plural({"one":"{count} mes","other":"{count} meses"}),
    "perMonth": "al mes",
    "total": "{amount} en un solo pago, por {months}",
    "articles": plural({"one":"{count} artículo","other":"{count} artículos, uno al día"}),
    "freeArticles": plural({"one":"{count} artículo para probar","other":"{count} artículos para probar"}),
    "sites": plural({"one":"{count} sitio web","other":"{count} sitios web"}),
    "freeScan": "Análisis completo con SEO Doctor",
    "autopilot": "Piloto automático: escribe y publica según tu horario",
    "refresh": "Actualiza artículos antiguos con datos de Search Console",
    "shop": "Páginas de producto y categoría para tiendas",
    "freeName": "Gratis",
    "freeBody": "Mira qué hace Sevof con tu web antes de pagar nada",
    "freeCta": "Pruébalo en tu web",
    "proCta": "Ponlo en piloto automático",
    "failed": "No se han cargado los precios. También los verás en tu cuenta."
  },
  "faq": {
    "title": "Preguntas lógicas",
    "review": {
      "q": "¿Puedo leer un artículo antes de que se publique?",
      "a": "Sí. Configura el piloto automático para guardar borradores y nada aparecerá hasta que lo publiques. Más adelante puedes activar la publicación automática."
    },
    "language": {
      "q": "¿En qué idioma escribe?",
      "a": "En el de tu web. Sevof lo detecta en el primer análisis. El panel está disponible en ocho idiomas."
    },
    "ranking": {
      "q": "¿Seré el primero en Google?",
      "a": "Nadie puede prometerlo, y nosotros no lo hacemos. Tendrás una web que responde a más búsquedas, siempre al día, y los datos para ver si funciona."
    },
    "billing": {
      "q": "¿Es una suscripción?",
      "a": "No. Compras 1, 6 o 12 meses y pagas una vez con tarjeta a través de Stripe. Al terminar no se cobra nada, salvo que compres de nuevo."
    },
    "access": {
      "q": "¿A qué puede acceder Sevof en mi web?",
      "a": "Solo a lo necesario para publicar. El plugin de WordPress llega a la parte de publicación; la app de Shopify pide permisos de blog, productos y archivos. Las conexiones van cifradas."
    },
    "own": {
      "q": "¿Qué pasa con los artículos si lo dejo?",
      "a": "Se quedan donde están. Los artículos publicados viven en tu web, no en la nuestra."
    }
  },
  "begin": {
    "title": "Tu primer día con Sevof",
    "body": "Empezar es gratis. Esto es lo que pasa después.",
    "address": {
      "title": "Das una dirección",
      "body": "Crea una cuenta y escribe tu web. Todavía no hay nada que instalar ni tarjeta que introducir."
    },
    "read": {
      "title": "Lee tu web",
      "body": "Sevof recorre tus páginas y te muestra lo que ha entendido: de qué trata tu web y en qué idioma está."
    },
    "ideas": {
      "title": "Recibes ideas",
      "body": "Una lista de artículos para tu web, basada en lo que busca la gente. Haz que escriba uno y mira cómo queda."
    },
    "decide": {
      "title": "Decides hasta dónde llega",
      "body": "Conecta WordPress o Shopify para publicar. Con el plan, el piloto automático guarda borradores para que los leas o publica según tu horario."
    }
  },
  "signIn": {
    "pending": "Empezaremos con {domain}"
  }
};

export default home;
