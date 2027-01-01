import type en from "../en/auth";

const auth: typeof en = {
  "signup": {
    "title": "أنشئ حسابك",
    "subtitle": "ابدأ مجانًا ببريدك على Gmail أو Yahoo أو Outlook أو iCloud.",
    "submit": "إنشاء الحساب",
    "button": "إنشاء حساب",
    "google": "التسجيل باستخدام Google",
    "passwordHint": "8 أحرف على الأقل",
    "haveAccount": "لديك حساب بالفعل؟"
  },
  "login": {
    "submit": "تسجيل الدخول",
    "google": "تسجيل الدخول باستخدام Google",
    "noAccount": "جديد على Sevof؟",
    "trustedBy": "يثق بنا {count} عميل",
    "trustedCount": "أكثر من 1,000",
    "googleSigningIn": "جارٍ تسجيل الدخول عبر جوجل…",
    "eyebrow": "// تسجيل الدخول أو إنشاء حساب",
    "title": "سجّل الدخول إلى حسابك",
    "subtitle": "استخدم بريدك على Gmail أو Yahoo أو Outlook أو iCloud للمتابعة.",
    "emailLabel": "البريد الإلكتروني",
    "emailPlaceholder": "you@gmail.com",
    "checking": "جارٍ التحقق…"
  },
  "otp": {
    "title": "أدخل رمز التحقق",
    "codeLabel": "رمز التحقق",
    "submit": "تسجيل الدخول",
    "resend": "إعادة إرسال الرمز",
    "resendIn": "إعادة الإرسال بعد {seconds} ث",
    "digitAria": "الخانة {index} من {total}"
  },
  "email": {
    "showPassword": "إظهار كلمة المرور",
    "hidePassword": "إخفاء كلمة المرور",
    "eyebrow": "// المتابعة بالبريد الإلكتروني",
    "title": "أدخل كلمة المرور",
    "forAccount": "للحساب {email}",
    "passwordLabel": "كلمة المرور",
    "editEmail": "استخدام بريد آخر"
  },
  "emailVerify": {
    "eyebrow": "// تأكيد البريد الإلكتروني",
    "sentTo": "أرسلنا رمز التحقق إلى {email}.",
    "submit": "تحقّق وسجّل الدخول"
  },
  "admin": {
    "title": "دخول المسؤول",
    "phonePlaceholder": "رقم جوال المسؤول",
    "signingIn": "جارٍ تسجيل الدخول…",
    "impersonateTitle": "فتح حساب مستخدم",
    "goToDashboard": "الانتقال إلى لوحة التحكم",
    "loginFailed": "تعذّر دخول المسؤول.",
    "impersonateFailed": "تعذّر فتح حساب هذا المستخدم.",
    "impersonating": "جارٍ فتح حساب المستخدم…"
  },
  "captcha": {
    "label": "تحقّق أمني سريع",
    "clickToChange": "انقر للحصول على سؤال جديد",
    "answer": "الإجابة",
    "newQuestion": "سؤال جديد",
    "required": "يُرجى الإجابة عن سؤال التحقق.",
    "wrong": "الإجابة غير صحيحة. جرّب السؤال الجديد."
  },
  "errors": {
    "googleFailed": "تعذّر تسجيل الدخول عبر جوجل. يُرجى المحاولة مرة أخرى.",
    "invalidEmail": "يبدو أن البريد الإلكتروني غير صحيح.",
    "emailProvider": "يُرجى استخدام بريد من مزوّد معروف مثل Gmail أو Yahoo أو Outlook أو iCloud.",
    "emailCodeIncomplete": "يُرجى إدخال الأرقام الستة للرمز.",
    "codeWrong": "الرمز غير صحيح.",
    "resendFailed": "تعذّرت إعادة إرسال الرمز. يُرجى المحاولة مرة أخرى.",
    "passwordShort": "يجب ألّا تقل كلمة المرور عن 8 أحرف.",
    "accountExists": "يوجد حساب بهذا البريد بالفعل. سجّل الدخول بكلمة المرور أو باستخدام Google.",
    "accountMissing": "لم نجد حسابًا بهذا البريد. تحقّق من العنوان أو أنشئ حسابًا.",
    "googleUnavailable": "لم يتم تحميل تسجيل الدخول عبر Google. تحقّق من اتصالك أو من مانع الإعلانات ثم اضغط الزر مرة أخرى."
  },
  "profile": {
    "title": "حسابك",
    "intro": "اعرض بيانات حسابك وعدّلها هنا. لتغيير بريدك الإلكتروني سنرسل رمز تحقق إلى العنوان الجديد.",
    "back": "رجوع",
    "loadFailed": "تعذّر تحميل بيانات حسابك.",
    "name": "الاسم الكامل",
    "optional": "(اختياري)",
    "save": "حفظ",
    "saving": "جارٍ الحفظ…",
    "saved": "تم الحفظ.",
    "saveFailed": "تعذّر الحفظ.",
    "email": "البريد الإلكتروني",
    "newEmail": "بريد إلكتروني جديد",
    "notSet": "غير محدد",
    "verified": "موثّق",
    "unverified": "غير موثّق",
    "change": "تغيير",
    "add": "إضافة",
    "sendCode": "إرسال رمز التحقق",
    "sending": "جارٍ الإرسال…",
    "cancel": "إلغاء",
    "sendFailed": "تعذّر إرسال الرمز.",
    "verifyFailed": "تعذّر التحقق من الرمز.",
    "enterCode": "أدخل الرمز المكوّن من 6 أرقام الذي أرسلناه إلى {email}.",
    "code": "رمز التحقق",
    "checking": "جارٍ التحقق…",
    "verifySave": "تحقق واحفظ",
    "edit": "تعديل",
    "resend": "إعادة إرسال الرمز",
    "memberSince": "عضو منذ {date}",
    "billing": "الفوترة وسجل المدفوعات",
    "billingHint": "لكل عملية شراء يمكنك طباعة الإيصال أو اختيار «حفظ بصيغة PDF» في نافذة الطباعة.",
    "paymentsFailed": "تعذّر تحميل سجل مدفوعاتك.",
    "noPayments": "لا توجد مشتريات بعد.",
    "getReceipt": "الحصول على الإيصال",
    "purchase": "خطة {plan} — {months}",
    "months": {
      "one": "{count} شهر",
      "other": "{count} أشهر"
    },
    "gatewayStripe": "بطاقة (Stripe)",
    "receipt": "إيصال الدفع",
    "paid": "مدفوع",
    "receiptNo": "رقم الإيصال",
    "paidOn": "تاريخ الدفع",
    "buyer": "العميل",
    "description": "الوصف",
    "method": "طريقة الدفع",
    "reference": "المرجع",
    "amountPaid": "المبلغ المدفوع",
    "receiptNote": "صدر هذا الإيصال تلقائيًا من حسابك في Sevof."
  }
};

export default auth;
