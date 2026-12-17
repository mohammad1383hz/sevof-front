import { plural } from "../../plural";

const auth = {
  "login": {
    "trustedBy": "Trusted by {count} customers",
    "trustedCount": "1,000+",
    "googleSigningIn": "Signing you in with Google…",
    "eyebrow": "// Sign in or create an account",
    "title": "Sign in to your account",
    "subtitle": "Use your Gmail, Yahoo, Outlook or iCloud address to continue.",
    "emailLabel": "Email address",
    "emailPlaceholder": "you@gmail.com",
    "checking": "Checking…"
  },
  "otp": {
    "title": "Enter your verification code",
    "codeLabel": "Verification code",
    "submit": "Sign in",
    "resend": "Resend code",
    "resendIn": "Resend in {seconds}s",
    "digitAria": "Digit {index} of {total}"
  },
  "email": {
    "eyebrow": "// Continue with email",
    "title": "Enter your password",
    "forAccount": "for {email}",
    "passwordLabel": "Password",
    "editEmail": "Use a different email"
  },
  "emailVerify": {
    "eyebrow": "// Confirm your email",
    "sentTo": "We emailed a verification code to {email}.",
    "submit": "Verify and sign in"
  },
  "admin": {
    "title": "Admin sign-in",
    "phonePlaceholder": "Admin mobile number",
    "signingIn": "Signing in…",
    "impersonateTitle": "Open a user's account",
    "goToDashboard": "Open dashboard",
    "loginFailed": "Admin sign-in failed.",
    "impersonateFailed": "Couldn't open that user's account.",
    "impersonating": "Opening the user's account…"
  },
  "captcha": {
    "label": "Quick security check",
    "clickToChange": "Click for a new question",
    "answer": "Answer",
    "newQuestion": "New question",
    "required": "Please answer the security question.",
    "wrong": "That answer isn't right. Try the new question."
  },
  "errors": {
    "googleFailed": "Google sign-in didn't work. Please try again.",
    "invalidEmail": "That email address doesn't look right.",
    "emailProvider": "Please use an email from a well-known provider such as Gmail, Yahoo, Outlook or iCloud.",
    "emailCodeIncomplete": "Please enter all 6 digits of the code.",
    "codeWrong": "That code isn't correct.",
    "resendFailed": "We couldn't resend the code. Please try again.",
    "passwordShort": "Your password needs at least 6 characters."
  },
  "profile": {
    "title": "Your account",
    "intro": "See and edit your account details here. To change your email, we'll send a verification code to the new address.",
    "back": "Back",
    "loadFailed": "Couldn't load your account details.",
    "name": "Full name",
    "optional": "(optional)",
    "save": "Save",
    "saving": "Saving…",
    "saved": "Saved.",
    "saveFailed": "Couldn't save.",
    "email": "Email",
    "newEmail": "New email",
    "notSet": "Not set",
    "verified": "Verified",
    "unverified": "Not verified",
    "change": "Change",
    "add": "Add",
    "sendCode": "Send verification code",
    "sending": "Sending…",
    "cancel": "Cancel",
    "sendFailed": "Couldn't send the code.",
    "verifyFailed": "Couldn't verify the code.",
    "enterCode": "Enter the 6-digit code we sent to {email}.",
    "code": "Verification code",
    "checking": "Checking…",
    "verifySave": "Verify and save",
    "edit": "Edit",
    "resend": "Resend code",
    "memberSince": "Member since {date}",
    "billing": "Billing and payment history",
    "billingHint": "For each purchase you can print the receipt, or choose “Save as PDF” in the print dialog.",
    "paymentsFailed": "Couldn't load your payment history.",
    "noPayments": "No purchases yet.",
    "getReceipt": "Get receipt",
    "purchase": "{plan} plan — {months}",
    "months": plural({"one":"{count} month","other":"{count} months"}),
    "gatewayStripe": "Card (Stripe)",
    "receipt": "Payment receipt",
    "paid": "Paid",
    "receiptNo": "Receipt number",
    "paidOn": "Payment date",
    "buyer": "Customer",
    "description": "Description",
    "method": "Payment method",
    "reference": "Reference",
    "amountPaid": "Amount paid",
    "receiptNote": "This receipt was issued automatically from your Sevof account."
  }
};

export default auth;
