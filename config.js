// ===== শুধু এই ফাইলটা edit করুন =====
const DEVELOPER = "Sample Developer";
const EMAIL = "";  // খালি রাখলে email দেখাবে না, শুধু form থাকবে
const FORM_URL = "https://docs.google.com/forms/d/e/1FAIpQLScyMHgCQBCRlVrxkxCJuB6c1c78TnckiJffYx4kq25ybGRnXA/viewform";
const FORM_APP_FIELD = "entry.2034268381";  // form এর "App name" ঘর, app এর নাম নিজে থেকে বসে

// প্রতিটা app এর জন্য একটা block। বাঁ পাশের key-টা URL এ যাবে: ?app=appx
// true/false অবশ্যই app যা করে তার সাথে মিলিয়ে দিন।
const APPS = {
  appx: {
    name: "App X",
    updated: "December 23, 2026",
    localData: true,      // user এর data ফোনেই save হয়
    account: false,       // login / account আছে
    ads: false,           // AdMob বা অন্য ad SDK
    analytics: false,     // Firebase ইত্যাদি analytics / crash report
    subscription: false,  // in-app purchase / subscription
    health: false,        // health data বা HealthKit
    thirdPartyAI: "",     // AI service এ data গেলে নাম লিখুন, যেমন "OpenAI"
    otherServices: [],    // যেমন ["RevenueCat (purchase management)"]
    permissions: []       // যেমন ["Camera: to scan documents", "Location: to show nearby places"]
  }
};
