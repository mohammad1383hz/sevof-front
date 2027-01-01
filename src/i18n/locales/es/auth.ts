import type en from "../en/auth";

const auth: typeof en = {
  "signup": {
    "title": "Crea tu cuenta",
    "subtitle": "Empieza gratis con tu correo de Gmail, Yahoo, Outlook o iCloud.",
    "submit": "Crear cuenta",
    "button": "Registrarse",
    "google": "Registrarse con Google",
    "passwordHint": "Al menos 8 caracteres",
    "haveAccount": "¿Ya tienes una cuenta?"
  },
  "login": {
    "submit": "Iniciar sesión",
    "google": "Iniciar sesión con Google",
    "noAccount": "¿Nuevo en Sevof?",
    "trustedBy": "Más de {count} clientes ya confían en nosotros",
    "trustedCount": "1000",
    "googleSigningIn": "Iniciando sesión con Google…",
    "eyebrow": "// Inicia sesión o crea tu cuenta",
    "title": "Inicia sesión en tu cuenta",
    "subtitle": "Usa tu correo de Gmail, Yahoo, Outlook o iCloud para continuar.",
    "emailLabel": "Correo electrónico",
    "emailPlaceholder": "tu@gmail.com",
    "checking": "Comprobando…"
  },
  "otp": {
    "title": "Introduce el código de verificación",
    "codeLabel": "Código de verificación",
    "submit": "Iniciar sesión",
    "resend": "Reenviar código",
    "resendIn": "Reenviar en {seconds} s",
    "digitAria": "Dígito {index} de {total}"
  },
  "email": {
    "showPassword": "Mostrar contraseña",
    "hidePassword": "Ocultar contraseña",
    "eyebrow": "// Continúa con tu correo",
    "title": "Introduce tu contraseña",
    "forAccount": "para {email}",
    "passwordLabel": "Contraseña",
    "editEmail": "Usar otro correo"
  },
  "emailVerify": {
    "eyebrow": "// Confirma tu correo",
    "sentTo": "Te enviamos un código de verificación a {email}.",
    "submit": "Verificar e iniciar sesión"
  },
  "admin": {
    "title": "Acceso de administrador",
    "phonePlaceholder": "Móvil del administrador",
    "signingIn": "Iniciando sesión…",
    "impersonateTitle": "Abrir la cuenta de un usuario",
    "goToDashboard": "Abrir el panel",
    "loginFailed": "No se pudo iniciar sesión como administrador.",
    "impersonateFailed": "No se pudo abrir la cuenta de ese usuario.",
    "impersonating": "Abriendo la cuenta del usuario…"
  },
  "captcha": {
    "label": "Comprobación rápida de seguridad",
    "clickToChange": "Haz clic para otra pregunta",
    "answer": "Respuesta",
    "newQuestion": "Otra pregunta",
    "required": "Responde la pregunta de seguridad.",
    "wrong": "Esa respuesta no es correcta. Prueba con la nueva pregunta."
  },
  "errors": {
    "googleFailed": "No se pudo iniciar sesión con Google. Inténtalo de nuevo.",
    "invalidEmail": "Ese correo no parece correcto.",
    "emailProvider": "Usa un correo de un proveedor conocido, como Gmail, Yahoo, Outlook o iCloud.",
    "emailCodeIncomplete": "Introduce los 6 dígitos del código.",
    "codeWrong": "Ese código no es correcto.",
    "resendFailed": "No pudimos reenviar el código. Inténtalo de nuevo.",
    "passwordShort": "Tu contraseña debe tener al menos 8 caracteres.",
    "accountExists": "Ya existe una cuenta con este correo. Inicia sesión con tu contraseña o con Google.",
    "accountMissing": "No encontramos ninguna cuenta con este correo. Revisa la dirección o regístrate.",
    "googleUnavailable": "El acceso con Google no se cargó. Revisa tu conexión o tu bloqueador de anuncios y vuelve a pulsar el botón."
  },
  "profile": {
    "title": "Tu cuenta",
    "intro": "Consulta y edita aquí los datos de tu cuenta. Para cambiar tu correo, enviaremos un código de verificación a la nueva dirección.",
    "back": "Volver",
    "loadFailed": "No se pudieron cargar los datos de tu cuenta.",
    "name": "Nombre completo",
    "optional": "(opcional)",
    "save": "Guardar",
    "saving": "Guardando…",
    "saved": "Guardado.",
    "saveFailed": "No se pudo guardar.",
    "email": "Correo electrónico",
    "newEmail": "Nuevo correo",
    "notSet": "Sin definir",
    "verified": "Verificado",
    "unverified": "Sin verificar",
    "change": "Cambiar",
    "add": "Añadir",
    "sendCode": "Enviar código de verificación",
    "sending": "Enviando…",
    "cancel": "Cancelar",
    "sendFailed": "No se pudo enviar el código.",
    "verifyFailed": "No se pudo verificar el código.",
    "enterCode": "Introduce el código de 6 dígitos que enviamos a {email}.",
    "code": "Código de verificación",
    "checking": "Comprobando…",
    "verifySave": "Verificar y guardar",
    "edit": "Editar",
    "resend": "Reenviar código",
    "memberSince": "Miembro desde {date}",
    "billing": "Facturación e historial de pagos",
    "billingHint": "Para cada compra puedes imprimir el recibo o elegir «Guardar como PDF» en el diálogo de impresión.",
    "paymentsFailed": "No se pudo cargar tu historial de pagos.",
    "noPayments": "Aún no hay compras.",
    "getReceipt": "Obtener recibo",
    "purchase": "Plan {plan} — {months}",
    "months": {
      "one": "{count} mes",
      "other": "{count} meses"
    },
    "gatewayStripe": "Tarjeta (Stripe)",
    "receipt": "Recibo de pago",
    "paid": "Pagado",
    "receiptNo": "Número de recibo",
    "paidOn": "Fecha de pago",
    "buyer": "Cliente",
    "description": "Descripción",
    "method": "Método de pago",
    "reference": "Referencia",
    "amountPaid": "Importe pagado",
    "receiptNote": "Este recibo se emitió automáticamente desde tu cuenta de Sevof."
  }
};

export default auth;
