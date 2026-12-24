import type { ComponentType } from "react";
import SafeUpiLesson from "./safe-upi-7-rules";
import WhatIsAiLesson from "./what-is-ai";
import SpottingDeepfakesLesson from "./spotting-deepfakes";
import FirstChatGptPromptLesson from "./first-chatgpt-prompt";
import AiForTeachersLesson from "./ai-for-teachers";
import TopScams2026Lesson from "./top-scams-2026";
import ProtectYourWhatsappLesson from "./protect-your-whatsapp";
import AadhaarWhatToShareLesson from "./aadhaar-what-to-share";
import DigiLockerLesson from "./digilocker-one-app-every-doc";
import SmartphoneBasicsForSeniorsLesson from "./smartphone-basics-for-seniors";
import DpdpYourDataRightsLesson from "./dpdp-your-data-rights";
import PasswordsAnd2FALesson from "./passwords-and-2fa";

export const lessonBodies: Record<string, ComponentType> = {
  "safe-upi-7-rules": SafeUpiLesson,
  "what-is-ai": WhatIsAiLesson,
  "spotting-deepfakes": SpottingDeepfakesLesson,
  "first-chatgpt-prompt": FirstChatGptPromptLesson,
  "ai-for-teachers": AiForTeachersLesson,
  "top-scams-2026": TopScams2026Lesson,
  "protect-your-whatsapp": ProtectYourWhatsappLesson,
  "aadhaar-what-to-share": AadhaarWhatToShareLesson,
  "digilocker-one-app-every-doc": DigiLockerLesson,
  "smartphone-basics-for-seniors": SmartphoneBasicsForSeniorsLesson,
  "dpdp-your-data-rights": DpdpYourDataRightsLesson,
  "passwords-and-2fa": PasswordsAnd2FALesson,
};

export function getLessonBody(slug: string): ComponentType | null {
  return lessonBodies[slug] ?? null;
}
