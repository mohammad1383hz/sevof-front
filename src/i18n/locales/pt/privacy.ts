import type en from "../en/privacy";

const privacy: typeof en = {
  "title": "Política de privacidade",
  "updated": "Última atualização: {date}",
  "intro": "Esta página explica o que o Sevof coleta, por quê, quem mais lida com isso e o que você pode fazer. Não vendemos seus dados, e o Sevof não tem anúncios nem rastreadores de publicidade.",
  "contents": "Nesta página",
  "collect": {
    "title": "O que coletamos",
    "account": {
      "name": "Sua conta",
      "text": "Seu e-mail e uma forma ilegível (com hash) da sua senha. Se você entra com o Google, também seu nome e foto de perfil."
    },
    "site": {
      "name": "Seu site",
      "text": "As páginas, posts, produtos e categorias que o Sevof lê no site que você adiciona, e os artigos, imagens e conversas que você cria com ele."
    },
    "keys": {
      "name": "Conexões",
      "text": "As chaves de acesso do WordPress, da Shopify e do Google Search Console. Elas ficam armazenadas com criptografia."
    },
    "payment": {
      "name": "Pagamentos",
      "text": "O que você comprou, o valor, a data e a referência da Stripe. Você digita os dados do cartão na página da Stripe, então nunca os vemos."
    },
    "support": {
      "name": "Suporte",
      "text": "Suas mensagens e capturas de tela, e o telefone que você nos informa em um chamado ou pedido de parceria."
    },
    "usage": {
      "name": "Uso do Sevof",
      "text": "O horário, o endereço IP e o navegador de cada acesso, e quais partes do Sevof você usa."
    }
  },
  "use": {
    "title": "Para que usamos",
    "run": "Para fazer o que você pede: estudar seu site, escrever, publicar e atualizar artigos",
    "protect": "Para proteger as contas e impedir abusos",
    "reply": "Para receber pagamentos, responder a você e enviar códigos de acesso e avisos sobre seu plano ou chamados",
    "improve": "Para ver o que funciona no Sevof e corrigir o que não funciona"
  },
  "google": {
    "title": "Dados do Google",
    "signIn": "Ao entrar com o Google, recebemos seu e-mail, nome e foto de perfil. Usamos isso apenas para sua conta.",
    "console": "Se você conecta o Google Search Console, temos acesso somente de leitura às pesquisas, cliques, impressões e posições do seu site. Mostramos esses dados a você e os usamos para escolher quais artigos atualizar.",
    "ai": "Quando um artigo é atualizado, as pesquisas e os números daquela página são enviados à OpenAI para que o novo texto responda a eles.",
    "policy": "O uso que o Sevof faz das informações recebidas das APIs do Google segue a {policy}, incluindo os requisitos de uso limitado (Limited Use).",
    "policyName": "Google API Services User Data Policy",
    "disconnect": "Você pode desconectar o Search Console no Sevof quando quiser. Isso encerra nosso acesso e apaga as chaves guardadas."
  },
  "share": {
    "title": "Quem mais lida com isso",
    "intro": "O Sevof depende destas empresas. Cada uma recebe só o que precisa para sua tarefa, e algumas trabalham fora do seu país, inclusive nos Estados Unidos.",
    "writing": "Escreve e analisa. Recebe o conteúdo do seu site e suas instruções.",
    "images": "Criam imagens. Recebem uma descrição da imagem e a foto do seu produto, se você decidir usá-la.",
    "search": "Consultam o que as pessoas pesquisam. Recebem termos de pesquisa, não seu nome nem e-mail.",
    "payments": "Recebe os pagamentos. Recebe seu e-mail e o que você está comprando.",
    "google": "Faz seu login e fornece os dados do Search Console, se você quiser usá-los.",
    "logo": "Encontram o logotipo do seu site. Recebem o endereço dele.",
    "country": "Informam seu país na primeira visita, para o Sevof abrir no seu idioma. Eles veem seu endereço IP.",
    "others": "Nossa equipe de suporte pode abrir sua conta quando isso for necessário para ajudar você. Também compartilhamos dados quando a lei exige."
  },
  "browser": {
    "title": "O que fica no seu navegador",
    "body": "O Sevof não usa cookies de publicidade nem de rastreamento. Seu navegador lembra que você entrou, seu idioma, país e cores, e os avisos que você fechou. Limpar os dados do navegador remove tudo isso.",
    "others": "O botão de login do Google e a página de pagamento da Stripe podem usar cookies próprios."
  },
  "keep": {
    "title": "Por quanto tempo guardamos",
    "account": "Guardamos seus dados enquanto você tiver uma conta.",
    "remove": "Remover um site do Sevof interrompe todo o trabalho nele e o tira da sua conta. Para apagar de vez os dados dele, ou sua conta inteira, escreva para nós.",
    "payments": "Os registros de pagamento ficam pelo tempo que a lei tributária exige."
  },
  "rights": {
    "title": "Suas escolhas",
    "ask": "Você pode pedir uma cópia dos seus dados, corrigi-los, apagá-los ou se opor ao uso que fazemos deles. Escreva do e-mail da sua conta e responderemos em até um mês.",
    "complain": "Se nossa resposta não resolver, você pode reclamar à autoridade de proteção de dados de onde mora."
  },
  "contact": {
    "title": "Contato e mudanças",
    "email": "Dúvidas sobre seus dados: {email}",
    "changes": "Quando esta política mudar, a data no topo também muda. Avisamos por e-mail antes se a mudança for importante para seus dados."
  }
};

export default privacy;
