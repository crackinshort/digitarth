import type { ReactNode } from "react";
import { Lede, H2, P } from "./_components";

/* ---------- small building blocks ---------- */

function Step({
  n,
  en,
  hi,
  detail,
  detailHi,
}: {
  n: number;
  en: string;
  hi: string;
  detail: string;
  detailHi: string;
}) {
  return (
    <div className="mt-4 rounded-xl border p-4" style={{ borderColor: "rgba(26,34,56,0.1)", background: "#fff" }}>
      <div className="flex items-start gap-3">
        <div
          className="shrink-0 inline-flex h-8 w-8 items-center justify-center rounded-lg text-white font-bold text-sm"
          style={{ background: "var(--teal)" }}
        >
          {n}
        </div>
        <div className="min-w-0">
          <div className="lang-en font-semibold" style={{ color: "var(--ink)" }}>{en}</div>
          <div className="lang-hi text-sm" style={{ color: "rgba(26,34,56,0.65)" }}>{hi}</div>
          <div className="lang-en mt-2 text-sm" style={{ color: "rgba(26,34,56,0.85)" }}>{detail}</div>
          <div className="lang-hi text-sm" style={{ color: "rgba(26,34,56,0.6)" }}>{detailHi}</div>
        </div>
      </div>
    </div>
  );
}

function DocCard({
  title,
  titleHi,
  issuer,
  issuerHi,
  useCase,
  useCaseHi,
}: {
  title: string;
  titleHi: string;
  issuer: string;
  issuerHi: string;
  useCase: string;
  useCaseHi: string;
}) {
  return (
    <div className="mt-3 rounded-xl border p-4" style={{ borderColor: "rgba(26,34,56,0.1)", background: "#fff" }}>
      <div className="lang-en font-semibold" style={{ color: "var(--ink)" }}>{title}</div>
      <div className="lang-hi text-sm" style={{ color: "rgba(26,34,56,0.65)" }}>{titleHi}</div>
      <div className="mt-2 text-xs uppercase tracking-wider font-bold" style={{ color: "var(--teal-700)" }}>
        <span className="lang-en">Issuer</span>
        <span className="lang-hi"> · जारीकर्ता</span>
      </div>
      <div className="lang-en text-sm" style={{ color: "rgba(26,34,56,0.85)" }}>{issuer}</div>
      <div className="lang-hi text-sm" style={{ color: "rgba(26,34,56,0.6)" }}>{issuerHi}</div>
      <div className="mt-2 text-xs uppercase tracking-wider font-bold" style={{ color: "var(--coral)" }}>
        <span className="lang-en">Where it's accepted</span>
        <span className="lang-hi"> · कहाँ स्वीकृत</span>
      </div>
      <div className="lang-en text-sm" style={{ color: "rgba(26,34,56,0.85)" }}>{useCase}</div>
      <div className="lang-hi text-sm" style={{ color: "rgba(26,34,56,0.6)" }}>{useCaseHi}</div>
    </div>
  );
}

function Callout({
  tone,
  title,
  titleHi,
  children,
}: {
  tone: "danger" | "info" | "ok";
  title: string;
  titleHi: string;
  children: ReactNode;
}) {
  const palette = {
    danger: { bg: "rgba(249,112,98,0.1)", border: "var(--coral)", icon: "⚠️" },
    info: { bg: "rgba(13,148,136,0.08)", border: "var(--teal)", icon: "ℹ️" },
    ok: { bg: "rgba(244,201,93,0.14)", border: "var(--mustard)", icon: "✅" },
  }[tone];
  return (
    <div className="mt-8 rounded-2xl border-l-4 p-5" style={{ background: palette.bg, borderColor: palette.border }}>
      <div className="flex items-start gap-3">
        <div className="text-xl">{palette.icon}</div>
        <div className="min-w-0">
          <div className="lang-en font-bold" style={{ color: "var(--ink)" }}>{title}</div>
          <div className="lang-hi text-sm font-normal" style={{ color: "rgba(26,34,56,0.65)" }}>{titleHi}</div>
          <div className="mt-2 text-sm" style={{ color: "rgba(26,34,56,0.85)" }}>{children}</div>
        </div>
      </div>
    </div>
  );
}

/* ---------- the lesson ---------- */

