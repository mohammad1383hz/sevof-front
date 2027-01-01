import type en from "../en/home";
import { plural } from "../../plural";

const home: typeof en = {
  "nav": {
    "label": "Seções",
    "how": "Como funciona",
    "features": "Recursos",
    "worksWith": "Funciona com",
    "pricing": "Preços",
    "questions": "Perguntas",
    "open": "Abrir menu",
    "close": "Fechar menu",
    "skip": "Ir para o conteúdo"
  },
  "footer": {
    "label": "Rodapé",
    "product": "Produto",
    "start": "Comece agora",
    "soon": "Em breve",
    "plugin": "Plugin do WordPress",
    "check": "Analise seu site grátis",
    "privacy": "Política de privacidade"
  },
  "cta": {
    "start": "Começar grátis",
    "logIn": "Entrar"
  },
  "form": {
    "label": "Endereço do seu site",
    "placeholder": "seusite.com.br"
  },
  "hero": {
    "title": "Um artigo por dia, {figure} publicado para você",
    "body": "O Sevof estuda o seu site, descobre o que seus clientes pesquisam e escreve e publica a resposta no seu próprio site.",
    "note": "A primeira análise do seu site é grátis"
  },
  "window": {
    "a1": "Como manter o pão de fermentação natural fresco",
    "a2": "Centeio ou trigo: qual pão combina com você",
    "a3": "Seu primeiro fermento, dia a dia",
    "a4": "Por que o pão endurece e como retardar",
    "a5": "Pão para um evento: quanto pedir",
    "live": "Publicado",
    "writing": "Escrevendo",
    "planned": "Planejado",
    "caption": "Tela do piloto automático do Sevof para o site de uma padaria de exemplo, com cinco artigos para a semana",
    "note": "Dados de exemplo. Bramble & Rye é uma padaria fictícia."
  },
  "statement": {
    "text": "Você conhece seus clientes e o seu ofício. {quiet}",
    "quiet": "O Sevof faz a parte que precisa ser feita todos os dias."
  },
  "loop": {
    "title": "Quatro etapas, sem parar",
    "find": {
      "title": "Encontra o que as pessoas perguntam",
      "body": "O Sevof lê suas páginas para entender o que você vende e procura buscas que você poderia responder e ainda não responde."
    },
    "write": {
      "title": "Escreve a resposta",
      "body": "Um artigo completo com títulos, imagens, descrição para o Google e links para suas outras páginas, no idioma do seu site."
    },
    "publish": {
      "title": "Publica no seu site",
      "body": "Direto no WordPress ou na Shopify, no horário que você escolher. Ou como rascunho, se preferir ler antes."
    },
    "refresh": {
      "title": "Volta e melhora",
      "body": "Com o Google Search Console conectado, o Sevof acompanha cada artigo e atualiza os que começam a cair."
    }
  },
  "features": {
    "title": "E cuida do resto",
    "doctor": {
      "title": "SEO Doctor",
      "body": "Analisa todo o seu site de graça e lista o que o atrapalha. Com um plano, o Sevof corrige o que for possível.",
      "one": "12 páginas sem descrição",
      "two": "Imagens sem texto alternativo",
      "three": "Duas páginas com o mesmo título",
      "four": "Página inicial lenta",
      "fixed": "Corrigido",
      "fixing": "Corrigindo",
      "open": "Precisa de você"
    },
    "products": {
      "title": "Páginas de produto e categoria",
      "body": "Encontra as lacunas nas páginas da sua loja e escreve o que falta. Você confere e publica com um clique.",
      "before": "Antes",
      "after": "Depois",
      "beforeTitle": "Pão de centeio 800 g",
      "beforeBody": "Sem descrição",
      "afterTitle": "Pão de centeio escuro, 800 g, assado todos os dias",
      "afterBody": "Um pão denso e levemente ácido, de centeio integral. Dura cinco dias e pode ser fatiado bem fino."
    },
    "past": {
      "title": "Artigos que você já tem",
      "body": "Posts antigos também podem ser atualizados: novas perguntas respondidas, links melhores entre páginas e texto em dia.",
      "article": "Como guardar pão",
      "clicks": "Cliques do Google, exemplo",
      "marker": "Atualizado aqui"
    },
    "chat": {
      "title": "Mude só pedindo",
      "body": "Cada artigo tem uma conversa ao lado. Diga o que deve mudar e o Sevof reescreve aquele trecho.",
      "ask": "Deixe o segundo parágrafo mais curto e simpático",
      "reply": "Pronto. Esta é a nova versão:",
      "edit": "Esqueceu de alimentar? Sem problema. Mexa, alimente uma vez e deixe uma noite em lugar quente."
    }
  },
  "works": {
    "title": "O seu site continua seu",
    "body": "Nada para mover nem refazer. O Sevof se conecta ao que você já usa e pode analisar qualquer site.",
    "wordpress": "Publica posts e textos de produtos pelo plugin Sevof Connector. Inclui WooCommerce.",
    "shopify": "Publica no seu blog e nas páginas de produto por um app privado que você cria e controla.",
    "google": "Mostra cliques e posições por artigo e indica ao Sevof quais atualizar.",
    "soon": "Em breve. Até lá, copie qualquer artigo em Markdown."
  },
  "pricing": {
    "title": "Um único plano pago",
    "body": "Pague uma vez pelos meses que quiser. Nunca renova sozinho.",
    "period": "Quantos meses",
    "months": plural({"one":"{count} mês","other":"{count} meses"}),
    "perMonth": "por mês",
    "total": "{amount} em um único pagamento, por {months}",
    "articles": plural({"one":"{count} artigo","other":"{count} artigos, um por dia"}),
    "freeArticles": plural({"one":"{count} artigo para testar","other":"{count} artigos para testar"}),
    "sites": plural({"one":"{count} site","other":"{count} sites"}),
    "freeScan": "Análise completa com o SEO Doctor",
    "autopilot": "Piloto automático: escreve e publica na hora marcada",
    "refresh": "Atualiza artigos antigos com dados do Search Console",
    "shop": "Páginas de produto e categoria para lojas",
    "freeName": "Grátis",
    "freeBody": "Veja o que o Sevof faz com o seu site antes de pagar",
    "freeCta": "Teste no seu site",
    "proCta": "Ativar o piloto automático",
    "failed": "Não foi possível carregar os preços. Você também os verá na sua conta."
  },
  "faq": {
    "title": "Perguntas justas",
    "review": {
      "q": "Posso ler um artigo antes de ele ir ao ar?",
      "a": "Sim. Configure o piloto automático para salvar rascunhos e nada aparece no site até você publicar. Depois, pode mudar para a publicação automática."
    },
    "language": {
      "q": "Em que idioma ele escreve?",
      "a": "No do seu site. O Sevof o detecta na primeira análise. O painel está disponível em oito idiomas."
    },
    "ranking": {
      "q": "Vou ficar em primeiro no Google?",
      "a": "Ninguém pode prometer isso, e nós não prometemos. Você terá um site que responde a mais buscas, sempre atualizado, e os números para ver se funciona."
    },
    "billing": {
      "q": "É uma assinatura?",
      "a": "Não. Você compra 1, 6 ou 12 meses e paga uma vez com cartão pelo Stripe. No fim, nada é cobrado, a menos que compre de novo."
    },
    "access": {
      "q": "O que o Sevof acessa no meu site?",
      "a": "Só o que a publicação exige. O plugin do WordPress acessa a parte de publicação; o app da Shopify pede permissões de blog, produtos e arquivos. As conexões são criptografadas."
    },
    "own": {
      "q": "O que acontece com os artigos se eu parar?",
      "a": "Ficam onde estão. Os artigos publicados vivem no seu site, não no nosso."
    }
  },
  "begin": {
    "title": "Seu primeiro dia com o Sevof",
    "body": "Começar é grátis. Veja o que acontece depois.",
    "address": {
      "title": "Você informa um endereço",
      "body": "Crie uma conta e digite seu site. Ainda não há nada para instalar nem cartão para informar."
    },
    "read": {
      "title": "Ele lê seu site",
      "body": "O Sevof percorre suas páginas e mostra o que entendeu: sobre o que é seu site e em que idioma ele está."
    },
    "ideas": {
      "title": "Você recebe ideias",
      "body": "Uma lista de artigos para o seu site, com base no que as pessoas pesquisam. Peça um e veja como fica."
    },
    "decide": {
      "title": "Você decide até onde ele vai",
      "body": "Conecte o WordPress ou a Shopify para publicar. No plano, o piloto automático salva rascunhos para você ler ou publica no horário marcado."
    }
  },
  "signIn": {
    "pending": "Vamos começar com {domain}"
  }
};

export default home;
