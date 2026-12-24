export type Track = "digital-basics" | "ai-literacy" | "educators";

export type Level = "starter" | "core" | "advanced";

export type Audience =
  | "Everyone"
  | "Seniors"
  | "Students"
  | "Teachers"
  | "Small business";

export type Topic =
  | "Safety"
  | "AI"
  | "Government"
  | "Rights"
  | "Money";

export const ALL_AUDIENCES: Audience[] = [
  "Everyone",
  "Seniors",
  "Students",
  "Teachers",
  "Small business",
];

export const ALL_TOPICS: Topic[] = [
  "Safety",
  "AI",
  "Government",
  "Rights",
  "Money",
];

export type Article = {
  slug: string;
  track: Track;
  title: { en: string; hi: string; roman: string };
  summary: { en: string; hi: string };
  readingMinutes: number;
  tags: string[];
  publishedISO: string;
  updatedISO: string;
  sources: { label: string; url: string }[];
  reviewedBy?: string;
  status: "published" | "coming-soon";
  level: Level;
  audiences: Audience[];
  topics: Topic[];
  prerequisite?: string; // slug of a prerequisite lesson
  outcome?: { en: string; hi: string }; // concrete outcome, e.g. "9 settings fixed"
  pairs?: string[]; // slugs of semantically linked lessons for cross-promotion
};

export const tracks: {
  key: Track;
  name: { en: string; hi: string };
  tagline: { en: string; hi: string };
  color: "coral" | "teal" | "mustard";
  icon: string;
  audience: string;
}[] = [
  {
    key: "digital-basics",
    name: { en: "Digital Basics", hi: "डिजिटल बुनियाद" },
    tagline: {
      en: "Phone, internet, UPI  -  the everyday digital life, safely.",
      hi: "फोन, इंटरनेट, UPI  -  रोज़मर्रा की डिजिटल ज़िन्दगी, सुरक्षित।",
    },
    color: "teal",
    icon: "📱",
    audience: "First-time users · Seniors · Rural learners",
  },
  {
    key: "ai-literacy",
    name: { en: "AI Literacy", hi: "AI साक्षरता" },
    tagline: {
      en: "What AI really is, how it works, and how to use it well.",
      hi: "AI वाक़ई क्या है, कैसे काम करता है, और इसका सही उपयोग कैसे करें।",
    },
    color: "coral",
    icon: "🧠",
    audience: "Students · Working adults · Teachers",
  },
  {
    key: "educators",
    name: { en: "For Educators", hi: "शिक्षकों के लिए" },
    tagline: {
      en: "Classroom-ready lessons, worksheets and parent handouts.",
      hi: "कक्षा के लिए तैयार पाठ, वर्कशीट और अभिभावक हैंडआउट।",
    },
    color: "mustard",
    icon: "📚",
    audience: "K-12 teachers · Anganwadi · NGO trainers",
  },
];

