import type en from "../en/auth";

const auth: typeof en = {
  "signup": {
    "title": "Hesabınızı oluşturun",
    "subtitle": "Gmail, Yahoo, Outlook veya iCloud adresinizle ücretsiz başlayın.",
    "submit": "Hesap oluştur",
    "button": "Kaydol",
    "google": "Google ile kaydol",
    "passwordHint": "En az 8 karakter",
    "haveAccount": "Zaten hesabınız var mı?"
  },
  "login": {
    "submit": "Giriş yap",
    "google": "Google ile giriş yap",
    "noAccount": "Sevof'ta yeni misiniz?",
    "trustedBy": "{count} müşteri bize güveniyor",
    "trustedCount": "1.000+",
    "googleSigningIn": "Google ile giriş yapılıyor…",
    "eyebrow": "// Giriş yapın veya hesap oluşturun",
    "title": "Hesabınıza giriş yapın",
    "subtitle": "Devam etmek için Gmail, Yahoo, Outlook veya iCloud adresinizi kullanın.",
    "emailLabel": "E-posta adresi",
    "emailPlaceholder": "adiniz@gmail.com",
    "checking": "Kontrol ediliyor…"
  },
  "otp": {
    "title": "Doğrulama kodunu girin",
    "codeLabel": "Doğrulama kodu",
    "submit": "Giriş yap",
    "resend": "Kodu tekrar gönder",
    "resendIn": "{seconds} sn sonra tekrar gönder",
    "digitAria": "{total} haneden {index}. hane"
  },
  "email": {
    "showPassword": "Şifreyi göster",
    "hidePassword": "Şifreyi gizle",
    "eyebrow": "// E-posta ile devam edin",
    "title": "Şifrenizi girin",
    "forAccount": "Hesap: {email}",
    "passwordLabel": "Şifre",
    "editEmail": "Başka bir e-posta kullan"
  },
  "emailVerify": {
    "eyebrow": "// E-postanızı doğrulayın",
    "sentTo": "Doğrulama kodunu şu adrese gönderdik: {email}",
    "submit": "Doğrula ve giriş yap"
  },
  "admin": {
    "title": "Yönetici girişi",
    "phonePlaceholder": "Yöneticinin cep telefonu",
    "signingIn": "Giriş yapılıyor…",
    "impersonateTitle": "Bir kullanıcının hesabını aç",
    "goToDashboard": "Panele git",
    "loginFailed": "Yönetici girişi başarısız oldu.",
    "impersonateFailed": "Bu kullanıcının hesabı açılamadı.",
    "impersonating": "Kullanıcının hesabı açılıyor…"
  },
  "captcha": {
    "label": "Kısa güvenlik kontrolü",
    "clickToChange": "Yeni soru için tıklayın",
    "answer": "Cevap",
    "newQuestion": "Yeni soru",
    "required": "Lütfen güvenlik sorusunu yanıtlayın.",
    "wrong": "Cevap yanlış. Yeni soruyla tekrar deneyin."
  },
  "errors": {
    "googleFailed": "Google ile giriş yapılamadı. Lütfen tekrar deneyin.",
    "invalidEmail": "Bu e-posta adresi geçerli görünmüyor.",
    "emailProvider": "Lütfen Gmail, Yahoo, Outlook veya iCloud gibi bilinen bir sağlayıcıdan e-posta adresi kullanın.",
    "emailCodeIncomplete": "Lütfen kodun 6 hanesinin tamamını girin.",
    "codeWrong": "Bu kod doğru değil.",
    "resendFailed": "Kod tekrar gönderilemedi. Lütfen tekrar deneyin.",
    "passwordShort": "Şifreniz en az 8 karakter olmalı.",
    "accountExists": "Bu e-postayla zaten bir hesap var. Şifrenizle veya Google ile giriş yapın.",
    "accountMissing": "Bu e-postayla bir hesap bulamadık. Adresi kontrol edin veya kaydolun.",
    "googleUnavailable": "Google girişi yüklenmedi. Bağlantınızı veya reklam engelleyicinizi kontrol edip düğmeye yeniden basın."
  },
  "profile": {
    "title": "Hesabınız",
    "intro": "Hesap bilgilerinizi burada görüp düzenleyebilirsiniz. E-postanızı değiştirmek için yeni adrese bir doğrulama kodu göndeririz.",
    "back": "Geri",
    "loadFailed": "Hesap bilgileriniz yüklenemedi.",
    "name": "Ad soyad",
    "optional": "(isteğe bağlı)",
    "save": "Kaydet",
    "saving": "Kaydediliyor…",
    "saved": "Kaydedildi.",
    "saveFailed": "Kaydedilemedi.",
    "email": "E-posta",
    "newEmail": "Yeni e-posta",
    "notSet": "Belirtilmedi",
    "verified": "Doğrulandı",
    "unverified": "Doğrulanmadı",
    "change": "Değiştir",
    "add": "Ekle",
    "sendCode": "Doğrulama kodu gönder",
    "sending": "Gönderiliyor…",
    "cancel": "İptal",
    "sendFailed": "Kod gönderilemedi.",
    "verifyFailed": "Kod doğrulanamadı.",
    "enterCode": "{email} adresine gönderdiğimiz 6 haneli kodu girin.",
    "code": "Doğrulama kodu",
    "checking": "Kontrol ediliyor…",
    "verifySave": "Doğrula ve kaydet",
    "edit": "Düzenle",
    "resend": "Kodu yeniden gönder",
    "memberSince": "{date} tarihinden beri üye",
    "billing": "Faturalandırma ve ödeme geçmişi",
    "billingHint": "Her satın alma için makbuzu yazdırabilir veya yazdırma penceresinde “PDF olarak kaydet”i seçebilirsiniz.",
    "paymentsFailed": "Ödeme geçmişiniz yüklenemedi.",
    "noPayments": "Henüz satın alma yok.",
    "getReceipt": "Makbuzu al",
    "purchase": "{plan} paketi — {months}",
    "months": {
      "one": "{count} ay",
      "other": "{count} ay"
    },
    "gatewayStripe": "Kart (Stripe)",
    "receipt": "Ödeme makbuzu",
    "paid": "Ödendi",
    "receiptNo": "Makbuz numarası",
    "paidOn": "Ödeme tarihi",
    "buyer": "Müşteri",
    "description": "Açıklama",
    "method": "Ödeme yöntemi",
    "reference": "Referans",
    "amountPaid": "Ödenen tutar",
    "receiptNote": "Bu makbuz Sevof hesabınızdan otomatik olarak düzenlenmiştir."
  }
};

export default auth;
