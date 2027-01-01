import type en from "../en/category";

const category: typeof en = {
  "field": {
    "intro": "Texto curto no topo da página",
    "description": "Texto SEO completo (abaixo dos produtos)",
    "faq": "Perguntas frequentes",
    "seo_title": "Título SEO",
    "meta_description": "Meta descrição",
    "focus_keyword": "Palavra-chave principal"
  },
  "hint": {
    "intro": "Uma ou duas frases exibidas no topo da página, acima da lista de produtos.",
    "description": "O texto SEO principal. Ele aparece abaixo da lista de produtos para que os compradores vejam primeiro os produtos.",
    "faq": "Exibidas como acordeão no fim da página e marcadas com o schema FAQPage para o Google."
  },
  "status": {
    "pending": "Na fila",
    "analyzing": "Escrevendo",
    "ready": "Pronto para revisar",
    "approved": "Enviando",
    "published": "Publicado no seu site",
    "failed": "Erro"
  },
  "filter": {
    "all": "Todas",
    "no_text": "Sem texto",
    "has_text": "Com texto",
    "optimized": "Escritas"
  },
  "sort": {
    "items": "Mais produtos",
    "impressions": "Mais impressões no Google",
    "name": "Nome (A–Z)"
  },
  "msg": {
    "loadFailed": "Não foi possível carregar a lista de categorias.",
    "syncFailed": "Não foi possível atualizar a lista.",
    "syncStarted": "Atualização da lista iniciada.",
    "queriesFailed": "Não foi possível carregar as pesquisas desta página.",
    "startFailed": "Não foi possível começar a escrever.",
    "started": "Redação iniciada.",
    "readFailed": "Não foi possível carregar o resultado.",
    "saveFailed": "Não foi possível salvar as suas edições.",
    "pickOne": "Marque pelo menos um item.",
    "sendFailed": "Não foi possível enviar para o seu site.",
    "sending": "Enviando para o seu site."
  },
  "page": {
    "title": "Páginas de categorias e marcas",
    "intro": "Para cada página de categoria, coleção ou marca, a Sevof escreve texto SEO, título e meta descrição para o Google e perguntas frequentes — com base nos produtos dela e nas pesquisas para as quais o Google já mostra a página. Nada vai ao ar sem a sua aprovação.",
    "freeTrial": "No plano gratuito você pode testar isso em {count} categorias",
    "freeLeft": " (restam {count})",
    "list": "Categorias",
    "reading": "Lendo do seu site…",
    "lastSynced": "Lista atualizada em: {date}",
    "neverSynced": "A lista ainda não foi lida do seu site",
    "syncButton": "Atualizar lista a partir do site",
    "search": "Pesquisar categorias…",
    "noGsc": "O Search Console não está conectado a este site, então o texto é escrito sem pesquisas reais do Google. Conecte o Search Console para cobrir as frases exatas em que o seu site aparece.",
    "loading": "Carregando…",
    "empty": "Nenhuma categoria encontrada. Clique em “Atualizar lista a partir do site”.",
    "written": "Escrito",
    "inProgress": "Em andamento",
    "products": {
      "one": "{count} produto",
      "other": "{count} produtos"
    },
    "noText": "Sem texto",
    "words": {
      "one": "{count} palavra de texto",
      "other": "{count} palavras de texto"
    },
    "noSeoTitle": "Sem título SEO",
    "noMeta": "Sem meta descrição",
    "impressions": {
      "one": "{count} impressão",
      "other": "{count} impressões"
    },
    "position": " · posição {count}",
    "googleSearches": "Pesquisas do Google",
    "prev": "Anterior",
    "pageOf": "Página {page} de {last}",
    "next": "Próxima",
    "promptPlaceholder": "Instruções personalizadas para “{name}” (opcional): tom, pontos que devem entrar, coisas a evitar…",
    "selected": {
      "one": "{count} categoria selecionada",
      "other": "{count} categorias selecionadas"
    },
    "tooMany": " — mais do que o plano gratuito permite",
    "pickQueries": "Escolher pesquisas-alvo",
    "write": "Escrever texto SEO",
    "results": "Resultados",
    "refresh": "Atualizar",
    "noResults": "Nada foi escrito ainda. Escolha algumas categorias na lista acima.",
    "missing": "Faltava nesta página: {fields}",
    "retry": "Tentar novamente",
    "view": "Ver texto",
    "review": "Revisar e aprovar"
  },
  "queries": {
    "title": "Pesquisas do Google para “{name}”",
    "intro": "Estas são as frases para as quais o Google mostrou esta página. Toda frase marcada é coberta no texto. Não marque frases que canibalizam outra página do seu site.",
    "none": "Não há dados do Search Console para esta página (ou o Search Console não está conectado). O texto será baseado no nome da categoria, nas subcategorias e nos produtos.",
    "stats": "{impressions} impressões · {clicks} cliques",
    "picked": {
      "one": "{count} frase selecionada",
      "other": "{count} frases selecionadas"
    },
    "start": "Escrever texto com estas frases"
  },
  "detail": {
    "published": "Este texto está publicado no seu site. O texto curto aparece no topo da página e o texto completo abaixo da lista de produtos.",
    "uncovered": "Estas frases não estão cobertas no texto: {list}. Se forem importantes, adicione-as você mesmo.",
    "sellerInput": "Informações que só você conhece e que não estão no texto: {list}",
    "current": {
      "one": "Texto atual desta página no seu site ({count} palavra) — ao aprovar, ele é substituído pelo texto novo (a versão anterior é mantida no seu site)",
      "other": "Texto atual desta página no seu site ({count} palavras) — ao aprovar, ele é substituído pelo texto novo (a versão anterior é mantida no seu site)"
    },
    "yourEdit": "Sua edição",
    "preview": {
      "one": "Prévia ({count} palavra)",
      "other": "Prévia ({count} palavras)"
    },
    "chars": {
      "one": "{count} caractere",
      "other": "{count} caracteres"
    },
    "titleTip": "· O Google recomenda até 60 caracteres",
    "metaTip": "· O Google recomenda até 155 caracteres",
    "currentOnSite": "· Atualmente no site: {value}",
    "ticked": {
      "one": "{count} item marcado",
      "other": "{count} itens marcados"
    },
    "save": "Salvar edições",
    "approve": "Aprovar e publicar",
    "removeQuestion": "Remover esta pergunta",
    "addQuestion": "Adicionar pergunta"
  },
  "taxonomy": {
    "collections": "Coleções",
    "productCategories": "Categorias de produtos",
    "brand": "Marcas",
    "productTag": "Tags de produtos",
    "postCategories": "Categorias de posts",
    "postTag": "Tags de posts"
  },
  "hintShopify": {
    "intro": "Aparece no início da descrição da coleção.",
    "description": "O texto SEO principal, dentro da descrição da coleção; onde aparece na página depende do seu tema Shopify.",
    "faq": "Adicionadas no final da descrição da coleção como perguntas e respostas."
  }
};

export default category;
