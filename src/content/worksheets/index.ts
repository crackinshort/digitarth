export type Worksheet = {
  slug: string;
  title: { en: string; hi: string };
  lessonSlug: string; // the matching lesson in /learn
  classLevel: string; // e.g. "Class 6 - 8"
  duration: string; // e.g. "25 minutes"
  materials: string[];
  blanks: { q: string; a: string }[]; // fill-in-the-blanks + answer
  mcq: { q: string; options: string[]; correct: number; qHi?: string }[];
  short: { q: string; model: string; qHi?: string }[];
  discussion: { prompt: string; promptHi: string };
};

const whatIsAi: Worksheet = {
  slug: "what-is-ai",
  lessonSlug: "what-is-ai",
  title: {
    en: "What is AI?  -  classroom worksheet",
    hi: "AI क्या है?  -  कक्षा worksheet",
  },
  classLevel: "Class 6 - 9",
  duration: "25 - 30 minutes",
  materials: [
    "One shared phone or classroom computer with internet (optional).",
    "This printed worksheet, one per student.",
    "Blackboard or chart paper.",
  ],
  blanks: [
    {
      q: "AI is a computer program that finds _________ in huge amounts of examples.",
      a: "patterns",
    },
    {
      q: "The AI that suggests the next YouTube video is called _________ AI.",
      a: "Recommendation",
    },
    {
      q: "The AI that detects a face in Google Photos is called _________ AI.",
      a: "Recognition",
    },
    {
      q: "The AI that writes new text or draws new pictures is called _________ AI.",
      a: "Generative",
    },
    {
      q: "When AI confidently invents a fact, this is called _________.",
      a: "hallucination",
    },
  ],
  mcq: [
    {
      q: "Which of these should you NEVER paste into an AI chatbot?",
      options: ["A poem", "Your Aadhaar number", "A maths question", "A joke"],
      correct: 1,
    },
    {
      q: "If an AI says a law or historical fact confidently, what should you do?",
      options: [
        "Believe it  -  AI is always correct",
        "Share it immediately",
        "Verify it from an official source",
        "Ignore the topic",
      ],
      correct: 2,
    },
    {
      q: "Which of these is NOT AI you already use?",
      options: [
        "Google Maps traffic",
        "YouTube recommendations",
        "A paper calendar",
        "WhatsApp auto-translate",
      ],
      correct: 2,
    },
  ],
  short: [
    {
      q: "In one sentence, explain what AI is to a Class 3 child.",
      model:
        "AI is a very fast helper on your phone that learns by looking at lots of examples, so it can guess the next word, picture or answer.",
    },
    {
      q: "Name two things AI cannot do.",
      model:
        "AI cannot predict the future (e.g. lottery numbers), and AI cannot verify your identity (any chatbot asking for OTP or Aadhaar is being misused).",
    },
    {
      q: "Give one example of 'hallucination' in your own words.",
      model:
        "AI makes up a quote by a famous person who never said it, and presents it as real. Example: inventing a Supreme Court judgement that does not exist.",
    },
  ],
  discussion: {
    prompt:
      "In pairs: pick one AI you both use (Reels, Maps, WhatsApp translate, etc.). On your worksheet, note (1) what it does well, (2) one mistake it has made, and (3) one thing you should NEVER share with it. Share with the class in 2 minutes.",
    promptHi:
      "जोड़ी में: एक AI चुनें जो दोनों use करते हों (Reels, Maps, WhatsApp translate, आदि)। worksheet पर लिखें: (1) यह क्या अच्छा करती है, (2) एक ग़लती जो इसने की, (3) एक चीज़ जो कभी share नहीं करनी। कक्षा के सामने 2 मिनट में बताएँ।",
  },
};

