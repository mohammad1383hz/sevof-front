import { plural } from "../../plural";

const category = {
  "field": {
    "intro": "Short text at the top of the page",
    "description": "Full SEO text (below the products)",
    "faq": "FAQ",
    "seo_title": "SEO title",
    "meta_description": "Meta description",
    "focus_keyword": "Focus keyword"
  },
  "hint": {
    "intro": "One or two sentences shown at the top of the page, above the product list.",
    "description": "The main SEO text. It's shown below the product list so shoppers see the products first.",
    "faq": "Shown as an accordion at the bottom of the page and marked up with FAQPage schema for Google."
  },
  "status": {
    "pending": "Queued",
    "analyzing": "Writing",
    "ready": "Ready to review",
    "approved": "Sending",
    "published": "Published on your site",
    "failed": "Error"
  },
  "filter": {
    "all": "All",
    "no_text": "No text",
    "has_text": "Has text",
    "optimized": "Written"
  },
  "sort": {
    "items": "Most products",
    "impressions": "Most Google impressions",
    "name": "Name (A–Z)"
  },
  "msg": {
    "loadFailed": "Couldn't load the category list.",
    "syncFailed": "Couldn't update the list.",
    "syncStarted": "List update started.",
    "queriesFailed": "Couldn't load this page's searches.",
    "startFailed": "Couldn't start writing.",
    "started": "Writing started.",
    "readFailed": "Couldn't load the result.",
    "saveFailed": "Couldn't save your edits.",
    "pickOne": "Tick at least one item.",
    "sendFailed": "Couldn't send it to your site.",
    "sending": "Sending to your site."
  },
  "page": {
    "title": "Category and brand pages",
    "intro": "For each category, collection or brand page, Sevof writes SEO text, a Google title and meta description, and FAQs — based on the products in it and the searches Google already shows the page for. Nothing goes live without your approval.",
    "freeTrial": "On the free plan you can try this on {count} categories",
    "freeLeft": " ({count} left)",
    "list": "Categories",
    "reading": "Reading from your site…",
    "lastSynced": "List last updated: {date}",
    "neverSynced": "The list hasn't been read from your site yet",
    "syncButton": "Update list from site",
    "search": "Search categories…",
    "noGsc": "Search Console isn't connected for this site, so text is written without real Google searches. Connect Search Console to cover the exact phrases your site is seen for.",
    "loading": "Loading…",
    "empty": "No categories found. Click “Update list from site”.",
    "written": "Written",
    "inProgress": "In progress",
    "products": plural({"one":"{count} product","other":"{count} products"}),
    "noText": "No text",
    "words": plural({"one":"{count} word of text","other":"{count} words of text"}),
    "noSeoTitle": "No SEO title",
    "noMeta": "No meta description",
    "impressions": plural({"one":"{count} impression","other":"{count} impressions"}),
    "position": " · position {count}",
    "googleSearches": "Google searches",
    "prev": "Previous",
    "pageOf": "Page {page} of {last}",
    "next": "Next",
    "promptPlaceholder": "Custom instructions for “{name}” (optional): tone, points to include, things to avoid…",
    "selected": plural({"one":"{count} category selected","other":"{count} categories selected"}),
    "tooMany": " — more than the free plan allows",
    "pickQueries": "Choose target searches",
    "write": "Write SEO text",
    "results": "Results",
    "refresh": "Refresh",
    "noResults": "Nothing written yet. Pick a few categories from the list above.",
    "missing": "This page was missing: {fields}",
    "retry": "Try again",
    "view": "View text",
    "review": "Review and approve"
  },
  "queries": {
    "title": "Google searches for “{name}”",
    "intro": "These are the phrases Google has shown this page for. Every phrase you tick is covered in the text. Don't tick phrases that cannibalize another page on your site.",
    "none": "There's no Search Console data for this page (or Search Console isn't connected). The text will be based on the category name, its subcategories and its products.",
    "stats": "{impressions} impressions · {clicks} clicks",
    "picked": plural({"one":"{count} phrase selected","other":"{count} phrases selected"}),
    "start": "Write text with these phrases"
  },
  "detail": {
    "published": "This text is live on your site. The short text appears at the top of the page and the full text below the product list.",
    "uncovered": "These phrases aren't covered in the text: {list}. If they matter, add them yourself.",
    "sellerInput": "Information only you know that isn't in the text: {list}",
    "current": plural({"one":"Current text of this page on your site ({count} word) — approving replaces it with the new text (the previous version is kept on your site)","other":"Current text of this page on your site ({count} words) — approving replaces it with the new text (the previous version is kept on your site)"}),
    "yourEdit": "Your edit",
    "preview": plural({"one":"Preview ({count} word)","other":"Preview ({count} words)"}),
    "chars": plural({"one":"{count} character","other":"{count} characters"}),
    "titleTip": "· Google recommends up to 60 characters",
    "metaTip": "· Google recommends up to 155 characters",
    "currentOnSite": "· Currently on site: {value}",
    "ticked": plural({"one":"{count} item ticked","other":"{count} items ticked"}),
    "save": "Save edits",
    "approve": "Approve and publish",
    "removeQuestion": "Remove this question",
    "addQuestion": "Add question"
  },
  "taxonomy": {
    "collections": "Collections",
    "productCategories": "Product categories",
    "brand": "Brands",
    "productTag": "Product tags",
    "postCategories": "Post categories",
    "postTag": "Post tags"
  },
  "hintShopify": {
    "intro": "Shown at the start of the collection description.",
    "description": "The main SEO text, placed in the collection description; where it appears on the page depends on your Shopify theme.",
    "faq": "Added at the end of the collection description as questions and answers."
  }
};

export default category;