export default function DigiLockerLesson() {
  return (
    <div>
      <Lede
        en="DigiLocker is the government's free digital wallet for every document a citizen typically needs  -  Driving Licence, RC, PAN, 10th/12th marksheet, Aadhaar, insurance, income certificate. Under IT Act Rule 9A, a DigiLocker document is legally EQUAL to the original  -  no attestation, no photocopy. Every traffic cop, airline check-in counter, university admission desk and bank branch in India has been required to accept it since 2023. This 7-minute lesson gets you set up, shows which documents fetch automatically, how to safely share one doc without opening your whole wallet, and the common mistake that makes a DigiLocker file useless."
        hi="DigiLocker सरकार की मुफ़्त digital wallet है  -  नागरिक को जो भी document आमतौर पर चाहिए  -  Driving Licence, RC, PAN, 10वीं/12वीं marksheet, आधार, बीमा, आय प्रमाण पत्र। IT Act Rule 9A के तहत DigiLocker का document मूल के बराबर मान्य है  -  attestation नहीं, photocopy नहीं। 2023 से भारत के हर traffic पुलिस, airline check-in, विश्वविद्यालय admission desk और bank शाखा को इसे स्वीकार करना अनिवार्य है। यह 7 मिनट का पाठ आपका account सेट करता है, बताता है कौन-से document ख़ुद-ब-ख़ुद आ जाते हैं, एक doc कैसे सुरक्षित share करें बिना पूरी wallet खोले, और वह आम ग़लती जो DigiLocker file को बेकार बना देती है।"
      />

      <Callout tone="info" title="The one rule that makes DigiLocker legal" titleHi="एक नियम जो DigiLocker को क़ानूनी बनाता है">
        <strong>
          Only &quot;Issued&quot; documents (fetched by DigiLocker directly
          from the issuing authority) are legally equal to the original.
          Documents you upload yourself under &quot;Uploaded&quot; are just
          like a photocopy and can be rejected. The whole point is to use the
          Issued section.
        </strong>
        <br />
        <span style={{ color: "rgba(26,34,56,0.6)" }}>
          सिर्फ़ &quot;Issued&quot; document (जिसे DigiLocker जारी करने वाली
          agency से सीधे ले आती है) मूल के बराबर मान्य हैं। &quot;Uploaded&quot;
          में आपके ख़ुद upload किए document सिर्फ़ photocopy जैसे हैं और अस्वीकार
          हो सकते हैं। पूरा मक़सद Issued section का इस्तेमाल है।
        </span>
      </Callout>

      <H2 en="Setup  -  10 minutes, one-time" hi="Setup  -  10 मिनट, एक बार" />

      <Step
        n={1}
        en="Install DigiLocker and sign up with your mobile number."
        hi="DigiLocker install करें और अपने mobile number से sign up करें।"
        detail="Download 'DigiLocker' from Play Store / App Store (publisher: National e-Governance Division, MeitY). Open → Sign up → enter your mobile number (must be the one linked to your Aadhaar) → verify OTP → set a 6-digit app PIN."
        detailHi="Play Store / App Store से 'DigiLocker' app download करें (publisher: National e-Governance Division, MeitY)। खोलें → Sign up → mobile नंबर दें (वही जो आधार से जुड़ा है) → OTP verify → 6-अंकीय app PIN सेट करें।"
      />

      <Step
        n={2}
        en="Link your Aadhaar inside DigiLocker (NOT share it outside)."
        hi="DigiLocker के भीतर अपना आधार link करें (बाहर share नहीं)।"
        detail="Enter your 12-digit Aadhaar number → OTP → consent. This step tells DigiLocker who you are so it can pull documents in your name from government databases. Your Aadhaar is NOT shared with anyone outside UIDAI; DigiLocker just uses it as the key to fetch your records."
        detailHi="12-अंकीय आधार नंबर दें → OTP → सहमति। यह क़दम DigiLocker को बताता है कि आप कौन हैं ताकि वह सरकारी database से आपके नाम के document खींच सके। आपका आधार UIDAI के बाहर किसी से share नहीं होता; DigiLocker इसे सिर्फ़ record खोजने की चाबी के रूप में इस्तेमाल करती है।"
      />

      <Step
        n={3}
        en="Fetch your documents  -  most are automatic."
        hi="अपने document लाएँ  -  ज़्यादातर ख़ुद-ब-ख़ुद आते हैं।"
        detail="Go to 'Issued Documents' tab → search or browse by issuer. Tap each one you want  -  PAN, Driving Licence, RC, 10th marksheet, 12th marksheet, Aadhaar, Policy document, Ration card. Each fetch takes a few seconds. For items that need a reference number (DL number, RC number, CBSE roll number), keep them handy."
        detailHi="'Issued Documents' tab → जारीकर्ता से खोजें या ब्राउज़ करें। जो चाहिए उस पर tap करें  -  PAN, Driving Licence, RC, 10वीं marksheet, 12वीं marksheet, आधार, policy document, राशन कार्ड। हर एक कुछ सेकंड में आ जाता है। जिनमें reference number चाहिए (DL number, RC number, CBSE roll number) वे पास रखें।"
      />

      <Step
        n={4}
        en="Set up the app's auto-lock + biometric unlock."
        hi="App auto-lock + biometric unlock सेट करें।"
        detail="Settings → Security Settings → enable fingerprint/face unlock, enable auto-lock after 1 minute. Even if someone picks up your phone, they cannot open DigiLocker without your biometric or PIN."
        detailHi="Settings → Security Settings → fingerprint/face unlock चालू करें, 1 मिनट बाद auto-lock चालू करें। कोई आपका phone उठा भी ले, तो biometric या PIN के बिना DigiLocker नहीं खोल सकता।"
      />

      <H2 en="What you can fetch today  -  top 10 for most Indians" hi="आज क्या ला सकते हैं  -  ज़्यादातर भारतीयों के लिए top 10" />

      <DocCard
        title="Driving Licence (DL)"
        titleHi="Driving Licence (DL)"
        issuer="Issued by: Ministry of Road Transport & Highways (MoRTH)"
        issuerHi="जारी करने वाला: Ministry of Road Transport & Highways (MoRTH)"
        useCase="Every traffic stop in India since 2018. Show the DigiLocker DL on your screen  -  the officer cannot legally ask for a physical card if you have the digital one from DigiLocker or mParivahan."
        useCaseHi="2018 से भारत में हर traffic stop पर मान्य। screen पर DigiLocker का DL दिखाएँ  -  DigiLocker या mParivahan में digital DL हो तो officer क़ानूनन physical card नहीं माँग सकता।"
      />

      <DocCard
        title="Vehicle Registration Certificate (RC)"
        titleHi="Vehicle Registration Certificate (RC)"
        issuer="Issued by: MoRTH / state transport department"
        issuerHi="जारी करने वाला: MoRTH / राज्य परिवहन विभाग"
        useCase="Traffic stops, pollution check, insurance renewal, selling your vehicle. Required at every inter-state check-post."
        useCaseHi="Traffic stop, pollution जाँच, insurance renewal, vehicle बेचने में। हर अंतर-राज्यीय check-post पर ज़रूरी।"
      />

      <DocCard
        title="PAN Card"
        titleHi="PAN Card"
        issuer="Issued by: Income Tax Department (via NSDL/UTIITSL)"
        issuerHi="जारी करने वाला: Income Tax Department (NSDL/UTIITSL के ज़रिए)"
        useCase="Bank KYC, mutual fund KYC, demat account, IT return filing proof, cheque deposit over ₹50,000."
        useCaseHi="Bank KYC, mutual fund KYC, demat account, IT return filing proof, ₹50,000 से अधिक cheque जमा में।"
      />

      <DocCard
        title="10th and 12th marksheets"
        titleHi="10वीं और 12वीं की marksheet"
        issuer="Issued by: CBSE, ICSE, NIOS, and most state boards (UP, MH, KA, TN, WB, GJ and others)"
        issuerHi="जारी करने वाला: CBSE, ICSE, NIOS, और ज़्यादातर state board (UP, MH, KA, TN, WB, GJ आदि)"
        useCase="College/university admission, government job application, passport application, scholarship forms. Accepted in place of original marksheet."
        useCaseHi="College/विश्वविद्यालय दाख़िला, सरकारी नौकरी आवेदन, passport आवेदन, छात्रवृत्ति form। मूल marksheet के बदले स्वीकृत।"
      />

      <DocCard
        title="Aadhaar (masked)"
        titleHi="आधार (masked)"
        issuer="Issued by: UIDAI"
        issuerHi="जारी करने वाला: UIDAI"
        useCase="Same as masked Aadhaar PDF from myaadhaar.uidai.gov.in. Carry zero printed copies."
        useCaseHi="myaadhaar.uidai.gov.in से मिलने वाले masked आधार PDF के समान। कोई printed copy नहीं रखनी।"
      />

      <DocCard
        title="Insurance policies (LIC, HDFC Life, SBI Life, and most PSUs)"
        titleHi="बीमा policy (LIC, HDFC Life, SBI Life, और ज़्यादातर PSU)"
        issuer="Issued by: IRDAI-registered insurers"
        issuerHi="जारी करने वाला: IRDAI-पंजीकृत insurer"
        useCase="Claim filing, surrender, loan against policy. Insurer accepts it as proof without asking for the physical policy book."
        useCaseHi="Claim filing, surrender, policy पर loan। Insurer इसे प्रमाण के रूप में लेता है, physical policy book नहीं माँगता।"
      />

      <DocCard
        title="Ration card"
        titleHi="राशन कार्ड"
        issuer="Issued by: State food & civil supplies department (available for most states)"
        issuerHi="जारी करने वाला: राज्य खाद्य एवं नागरिक आपूर्ति विभाग (ज़्यादातर राज्यों के लिए उपलब्ध)"
        useCase="Scheme eligibility proof (PMUY, PMGKAY), subsidy claims, address proof."
        useCaseHi="योजना पात्रता प्रमाण (PMUY, PMGKAY), subsidy दावा, पता प्रमाण।"
      />

      <DocCard
        title="Income / caste / domicile certificate"
        titleHi="आय / जाति / मूल निवास प्रमाण पत्र"
        issuer="Issued by: State revenue departments (available in Delhi, UP, MH, Odisha, Chhattisgarh, and growing)"
        issuerHi="जारी करने वाला: राज्य राजस्व विभाग (Delhi, UP, MH, Odisha, Chhattisgarh और बढ़ते हुए राज्यों में)"
        useCase="Scholarship, government job reservation claim, university admission under quota."
        useCaseHi="छात्रवृत्ति, सरकारी नौकरी आरक्षण दावा, कोटा के तहत विश्वविद्यालय दाख़िला।"
      />

      <DocCard
        title="Degree / diploma certificates"
        titleHi="Degree / diploma प्रमाण पत्र"
        issuer="Issued by: UGC, AICTE universities, ITI/polytechnic boards (growing coverage)"
        issuerHi="जारी करने वाला: UGC, AICTE विश्वविद्यालय, ITI/polytechnic board (बढ़ती coverage)"
        useCase="Employment background verification, foreign university admission, apostille applications."
        useCaseHi="रोज़गार background verification, विदेशी विश्वविद्यालय दाख़िला, apostille आवेदन।"
      />

      <DocCard
        title="Property tax receipt, electricity / water bill"
        titleHi="Property tax रसीद, बिजली / पानी का बिल"
        issuer="Issued by: Several municipal corporations and state utilities"
        issuerHi="जारी करने वाला: कई नगर निगम और राज्य utility"
        useCase="Address proof  -  sometimes accepted where Aadhaar address is outdated."
        useCaseHi="पता प्रमाण  -  कभी-कभी वहाँ स्वीकृत जहाँ आधार का पता पुराना हो।"
      />

      <H2 en="How to share ONE document safely (without opening your wallet)" hi="एक document सुरक्षित कैसे share करें (बिना पूरी wallet खोले)" />
      <P
        en="Never let anyone scroll through your DigiLocker. Instead, share one specific document via a time-limited link. Three ways:"
        hi="किसी को अपनी DigiLocker scroll न करने दें। बजाय इसके एक ख़ास document को समय-सीमित link से share करें। तीन तरीक़े:"
      />

      <Step
        n={1}
        en="Shareable link (works via WhatsApp, email, SMS)"
        hi="Shareable link (WhatsApp, email, SMS से काम करता है)"
        detail="Open the Issued Document → tap the share icon → 'Shareable link'. A 6-digit PIN is generated. Send the link to the verifier; WhatsApp them the PIN separately. The link expires in 30 days and only shows that one document."
        detailHi="Issued Document खोलें → share icon → 'Shareable link'। 6-अंकीय PIN बनता है। link verifier को भेजें; PIN WhatsApp पर अलग भेजें। link 30 दिन में expire होती है और सिर्फ़ वही एक document दिखाती है।"
      />

      <Step
        n={2}
        en="QR code (for in-person counters)"
        hi="QR code (in-person counter के लिए)"
        detail="Open the document → 'Show QR'. The counter staff scans it with their own DigiLocker Verifier app. Verified in 2 seconds  -  their verification record is stored, your document stays on your phone only."
        detailHi="Document खोलें → 'Show QR'। counter staff अपने DigiLocker Verifier app से scan करता है। 2 सेकंड में verify। उनका verification record रह जाता है, आपका document आपके phone में ही रहता है।"
      />

      <Step
        n={3}
        en="Download the signed PDF"
        hi="Signed PDF download करें"
        detail="For offline forms or email attachments, download the Issued Document as PDF. It carries a digital signature from the issuer that any PDF reader shows as 'Signature valid'. Legally the same as the original. For extra safety, password-protect it before emailing."
        detailHi="Offline form या email attachment के लिए Issued Document को PDF में download करें। उसमें जारीकर्ता का digital signature है जो हर PDF reader में 'Signature valid' दिखाता है। क़ानूनी रूप से मूल के समान। और सुरक्षा के लिए email करने से पहले password-protect करें।"
      />

      <H2 en="The common mistake that makes DigiLocker useless" hi="वो आम ग़लती जो DigiLocker को बेकार बना देती है" />
      <Callout tone="danger" title="Printing a DigiLocker document and handing in the printout" titleHi="DigiLocker का document print कर photocopy देना">
        A printed DigiLocker PDF is a photocopy. The counter has every right to reject it, because they can&apos;t verify the signature on paper. ALWAYS show the live document on your phone, let them scan the QR, or share the link. If they insist on a printout, print it AND show the live app  -  ask them to scan the QR on the printout (every DigiLocker PDF has one).
        <br />
        <span style={{ color: "rgba(26,34,56,0.6)" }}>
          Print किया हुआ DigiLocker PDF photocopy है। counter को उसे अस्वीकार करने का पूरा अधिकार है क्योंकि कागज़ पर signature verify नहीं हो सकता। हमेशा phone पर live document दिखाएँ, उन्हें QR scan करने दें, या link share करें। printout पर ज़िद हो तो printout दें और साथ live app भी दिखाएँ  -  printout पर छपे QR को scan करने को कहें (हर DigiLocker PDF पर एक होता है)।
        </span>
      </Callout>

      <H2 en="If a counter refuses your DigiLocker document" hi="कोई counter DigiLocker document ना ले तो" />
      <P
        en="Since January 2016 (MeitY Rule 9A notification) and reinforced in 2023, every central and state government department, bank, insurance company, airline check-in, and most private employers are LEGALLY REQUIRED to accept DigiLocker Issued documents in place of originals or attested photocopies. If they refuse:"
        hi="जनवरी 2016 (MeitY Rule 9A अधिसूचना) से और 2023 में फिर से  -  हर केंद्र/राज्य सरकारी विभाग, bank, insurance कंपनी, airline check-in, और ज़्यादातर निजी employer क़ानूनी रूप से DigiLocker Issued document को मूल या attested photocopy के बदले स्वीकार करने को बाध्य हैं। मना करें तो:"
      />
      <ol className="mt-3 space-y-2 list-decimal ml-6 text-base" style={{ color: "rgba(26,34,56,0.9)" }}>
        <li>
          <strong>Show them the official notification</strong>  -  screenshot from{" "}
          <a href="https://www.digilocker.gov.in/" target="_blank" rel="noopener noreferrer" style={{ color: "var(--teal-700)", textDecoration: "underline" }}>
            digilocker.gov.in
          </a>{" "}
          &quot;Why DigiLocker&quot; → &quot;Government notification&quot;.
          <div style={{ color: "rgba(26,34,56,0.6)" }}>
            उन्हें आधिकारिक अधिसूचना दिखाएँ  -  digilocker.gov.in → &quot;Why DigiLocker&quot; → &quot;Government notification&quot; का screenshot।
          </div>
        </li>
        <li>
          <strong>Ask them to scan the QR</strong>  -  their own DigiLocker Verifier app does it in 2 seconds.
          <div style={{ color: "rgba(26,34,56,0.6)" }}>
            उनसे QR scan करने को कहें  -  उनकी अपनी DigiLocker Verifier app 2 सेकंड में करती है।
          </div>
        </li>
        <li>
          <strong>Complaint</strong> at <a href="https://www.digilocker.gov.in/" target="_blank" rel="noopener noreferrer" style={{ color: "var(--teal-700)", textDecoration: "underline" }}>digilocker.gov.in</a> → Support → Grievance, or on <a href="https://pgportal.gov.in/" target="_blank" rel="noopener noreferrer" style={{ color: "var(--teal-700)", textDecoration: "underline" }}>pgportal.gov.in</a> (CPGRAMS). Include the office name, date, and the officer&apos;s name.
          <div style={{ color: "rgba(26,34,56,0.6)" }}>
            digilocker.gov.in → Support → Grievance पर शिकायत करें, या pgportal.gov.in (CPGRAMS) पर। कार्यालय का नाम, तारीख़ और officer का नाम लिखें।
          </div>
        </li>
      </ol>

      <Callout tone="ok" title="Teach one person this week" titleHi="इस हफ़्ते एक को सिखाएँ">
        Sit with a parent or sibling. In 30 minutes, set up DigiLocker, pull their DL, RC, PAN, Aadhaar and one marksheet. Show them how to display the DL at a traffic stop. Next time they need to visit an office, they will carry one phone instead of a file of photocopies.
        <br />
        <span style={{ color: "rgba(26,34,56,0.6)" }}>
          माता-पिता या भाई-बहन के साथ बैठें। 30 मिनट में DigiLocker set करें, उनका DL, RC, PAN, आधार और एक marksheet लाएँ। traffic stop पर DL कैसे दिखाना है सिखाएँ। अगली बार किसी कार्यालय जाना होगा तो वे photocopy की फ़ाइल की जगह एक phone लेकर जाएँगे।
        </span>
      </Callout>

      <H2 en="Quick quiz" hi="छोटा सवाल" />
      <P
        en="You are stopped at a traffic signal. The constable asks for your Driving Licence. You open DigiLocker and show your DL on screen. The constable says 'मुझे original चाहिए, mobile वाला नहीं चलेगा.' What do you do, and what is the law?"
        hi="Traffic signal पर रोके गए। constable आपकी Driving Licence माँगते हैं। आप DigiLocker खोलकर screen पर DL दिखाते हैं। constable कहते हैं 'मुझे original चाहिए, mobile वाला नहीं चलेगा।' क्या करेंगे, और क़ानून क्या कहता है?"
      />
      <div className="mt-3 rounded-xl p-4 text-sm" style={{ background: "rgba(13,148,136,0.08)", color: "rgba(26,34,56,0.9)" }}>
        <strong>Answer:</strong> Politely stand your ground. MoRTH&apos;s Rule 139 of the Motor Vehicles Rules  -  notified again on 2 August 2018  -  makes a DL (or RC, or PUC) shown on DigiLocker or mParivahan LEGALLY EQUAL to the physical card. You are NOT required to produce a plastic DL. Say: &quot;Sir/Madam, under Rule 139 and the MoRTH circular of August 2018, a DigiLocker DL is treated as the original. Please scan the QR using the mParivahan Verifier.&quot; Offer the QR. If they still refuse, note their name and badge number, and file a grievance on pgportal.gov.in  -  do not pay any &quot;fine&quot; in cash. Every challan for &quot;no DL&quot; issued over a valid DigiLocker DL has been struck down on appeal.
        <div style={{ color: "rgba(26,34,56,0.65)" }}>
          <strong>जवाब:</strong> विनम्रता से अडिग रहें। MoRTH के Motor Vehicles Rules के Rule 139  -  जिसकी अधिसूचना 2 अगस्त 2018 को फिर से हुई  -  DigiLocker या mParivahan पर दिखाया DL (या RC, या PUC) physical card के बराबर क़ानूनन मान्य है। plastic DL देना ज़रूरी नहीं। कहें: &quot;Sir/Madam, Rule 139 और अगस्त 2018 के MoRTH circular के तहत DigiLocker DL मूल माना जाता है। कृपया mParivahan Verifier से QR scan कीजिए।&quot; QR दें। फिर भी मना करें तो उनका नाम और badge नंबर नोट करें, और pgportal.gov.in पर शिकायत करें  -  नक़द कोई &quot;जुर्माना&quot; न दें। DigiLocker में वैध DL होते हुए भी काटे गए हर challan को अपील में रद्द किया गया है।
        </div>
      </div>
    </div>
  );
}