const spottingDeepfakes: Worksheet = {
  slug: "spotting-deepfakes",
  lessonSlug: "spotting-deepfakes",
  title: {
    en: "Spotting deepfakes  -  classroom worksheet",
    hi: "Deepfake पहचानना  -  कक्षा worksheet",
  },
  classLevel: "Class 8 - 12",
  duration: "30 - 40 minutes",
  materials: [
    "This printed worksheet, one per student.",
    "If possible: one short clip (10 - 30 sec) you suspect is a deepfake, played on a classroom screen.",
  ],
  blanks: [
    {
      q: "In a real video, a normal adult blinks about _________ times a minute.",
      a: "15 to 20",
    },
    {
      q: "The Indian emergency cyber-crime helpline number is _________.",
      a: "1930",
    },
    {
      q: "The official national cyber-crime portal is _________.",
      a: "cybercrime.gov.in",
    },
    {
      q: "A good first check for any shocking video is to pause and look at the _________, _________, and _________.",
      a: "lips, teeth, tongue",
    },
    {
      q: "For intimate-image deepfakes, _________.org generates a hash that blocks it across major platforms.",
      a: "stopncii",
    },
  ],
  mcq: [
    {
      q: "A relative's voice on WhatsApp says 'kidnapped, send ₹2 lakh now'. The FIRST step is to:",
      options: [
        "Send the money",
        "Call that relative back on their known number",
        "Forward the voice note to family",
        "Reply on WhatsApp",
      ],
      correct: 1,
    },
    {
      q: "Which of these is the strongest sign that a video is a deepfake?",
      options: [
        "A famous person is in it",
        "It is less than 15 seconds long",
        "Lips do not close on 'p', 'b' or 'm' sounds",
        "It is shared by many people",
      ],
      correct: 2,
    },
    {
      q: "An Indian WhatsApp 'official arrest' video call should be treated as:",
      options: [
        "A real investigation to cooperate with",
        "A probable 'Digital Arrest' scam  -  hang up and call 1930",
        "A joke",
        "Only a problem if the caller is in uniform",
      ],
      correct: 1,
    },
  ],
  short: [
    {
      q: "List any three of the five deepfake 'tells' covered in the lesson.",
      model:
        "Lips, teeth, tongue not matching sound; eyes don't blink naturally; face/hair edges blurry; wrong shadows or skin tone; voice too flat with no natural breaths.",
    },
    {
      q: "A video of a politician promising ₹10,000 to everyone with Aadhaar lands in your family WhatsApp group. Describe what you would do in three steps.",
      model:
        "(1) Pause  -  do not forward. (2) Check the politician's verified handle and pib.gov.in for any official announcement. (3) If no official source, report the message on WhatsApp and inform the group it is likely a deepfake.",
    },
    {
      q: "Name one Indian law or rule that platforms must follow about deepfakes.",
      model:
        "IT Rules 2021 require platforms to remove reported deepfakes within 24 - 36 hours of a complaint.",
    },
  ],
  discussion: {
    prompt:
      "In pairs: list three people in your family you would warn FIRST about deepfake scams, and the exact 2-sentence WhatsApp you would send each of them. Volunteer one message to the class.",
    promptHi:
      "जोड़ी में: परिवार के तीन लोगों के नाम लिखें जिन्हें आप सबसे पहले deepfake scam के बारे में बताएँगे, और हर एक को भेजने के लिए 2 वाक्य का WhatsApp message। एक message कक्षा को सुनाएँ।",
  },
};

