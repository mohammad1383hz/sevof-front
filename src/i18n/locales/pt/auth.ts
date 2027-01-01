import type en from "../en/auth";

const auth: typeof en = {
  "signup": {
    "title": "Crie sua conta",
    "subtitle": "Comece grátis com seu e-mail do Gmail, Yahoo, Outlook ou iCloud.",
    "submit": "Criar conta",
    "button": "Cadastrar-se",
    "google": "Cadastrar-se com o Google",
    "passwordHint": "Pelo menos 8 caracteres",
    "haveAccount": "Já tem uma conta?"
  },
  "login": {
    "submit": "Entrar",
    "google": "Entrar com o Google",
    "noAccount": "Novo no Sevof?",
    "trustedBy": "Mais de {count} clientes confiam na gente",
    "trustedCount": "1.000",
    "googleSigningIn": "Entrando com o Google…",
    "eyebrow": "// Entre ou crie sua conta",
    "title": "Entre na sua conta",
    "subtitle": "Use seu e-mail do Gmail, Yahoo, Outlook ou iCloud para continuar.",
    "emailLabel": "E-mail",
    "emailPlaceholder": "voce@gmail.com",
    "checking": "Verificando…"
  },
  "otp": {
    "title": "Digite o código de verificação",
    "codeLabel": "Código de verificação",
    "submit": "Entrar",
    "resend": "Reenviar código",
    "resendIn": "Reenviar em {seconds}s",
    "digitAria": "Dígito {index} de {total}"
  },
  "email": {
    "showPassword": "Mostrar senha",
    "hidePassword": "Ocultar senha",
    "eyebrow": "// Continuar com e-mail",
    "title": "Digite sua senha",
    "forAccount": "para {email}",
    "passwordLabel": "Senha",
    "editEmail": "Usar outro e-mail"
  },
  "emailVerify": {
    "eyebrow": "// Confirme seu e-mail",
    "sentTo": "Enviamos um código de verificação para {email}.",
    "submit": "Confirmar e entrar"
  },
  "admin": {
    "title": "Acesso de administrador",
    "phonePlaceholder": "Celular do administrador",
    "signingIn": "Entrando…",
    "impersonateTitle": "Abrir a conta de um usuário",
    "goToDashboard": "Abrir painel",
    "loginFailed": "Não foi possível entrar como administrador.",
    "impersonateFailed": "Não foi possível abrir a conta desse usuário.",
    "impersonating": "Abrindo a conta do usuário…"
  },
  "captcha": {
    "label": "Verificação rápida de segurança",
    "clickToChange": "Clique para outra pergunta",
    "answer": "Resposta",
    "newQuestion": "Outra pergunta",
    "required": "Responda à pergunta de segurança.",
    "wrong": "Resposta incorreta. Tente a nova pergunta."
  },
  "errors": {
    "googleFailed": "Não deu para entrar com o Google. Tente novamente.",
    "invalidEmail": "Esse e-mail não parece estar certo.",
    "emailProvider": "Use um e-mail de um provedor conhecido, como Gmail, Yahoo, Outlook ou iCloud.",
    "emailCodeIncomplete": "Digite os 6 dígitos do código.",
    "codeWrong": "Esse código está incorreto.",
    "resendFailed": "Não conseguimos reenviar o código. Tente novamente.",
    "passwordShort": "Sua senha precisa ter pelo menos 8 caracteres.",
    "accountExists": "Já existe uma conta com este e-mail. Entre com sua senha ou com o Google.",
    "accountMissing": "Não encontramos uma conta com este e-mail. Confira o endereço ou cadastre-se.",
    "googleUnavailable": "O login do Google não carregou. Verifique sua conexão ou o bloqueador de anúncios e toque no botão de novo."
  },
  "profile": {
    "title": "Sua conta",
    "intro": "Veja e edite aqui os dados da sua conta. Para mudar o seu e-mail, enviaremos um código de verificação para o novo endereço.",
    "back": "Voltar",
    "loadFailed": "Não foi possível carregar os dados da sua conta.",
    "name": "Nome completo",
    "optional": "(opcional)",
    "save": "Salvar",
    "saving": "Salvando…",
    "saved": "Salvo.",
    "saveFailed": "Não foi possível salvar.",
    "email": "E-mail",
    "newEmail": "Novo e-mail",
    "notSet": "Não informado",
    "verified": "Verificado",
    "unverified": "Não verificado",
    "change": "Alterar",
    "add": "Adicionar",
    "sendCode": "Enviar código de verificação",
    "sending": "Enviando…",
    "cancel": "Cancelar",
    "sendFailed": "Não foi possível enviar o código.",
    "verifyFailed": "Não foi possível verificar o código.",
    "enterCode": "Digite o código de 6 dígitos que enviamos para {email}.",
    "code": "Código de verificação",
    "checking": "Verificando…",
    "verifySave": "Verificar e salvar",
    "edit": "Editar",
    "resend": "Reenviar código",
    "memberSince": "Membro desde {date}",
    "billing": "Cobrança e histórico de pagamentos",
    "billingHint": "Para cada compra, você pode imprimir o recibo ou escolher “Salvar como PDF” na janela de impressão.",
    "paymentsFailed": "Não foi possível carregar o seu histórico de pagamentos.",
    "noPayments": "Nenhuma compra ainda.",
    "getReceipt": "Obter recibo",
    "purchase": "Plano {plan} — {months}",
    "months": {
      "one": "{count} mês",
      "other": "{count} meses"
    },
    "gatewayStripe": "Cartão (Stripe)",
    "receipt": "Recibo de pagamento",
    "paid": "Pago",
    "receiptNo": "Número do recibo",
    "paidOn": "Data do pagamento",
    "buyer": "Cliente",
    "description": "Descrição",
    "method": "Forma de pagamento",
    "reference": "Referência",
    "amountPaid": "Valor pago",
    "receiptNote": "Este recibo foi emitido automaticamente pela sua conta Sevof."
  }
};

export default auth;