export const articles: Article[] = [
  {
    slug: "what-is-ai",
    track: "ai-literacy",
    title: {
      en: "What is AI?",
      hi: "AI क्या है?",
      roman: "AI kya hai?",
    },
    summary: {
      en: "A plain-language introduction to Artificial Intelligence  -  no jargon, real examples from your phone.",
      hi: "आर्टिफिशियल इंटेलिजेंस का सरल परिचय  -  बिना शब्दजाल, आपके फ़ोन से उदाहरण।",
    },
    readingMinutes: 5,
    tags: ["basics", "AI", "beginners"],
    publishedISO: "2026-12-16",
    updatedISO: "2026-12-16",
    sources: [
      { label: "MeitY  -  IndiaAI Mission", url: "https://indiaai.gov.in/" },
      { label: "UNESCO  -  AI and education", url: "https://www.unesco.org/en/digital-education/artificial-intelligence" },
      { label: "NITI Aayog  -  National Strategy for AI", url: "https://www.niti.gov.in/national-strategy-artificial-intelligence" },
    ],
    status: "published",
    level: "starter",
    audiences: ["Everyone", "Students"],
    topics: ["AI"],
    outcome: { en: "AI defined in one line", hi: "AI एक line में समझ आएगा" },
    pairs: ["first-chatgpt-prompt", "spotting-deepfakes"],
  },
  {
    slug: "safe-upi-7-rules",
    track: "digital-basics",
    title: {
      en: "Safe UPI  -  7 rules",
      hi: "सुरक्षित UPI  -  7 नियम",
      roman: "Surakshit UPI  -  7 niyam",
    },
    summary: {
      en: "Seven simple rules that stop 95% of UPI frauds  -  screenshot-able and shareable on WhatsApp.",
      hi: "सात सरल नियम जो 95% UPI फ्रॉड रोकते हैं  -  WhatsApp पर शेयर करने योग्य।",
    },
    readingMinutes: 4,
    tags: ["UPI", "safety", "scams"],
    publishedISO: "2026-11-30",
    updatedISO: "2026-11-30",
    sources: [
      { label: "NPCI  -  Safe UPI practices", url: "https://www.npci.org.in/what-we-do/upi/product-overview" },
      { label: "RBI  -  Digital payments awareness", url: "https://rbi.org.in/" },
      { label: "I4C  -  National Cyber Crime Portal", url: "https://cybercrime.gov.in/" },
      { label: "MeitY  -  Cyber Jaagrookta", url: "https://www.csk.gov.in/" },
    ],
    status: "published",
    level: "starter",
    audiences: ["Everyone", "Seniors"],
    topics: ["Safety", "Money"],
    outcome: { en: "7 rules learned", hi: "7 नियम सीखें" },
    pairs: ["top-scams-2026", "protect-your-whatsapp"],
  },
  {
    slug: "spotting-deepfakes",
    track: "ai-literacy",
    title: {
      en: "Spotting deepfakes",
      hi: "डीपफेक कैसे पहचानें",
      roman: "Deepfake kaise pehchanein",
    },
    summary: {
      en: "AI-made fake videos look real. Here are the five tell-tale signs anyone can check.",
      hi: "AI से बने नकली वीडियो असली लगते हैं। यहाँ पाँच पहचान हैं जो कोई भी देख सकता है।",
    },
    readingMinutes: 6,
    tags: ["deepfake", "AI", "misinformation"],
    publishedISO: "2026-12-16",
    updatedISO: "2026-12-16",
    sources: [
      { label: "MeitY  -  IT Rules 2021 (deepfake advisory)", url: "https://www.meity.gov.in/" },
      { label: "PIB  -  Deepfake awareness", url: "https://pib.gov.in/" },
      { label: "I4C  -  National Cyber Crime Portal", url: "https://cybercrime.gov.in/" },
      { label: "StopNCII  -  intimate-image removal", url: "https://stopncii.org/" },
    ],
    status: "published",
    level: "core",
    audiences: ["Everyone", "Students"],
    topics: ["AI", "Safety"],
    prerequisite: "what-is-ai",
    outcome: { en: "5 deepfake tells spotted", hi: "5 deepfake पहचान" },
    pairs: ["top-scams-2026", "protect-your-whatsapp"],
  },
  {
    slug: "first-chatgpt-prompt",
    track: "ai-literacy",
    title: {
      en: "Your first ChatGPT prompt",
      hi: "आपका पहला ChatGPT प्रॉम्प्ट",
      roman: "Aapka pehla ChatGPT prompt",
    },
    summary: {
      en: "Ten minutes, three examples, one skill  -  start using AI chatbots for real tasks today.",
      hi: "दस मिनट, तीन उदाहरण, एक कौशल  -  आज से असली कामों के लिए AI चैटबॉट का उपयोग शुरू करें।",
    },
    readingMinutes: 10,
    tags: ["ChatGPT", "prompting", "hands-on"],
    publishedISO: "2026-12-16",
    updatedISO: "2026-12-16",
    sources: [
      { label: "IndiaAI  -  AI for citizens", url: "https://indiaai.gov.in/" },
      { label: "OpenAI  -  Prompt engineering guide", url: "https://platform.openai.com/docs/guides/prompt-engineering" },
      { label: "Anthropic  -  Prompt engineering overview", url: "https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/overview" },
    ],
    status: "published",
    level: "starter",
    audiences: ["Students", "Everyone"],
    topics: ["AI"],
    prerequisite: "what-is-ai",
    outcome: { en: "R-T-C-F formula mastered", hi: "R-T-C-F formula सीखें" },
    pairs: ["what-is-ai", "ai-for-teachers"],
  },
  {
    slug: "ai-for-teachers",
    track: "educators",
    title: {
      en: "AI for teachers  -  a starter kit",
      hi: "शिक्षकों के लिए AI  -  शुरुआती किट",
      roman: "Shikshakon ke liye AI  -  shuruaati kit",
    },
    summary: {
      en: "Three classroom activities, one lesson plan, zero prior AI knowledge required.",
      hi: "तीन कक्षा गतिविधियाँ, एक पाठ योजना, शून्य पूर्व AI ज्ञान आवश्यक।",
    },
    readingMinutes: 12,
    tags: ["teachers", "NEP 2020", "classroom"],
    publishedISO: "2026-12-16",
    updatedISO: "2026-12-16",
    sources: [
      { label: "NCERT  -  AI curriculum", url: "https://ncert.nic.in/" },
      { label: "NEP 2020", url: "https://www.education.gov.in/nep/about-nep" },
      { label: "CBSE  -  AI (Code 417) handbook", url: "https://cbseacademic.nic.in/" },
      { label: "UNESCO  -  AI competency framework for teachers", url: "https://www.unesco.org/en/digital-education/artificial-intelligence" },
    ],
    status: "published",
    level: "core",
    audiences: ["Teachers"],
    topics: ["AI"],
    prerequisite: "first-chatgpt-prompt",
    outcome: { en: "40-min lesson plan + 3 activities", hi: "40-मिनट योजना + 3 गतिविधियाँ" },
    pairs: ["first-chatgpt-prompt", "what-is-ai"],
  },
  {
    slug: "protect-your-whatsapp",
    track: "digital-basics",
    title: {
      en: "Protect your WhatsApp",
      hi: "अपना WhatsApp सुरक्षित करें",
      roman: "Apna WhatsApp surakshit karein",
    },
    summary: {
      en: "Nine settings that stop account takeover, hide you from strangers, and block the scams that start inside WhatsApp itself.",
      hi: "नौ setting जो account hijack रोकें, आपको अजनबियों से छिपाएँ, और WhatsApp के भीतर शुरू होने वाले scam block करें।",
    },
    readingMinutes: 7,
    tags: ["WhatsApp", "safety", "privacy"],
    publishedISO: "2026-12-24",
    updatedISO: "2026-12-24",
    sources: [
      { label: "WhatsApp  -  Two-step verification", url: "https://faq.whatsapp.com/1920866721452534" },
      { label: "WhatsApp  -  Account safety", url: "https://faq.whatsapp.com/1131652977717250" },
      { label: "I4C  -  National Cyber Crime Portal", url: "https://cybercrime.gov.in/" },
      { label: "MeitY  -  IT Rules 2021", url: "https://www.meity.gov.in/" },
    ],
    status: "published",
    level: "starter",
    audiences: ["Everyone", "Seniors"],
    topics: ["Safety"],
    outcome: { en: "9 settings fixed", hi: "9 setting ठीक" },
    pairs: ["top-scams-2026", "aadhaar-what-to-share"],
  },
  {
    slug: "dpdp-your-data-rights",
    track: "digital-basics",
    title: {
      en: "DPDP Act 2023  -  your data rights, in plain Hindi + English",
      hi: "DPDP Act 2023  -  आपके data के अधिकार, सरल हिन्दी + English में",
      roman: "DPDP Act 2023  -  aapke data ke adhikar",
    },
    summary: {
      en: "The four rights every Indian now has over their personal data, what to ask any company, and how to complain to the Data Protection Board  -  with ready templates.",
      hi: "हर भारतीय के पास अब अपने निजी data पर चार अधिकार, किसी भी company से क्या माँगें, और Data Protection Board को शिकायत कैसे करें  -  तैयार template के साथ।",
    },
    readingMinutes: 12,
    tags: ["DPDP", "privacy", "rights", "law"],
    publishedISO: "2026-12-24",
    updatedISO: "2026-12-24",
    sources: [
      { label: "MeitY  -  DPDP Act 2023 (official text)", url: "https://www.meity.gov.in/data-protection-framework" },
      { label: "MeitY  -  DPDP Rules 2025", url: "https://www.meity.gov.in/" },
      { label: "PRS India  -  DPDP Bill explainer", url: "https://prsindia.org/billtrack/the-digital-personal-data-protection-bill-2023" },
      { label: "I4C  -  National Cyber Crime Portal", url: "https://cybercrime.gov.in/" },
    ],
    status: "published",
    level: "core",
    audiences: ["Everyone"],
    topics: ["Rights"],
    prerequisite: "aadhaar-what-to-share",
    outcome: { en: "4 rights + 2 email templates", hi: "4 अधिकार + 2 email template" },
    pairs: ["aadhaar-what-to-share", "protect-your-whatsapp"],
  },
  {
    slug: "smartphone-basics-for-seniors",
    track: "digital-basics",
    title: {
      en: "Smartphone basics for seniors",
      hi: "वरिष्ठ नागरिकों के लिए smartphone की बुनियाद",
      roman: "Varishtha nagarikon ke liye smartphone ki buniyad",
    },
    summary: {
      en: "Ten setup steps  -  big text, SOS, emergency contact, call-only mode, Hindi voice typing  -  so the phone works FOR the senior, not against them.",
      hi: "दस setup क़दम  -  बड़ा text, SOS, आपात संपर्क, सिर्फ़-call mode, हिन्दी voice typing  -  ताकि phone बुज़ुर्ग के साथ काम करे, उनके ख़िलाफ़ नहीं।",
    },
    readingMinutes: 9,
    tags: ["seniors", "basics", "accessibility", "setup"],
    publishedISO: "2026-12-24",
    updatedISO: "2026-12-24",
    sources: [
      { label: "Google  -  Accessibility on Android", url: "https://support.google.com/accessibility/android" },
      { label: "Apple  -  Accessibility on iPhone", url: "https://support.apple.com/accessibility" },
      { label: "MeitY  -  Cyber Jaagrookta Divas", url: "https://www.csk.gov.in/" },
      { label: "I4C  -  National Cyber Crime Portal", url: "https://cybercrime.gov.in/" },
    ],
    status: "published",
    level: "starter",
    audiences: ["Seniors"],
    topics: ["Safety"],
    outcome: { en: "10 settings for independence", hi: "आज़ादी के लिए 10 setting" },
    pairs: ["top-scams-2026", "safe-upi-7-rules"],
  },
  {
    slug: "digilocker-one-app-every-doc",
    track: "digital-basics",
    title: {
      en: "DigiLocker  -  one app for every government document",
      hi: "DigiLocker  -  हर सरकारी document के लिए एक app",
      roman: "DigiLocker  -  har sarkari document ke liye ek app",
    },
    summary: {
      en: "Legally valid DL, RC, PAN, 10th/12th marksheet, Aadhaar  -  all in one app, accepted at every government counter since 2023.",
      hi: "क़ानूनी रूप से मान्य DL, RC, PAN, 10वीं/12वीं marksheet, आधार  -  सब एक app में, 2023 से हर सरकारी counter पर स्वीकृत।",
    },
    readingMinutes: 7,
    tags: ["DigiLocker", "government", "documents", "basics"],
    publishedISO: "2026-12-24",
    updatedISO: "2026-12-24",
    sources: [
      { label: "DigiLocker  -  Official website", url: "https://www.digilocker.gov.in/" },
      { label: "MeitY  -  DigiLocker (IT Act Rule 9A)", url: "https://www.meity.gov.in/" },
      { label: "MoRTH  -  RC/DL on DigiLocker", url: "https://morth.nic.in/" },
      { label: "CBSE  -  Marksheets on DigiLocker", url: "https://cbse.gov.in/" },
    ],
    status: "published",
    level: "starter",
    audiences: ["Everyone", "Students"],
    topics: ["Government"],
    outcome: { en: "Every govt doc on your phone", hi: "हर सरकारी doc phone में" },
    pairs: ["aadhaar-what-to-share"],
  },
  {
    slug: "aadhaar-what-to-share",
    track: "digital-basics",
    title: {
      en: "Aadhaar  -  what to share, what never to share",
      hi: "आधार  -  क्या share करें, क्या कभी नहीं",
      roman: "Aadhaar  -  kya share karein, kya kabhi nahi",
    },
    summary: {
      en: "Masked Aadhaar vs full, VID, mAadhaar app, biometric lock  -  and the four places a real Aadhaar never belongs.",
      hi: "Masked आधार और पूरा, VID, mAadhaar app, biometric lock  -  और वे चार जगहें जहाँ असली आधार कभी नहीं जाना चाहिए।",
    },
    readingMinutes: 8,
    tags: ["Aadhaar", "privacy", "KYC", "safety"],
    publishedISO: "2026-12-24",
    updatedISO: "2026-12-24",
    sources: [
      { label: "UIDAI  -  Official website", url: "https://uidai.gov.in/" },
      { label: "UIDAI  -  Masked Aadhaar & VID", url: "https://uidai.gov.in/en/my-aadhaar/various-aadhaar-generation-forms.html" },
      { label: "UIDAI  -  Lock/unlock biometrics", url: "https://uidai.gov.in/en/my-aadhaar/avail-aadhaar-services/biometric-lock-unlock.html" },
      { label: "I4C  -  Report cyber fraud", url: "https://cybercrime.gov.in/" },
    ],
    status: "published",
    level: "core",
    audiences: ["Everyone"],
    topics: ["Safety", "Government"],
    outcome: { en: "4 UIDAI tools set up", hi: "4 UIDAI tool सेट" },
    pairs: ["digilocker-one-app-every-doc", "dpdp-your-data-rights"],
  },
  {
    slug: "top-scams-2026",
    track: "digital-basics",
    title: {
      en: "2026 top 5 digital scams in India",
      hi: "2026 के शीर्ष 5 डिजिटल घोटाले",
      roman: "2026 ke top 5 digital scams",
    },
    summary: {
      en: "Digital arrest, OTP, fake customer care, QR scams, job frauds  -  how each one works and how to stop it.",
      hi: "डिजिटल अरेस्ट, OTP, नकली कस्टमर केयर, QR, जॉब फ्रॉड  -  हर एक कैसे काम करता है और कैसे रोकें।",
    },
    readingMinutes: 8,
    tags: ["scams", "safety", "fraud"],
    publishedISO: "2026-12-16",
    updatedISO: "2026-12-16",
    sources: [
      { label: "I4C  -  Cyber Crime Portal", url: "https://cybercrime.gov.in/" },
      { label: "Helpline  -  1930", url: "https://cybercrime.gov.in/" },
      { label: "MHA  -  Advisory on Digital Arrest scams", url: "https://www.mha.gov.in/" },
      { label: "RBI  -  Beware of frauds", url: "https://rbi.org.in/" },
    ],
    status: "published",
    level: "starter",
    audiences: ["Everyone", "Seniors"],
    topics: ["Safety", "Money"],
    outcome: { en: "5 scams defeated", hi: "5 scam रोकें" },
    pairs: ["safe-upi-7-rules", "protect-your-whatsapp"],
  },
  {
    slug: "passwords-and-2fa",
    track: "digital-basics",
    title: {
      en: "Strong passwords + 2FA  -  the 15-minute account rescue",
      hi: "मज़बूत password + 2FA  -  15 मिनट में account सुरक्षित",
      roman: "Mazboot password + 2FA",
    },
    summary: {
      en: "Why one leaked password breaks your whole digital life, how passphrases beat complex passwords, and the five accounts to protect first with 2FA tonight.",
      hi: "एक leak हुआ password आपकी पूरी digital ज़िन्दगी क्यों तोड़ देता है, passphrase क्यों complex password से बेहतर है, और आज रात किन पाँच accounts में सबसे पहले 2FA लगाएँ।",
    },
    readingMinutes: 10,
    tags: ["passwords", "2FA", "safety", "security"],
    publishedISO: "2026-12-25",
    updatedISO: "2026-12-25",
    sources: [
      { label: "CERT-In  -  Cyber hygiene advisory", url: "https://www.cert-in.org.in/" },
      { label: "Google  -  2-Step Verification", url: "https://support.google.com/accounts/answer/185839" },
      { label: "Microsoft  -  Enable 2FA on your account", url: "https://support.microsoft.com/en-us/account-billing/how-to-use-two-step-verification-with-your-microsoft-account-c7910146-672f-01e9-50a0-93b4585e7eb4" },
      { label: "RBI  -  Safe digital banking", url: "https://rbi.org.in/" },
      { label: "I4C  -  Report compromised accounts", url: "https://cybercrime.gov.in/" },
    ],
    status: "published",
    level: "starter",
    audiences: ["Everyone", "Students"],
    topics: ["Safety"],
    outcome: { en: "5 accounts locked down", hi: "5 account सुरक्षित" },
    pairs: ["protect-your-whatsapp", "top-scams-2026"],
  },
];