const firstChatgptPrompt: Worksheet = {
  slug: "first-chatgpt-prompt",
  lessonSlug: "first-chatgpt-prompt",
  title: {
    en: "Your first prompt  -  classroom worksheet",
    hi: "आपका पहला prompt  -  कक्षा worksheet",
  },
  classLevel: "Class 7 - 12",
  duration: "40 minutes",
  materials: [
    "At least one phone / laptop with any free AI chatbot (ChatGPT, Gemini, Claude, Meta AI).",
    "This printed worksheet, one per pair.",
    "Chart paper for sharing (optional).",
  ],
  blanks: [
    {
      q: "The 4-part prompt formula is R-T-C-F: _________, _________, _________, _________.",
      a: "Role, Task, Context, Format",
    },
    {
      q: "'Act as a Class 7 Science teacher…' is the _________ part of a prompt.",
      a: "Role",
    },
    {
      q: "Adding 'Do NOT invent dates or names' is useful because AI can _________.",
      a: "hallucinate / invent facts",
    },
    {
      q: "Three things you must never type into a chatbot are _________, _________ and _________.",
      a: "Aadhaar, OTP, password (any three sensitive items)",
    },
    {
      q: "You can ask AI in _________ (Roman letters) or in _________ (script).",
      a: "Hinglish, Devanagari",
    },
  ],
  mcq: [
    {
      q: "Which prompt is most likely to get a usable answer?",
      options: [
        "write me a letter",
        "write a leave letter for school",
        "Act as my class teacher; task: write a 1-page sick-leave letter to the principal of a Delhi CBSE Class 7 for 2-day absence; format: Indian letter format, polite, under 150 words; do not invent dates.",
        "letter please",
      ],
      correct: 2,
    },
    {
      q: "Before trusting a chatbot's answer on a legal or medical question, you should:",
      options: [
        "Forward it",
        "Verify at an official government or professional source",
        "Save it",
        "Ask the chatbot again",
      ],
      correct: 1,
    },
    {
      q: "A good way to improve your prompt automatically is to:",
      options: [
        "Pay for the Pro version",
        "Ask the chatbot to rewrite your prompt into a better one before answering",
        "Use all capital letters",
        "Send the same prompt three times",
      ],
      correct: 1,
    },
  ],
  short: [
    {
      q: "Write a 3-line R-T-C-F prompt asking AI to plan a ₹2,000 one-day picnic for 20 students.",
      model:
        "Act as an experienced school activity coordinator. Task: plan a one-day picnic near [town] for 20 Class 7 students on ₹2,000 total. Context: 2 teachers, bus arranged, dietary need vegetarian only. Format: hour-by-hour table with cost column, 3 safety risks, and 1 line on what to double-check with a human expert.",
    },
    {
      q: "Explain 'hallucination' in your own words, in under 25 words.",
      model:
        "Hallucination is when an AI confidently gives an answer that sounds correct but is actually invented  -  a made-up fact, date or source.",
    },
    {
      q: "Your friend wants to use a chatbot to fill in an income tax form. Which TWO rules from the lesson do they most need to follow?",
      model:
        "(1) Never paste PAN, Aadhaar, bank details, or salary into any chatbot. (2) Treat every answer as a first draft  -  verify the final figures at incometax.gov.in or with a CA.",
    },
  ],
  discussion: {
    prompt:
      "In pairs, pick ONE real task you both want done this week (homework explainer, letter to a bank, trip plan). Write an R-T-C-F prompt together. Run it on any free chatbot. Score the answer out of 10 and list TWO improvements to the prompt. Share your best one.",
    promptHi:
      "जोड़ी में, इस हफ़्ते का एक असली काम चुनें जो दोनों को चाहिए (homework समझना, बैंक को letter, trip plan)। साथ मिलकर R-T-C-F prompt लिखें। किसी भी मुफ़्त chatbot पर चलाएँ। जवाब को 10 में से score दें और prompt में दो सुधार लिखें। अपना सबसे अच्छा share करें।",
  },
};

