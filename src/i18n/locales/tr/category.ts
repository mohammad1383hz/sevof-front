import type en from "../en/category";

const category: typeof en = {
  "field": {
    "intro": "Sayfanın üstünde kısa metin",
    "description": "Tam SEO metni (ürünlerin altında)",
    "faq": "SSS",
    "seo_title": "SEO başlığı",
    "meta_description": "Meta açıklama",
    "focus_keyword": "Odak anahtar kelime"
  },
  "hint": {
    "intro": "Sayfanın üstünde, ürün listesinin üzerinde gösterilen bir iki cümle.",
    "description": "Ana SEO metni. Alışveriş yapanların önce ürünleri görmesi için ürün listesinin altında gösterilir.",
    "faq": "Sayfanın altında akordeon olarak gösterilir ve Google için FAQPage şemasıyla işaretlenir."
  },
  "status": {
    "pending": "Sırada",
    "analyzing": "Yazılıyor",
    "ready": "İncelemeye hazır",
    "approved": "Gönderiliyor",
    "published": "Sitenizde yayınlandı",
    "failed": "Hata"
  },
  "filter": {
    "all": "Tümü",
    "no_text": "Metin yok",
    "has_text": "Metin var",
    "optimized": "Yazıldı"
  },
  "sort": {
    "items": "En çok ürün",
    "impressions": "En çok Google gösterimi",
    "name": "Ad (A–Z)"
  },
  "msg": {
    "loadFailed": "Kategori listesi yüklenemedi.",
    "syncFailed": "Liste güncellenemedi.",
    "syncStarted": "Liste güncellemesi başladı.",
    "queriesFailed": "Bu sayfanın aramaları yüklenemedi.",
    "startFailed": "Yazım başlatılamadı.",
    "started": "Yazım başladı.",
    "readFailed": "Sonuç yüklenemedi.",
    "saveFailed": "Düzenlemeleriniz kaydedilemedi.",
    "pickOne": "En az bir öğe işaretleyin.",
    "sendFailed": "Sitenize gönderilemedi.",
    "sending": "Sitenize gönderiliyor."
  },
  "page": {
    "title": "Kategori ve marka sayfaları",
    "intro": "Sevof her kategori, koleksiyon veya marka sayfası için SEO metni, Google başlığı ve meta açıklaması ile SSS yazar — sayfadaki ürünlere ve Google'ın sayfayı zaten gösterdiği aramalara dayanarak. Onayınız olmadan hiçbir şey yayına girmez.",
    "freeTrial": "Ücretsiz pakette bunu {count} kategoride deneyebilirsiniz",
    "freeLeft": " ({count} kaldı)",
    "list": "Kategoriler",
    "reading": "Sitenizden okunuyor…",
    "lastSynced": "Liste son güncelleme: {date}",
    "neverSynced": "Liste henüz sitenizden okunmadı",
    "syncButton": "Listeyi siteden güncelle",
    "search": "Kategori ara…",
    "noGsc": "Bu site için Search Console bağlı değil; bu yüzden metin gerçek Google aramaları olmadan yazılır. Sitenizin göründüğü ifadeleri birebir kapsamak için Search Console'u bağlayın.",
    "loading": "Yükleniyor…",
    "empty": "Kategori bulunamadı. “Listeyi siteden güncelle” düğmesine tıklayın.",
    "written": "Yazıldı",
    "inProgress": "Devam ediyor",
    "products": {
      "one": "{count} ürün",
      "other": "{count} ürün"
    },
    "noText": "Metin yok",
    "words": {
      "one": "{count} kelime metin",
      "other": "{count} kelime metin"
    },
    "noSeoTitle": "SEO başlığı yok",
    "noMeta": "Meta açıklama yok",
    "impressions": {
      "one": "{count} gösterim",
      "other": "{count} gösterim"
    },
    "position": " · sıra {count}",
    "googleSearches": "Google aramaları",
    "prev": "Önceki",
    "pageOf": "Sayfa {page}/{last}",
    "next": "Sonraki",
    "promptPlaceholder": "“{name}” için özel talimatlar (isteğe bağlı): ton, yer alması gereken noktalar, kaçınılacak şeyler…",
    "selected": {
      "one": "{count} kategori seçildi",
      "other": "{count} kategori seçildi"
    },
    "tooMany": " — ücretsiz paketin izin verdiğinden fazla",
    "pickQueries": "Hedef aramaları seç",
    "write": "SEO metni yaz",
    "results": "Sonuçlar",
    "refresh": "Yenile",
    "noResults": "Henüz bir şey yazılmadı. Yukarıdaki listeden birkaç kategori seçin.",
    "missing": "Bu sayfada eksik olanlar: {fields}",
    "retry": "Tekrar dene",
    "view": "Metni gör",
    "review": "İncele ve onayla"
  },
  "queries": {
    "title": "“{name}” için Google aramaları",
    "intro": "Bunlar Google'ın bu sayfayı gösterdiği ifadelerdir. İşaretlediğiniz her ifade metinde ele alınır. Sitenizdeki başka bir sayfayla çakışan (yamyamlık yapan) ifadeleri işaretlemeyin.",
    "none": "Bu sayfa için Search Console verisi yok (veya Search Console bağlı değil). Metin kategori adına, alt kategorilere ve ürünlere göre yazılır.",
    "stats": "{impressions} gösterim · {clicks} tıklama",
    "picked": {
      "one": "{count} ifade seçildi",
      "other": "{count} ifade seçildi"
    },
    "start": "Bu ifadelerle metin yaz"
  },
  "detail": {
    "published": "Bu metin sitenizde yayında. Kısa metin sayfanın üstünde, tam metin ürün listesinin altında görünür.",
    "uncovered": "Bu ifadeler metinde ele alınmadı: {list}. Önemliyse kendiniz ekleyin.",
    "sellerInput": "Yalnızca sizin bildiğiniz ve metinde olmayan bilgiler: {list}",
    "current": {
      "one": "Bu sayfanın sitenizdeki mevcut metni ({count} kelime) — onaylarsanız yeni metinle değiştirilir (önceki sürüm sitenizde saklanır)",
      "other": "Bu sayfanın sitenizdeki mevcut metni ({count} kelime) — onaylarsanız yeni metinle değiştirilir (önceki sürüm sitenizde saklanır)"
    },
    "yourEdit": "Sizin düzenlemeniz",
    "preview": {
      "one": "Önizleme ({count} kelime)",
      "other": "Önizleme ({count} kelime)"
    },
    "chars": {
      "one": "{count} karakter",
      "other": "{count} karakter"
    },
    "titleTip": "· Google 60 karaktere kadar öneriyor",
    "metaTip": "· Google 155 karaktere kadar öneriyor",
    "currentOnSite": "· Sitede şu an: {value}",
    "ticked": {
      "one": "{count} öğe işaretlendi",
      "other": "{count} öğe işaretlendi"
    },
    "save": "Düzenlemeleri kaydet",
    "approve": "Onayla ve yayınla",
    "removeQuestion": "Bu soruyu kaldır",
    "addQuestion": "Soru ekle"
  },
  "taxonomy": {
    "collections": "Koleksiyonlar",
    "productCategories": "Ürün kategorileri",
    "brand": "Markalar",
    "productTag": "Ürün etiketleri",
    "postCategories": "Yazı kategorileri",
    "postTag": "Yazı etiketleri"
  },
  "hintShopify": {
    "intro": "Koleksiyon açıklamasının başında gösterilir.",
    "description": "Koleksiyon açıklamasına yerleştirilen ana SEO metni; sayfada nerede görüneceği Shopify temanıza bağlıdır.",
    "faq": "Koleksiyon açıklamasının sonuna soru-cevap olarak eklenir."
  }
};

export default category;
