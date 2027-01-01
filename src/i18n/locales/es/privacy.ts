import type en from "../en/privacy";

const privacy: typeof en = {
  "title": "Política de privacidad",
  "updated": "Última actualización: {date}",
  "intro": "Esta página explica qué recopila Sevof, por qué, quién más lo maneja y qué puedes hacer al respecto. No vendemos tus datos, y Sevof no tiene anuncios ni rastreadores publicitarios.",
  "contents": "En esta página",
  "collect": {
    "title": "Qué recopilamos",
    "account": {
      "name": "Tu cuenta",
      "text": "Tu correo electrónico y una versión ilegible (con hash) de tu contraseña. Si entras con Google, también tu nombre y foto de perfil."
    },
    "site": {
      "name": "Tu web",
      "text": "Las páginas, entradas, productos y categorías que Sevof lee en la web que añades, y los artículos, imágenes y chats que creas con él."
    },
    "keys": {
      "name": "Conexiones",
      "text": "Las claves de acceso de WordPress, Shopify y Google Search Console. Se guardan cifradas."
    },
    "payment": {
      "name": "Pagos",
      "text": "Qué compraste, el importe, la fecha y la referencia de Stripe. Escribes los datos de tu tarjeta en la página de Stripe, así que nunca los vemos."
    },
    "support": {
      "name": "Soporte",
      "text": "Tus mensajes y capturas, y el número de teléfono que nos das con un ticket o una solicitud de colaboración."
    },
    "usage": {
      "name": "Uso de Sevof",
      "text": "La hora, la dirección IP y el navegador de cada inicio de sesión, y qué partes de Sevof usas."
    }
  },
  "use": {
    "title": "Para qué lo usamos",
    "run": "Para hacer lo que pides: estudiar tu web, escribir, publicar y actualizar artículos",
    "protect": "Para proteger las cuentas y evitar abusos",
    "reply": "Para cobrar los pagos, responderte y enviarte códigos de acceso y avisos sobre tu plan o tus tickets",
    "improve": "Para ver qué funciona en Sevof y arreglar lo que no"
  },
  "google": {
    "title": "Datos de Google",
    "signIn": "Al entrar con Google recibimos tu correo, tu nombre y tu foto de perfil. Solo los usamos para tu cuenta.",
    "console": "Si conectas Google Search Console, obtenemos acceso de solo lectura a las búsquedas, clics, impresiones y posiciones de tu web. Te los mostramos y los usamos para elegir qué artículos actualizar.",
    "ai": "Cuando se actualiza un artículo, las búsquedas y cifras de esa página se envían a OpenAI para que el nuevo texto responda a ellas.",
    "policy": "El uso que hace Sevof de la información recibida de las API de Google cumple la {policy}, incluidos los requisitos de uso limitado (Limited Use).",
    "policyName": "Google API Services User Data Policy",
    "disconnect": "Puedes desconectar Search Console en Sevof cuando quieras. Así termina nuestro acceso y se borran las claves guardadas."
  },
  "share": {
    "title": "Quién más lo maneja",
    "intro": "Sevof depende de estas empresas. Cada una recibe solo lo que necesita para su tarea, y algunas trabajan fuera de tu país, también en Estados Unidos.",
    "writing": "Escribe y analiza. Recibe el contenido de tu web y tus instrucciones.",
    "images": "Crean imágenes. Reciben una descripción de la imagen y la foto de tu producto, si decides usarla.",
    "search": "Consultan qué busca la gente. Reciben frases de búsqueda, no tu nombre ni tu correo.",
    "payments": "Cobra los pagos. Recibe tu correo y lo que compras.",
    "google": "Te identifica y aporta los datos de Search Console, si decides usarlos.",
    "logo": "Encuentran el logotipo de tu web. Reciben su dirección.",
    "country": "Nos dicen tu país en la primera visita, para abrir Sevof en tu idioma. Ven tu dirección IP.",
    "others": "Nuestro equipo de soporte puede abrir tu cuenta cuando hace falta para ayudarte. También compartimos datos cuando la ley lo exige."
  },
  "browser": {
    "title": "Qué se queda en tu navegador",
    "body": "Sevof no instala cookies publicitarias ni de seguimiento. Tu navegador recuerda que has iniciado sesión, tu idioma, país y colores, y los avisos que cerraste. Si borras los datos del navegador, desaparece todo.",
    "others": "El botón de Google y la página de pago de Stripe pueden instalar sus propias cookies."
  },
  "keep": {
    "title": "Cuánto tiempo lo guardamos",
    "account": "Guardamos tus datos mientras tengas una cuenta.",
    "remove": "Al quitar una web de Sevof se detiene todo el trabajo en ella y desaparece de tu cuenta. Para borrar definitivamente sus datos, o toda tu cuenta, escríbenos.",
    "payments": "Los registros de pago se conservan el tiempo que exige la ley fiscal."
  },
  "rights": {
    "title": "Tus opciones",
    "ask": "Puedes pedir una copia de tus datos, corregirlos o borrarlos, u oponerte a cómo los usamos. Escríbenos desde el correo de tu cuenta y responderemos en el plazo de un mes.",
    "complain": "Si nuestra respuesta no te convence, puedes reclamar ante la autoridad de protección de datos de donde vives."
  },
  "contact": {
    "title": "Contacto y cambios",
    "email": "Preguntas sobre tus datos: {email}",
    "changes": "Cuando cambie esta política, cambiará también la fecha de arriba. Te escribiremos antes si el cambio es importante para tus datos."
  }
};

export default privacy;