const aiForTeachers: Worksheet = {
  slug: "ai-for-teachers",
  lessonSlug: "ai-for-teachers",
  title: {
    en: "AI for teachers  -  professional development worksheet",
    hi: "शिक्षकों के लिए AI  -  पेशेवर विकास worksheet",
  },
  classLevel: "Teacher PD / in-service workshop",
  duration: "60 minutes",
  materials: [
    "One smartphone or laptop with any free AI chatbot (ChatGPT, Claude, Gemini, Meta AI in WhatsApp).",
    "This printed worksheet, one per participant.",
    "A recent chapter from your current textbook, to use in the practice task.",
    "Chart paper for the group share-back (optional).",
  ],
  blanks: [
    {
      q: "The teacher's golden rule in this lesson: AI is a _________  -  never the teacher.",
      a: "teaching assistant",
    },
    {
      q: "Both NEP 2020 and _________'s AI curriculum encourage classroom AI use.",
      a: "NCERT (also accept CBSE Code 417)",
    },
    {
      q: "Adding the sentence '_________' to a workflow prompt stops the AI from inventing facts the teacher did not supply.",
      a: "Do not invent (any fact / date / score / name I did not give you)",
    },
    {
      q: "Under the classroom AI policy in this lesson, students must always _________ AI assistance (e.g. by writing 'AI-assisted  -  ChatGPT, Jan 2026').",
      a: "declare (or 'disclose' / 'cite')",
    },
    {
      q: "Face-recognition attendance requires _________ before use in a school.",
      a: "written parental consent",
    },
  ],
  mcq: [
    {
      q: "You want to produce a differentiated worksheet from one textbook chapter in three difficulty levels. The BEST next step is to:",
      options: [
        "Write three worksheets by hand on Saturday.",
        "Ask AI with a vague prompt like 'make me three worksheets'.",
        "Use the Workflow 1 prompt from the lesson: paste the chapter, specify three CBSE levels, formats and the 'do not invent' rule.",
        "Copy a worksheet from a WhatsApp forward.",
      ],
      correct: 2,
    },
    {
      q: "A Class 10 student submits a term essay that is clearly AI-written and undeclared. Under the classroom policy in the lesson, the FIRST step is to:",
      options: [
        "Mark it as zero and inform the principal.",
        "Call the student privately and ask them to explain two sentences in their own words.",
        "Publicly accuse the student in front of the class.",
        "Ignore it this once.",
      ],
      correct: 1,
    },
    {
      q: "Which of the following is on the NON-NEGOTIABLE list of things AI must NEVER do in school?",
      options: [
        "Help a teacher brainstorm questions.",
        "Draft a parent letter the teacher reviews.",
        "Grade high-stakes exam work or act as a student counsellor.",
        "Summarise a textbook chapter.",
      ],
      correct: 2,
    },
  ],
  short: [
    {
      q: "Name any three teacher workflows covered in the lesson that save time each week.",
      model:
        "(1) Differentiated worksheet from one textbook chapter (three difficulty levels in one prompt). (2) Bilingual Hindi-English parent letter for absence, progress, PTM or discipline notes. (3) Grading rubric plus three bands of feedback with ready comment stems.",
    },
    {
      q: "Draft a 2-line classroom AI policy you would read out to your students on day one.",
      model:
        "Line 1  -  'You may use AI to brainstorm, explain and summarise, like a textbook or an elder.' Line 2  -  'For homework, essays, projects and exams, you must declare any AI help in writing, and be ready to explain every sentence in your own words.'",
    },
    {
      q: "List three non-negotiable boundaries for AI use in your school.",
      model:
        "AI must NEVER grade high-stakes exam work; NEVER act as a counsellor or mental-health helper; NEVER handle a child's Aadhaar / address / phone / medical info; NEVER be used for face-recognition attendance without written parental consent; NEVER replace a teacher's one-on-one feedback for struggling students. (Any three.)",
    },
  ],
  discussion: {
    prompt:
      "In pairs: design ONE 20-minute classroom activity that uses AI with one of your actual chapters this term. Write it up as (1) Objective, (2) Teacher prompt to AI, (3) What the student does, (4) How you check academic integrity, (5) One risk and how you mitigate it. Share the strongest one with the group.",
    promptHi:
      "जोड़ी में: इस सत्र के अपने किसी असली chapter पर एक 20-मिनट की कक्षा गतिविधि बनाएँ जो AI use करे। लिखें: (1) उद्देश्य, (2) शिक्षक का AI prompt, (3) छात्र क्या करेगा, (4) शैक्षणिक सत्यनिष्ठा कैसे जाँचेंगे, (5) एक जोख़िम और उसे कैसे टालेंगे। समूह के सामने सबसे अच्छा share करें।",
  },
};

export const worksheets: Record<string, Worksheet> = {
  "what-is-ai": whatIsAi,
  "spotting-deepfakes": spottingDeepfakes,
  "first-chatgpt-prompt": firstChatgptPrompt,
  "ai-for-teachers": aiForTeachers,
};

export function getWorksheet(slug: string): Worksheet | null {
  return worksheets[slug] ?? null;
}

export function worksheetSlugs(): string[] {
  return Object.keys(worksheets);
}