export function articlesByTrack(track: Track) {
  return articles.filter((a) => a.track === track);
}

export function getArticle(slug: string) {
  return articles.find((a) => a.slug === slug);
}

export function trackMeta(key: Track) {
  return tracks.find((t) => t.key === key)!;
}

export const levelMeta: Record<
  Level,
  { label: { en: string; hi: string }; color: "teal" | "coral" | "mustard" }
> = {
  starter: { label: { en: "Starter", hi: "शुरुआती" }, color: "teal" },
  core: { label: { en: "Core", hi: "मुख्य" }, color: "coral" },
  advanced: { label: { en: "Advanced", hi: "उन्नत" }, color: "mustard" },
};

/**
 * Build-time "today" snapshot used for NEW badges and recency dots.
 * Next.js 16 refuses Date.now() during prerender, and this value only
 * needs to advance when we ship new lessons anyway  -  bump it in the
 * same commit that publishes a new lesson so the badge window is
 * calculated from the ship date.
 */
export const BUILD_DATE_ISO = "2026-12-25";

/**
 * Days between an ISO date string and the build-time today snapshot.
 * Returns a non-negative integer (0 if the date is in the future).
 */
export function daysSince(iso: string): number {
  const then = new Date(iso + "T00:00:00Z").getTime();
  const now = new Date(BUILD_DATE_ISO + "T00:00:00Z").getTime();
  const diff = Math.floor((now - then) / (1000 * 60 * 60 * 24));
  return diff < 0 ? 0 : diff;
}

export const NEW_WINDOW_DAYS = 14;
export const RECENTLY_UPDATED_WINDOW_DAYS = 30;

// Curated "Start with these 3" picks, one per common first-visitor intent.
export const startHerePicks: {
  slug: string;
  intent: { en: string; hi: string };
}[] = [
  {
    slug: "top-scams-2026",
    intent: { en: "Worried about scams?", hi: "Scam से चिंतित?" },
  },
  {
    slug: "smartphone-basics-for-seniors",
    intent: { en: "New to smartphones?", hi: "Smartphone में नए?" },
  },
  {
    slug: "what-is-ai",
    intent: { en: "Curious about AI?", hi: "AI के बारे में जानना है?" },
  },
];
