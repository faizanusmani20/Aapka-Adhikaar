/* Adhikaar knowledge base — plain-language Indian legal guidance.
   Educational information only; verify current rules before filing. */
(function (root) {
  "use strict";

  const CATEGORIES = {
    tenant: { label: "Rent & Landlord", icon: "⌂", blurb: "Deposit, eviction, repairs" },
    consumer: { label: "Consumer", icon: "🛍", blurb: "Refunds, products, services" },
    rti: { label: "RTI & Govt Info", icon: "▤", blurb: "Information, applications, appeals" },
    workplace: { label: "Workplace", icon: "▥", blurb: "Salary, termination, PF, POSH" },
    police: { label: "Police & FIR", icon: "⚖", blurb: "FIR, theft, arrest rights" },
    property: { label: "Property & Land", icon: "⌖", blurb: "Encroachment, builder, land records" },
    family: { label: "Family & Safety", icon: "♥", blurb: "Domestic violence, dowry, maintenance" },
    cyber: { label: "Cyber & Online", icon: "⌘", blurb: "UPI fraud, harassment, privacy" },
    money: { label: "Money & Bank", icon: "₹", blurb: "Cheque bounce, bank, insurance" },
    health: { label: "Health", icon: "✚", blurb: "Negligence, emergency care, records" },
    education: { label: "Education", icon: "✎", blurb: "RTE, fees, ragging" },
    welfare: { label: "Welfare & Docs", icon: "▦", blurb: "Ration, Aadhaar, pension, certificates" },
    vulnerable: { label: "Senior, Child & Disability", icon: "☺", blurb: "Elder care, disability, child rights" },
    transport: { label: "Transport & Traffic", icon: "⛟", blurb: "Challan, accidents, claims" },
    legal: { label: "Legal Aid & Courts", icon: "§", blurb: "Free lawyer, legal notice, deadlines" }
  };

  const KB = [
    /* ───────────── RENT & LANDLORD ───────────── */
    {
      id: "tenant-deposit",
      cat: "tenant",
      title: "Security Deposit Not Returned",
      law: "Model Tenancy Act, 2021 — Sec. 11 (Security Deposit); State Rent Control Acts",
      keywords: [
        "security deposit not returned", "deposit not refunded", "landlord not returning deposit", "advance not returned",
        "deposit wapas nahi", "deposit nahi de raha", "paise wapas nahi de raha landlord", "makan malik deposit wapas nahi",
        "advance wapas nahi mila", "deposit kata liya", "deposit kat gaya", "vacate kiya deposit nahi mila",
        "paisa wapas nahi mila ghar khali", "security deposit", "deposit refund",
        "डिपॉजिट वापस नहीं मिला", "डिपॉजिट नहीं दिया", "मकान मालिक पैसे वापस नहीं दे रहा", "जमा राशि वापस नहीं"
      ],
      facts: [
        "Under the Model Tenancy Act, 2021 (adopted in various forms by several states), a residential security deposit cannot exceed two months' rent and must be refunded within one month of vacating, after deducting only agreed dues or proven damage beyond normal wear and tear.",
        "Exact deposit caps and refund timelines vary by state and by your written rent agreement. Withholding the entire deposit without an itemised reason is generally not justified."
      ],
      steps: [
        "Send a written demand (email, WhatsApp + registered post / speed post) listing the vacating date, deposit amount and your bank details.",
        "Attach proof of handover (keys returned, final meter readings, photos/videos of the flat at move-out).",
        "If ignored for 15–30 days, file a complaint before your District Rent Authority / Rent Controller (under the applicable state Rent Act) or send a legal notice.",
        "Keep the original rent agreement, deposit receipts, rent payment records and move-out communications ready."
      ],
      docs: ["Rent agreement", "Deposit receipt / bank transfer proof", "Rent payment receipts", "Move-out photos/videos and handover note", "Written refund requests"],
      help: "District Rent Authority / Rent Controller, Civil Court, or Consumer Commission (where applicable). Free legal aid: call 15100."
    },
    {
      id: "tenant-eviction",
      cat: "tenant",
      title: "Eviction Without Proper Notice",
      law: "Model Tenancy Act, 2021 — Sec. 21–23 (Eviction); State Rent Control Acts",
      keywords: [
        "eviction notice", "evicted without notice", "landlord forcing me to leave", "forced eviction", "illegal eviction",
        "ghar khali karo", "makan khali karwa raha", "zabardasti ghar se nikal raha", "bina notice ghar khali",
        "lock lag gaya ghar par", "bijli pani band kar diya landlord", "nikal raha hai ghar se", "evict kar raha",
        "ghar par lock laga diya", "lock laga diya ghar par", "घर पर ताला", "ताला लगा दिया",
        "घर खाली करो", "बिना नोटिस घर खाली", "जबरदस्ती घर से निकाल रहा", "मकान मालिक निकाल रहा है"
      ],
      facts: [
        "A landlord cannot forcibly throw a tenant out or cut off water/electricity to force eviction. Eviction requires a valid ground and, where the tenant contests it, an order of the Rent Authority or civil court.",
        "Written notice as per your rent agreement or state law is generally required before eviction proceedings. Grounds usually include non-payment of rent, misuse of premises or the landlord's genuine need."
      ],
      steps: [
        "Do not vacate immediately under pressure; ask for the eviction notice or reason in writing.",
        "Check your rent agreement for the agreed notice period and grounds for termination.",
        "If rent is being demanded illegally or utilities are cut, document dates with photos, videos and messages.",
        "Approach the Rent Authority or civil court for interim protection/injunction if eviction is threatened without due process. Illegal lockout or utility disconnection can also be reported to police."
      ],
      docs: ["Rent agreement", "Rent payment receipts", "Eviction notice or messages", "Photos/videos of lockout or utility disconnection"],
      help: "Rent Authority / Rent Controller, Civil Court. Police (for illegal lockout, threats or utility disconnection). Legal aid: 15100."
    },
    {
      id: "tenant-repairs",
      cat: "tenant",
      title: "Landlord Not Carrying Out Repairs",
      law: "Model Tenancy Act, 2021 — Sec. 14–15 (Repairs & Maintenance)",
      keywords: [
        "landlord not repairing", "house leaking", "roof leaking", "plumbing problem landlord", "broken tap landlord",
        "repair nahi kara raha", "marammat nahi kara raha", "chhat tapak rahi", "paani tapak raha", "pipe leak",
        "bijli kharab landlord", "seepage problem", "makan malik repair nahi",
        "मरम्मत नहीं करा रहा", "छत टपक रही है", "पानी टपक रहा है", "मकान मालिक ठीक नहीं करा रहा"
      ],
      facts: [
        "Structural repairs such as the roof, plumbing lines and electrical wiring are normally the landlord's responsibility; minor day-to-day upkeep is usually the tenant's, unless the agreement says otherwise.",
        "A landlord cannot leave a property uninhabitable. Persistent leakage or unsafe electrics can justify deduction of reasonable repair costs from rent where permitted by law/agreement, after proper notice."
      ],
      steps: [
        "Send a written repair request with photos/videos and a reasonable deadline (e.g. 7–15 days).",
        "Keep all receipts if you arrange urgent repairs; take prior written permission where possible before deducting cost from rent.",
        "If the issue affects safety or habitability and is ignored, approach the Rent Authority or municipal/local body; in urgent danger, contact the fire/electrical safety authority."
      ],
      docs: ["Photos/videos of damage", "Written repair requests", "Repair bills/receipts", "Rent agreement"],
      help: "Rent Authority / Civil Court; local municipal corporation for unsafe structures. Legal aid: 15100."
    },
    {
      id: "tenant-rent-hike",
      cat: "tenant",
      title: "Unfair Rent Increase / Agreement Issues",
      law: "State Rent Control Acts; Model Tenancy Act, 2021 — Sec. 8–9 (Rent & Revision)",
      keywords: [
        "rent increase", "landlord increasing rent suddenly", "rent agreement unfair clause", "agreement not given to tenant",
        "kiraya badha diya", "kiraya zyada maang raha", "rent agreement nahi diya", "agreement ki copy nahi mili",
        "security deposit zyada", "unfair rent agreement", "rent badha raha hai",
        "किराया बढ़ा दिया", "किराया ज्यादा मांग रहा", "रेंट एग्रीमेंट नहीं दिया"
      ],
      facts: [
        "Rent revision is governed by your rent agreement and the applicable state Rent Control Act/Model Tenancy Act. Many states limit how often rent can be increased and require notice; check the exact rule for your state.",
        "Both landlord and tenant are entitled to a copy of the signed rent agreement. Stamp duty and registration requirements for agreements vary by state."
      ],
      steps: [
        "Read the rent-revision clause and notice period in your agreement before responding.",
        "Ask for the increase in writing with the legal basis/receipt; refuse illegal demands in writing.",
        "If the landlord refuses to give a copy of the agreement or harasses you, complain to the Rent Authority and keep all payment proof via bank transfer."
      ],
      docs: ["Signed rent agreement", "Rent receipts/bank statements", "Rent increase notice", "Landlord's messages"],
      help: "District Rent Authority / Rent Controller; local rent control court. Legal aid: 15100."
    },

    /* ───────────── CONSUMER ───────────── */
    {
      id: "consumer-defective",
      cat: "consumer",
      title: "Defective / Damaged Product — Refund or Replacement Refused",
      law: "Consumer Protection Act, 2019 — Sec. 2(11), 2(47), 35; Consumer Protection (E-Commerce) Rules, 2020",
      keywords: [
        "defective product refund", "damaged product", "seller refusing refund", "refund not given", "faulty product",
        "online order damaged", "wrong item delivered", "product kharab", "saman kharab", "refund nahi de raha",
        "paise wapas nahi kar raha", "dukandar refund nahi", "cheez toot gayi", "online order galat aaya",
        "warranty claim refused", "replacement nahi de raha",
        "प्रोडक्ट खराब है", "रिफंड नहीं दे रहा", "सामान टूट गया", "गलत सामान आया"
      ],
      facts: [
        "Selling a defective, damaged or wrong product, or refusing a valid refund/replacement/repair under warranty, can be a 'deficiency in service' or 'unfair trade practice' under the Consumer Protection Act, 2019.",
        "E-commerce platforms and sellers are both accountable under the Consumer Protection (E-Commerce) Rules, 2020. Consumer complaints can be filed within 2 years of the cause of action."
      ],
      steps: [
        "Raise a written complaint with the seller/platform quoting order ID, invoice and photos/videos of the product; record call reference numbers.",
        "If unresolved in 30 days, escalate on the National Consumer Helpline (1915 / consumerhelpline.gov.in) or the e-Daakhil portal.",
        "If still unresolved, file a complaint before the District Consumer Disputes Redressal Commission (claims up to ₹50 lakh). Filing can be done online via e-Daakhil and a lawyer is not mandatory."
      ],
      docs: ["Invoice/order confirmation", "Payment proof", "Photos/videos of damage", "Warranty card", "Complaint emails/chats with seller/platform"],
      help: "National Consumer Helpline 1915 · consumerhelpline.gov.in · e-Daakhil portal · District Consumer Commission (up to ₹50 lakh)."
    },
    {
      id: "consumer-overcharge",
      cat: "consumer",
      title: "Overcharging / Misleading Ad / Hidden Charges",
      law: "Consumer Protection Act, 2019 — Sec. 2(28) Unfair Trade Practice; Legal Metrology Act, 2009",
      keywords: [
        "overcharged above mrp", "mrp se zyada paisa liya", "hidden charges", "misleading advertisement", "false claim",
        "fake discount", "extra bill charges", "wrong billing", "restaurant service charge", "dark pattern",
        "chhupa ke paisa liya", "zyada bill bana diya", "jhooti advertisement", "fraud ad",
        "bijli ka bill zyada", "electricity bill high", "bill zyada aa gaya", "gas bill zyada",
        "mobile bill zyada", "water bill zyada", "utility bill wrong",
        "एमआरपी से ज्यादा पैसे लिए", "छिपे हुए चार्ज", "झूठा विज्ञापन", "ज्यादा बिल"
      ],
      facts: [
        "Selling above the printed Maximum Retail Price (MRP), charging undisclosed mandatory charges, and misleading or false advertising are prohibited unfair trade practices.",
        "The Consumer Protection Act, 2019 also covers misleading 'dark patterns' (manipulative design) used to trap consumers online. Central Consumer Protection Authority (CCPA) and consumer commissions can act against them."
      ],
      steps: [
        "Collect the bill, price tag/MRP photo, advertisement screenshot or listing showing the discrepancy.",
        "Send a written complaint to the seller/service provider seeking a refund of the excess amount.",
        "Complain on the National Consumer Helpline (1915) and/or to the CCPA; for persistent violations escalate to the District Consumer Commission. Keep original bills."
      ],
      docs: ["Bill/receipt", "MRP label photo", "Advertisement/listing screenshots", "Payment proof", "Communication records"],
      help: "National Consumer Helpline 1915 · CCPA (consumeraffairs.nic.in) · District Consumer Commission."
    },
    {
      id: "consumer-service",
      cat: "consumer",
      title: "Poor Service / Deficiency by a Service Provider",
      law: "Consumer Protection Act, 2019 — Sec. 2(11), 35",
      keywords: [
        "poor service complaint", "deficiency in service", "service provider not helping", "telecom complaint not resolved",
        "broadband slow", "salon burnt skin", "travel agent fraud", "coaching center refund", "gym refund",
        "service theek nahi diya", "company complaint ignore", "refund nahi mila service", "internet band",
        "service not working", "service kaam nahi kar rahi", "service working nahi", "service complaint",
        "मोबाइल कंपनी शिकायत", "सर्विस खराब है", "ब्रॉडबैंड काम नहीं कर रहा", "कोचिंग फीस वापस नहीं"
      ],
      facts: [
        "Any deficiency in service — telecom, internet, electricity, salon, travel, coaching, gym, repairs, banking or insurance — falls under the Consumer Protection Act, 2019.",
        "You can claim refund, replacement, compensation for loss/harassment and litigation costs. You should first use the provider's internal grievance mechanism, then escalate."
      ],
      steps: [
        "Wear the complainant hat: submit a written ticket/complaint, note the ticket ID and response (or non-response) date.",
        "Escalate to the provider's grievance/nodal officer; many sectors have regulators (TRAI for telecom, RBI for banks, IRDAI for insurance).",
        "File a complaint on the National Consumer Helpline 1915; if unresolved, file on e-Daakhil before the District/State Consumer Commission depending on claim value."
      ],
      docs: ["Service agreement/plan", "Payment receipts", "Complaint tickets and replies", "Proof of loss/defect photos"],
      help: "National Consumer Helpline 1915 · e-Daakhil portal · sector regulator (TRAI/RBI/IRDAI) · Consumer Commission."
    },
    {
      id: "consumer-food",
      cat: "consumer",
      title: "Unsafe / Adulterated Food or Expired Product",
      law: "Food Safety and Standards Act, 2006; Consumer Protection Act, 2019",
      keywords: [
        "food poisoning", "stale food served", "expired product sold", "adulterated food", "insect in food",
        "dirty restaurant", "khana kharab", "expiry ke baad becha", "khane me keeda", "food se bimari",
        "galat khana", "restaurant food poison", "milk me pani", "khana bekar",
        "खाने में कीड़ा", "एक्सपायरी के बाद सामान", "बासी खाना", "मिलावटी खाना"
      ],
      facts: [
        "Selling unsafe, substandard, expired or adulterated food is an offence under the Food Safety and Standards Act, 2006; the seller/restaurant can face penalties and you can claim compensation.",
        "Food safety complaints can be made to the local Food Safety Officer / Commissioner of Food Safety and on the FSSAI food safety connect portal."
      ],
      steps: [
        "Preserve the bill, packaging/expiry label and, if possible, a sample or photos/videos of the food; note batch number and date.",
        "Get medical treatment if you fall ill and keep prescriptions and test reports as proof.",
        "Complain to the Food Safety Officer of your district, call the consumer helpline 1915, and/or file a consumer complaint for refund/compensation."
      ],
      docs: ["Bill/invoice", "Packaging with batch and expiry details", "Photos/videos", "Medical reports", "Complaint acknowledgement"],
      help: "District Food Safety Officer / FSSAI (foscos.fssai.gov.in) · National Consumer Helpline 1915."
    },

    /* ───────────── RTI & GOVT INFO ───────────── */
    {
      id: "rti-apply",
      cat: "rti",
      title: "How to Get Information From a Government Office (RTI)",
      law: "Right to Information Act, 2005 — Sec. 6(1), 7(1)",
      keywords: [
        "rti", "right to information", "how to file rti", "government office information", "rti application kaise",
        "sarkari office se jankari", "ration card application status", "scheme status", "government record",
        "rti kaise likhe", "janhit ki jankari", "sarkari babu information nahi de raha", "application rejected",
        "आरटीआई कैसे लगाएं", "सरकारी दफ्तर से जानकारी", "राशन कार्ड का स्टेटस", "जानकारी नहीं दे रहे"
      ],
      facts: [
        "Any Indian citizen can request information from a 'public authority' (government departments, PSUs, local bodies, and private bodies substantially funded by government) under the RTI Act, 2005.",
        "The Public Information Officer (PIO) must reply within 30 days; within 48 hours where the information concerns the life or liberty of a person. Application fee is generally ₹10 (BPL applicants are exempt)."
      ],
      steps: [
        "Write a simple application addressed to the PIO of the correct department, clearly listing the specific information you want (ask for 'information', not opinions or reasons).",
        "You can use the RTI Application generator in this app (Documents section) to create a formatted draft.",
        "Submit by post, in person, or through the RTI Online portal (for central government bodies) with the prescribed fee; keep the acknowledgement receipt.",
        "If no reply comes in 30 days or you are unsatisfied, file a First Appeal (see RTI rejection/appeal topic)."
      ],
      docs: ["RTI application copy", "Fee receipt/postal receipt", "Department acknowledgement", "Any response from PIO"],
      help: "RTI Online portal rtionline.gov.in (central bodies) · State RTI portals · First Appellate Authority · Information Commission."
    },
    {
      id: "rti-delay",
      cat: "rti",
      title: "RTI: No Reply From PIO / Deemed Refusal",
      law: "Right to Information Act, 2005 — Sec. 7(2) (Deemed Refusal), Sec. 19",
      keywords: [
        "rti no reply", "rti response not received", "rti 30 days no answer", "pio not replying", "rti pending",
        "rti jawab nahi aaya", "30 din ho gaye rti", "pio jawab nahi de raha", "rti ignore kar diya",
        "deemed refusal", "rti application ka koi jawab nahi",
        "आरटीआई का जवाब नहीं आया", "तीस दिन हो गए", "पीआईओ जवाब नहीं दे रहा"
      ],
      facts: [
        "If the PIO does not decide on your RTI application within 30 days (48 hours for life/liberty), the request is treated as 'deemed refused' under Sec. 7(2) of the RTI Act.",
        "You can then file a First Appeal within 30 days to the First Appellate Authority (FAA) in the same department, and later a Second Appeal to the Information Commission if still not resolved."
      ],
      steps: [
        "Check whether any reply came late/at all and note exact dates of filing and receipt.",
        "File a First Appeal in writing addressed to the First Appellate Authority of the department, attaching the RTI application and postal receipt.",
        "The First Appeal is generally decided within 30 days (extendable to 45 days with reasons); no fee is normally charged.",
        "If still no information, file a Second Appeal before the State/Central Information Commission within 90 days; PIO can be penalised for wilful delay."
      ],
      docs: ["RTI application copy with receipt", "Proof of delivery/postal tracking", "First Appeal copy", "FAA reply (if any)"],
      help: "First Appellate Authority of the department · State/Central Information Commission · RTI Online portal for filing appeals (central bodies)."
    },
    {
      id: "rti-appeal",
      cat: "rti",
      title: "RTI Rejected / Incomplete Reply — First & Second Appeal",
      law: "Right to Information Act, 2005 — Sec. 19(1), 19(3), Sec. 20 (Penalty)",
      keywords: [
        "rti rejected", "rti application denied", "information refused", "pio rejected rti", "rti appeal",
        "rti rejection ke baad kya", "first appeal rti", "second appeal rti", "rti mein jankari nahi di",
        "rti incomplete reply", "rti denied", "rti me galat jawab",
        "आरटीआई रिजेक्ट हो गई", "जानकारी नहीं दी", "आरटीआई अपील", "फर्स्ट अपील"
      ],
      facts: [
        "If the PIO refuses information, gives incomplete/wrong information or delays beyond 30 days, you can file a First Appeal under Sec. 19(1) within 30 days of the decision (or of the expiry of the 30-day period).",
        "If the First Appeal is decided against you, a Second Appeal lies to the Central/State Information Commission within 90 days of the FAA order. The Commission can order disclosure and impose penalty on the PIO (₹250/day up to ₹25,000 for wilful delay/refusal)."
      ],
      steps: [
        "Read the refusal order and note the ground cited (often Sec. 8 exemption or 'third-party information').",
        "File the First Appeal with grounds why the refusal is wrong; use the RTI First Appeal generator in the Documents section.",
        "Attend/provide written submissions if the FAA asks; no fee is generally required for the First Appeal.",
        "If the FAA rejects or delays, file a Second Appeal before the State/Central Information Commission (online/offline as available) within 90 days."
      ],
      docs: ["RTI application copy", "PIO reply/refusal letter", "First Appeal copy and acknowledgment", "FAA order"],
      help: "First Appellate Authority of the department · Central Information Commission / State Information Commission. Free legal aid: 15100."
    },
    {
      id: "rti-exempt",
      cat: "rti",
      title: "RTI: Fees, Exemptions, Personal & Third-Party Information",
      law: "Right to Information Act, 2005 — Sec. 8, 9, 11, 24; RTI (Fee & Cost) Rules, 2005",
      keywords: [
        "rti fee", "rti exemptions", "rti section 8", "personal information rti", "third party information rti",
        "rti fee kitna", "rti me kya nahi puch sakte", "rti applicant fee", "bpl free rti",
        "rti copy charges", "private company rti", "personal details rti",
        "आरटीआई फीस", "आरटीआई में क्या नहीं पूछ सकते", "व्यक्तिगत जानकारी आरटीआई"
      ],
      facts: [
        "Application fee is generally ₹10 (many states/central rules), BPL applicants are exempt, and copy charges are as prescribed (commonly ₹2 per page). First Appeal has no fee; Second Appeal has no fee under the Act.",
        "Sec. 8 exempts certain information (national security, commercial confidence, fiduciary information, personal information without public interest, etc.). Sec. 11 applies to third-party information, and some intelligence agencies are exempt under Sec. 24 (with exceptions for corruption/human rights)."
      ],
      steps: [
        "Frame your request narrowly and ask for documents/records/certified copies rather than reasons, opinions or 'action taken' explanations.",
        "If asked personal/third-party information, explain the larger public interest if applicable; the PIO must give notice to the third party under Sec. 11 before disclosure.",
        "If an exemption is wrongly applied, challenge it in the First Appeal and cite Sec. 8(2) public-interest override where relevant.",
        "Pay only prescribed fees; insist on receipts and never pay cash without acknowledgement."
      ],
      docs: ["RTI application", "Fee receipts", "PIO's exemption/third-party reply", "Appeal papers"],
      help: "Public Information Officer · First Appellate Authority · Information Commission · RTI Online portal."
    },
    /* ───────────── WORKPLACE ───────────── */
    {
      id: "work-salary",
      cat: "workplace",
      title: "Salary / Wages Not Paid or Delayed",
      law: "Code on Wages, 2019 (in force from 21 Nov 2025; earlier Payment of Wages Act, 1936)",
      keywords: [
        "salary not paid", "unpaid salary", "wages not paid", "salary delayed", "company not paying salary",
        "tankhwah nahi mila", "salary nahi de raha", "tankha nahi diya", "pagaar nahi mila",
        "salary rok di", "overtime not paid", "khata kat gaya salary", "company ne paise nahi diye",
        "salary nahi mili", "salary nahi aayi", "salary nahi aaya", "mahine se salary nahi mili",
        "2 mahine se salary nahi", "salary kam mil rahi", "salary payment pending",
        "वेतन नहीं मिला", "तनख्वाह नहीं दी", "सैलरी नहीं दी", "ओवरटाइम नहीं मिला"
      ],
      facts: [
        "Under the Code on Wages, 2019, employers must pay wages within the prescribed time limits (generally monthly wages by the 7th day of the following month, as per rules) and cannot make unauthorised deductions.",
        "Withholding wages without valid legal cause can lead to claims before the Labour Commissioner/competent authority and penalties on the employer."
      ],
      steps: [
        "Send a written demand email/letter to the employer/HR listing unpaid months, amount and your bank details.",
        "Collect your appointment letter, salary slips, attendance records, bank statements and any written promise of payment.",
        "File a claim/complaint before the Labour Commissioner / Labour Inspector of your district (free of cost).",
        "If conciliation fails, the dispute can go to the Labour Court/Tribunal for adjudication; you can also approach civil court for recovery."
      ],
      docs: ["Appointment/offer letter", "Salary slips and bank statements", "Attendance/roster records", "Written salary complaints and replies"],
      help: "Office of the Labour Commissioner / Labour Inspector (district); Labour Court/Tribunal. Free legal aid: 15100."
    },
    {
      id: "work-termination",
      cat: "workplace",
      title: "Wrongful Termination / Fired Without Notice",
      law: "Industrial Relations Code, 2020; applicable state Shops & Establishments Act; service contract terms",
      keywords: [
        "fired without notice", "wrongful termination", "terminated without reason", "job se nikal diya",
        "naukri se nikal diya", "bina notice nikal diya", "termination letter", "illegal termination",
        "company ne job se nikala", "retrenchment compensation", "dismissal without inquiry", "job chhuthi",
        "बिना नोटिस नौकरी से निकाल दिया", "गलत तरीके से टर्मिनेट", "नौकरी छीन ली"
      ],
      facts: [
        "For 'workmen' covered by the Industrial Relations Code, 2020, retrenchment generally requires one month's notice (or wages in lieu) and retrenchment compensation, and termination must follow a valid reason and procedure.",
        "Termination for misconduct usually requires a proper domestic inquiry. The exact protection depends on your designation, salary, establishment size and the applicable state Shops & Establishments Act."
      ],
      steps: [
        "Ask for the termination reason and relieving letter in writing; do not sign blank or back-dated resignation papers under pressure.",
        "Preserve your appointment letter, increments, emails, attendance records, ID card and termination communication.",
        "Raise an industrial dispute before the Labour Commissioner/Conciliation Officer for reinstatement/compensation if the termination is illegal.",
        "For managerial/executive roles, check the employment contract for notice pay and consider a civil suit or legal notice; consult free legal aid if costs are a concern."
      ],
      docs: ["Appointment letter and contract", "Termination letter/email", "Salary slips", "Increment/appraisal letters", "Any inquiry or show-cause notice"],
      help: "Labour Commissioner / Conciliation Officer · Labour Court/Tribunal · Civil Court (for non-workmen) · Legal aid 15100."
    },
    {
      id: "work-harassment",
      cat: "workplace",
      title: "Sexual Harassment at Workplace (POSH Act)",
      law: "Sexual Harassment of Women at Workplace (Prevention, Prohibition and Redressal) Act, 2013 — Sec. 4, 9, 11, 13",
      keywords: [
        "sexual harassment at workplace", "posh act", "boss harassing me", "colleague harassment", "workplace harassment",
        "office me harassment", "boss galat behave", "internal committee complaint", "icc complaint",
        "unwanted comments office", "sexual harassment complaint", "harassment at work",
        "ऑफिस में छेड़छाड़", "काम की जगह पर उत्पीड़न", "बॉस पर शिकायत", "आंतरिक समिति"
      ],
      facts: [
        "The POSH Act, 2013 requires every workplace with 10 or more employees to have an Internal Committee (IC); smaller or unorganised workplaces have a Local Committee (LC) constituted by the district administration.",
        "A written complaint can be filed within 3 months of the incident (extendable by a further 3 months if reasons are given). The inquiry is to be completed within 90 days and employer action within 60 days of the report."
      ],
      steps: [
        "Write down dates, times, place, exact incidents and names of witnesses; preserve emails, chats and messages.",
        "Submit a written complaint to the Internal Committee (or Local Committee) and ask for a receipt/acknowledgement.",
        "If the employer has no IC or you face retaliation, complain to the district Local Committee / District Officer and the Women Helpline 181.",
        "You can also file a criminal complaint with police for offences like sexual harassment/intimidation and seek interim reliefs (transfer, leave, restraining orders) from the IC."
      ],
      docs: ["Written complaint copy", "Evidence of incidents (messages, emails, photos)", "Witness names/statements", "Proof of submission to IC"],
      help: "Internal Committee (IC) of your workplace · District Local Committee (LC) / District Officer · Women Helpline 181 · Police 112."
    },
    {
      id: "work-pf",
      cat: "workplace",
      title: "PF / ESI Not Deposited by Employer",
      law: "Code on Social Security, 2020; EPF & MP Act, 1952; ESI Act, 1948",
      keywords: [
        "pf not deposited", "epf amount not credited", "pf missing", "esi not paid", "pf ka paisa nahi gaya",
        "pf passbook me nahi dikha", "employer pf kata nahi", "uan pf issue", "pf withdraw issue",
        "pf money not received", "esi card nahi bana", "company pf deposit nahi kar rahi",
        "पीएफ जमा नहीं हुआ", "ईएसआई नहीं कटा", "पीएफ का पैसा नहीं आया"
      ],
      facts: [
        "Employers must deduct employee PF contributions and deposit both employer and employee shares with EPFO within the prescribed time (generally by the 15th of the following month); ESI contributions must similarly be remitted.",
        "Employees can check their EPF passbook/UAN on the EPFO portal and raise a grievance if contributions are missing."
      ],
      steps: [
        "Check your EPF passbook on the EPFO member portal; note the months for which contributions are not credited.",
        "Ask the employer in writing to deposit the missing contributions and share the challan/payment proof.",
        "File a grievance on EPFiGMS (epfigms.gov.in) with your UAN and employment details; call EPFO helpline 14470 for guidance.",
        "If needed, approach the Regional PF Commissioner / ECR enforcement; keep salary slips showing PF deduction."
      ],
      docs: ["UAN and EPF passbook statement", "Salary slips showing PF deduction", "Appointment letter", "EPFiGMS grievance acknowledgement"],
      help: "EPFO regional office · EPFiGMS portal epfigms.gov.in · EPFO helpline 14470 · ESIC local office for ESI issues."
    },
    {
      id: "work-gratuity",
      cat: "workplace",
      title: "Gratuity Not Paid / Denied",
      law: "Code on Social Security, 2020 (gratuity provisions; earlier Payment of Gratuity Act, 1972)",
      keywords: [
        "gratuity not paid", "gratuity denied", "gratuity amount", "5 saal complete gratuity", "gratuity calculation",
        "gratuity nahi mila", "gratuity ka paisa nahi diya", "company gratuity nahi de rahi", "gratuity eligible",
        "ग्रेच्युटी नहीं मिली", "ग्रेच्युटी का पैसा नहीं दिया"
      ],
      facts: [
        "Gratuity is payable to eligible employees after at least 5 years of continuous service (waived for death/disability), at 15 days' wages for each completed year of service (subject to the statutory ceiling, currently ₹20 lakh).",
        "Applications are made to the employer within 30 days of gratuity becoming due; interest can be claimed for delayed payment, and a claim can be taken to the Controlling Authority under the Code."
      ],
      steps: [
        "Submit a written gratuity application to the employer with dates of joining, last working day and salary details; keep an acknowledgement copy.",
        "If unpaid or rejected, apply to the Controlling Authority having jurisdiction (usually the Labour Commissioner's office) within the prescribed time.",
        "File a claim with supporting documents; the authority can order payment with interest and penalties."
      ],
      docs: ["Appointment letter and last drawn salary proof", "Resignation/retirement/termination communication", "Gratuity application copy", "Years of continuous service proof (PF records etc.)"],
      help: "Employer · Controlling Authority under the gratuity law (Labour Commissioner's office) · Labour Court. Legal aid 15100."
    },
    {
      id: "work-maternity",
      cat: "workplace",
      title: "Maternity Benefits Denied or Terminated During Leave",
      law: "Code on Social Security, 2020 (maternity benefit provisions; earlier Maternity Benefit Act, 1961 as amended in 2017)",
      keywords: [
        "maternity leave denied", "maternity benefit not given", "fired during pregnancy", "terminated during maternity leave",
        "maternity leave kitne mahine", "pregnancy me kaam se nikala", "maternity leave salary nahi",
        "adoption leave denied", "crèche facility office", "company maternity leave nahi de rahi",
        "प्रेग्नेंसी में नौकरी से निकाला", "मैटरनिटी लीव नहीं दी", "मैटरनिटी बेनिफिट नहीं"
      ],
      facts: [
        "Eligible women employees get paid maternity leave of 26 weeks for establishments with 10 or more employees (12 weeks for others), including for the first two surviving children, and 12 weeks for adoption/commissioning mothers.",
        "An employer cannot reduce salary, dismiss or discharge a woman during maternity leave, and establishments with 50+ employees must provide a crèche facility. Nursing breaks are to be provided after returning to work."
      ],
      steps: [
        "Apply for maternity leave in writing with the expected date of delivery and doctor's certificate; keep proof of submission.",
        "If leave/benefit is denied or you are terminated, write to the employer citing the maternity provisions and demand reinstatement/payment.",
        "Complain to the Labour Commissioner / Labour Inspector and file a claim before the appropriate authority; also approach the State Women's Commission / Women Helpline 181 for support.",
        "For denial of crèche/nursing breaks, raise a written grievance with the employer and the Labour Inspector."
      ],
      docs: ["Appointment letter and salary slips", "Maternity leave application", "Doctor's certificate", "Termination/denial communication", "Bank statements showing salary"],
      help: "Labour Commissioner / Labour Inspector · State Women's Commission · Women Helpline 181 · Legal aid 15100."
    },

    /* ───────────── POLICE & FIR ───────────── */
    {
      id: "police-fir",
      cat: "police",
      title: "How to File an FIR (Theft, Robbery, Assault, Fraud)",
      law: "Bharatiya Nagarik Suraksha Sanhita (BNSS), 2023 — Sec. 173 (FIR), 174; Zero FIR",
      keywords: [
        "how to file fir", "fir kaise kare", "police complaint", "theft fir", "mobile stolen", "chain snatching",
        "chori ho gaya", "mobile chori", "laptop chori", "luta gaya", "dacoity", "robbery", "snatched",
        "fir likhwana", "police report", "zero fir", "online fir", "e-fir", "complaint likhni hai police",
        "fir kaise likhe", "police complaint kaise likhe", "police station me complaint kaise", "complaint kaise darj kare",
        "एफआईआर कैसे दर्ज करें", "चोरी हो गई", "मोबाइल चोरी", "लूट गया", "पुलिस कंप्लेंट"
      ],
      facts: [
        "For a cognizable offence (theft, robbery, assault, fraud, etc.), the police must register a First Information Report (FIR) under Sec. 173 of the BNSS, 2023. You can give the complaint orally or in writing at any police station.",
        "A Zero FIR can be filed at any police station irrespective of jurisdiction and is later transferred to the proper station. Many states allow e-FIR/online complaints for certain offences (e.g., theft of mobile/vehicle) — the signed copy is completed within 3 days.",
        "You are entitled to a free copy of the FIR. If police refuse to register, see the 'police refusing FIR' topic."
      ],
      steps: [
        "Visit the police station with jurisdiction (or any station for a Zero FIR) and give clear facts: what happened, date/time, place, description of accused, items lost and witnesses.",
        "Read the FIR/complaint before signing; ensure the offences and facts are recorded correctly and collect your free FIR copy with the crime/FIR number.",
        "Keep the FIR copy, acknowledgement and any receipt of documents; ask for the Investigating Officer's name and contact.",
        "For missing persons, report immediately — there is no 24-hour waiting rule; for missing children the police must register an FIR promptly."
      ],
      docs: ["Identity proof", "Written complaint copy", "FIR copy with number", "Photos/videos/evidence", "List of stolen items with bills/IMEI"],
      help: "Nearest police station / Dial 112 · e-FIR via state police portal · Superintendent of Police if refusal · Legal aid 15100."
    },
    {
      id: "police-refuse",
      cat: "police",
      title: "Police Refusing to Register FIR",
      law: "Bharatiya Nagarik Suraksha Sanhita (BNSS), 2023 — Sec. 173(4), 175(3) (earlier CrPC 154, 156(3))",
      keywords: [
        "police not registering fir", "police refused fir", "police complaint nahi li", "fir nahi likh rahe",
        "police manna nahi kar raha", "police nahi sun rahi", "complaint refuse police", "fir ke liye mana kar diya",
        "police station complaint not taken", "police report nahi likhi",
        "पुलिस एफआईआर नहीं लिख रही", "पुलिस ने शिकायत नहीं ली", "पुलिस नहीं सुन रही"
      ],
      facts: [
        "If a police officer refuses to record information about a cognizable offence, you can send the complaint in writing to the Superintendent of Police (SP) / Commissioner, who must investigate or direct a subordinate to do so (BNSS Sec. 173(4)).",
        "You can also file a complaint before the Judicial Magistrate, who may direct the police to investigate (BNSS Sec. 175(3)), or pursue a private complaint. Refusal to register an FIR for a cognizable offence is itself actionable."
      ],
      steps: [
        "Ask for the refusal in writing, note the officer's name/buckle number and date, and keep a copy of your written complaint.",
        "Send a written complaint by registered post/email to the SP/Commissioner and also to the police station; attach evidence.",
        "If still no action, file an application before the Judicial Magistrate under BNSS Sec. 175(3) seeking a direction to investigate, or file a private complaint.",
        "Use the state police grievance portal / CPGRAMS and approach the State Human Rights Commission for serious inaction. Keep every acknowledgement."
      ],
      docs: ["Written complaint submitted to police", "Proof of refusal (written note, email, receipt)", "Postal/email proof to SP", "Evidence of the offence"],
      help: "Superintendent of Police / Police Commissioner · Judicial Magistrate · State Human Rights Commission · Legal aid 15100."
    },
    {
      id: "police-misconduct",
      cat: "police",
      title: "Police Misconduct / Harassment / Illegal Detention",
      law: "Constitution Art. 21, 22; Protection of Human Rights Act, 1993; Prakash Singh v Union of India (2006)",
      keywords: [
        "police harassment", "police beating", "police misconduct", "police not helping", "custody harassment",
        "police manhandling", "police bribe", "police threaten kar raha", "police galat batav", "illegal detention police",
        "police complaint against", "cops abusing", "police paisa maang raha", "police sata rahi",
        "पुलिस की प्रताड़ना", "पुलिस रिश्वत मांग रही", "पुलिस गलत व्यवहार", "पुलिस ने मारा"
      ],
      facts: [
        "Citizens can complain about police misconduct (excess force, harassment, bribery, illegal detention, custodial violence) to the Superintendent of Police, the State Police Complaints Authority, the State Human Rights Commission or the National Human Rights Commission.",
        "A person arrested must be informed of the grounds of arrest, allowed to inform a relative/friend, examined medically where required, produced before a Magistrate within 24 hours (excluding journey time) and given access to a lawyer. These rights flow from Article 22 and D.K. Basu guidelines."
      ],
      steps: [
        "Note the date, time, place, officer names/buckle numbers, witnesses and injuries; get a medical examination done immediately for injuries.",
        "File a written complaint with the SP/Police Commissioner and the State/National Human Rights Commission; keep a stamped acknowledgement or postal proof.",
        "For illegal detention, approach the High Court for a habeas corpus petition or a Judicial Magistrate; for bribery, complain to the Anti-Corruption Bureau / Lokayukta.",
        "If a criminal offence by police is alleged, file a private complaint before the Magistrate; seek free legal aid from DLSA (15100) immediately."
      ],
      docs: ["Written complaint copies with acknowledgements", "Medical/injury reports", "Witness names and statements", "Photos/videos/Audio (if safe)", "Arrest memo / police papers"],
      help: "State Human Rights Commission · NHRC (nhrc.nic.in) · State Police Complaints Authority · SP/Commissioner · DLSA 15100."
    },
    {
      id: "police-arrest",
      cat: "police",
      title: "Arrest Rights / Family Member Arrested",
      law: "Constitution Art. 22; BNSS, 2023 (arrest, bail, production before Magistrate); D.K. Basu v State of West Bengal (1997)",
      keywords: [
        "arrest rights", "family member arrested", "police arrested my brother", "arrest memo", "bail kaise milegi",
        "arrest ke baad kya kare", "giraftar ho gaya", "police ne pakad liya", "24 hours magistrate",
        "detain kiya hai", "police custody rights", "arrest inform family",
        "गिरफ्तार हो गया", "पुलिस ने पकड़ लिया", "जमानत कैसे मिलेगी", "अरेस्ट राइट्स"
      ],
      facts: [
        "An arrested person must be told the grounds of arrest, allowed to inform a friend/relative, medically examined where applicable, and produced before a Magistrate within 24 hours of arrest (excluding travel time).",
        "Only a Magistrate can authorise detention beyond 24 hours. The arrested person has the right to consult a lawyer and apply for bail; legal aid is free for eligible persons.",
        "For minor offences, arrest should generally be avoided and notice of appearance issued (as per BNSS provisions on bail/notice); women cannot be arrested after sunset and before sunrise except in exceptional cases with a magistrate's permission."
      ],
      steps: [
        "Ask for the arrest memo and grounds of arrest in writing; note the police station, case/FIR number and officer details.",
        "Contact a lawyer immediately; apply for bail before the Magistrate (or Sessions Court/High Court as needed).",
        "Collect the produced-before-Magistrate order and remand papers; ensure family knows the next date.",
        "If custody is illegal or there is torture risk, approach the Magistrate/High Court and the Human Rights Commission immediately; call 15100 for free legal aid."
      ],
      docs: ["Arrest memo / grounds of arrest", "FIR copy", "Bail application and order", "Medical examination report", "Identity proof of accused"],
      help: "Magistrate / Legal aid (DLSA 15100) · Human Rights Commission · Police station. Emergency: 112."
    },
    {
      id: "police-missing",
      cat: "police",
      title: "Missing Person / Missing Child — What to Do Immediately",
      law: "BNSS, 2023; Supreme Court directions in Bachpan Bachao Andolan v Union of India (2013)",
      keywords: [
        "missing person", "missing child", "person is missing", "child missing", "kid missing",
        "kho gaya hai", "ghar se gayab", "bachcha kho gaya", "beti lapata", "ladka lapata",
        "missing report police", "gum ho gaya", "missing complaint", "24 hours rule missing",
        "बच्चा गायब हो गया", "व्यक्ति लापता है", "गुम हो गया", "मिसिंग रिपोर्ट"
      ],
      facts: [
        "There is no 24-hour waiting period to report a missing person. Police must register the missing report/FIR immediately.",
        "For missing children, the Supreme Court has directed that an FIR be registered immediately (in case of kidnapping/abduction), a 'missing child' poster be prepared and the case be investigated on priority. The Childline 1098 and Dial 112 can assist."
      ],
      steps: [
        "Go to the nearest police station immediately with a recent photograph, description, last seen location/time, contacts and ID details; insist on a written complaint/FIR receipt.",
        "If the police delay, contact the SP/Commissioner and the Child Welfare Committee/Childline 1098 for a missing child; call 112 in emergency.",
        "Share the details with local hospitals, railway/bus stations, and use the state police missing-person portal/social media responsibly.",
        "Keep the FIR copy and follow up with the Investigating Officer; for a missing child also approach the High Court if police fail to act."
      ],
      docs: ["Recent photograph", "Written complaint/FIR copy", "ID/address proof", "Last-seen details and contact numbers"],
      help: "Police 112 · Childline 1098 (children) · Women Helpline 181 · Missing persons portal of state police."
    },

    /* ───────────── PROPERTY & LAND ───────────── */
    {
      id: "property-encroach",
      cat: "property",
      title: "Illegal Possession / Encroachment on Your Land",
      law: "Specific Relief Act, 1963 — Sec. 6; Bharatiya Nyaya Sanhita (BNS), 2023 — Sec. 329 (Criminal Trespass)",
      keywords: [
        "land encroachment", "illegal possession", "kabza", "zameen par kabza", "plot par kabza",
        "jameen par kabza ho gaya", "kabza kar liya", "someone occupied my land", "forced entry property",
        "neighbour encroachment", "meri zameen par kabza", "property grabbed",
        "जमीन पर कब्जा", "जमीन कब्जा हो गई", "अवैध कब्जा", "मेरी जमीन पर कब्जा"
      ],
      facts: [
        "If someone dispossesses you of land/property without consent, Sec. 6 of the Specific Relief Act, 1963 allows recovery of possession based on prior possession alone, if the suit is filed within 6 months of dispossession — you do not need to prove ownership in that suit.",
        "Forceful or unauthorised entry is also criminal trespass under BNS Sec. 329 (earlier IPC 447/448) and can be reported to police separately from the civil suit."
      ],
      steps: [
        "Gather proof of possession/ownership: sale deed, mutation/khasra-khatauni, tax receipts, electricity bill, photos and witness details.",
        "If dispossession is recent (within 6 months), file a suit for recovery of possession under Sec. 6, Specific Relief Act in the civil court without delay — consider an injunction application too.",
        "File a police complaint/FIR for criminal trespass and criminal intimidation if force/threats were used; also inform the local revenue authority (Tehsildar) to update records.",
        "For long-standing disputes, consult a property lawyer for a title/partition suit; use free legal aid if eligible (15100)."
      ],
      docs: ["Sale deed / title documents", "Revenue records (khasra/khatauni/mutation)", "Property tax and utility bills", "Photos/videos and witness statements", "Police complaint copy"],
      help: "Civil Court / Tehsil-Revenue Office · Local Police · Legal aid 15100."
    },
    {
      id: "property-builder",
      cat: "property",
      title: "Builder Delay / Possession Not Given / Refund",
      law: "Real Estate (Regulation and Development) Act, 2016 — Sec. 18 (Delay), 31; State RERA Rules",
      keywords: [
        "builder delay", "possession not given", "flat not delivered", "builder not refunding", "rera complaint",
        "project delayed", "flat possession late", "builder fraud", "booked flat possession nahi mili",
        "builder ne flat nahi diya", "rera me complaint kaise", "construction delayed",
        "बिल्डर ने फ्लैट नहीं दिया", "पजेशन देर से", "निर्माण लेट", "बिल्डर रिफंड नहीं"
      ],
      facts: [
        "Under RERA, 2016, a promoter must deliver possession by the date stated in the agreement or face liability. If delayed, the buyer can either withdraw from the project and claim refund with interest, or continue and claim interest for every month of delay (as prescribed, commonly SBI MCLR + 2%).",
        "State RERA authorities can order refund, interest, possession, penalties and can also blacklist/penalise the builder. Buyer complaints can be filed online/offline with the State RERA. Consumer Commissions may also entertain complaints in appropriate cases."
      ],
      steps: [
        "Collect the builder-buyer agreement, allotment letter, payment receipts, construction updates and RERA registration number of the project.",
        "Send a written notice to the builder demanding possession/refund with interest within 30 days; keep proof of delivery.",
        "File a complaint before the State RERA Authority with the prescribed fee; track the project's RERA registration and complaints online.",
        "In parallel, consider a complaint before the Consumer Commission or NCLT (if the builder is insolvent) and an FIR for cheating if money was misappropriated."
      ],
      docs: ["Builder-buyer agreement", "Allotment letter and payment receipts", "RERA registration details", "Delay correspondence/notices", "Construction photos/updates"],
      help: "State RERA Authority · Consumer Commission · NCLT (insolvency) · National Consumer Helpline 1915."
    },
    {
      id: "property-registration",
      cat: "property",
      title: "Property Registration, Mutation or Title Fraud",
      law: "Registration Act, 1908; Transfer of Property Act, 1882; State Stamp Act; Bharatiya Nyaya Sanhita (BNS), 2023 (cheating/forgery)",
      keywords: [
        "property registration issue", "sale deed not registered", "property title fraud", "mutation not done",
        "registry nahi hui", "zameen ka registry", "dakhil kharij nahi", "mutations", "property fraud",
        "sale deed fake", "land record wrong", "registry cancel", "plot registry problem",
        "रजिस्ट्री नहीं हुई", "जमीन का रजिस्ट्री", "साजिशन फ्रॉड", "दाखिल खारिज नहीं"
      ],
      facts: [
        "Registration of a sale deed for immovable property is compulsory under the Registration Act, 1908 (and state stamp laws). An unregistered sale deed generally does not convey title.",
        "Mutation ('dakhil-kharij') updates revenue records for tax purposes; it does not by itself create ownership. Fraudulent sale/forgery can be challenged in civil court and reported to police as cheating/forgery."
      ],
      steps: [
        "Verify title chain, encumbrance certificate and seller identity before payment; always pay through banking channels and get written receipts.",
        "Complete registration at the Sub-Registrar's office and pay the correct stamp duty; obtain the registered deed and apply for mutation in revenue records.",
        "If records are wrong or fraud is suspected, file a written objection with the Tehsildar/Sub-Registrar, an FIR with police, and a civil suit for cancellation/declaration/injunction.",
        "Keep certified copies of all documents; for old family disputes, obtain legal heir certificate and consult a property lawyer."
      ],
      docs: ["Sale agreement/deed", "Stamp duty and registration receipts", "Mutation/revenue records", "Encumbrance certificate", "ID/payment proofs"],
      help: "Sub-Registrar / Tehsildar (Mutation) · Civil Court · Police (fraud/forgery) · Legal aid 15100."
    },
    {
      id: "property-inheritance",
      cat: "property",
      title: "Inheritance / Ancestral Property — Daughter's Share & Legal Heir",
      law: "Hindu Succession Act, 1956 (amended 2005) — Sec. 6; Indian Succession Act, 1925; personal laws",
      keywords: [
        "ancestral property", "daughter share in property", "legal heir certificate", "property inheritance",
        "paitrik sampatti", "beti ka hissa", "paitrik zameen", "will property", "succession certificate",
        "father property mein hissa", "bhai property nahi de raha", "family property partition",
        "पैतृक संपत्ति", "बेटी का हिस्सा", "वसीयत", "अधिकार पत्र", "पारिवारिक संपत्ति"
      ],
      facts: [
        "After the 2005 amendment to the Hindu Succession Act, a daughter is a coparcener with the same rights as a son in ancestral (coparcenary) property, including by birth. This applies to Hindu families; other communities are governed by their personal laws.",
        "A legal heir certificate is issued by the revenue/tehsil authority; a succession certificate is granted by a civil court for debts/securities. A registered Will governs property distribution if valid.",
        "A daughter's rights may require a partition suit or mutation application if the family refuses to share; limitation and specific facts matter, so act early."
      ],
      steps: [
        "Collect family tree details, death certificate of the deceased, property documents and any Will.",
        "Apply for a legal heir certificate at the Tehsil/revenue office (or online state portal) and for mutation of property in revenue records.",
        "Send a written demand for partition/share to other heirs; if refused, file a partition suit in civil court with an injunction against sale/alienation.",
        "For bank deposits/securities without nomination, apply for a succession certificate in civil court; consult a lawyer or legal aid (15100)."
      ],
      docs: ["Death certificate", "Family tree/ration card", "Property title/mutation records", "Will (if any)", "ID proofs of heirs"],
      help: "Tehsil/Revenue Office (legal heir/mutation) · Civil Court · Legal aid 15100."
    },
    /* ───────────── FAMILY & SAFETY ───────────── */
    {
      id: "family-dv",
      cat: "family",
      title: "Domestic Violence / Abuse at Home",
      law: "Protection of Women from Domestic Violence Act (PWDVA), 2005 — Sec. 12, 18–23; BNS, 2023 (hurt, criminal intimidation)",
      keywords: [
        "domestic violence", "husband beats me", "husband harassment", "in-law harassment", "abuse at home",
        "pati maar raha hai", "ghar me maar peet", "sasural wale pareshan", "husband gali deta hai",
        "dowry violence", "physical abuse home", "emotional abuse husband", "wife beating",
        "घरेलू हिंसा", "पति मारता है", "ससुराल वाले परेशान करते हैं", "घर में मारपीट"
      ],
      facts: [
        "PWDVA, 2005 protects women from physical, sexual, verbal, emotional and economic abuse by a spouse or relatives in a shared household. Reliefs include protection orders, residence orders (right to stay in the house), maintenance, custody and compensation.",
        "You can file an application before the Judicial Magistrate directly or through a Protection Officer. Breach of a protection/residence order is a punishable offence. Domestic violence is also a criminal offence (assault, intimidation, etc.)."
      ],
      steps: [
        "If you are in immediate danger, call 112 or the Women Helpline 181 (or 1091 in many states) and get to a safe place; get medical treatment and keep the medical records.",
        "Inform the Protection Officer of your district or file an application under Sec. 12 PWDVA before the Magistrate (no court fee; a lawyer is not mandatory).",
        "Preserve evidence: photographs of injuries, messages, call recordings, medical slips, witness details and a diary of incidents.",
        "You may also file an FIR for assault/intimidation and seek interim maintenance and custody; free legal aid is available through DLSA (15100)."
      ],
      docs: ["Medical records/injury photos", "Chats/call records/threats", "Marriage proof and address proof", "Incident diary with dates", "FIR/complaint copies"],
      help: "Dial 112 · Women Helpline 181 · District Protection Officer · Judicial Magistrate · DLSA 15100."
    },
    {
      id: "family-dowry",
      cat: "family",
      title: "Dowry Demand / Cruelty by Husband or In-Laws",
      law: "Dowry Prohibition Act, 1961 — Sec. 3–4; Bharatiya Nyaya Sanhita (BNS), 2023 — Sec. 80 (Dowry Death), 85–86 (Cruelty)",
      keywords: [
        "dowry demand", "dahej maang rahe", "dowry harassment", "in-laws demanding dowry", "dowry torture",
        "dahej ke liye pareshan", "dowry death", "husband family dowry maang rahi", "dahej nahi diya to",
        "dowry case", "dahej ki shikayat",
        "दहेज की मांग", "दहेज उत्पीड़न", "दहेज के लिए परेशान", "ससुराल दहेज मांग रहे"
      ],
      facts: [
        "Giving or taking dowry is prohibited under the Dowry Prohibition Act, 1961; demanding dowry is punishable (Sec. 4: imprisonment of 6 months to 2 years and/or fine).",
        "Cruelty to a woman by her husband or in-laws is punishable under BNS Sec. 85–86 (earlier IPC 498A); dowry death is covered under BNS Sec. 80 (earlier 304B). Courts can also order compensation to the victim."
      ],
      steps: [
        "If there is violence or immediate danger, call 112 / Women Helpline 181 and get to safety; seek medical examination and preserve records.",
        "Write down dates of dowry demands, who demanded what, and preserve messages, call recordings, letters and witness details.",
        "File an FIR at the police station (or through the Woman Help Desk) for dowry demand/cruelty; also approach the Protection Officer/Magistrate under PWDVA for protection and maintenance.",
        "The Dowry Prohibition Officer of the district can assist; keep a list of gifts/items given at marriage (with receipts/photos) if relevant."
      ],
      docs: ["List of gifts/articles and receipts", "Marriage photos/invitation", "Chats/recordings/witness details", "Medical records", "FIR copy"],
      help: "Dial 112 · Women Helpline 181 · Police Woman Help Desk · District Dowry Prohibition Officer · Protection Officer · DLSA 15100."
    },
    {
      id: "family-maintenance",
      cat: "family",
      title: "Maintenance for Wife, Children or Parents",
      law: "Bharatiya Nagarik Suraksha Sanhita (BNSS), 2023 — Sec. 144 (earlier CrPC 125); personal laws; Rajnesh v Neha (2020)",
      keywords: [
        "maintenance case", "husband not giving money", "wife maintenance", "child maintenance", "parents maintenance",
        "kharcha nahi de raha", "guzara bhatta", "maintenance kaise maange", "biwi ko paisa nahi de raha",
        "bacche ka kharcha nahi de raha", "mata pita ka kharcha", "monthly maintenance",
        "गुजारा भत्ता", "भरण पोषण", "पति खर्चा नहीं दे रहा", "बच्चे का खर्चा नहीं"
      ],
      facts: [
        "Under BNSS Sec. 144 (earlier CrPC Sec. 125), a Magistrate can order monthly maintenance for a wife, minor children and parents who cannot maintain themselves. The order can be enforced like a fine.",
        "Maintenance can also be claimed under personal laws (e.g., Hindu Marriage Act, Muslim personal law) and civil suits; interim maintenance may be granted during proceedings. Courts follow guidelines on affidavits of assets and liabilities (Rajnesh v Neha, 2020)."
      ],
      steps: [
        "Send a written demand to the spouse/children/parents for maintenance; attach details of income, expenses and the dependents' needs.",
        "File a maintenance application before the Judicial Magistrate (or Family Court where applicable) with your income/expense affidavit and the respondent's income proof.",
        "Seek interim maintenance; if the order is violated, file an application for enforcement (recovery as arrears).",
        "Keep proof of marriage/relationship, children's birth certificates, school fees and medical bills."
      ],
      docs: ["Marriage certificate/proof", "Children's birth certificate and school records", "Income/expense details of both parties", "Demand notice copy", "Medical bills"],
      help: "Judicial Magistrate / Family Court · Legal aid DLSA 15100 · Women Helpline 181."
    },
    {
      id: "family-divorce",
      cat: "family",
      title: "Divorce, Custody & Family Court Basics",
      law: "Hindu Marriage Act, 1955; Special Marriage Act, 1954; Family Courts Act, 1984; personal laws",
      keywords: [
        "divorce kaise", "mutual divorce", "divorce procedure", "child custody", "talaq", "separation",
        "husband se alag hona", "divorce papers", "custody of child", "bache ki custody",
        "family court", "domestic dispute", "divorce me kya kare",
        "तलाक कैसे", "तलाक की प्रक्रिया", "बच्चे की कस्टडी", "फैमिली कोर्ट"
      ],
      facts: [
        "Divorce can be by mutual consent (both spouses agree) or on specific grounds (cruelty, desertion, adultery, etc.) under the applicable personal law: Hindu Marriage Act 1955, Special Marriage Act 1954, Muslim personal law, Indian Divorce Act for Christians, etc.",
        "Custody decisions are based on the child's welfare, not parental convenience. Family Courts encourage mediation first. The six-month cooling-off period for mutual-consent divorce can be waived by the court in appropriate cases."
      ],
      steps: [
        "Consult a lawyer or free legal aid (DLSA 15100) to identify the correct law, grounds and court for your situation.",
        "Collect marriage certificate, address proof, income details and evidence relating to grounds/custody.",
        "For mutual consent, both spouses file a joint petition in the Family Court; for contested divorce, file on proved grounds and attend mediation as directed.",
        "Apply for interim maintenance, custody and protection orders during the case; never withhold a child's access to the other parent in violation of court orders."
      ],
      docs: ["Marriage certificate/photos", "ID and address proof", "Income documents", "Evidence of grounds", "Child's birth certificate and school details"],
      help: "Family Court / District Court · Mediation Centre · DLSA 15100 · Women Helpline 181."
    },
    {
      id: "family-childmarriage",
      cat: "family",
      title: "Child Marriage / Forced Marriage",
      law: "Prohibition of Child Marriage Act, 2006 — Sec. 3, 12; POCSO Act, 2012",
      keywords: [
        "child marriage", "bal vivah", "forced marriage", "underage marriage", "minor marriage",
        "shaadi karwa rahe", "zabardasti shaadi", "bacchi ki shaadi", "balam vivah", "minor ladki ki shadi",
        "child bride", "child groom", "marriage against will",
        "बाल विवाह", "जबरदस्ती शादी", "नाबालिग की शादी", "बच्ची की शादी"
      ],
      facts: [
        "Marriage of a girl below 18 years or a boy below 21 years is prohibited under the Prohibition of Child Marriage Act, 2006. Such a marriage is voidable at the option of the child (filed within 2 years of attaining majority) and is punishable.",
        "Forced marriage of an adult against their will can be challenged in court and may also involve criminal offences (wrongful confinement, threats). Child Marriage Prohibition Officers, police, CWC and helplines 1098/181 can intervene."
      ],
      steps: [
        "If a child marriage is being planned or forced, call 1098 (Childline) or 181 (Women Helpline) or 112 immediately; inform the local Child Marriage Prohibition Officer (CMO), police and Child Welfare Committee.",
        "For an adult being forced into marriage, contact the police, Women's Commission or DLSA; a writ petition in the High Court can seek protection.",
        "Preserve evidence (messages, invitations, age proof) and seek protection orders from the court.",
        "Child marriages can be annulled/voidable; seek legal aid for annulment, custody and protection orders."
      ],
      docs: ["Age proof (birth certificate/school record)", "Marriage invitation/photo if any", "Threat messages/call logs", "Complaint copies"],
      help: "Childline 1098 · Women Helpline 181 · Dial 112 · Child Marriage Prohibition Officer (District) · Child Welfare Committee · DLSA 15100."
    },
    {
      id: "family-sexualabuse",
      cat: "family",
      title: "Sexual Assault / Child Sexual Abuse — Immediate Steps",
      law: "Bharatiya Nyaya Sanhita (BNS), 2023 — Sec. 63–72, 74–79; POCSO Act, 2012; BNSS victim-support provisions",
      keywords: [
        "sexual assault", "rape", "molestation", "child sexual abuse", "sexual abuse",
        "balatkar", "chhed chhad", "galat tarike se touch kiya", "sexual harassment", "pocso",
        "rape complaint", "woman assaulted", "girl assaulted",
        "बलात्कार", "छेड़छाड़", "यौन उत्पीड़न", "यौन शोषण"
      ],
      facts: [
        "Sexual assault is a cognizable offence under BNS, 2023 (Sec. 63–72 etc.) and the POCSO Act, 2012 for children under 18. Police must register a Zero FIR at any station and provide free medical treatment and a support person.",
        "A survivor's statement is recorded with sensitivity (for a woman, by a woman officer), and identity is protected. There is no time limit to report; however, medical examination and evidence are best preserved as early as possible. Delayed reporting is not a bar to filing an FIR."
      ],
      steps: [
        "Get to a safe place and call 112; for a child call 1098. Contact the Women Helpline 181 for support and counselling.",
        "Seek medical examination/treatment at the nearest hospital immediately; do not wash clothes/bathe before examination if possible, and preserve clothes in a paper bag if you can.",
        "File an FIR/complaint at any police station (Zero FIR) with whatever details you remember; ask for a free copy and a support person; a woman can ask for a woman officer.",
        "You can also approach the One Stop Centre (Sakhi) in the district, the District Legal Services Authority (15100) for free legal aid, and the Child Welfare Committee for a child victim. You have the right to compensation and counselling."
      ],
      docs: ["Medical examination/treatment records", "FIR copy", "Photos of injuries (if safe)", "Clothes/evidence preserved in a paper bag", "Messages/witness details"],
      help: "Dial 112 · Women Helpline 181 · Childline 1098 · One Stop Centre (Sakhi) · DLSA 15100 · Police Woman Help Desk."
    },

    /* ───────────── CYBER & ONLINE ───────────── */
    {
      id: "cyber-upi",
      cat: "cyber",
      title: "UPI / Online / OTP Fraud — Money Debited Without Consent",
      law: "Bharatiya Nyaya Sanhita (BNS), 2023 (cheating); IT Act, 2000 — Sec. 66C, 66D; RBI Circular on Customer Protection (2017)",
      keywords: [
        "upi fraud", "online fraud", "otp fraud", "money debited fraud", "scam call", "fraud link",
        "paise kat gaye fraud", "upi se paisa chori", "otp maang ke paisa liya", "fake app fraud",
        "card fraud", "unauthorised transaction", "cyber fraud", "online paisa chori",
        "यूपीआई फ्रॉड", "ओटीपी फ्रॉड", "ऑनलाइन धोखाधड़ी", "पैसे कट गए फ्रॉड"
      ],
      facts: [
        "If money is debited from your account/UPI without authorisation, your liability depends on how quickly you report it to your bank. As per RBI's 2017 circular on customer protection, if fraud is by a third party and you report within 3 working days, your liability is zero; limited liability applies for reporting within 4–7 working days.",
        "Filing a complaint on the National Cyber Crime Reporting Portal (cybercrime.gov.in) or calling 1930 immediately helps banks freeze the fraudulent transfers. Never share OTP, PIN, CVV or screen-sharing access with anyone."
      ],
      steps: [
        "Immediately report to your bank/UPI app (in-app dispute/call customer care) and ask for the transaction to be frozen/reversed; note the complaint number.",
        "Call 1930 or report on cybercrime.gov.in within 24 hours; save the acknowledgment number and share it with your bank.",
        "Keep screenshots of the transaction, SMS alerts, caller number, chat, UPI ID and any fake link/website; do not delete anything.",
        "If the bank does not resolve it, escalate to the RBI Ombudsman (cms.rbi.org.in / 14448) and file a police complaint/FIR at the local cyber cell."
      ],
      docs: ["Bank statement and transaction alert screenshots", "Bank/UPI complaint number", "1930 cybercrime acknowledgment", "Call/message records", "Screenshots of fake link/app"],
      help: "Cyber Crime Helpline 1930 · cybercrime.gov.in · Your bank's fraud desk/Nodal Officer · RBI Ombudsman 14448."
    },
    {
      id: "cyber-hacking",
      cat: "cyber",
      title: "Hacking, Fake Profile, Identity Theft or Account Takeover",
      law: "Information Technology Act, 2000 — Sec. 66, 66C, 66D; BNS, 2023 (cheating, forgery, impersonation)",
      keywords: [
        "account hacked", "whatsapp hacked", "facebook hacked", "instagram hacked", "fake profile",
        "social media account hacked", "identity theft", "email hacked", "password leaked",
        "account hack ho gaya", "fake id banayi", "mera naam se fake account", "hacking complaint",
        "अकाउंट हैक हो गया", "फेक प्रोफाइल", "पहचान की चोरी", "ईमेल हैक"
      ],
      facts: [
        "Unauthorised access to a computer/account, identity theft, or using someone's electronic signature is punishable under the IT Act, 2000 (Sec. 66, 66C, 66D) along with cheating/impersonation offences in BNS.",
        "Platforms must act on complaints of hacked accounts/fake profiles; a police cyber complaint can compel data preservation and identify the accused. Time matters because logs may be deleted or accounts misused for fraud."
      ],
      steps: [
        "Secure the account immediately: reset password from a trusted device, enable 2-factor authentication, log out all sessions and check recovery email/phone numbers.",
        "Report the fake profile/hacked account to the platform's support/recovery flow and keep screenshot proof.",
        "File a complaint on cybercrime.gov.in / call 1930 and file an FIR with the local cyber police station; attach account details, URLs and screenshots.",
        "Warn your contacts not to send money or share OTP if your messaging account was hacked; monitor bank accounts for unauthorised activity."
      ],
      docs: ["Screenshots of fake profile/hacking", "URLs/account handles", "Platform complaint numbers", "Cybercrime acknowledgment/FIR", "Email/SMS alerts"],
      help: "Cyber Crime Helpline 1930 · cybercrime.gov.in · Local Cyber Police Station · Platform support."
    },
    {
      id: "cyber-harassment",
      cat: "cyber",
      title: "Cyberbullying, Online Stalking, Morphed Photos / Non-Consensual Images",
      law: "IT Act, 2000 — Sec. 66E, 67, 67A; BNS, 2023 — Sec. 77 (voyeurism), 78 (stalking), 351, 356; POCSO Act, 2012 for minors",
      keywords: [
        "cyberbullying", "online harassment", "morphed photos", "revenge porn", "mms leak",
        "obscene messages", "stalking online", "blackmail online", "fake photos online",
        "galat photos bhej raha", "online pareshan", "instagram me गंदा comment", "nude photos leak",
        "social media harassment", "online threat", "woman harassment online", "girl online harassment",
        "mahila online harassment", "online harassment of women", "महिला ऑनलाइन उत्पीड़न",
        "ऑनलाइन उत्पीड़न", "फोटो मॉर्फिंग", "अश्लील संदेश", "सोशल मीडिया पर परेशानी"
      ],
      facts: [
        "Sharing private/intimate images without consent, morphing photos, voyeurism, stalking and obscene/abusive content are punishable under the IT Act (Sec. 66E, 67, 67A) and BNS (voyeurism/stalking/criminal intimidation/defamation provisions).",
        "Platforms must remove non-consensual intimate imagery and harassing content under their grievance mechanisms and IT Rules; the police cyber cell can issue takedown notices and trace offenders. Survivor identity is protected by law."
      ],
      steps: [
        "Preserve evidence: screenshots with URLs, profile links, dates, messages and sender details; do not delete before reporting.",
        "Report to the platform (report/block) and file a complaint on cybercrime.gov.in / 1930; for a child victim, call 1098 and inform the Child Welfare Committee.",
        "File an FIR at the local police/cyber police station; ask for the cyber cell's support and a woman officer if preferred. Contact Women Helpline 181 for support.",
        "If intimate images are circulating, request urgent takedown from platforms (and search engines where available) and seek protection orders/restraining orders; consider counselling support."
      ],
      docs: ["Screenshots and URLs", "Profile/account details", "Message/call logs", "Platform complaint acknowledgements", "FIR copy"],
      help: "Cyber Crime 1930 · cybercrime.gov.in · Women Helpline 181 · Childline 1098 · Local Cyber Police Station."
    },
    {
      id: "cyber-sextortion",
      cat: "cyber",
      title: "Sextortion / Online Blackmail for Money or Photos",
      law: "IT Act, 2000 — Sec. 66D, 67, 67A; BNS, 2023 (extortion, criminal intimidation, cheating); POCSO for minors",
      keywords: [
        "sextortion", "blackmail online", "video call blackmail", "morphed video blackmail", "intimate video threat",
        "paisa maang raha blackmail", "video viral karne ki dhamki", "badnaam karne ki dhamki",
        "nude call recording", "webcam blackmail", "blackmail whatsapp",
        "loan app blackmail", "loan app threat", "loan app extortion", "loan app harassment",
        "instant loan app blackmail", "loan app se blackmail",
        "ब्लैकमेलिंग", "वीडियो वायरल की धमकी", "ऑनलाइन ब्लैकमेल", "अश्लील वीडियो"
      ],
      facts: [
        "Threatening to share private photos/videos to extract money or more images is a serious offence (extortion, criminal intimidation, cheating under BNS; IT Act Sec. 66D/67/67A).",
        "Paying the blackmailer usually leads to more demands. Early reporting helps freeze payment trails and get content taken down. You are a victim — not at fault, and the police cannot refuse to register your complaint."
      ],
      steps: [
        "Stop all contact after saving evidence; do not pay anything, do not send more photos and do not delete chats/screenshots.",
        "Report immediately to cybercrime.gov.in / call 1930; take screenshots of the blackmailer's profile, messages, UPI/bank details and call logs.",
        "File an FIR with the local cyber police station; if money was already sent, immediately inform your bank too.",
        "Inform a trusted family member/friend and seek counselling if needed; for minors, also inform Childline 1098 and the Child Welfare Committee. Use platform reporting for quick takedown."
      ],
      docs: ["Screenshots of threats and profile", "UPI/bank details of blackmailer", "Call logs", "1930/cybercrime acknowledgement", "FIR copy"],
      help: "Cyber Crime Helpline 1930 · cybercrime.gov.in · Local Cyber Police Station · Childline 1098 (minors) · Tele-MANAS 14416 for mental health support."
    },
    {
      id: "cyber-privacy",
      cat: "cyber",
      title: "Data Privacy / Misuse of Personal Data",
      law: "Digital Personal Data Protection (DPDP) Act, 2023; DPDP Rules, 2025 (phased commencement); IT Act, 2000",
      keywords: [
        "data privacy", "personal data misuse", "company leaked my data", "spam calls from my number",
        "privacy complaint", "dpdp act", "personal information leaked", "consent ke bina data",
        "mera data misuse", "data breach", "privacy policy", "grievance officer complaint",
        "डेटा प्राइवेसी", "जानकारी लीक", "बिना अनुमति डेटा", "डेटा का दुरुपयोग"
      ],
      facts: [
        "The DPDP Act, 2023 gives 'Data Principals' rights over their personal digital data: consent-based processing, access to information, correction, erasure, grievance redressal and nomination. DPDP Rules, 2025 are being phased in (many compliance duties for companies apply through 2026–2027).",
        "Companies (Data Fiduciaries) must publish a Grievance Officer/contact and respond to requests. Complaints escalate to the Data Protection Board of India once the framework is fully operational; fraud/misuse can also be reported to cybercrime 1930 or the sector regulator (RBI/TRAI/SEBI)."
      ],
      steps: [
        "Send a written request to the company's Grievance Officer/Privacy contact asking what data they hold, seeking correction/erasure/withdrawal of consent.",
        "If unsatisfied, escalate to the Data Protection Board (as notified) and the sector regulator; keep copies of requests and replies.",
        "For leaked financial data/fraud, report on cybercrime.gov.in / 1930 and inform your bank; for harassment calls, use your telecom operator's DND/spam complaint.",
        "Read privacy notices and limit app permissions; use app privacy settings to withdraw consent and report misuse."
      ],
      docs: ["Screenshots of data misuse/leak", "Copies of requests to the company", "Company replies", "Complaint acknowledgements"],
      help: "Company Grievance Officer · Data Protection Board of India (as operational) · Cyber Crime 1930 · Sector regulator (RBI/TRAI/SEBI)."
    },

    /* ───────────── MONEY, BANK & INSURANCE ───────────── */
    {
      id: "money-cheque",
      cat: "money",
      title: "Cheque Bounce (Dishonour)",
      law: "Negotiable Instruments Act, 1881 — Sec. 138, 141, 142",
      keywords: [
        "cheque bounce", "check bounce", "cheque dishonoured", "insufficient funds cheque", "cheque return",
        "cheque bounce case", "cheque kat gaya", "cheque wapas aa gaya", "cheque nahi mila",
        "30 din notice cheque", "section 138 cheque", "bounced cheque complaint",
        "चेक बाउंस", "चेक डिसऑनर", "चेक वापस आया"
      ],
      facts: [
        "If a cheque is dishonoured for insufficiency of funds or exceeding arrangement, the payee can send a legal demand notice within 30 days of receiving the cheque return memo.",
        "The drawer gets 15 days from receipt of notice to pay. If not paid, a complaint under Sec. 138 can be filed within the next 30 days. Punishment: imprisonment up to 2 years or fine up to twice the cheque amount or both. Jurisdiction lies where the payee's bank branch is located (after the 2015 amendment)."
      ],
      steps: [
        "Collect the original dishonoured cheque, bank return memo and proof of the underlying debt/transaction.",
        "Send a legal demand notice by registered post with acknowledgment due (and email if possible) within 30 days to the drawer's correct address.",
        "Wait 15 days from notice receipt for payment; if unpaid, file a complaint under Sec. 138 before the Magistrate having jurisdiction within 30 days thereafter.",
        "Keep postal receipts/tracking; note limitation deadlines carefully — missing them can invalidate the complaint. Consider a civil recovery suit as an alternative."
      ],
      docs: ["Original dishonoured cheque", "Bank return memo", "Legal notice copy and postal receipt/tracking", "Proof of debt/invoice/agreement", "Complaint copy"],
      help: "Competent Magistrate (judicial) · Legal aid 15100 · Civil Court for recovery."
    },
    {
      id: "money-bank",
      cat: "money",
      title: "Unauthorised Bank Debit / Failed ATM / Bank Complaint Not Resolved",
      law: "RBI Circular on Customer Protection (2017); Integrated Ombudsman Scheme, 2021 (RBI); Banking Regulation Act",
      keywords: [
        "unauthorised debit", "bank deducted money", "failed atm withdrawal", "atm cash not dispensed",
        "bank not refunding", "wrong debit bank", "account se paisa kat gaya bina bataye", "bank complaint",
        "bank ne paise nahi diye", "transaction failed but money debited", "rbi ombudsman",
        "बैंक से पैसे कट गए", "एटीएम में पैसे नहीं मिले", "बैंक शिकायत", "आरबीआई ओंबुड्समैन"
      ],
      facts: [
        "For unauthorised electronic transactions caused by third-party fraud, RBI directions limit customer liability — zero liability if reported to the bank within 3 working days, limited liability for reporting within 4–7 working days. Bank must reverse/provisionally credit as per the circular.",
        "Failed ATM/UPI transactions must be reversed within the timelines fixed by RBI, and you can escalate an unresolved complaint to the RBI Integrated Ombudsman (cms.rbi.org.in, helpline 14448) after the bank fails to resolve it within 30 days or rejects it."
      ],
      steps: [
        "Report immediately to your bank branch/phone banking/app and get a written complaint/complaint number; block the card if needed.",
        "Submit a written complaint to the bank's Principal Nodal Officer with transaction details, statement and bank complaint number.",
        "If not resolved within 30 days or rejected, register a complaint on the RBI Ombudsman portal (cms.rbi.org.in) or call 14448.",
        "If fraud is suspected, also file a cybercrime complaint on 1930/cybercrime.gov.in and preserve all records."
      ],
      docs: ["Bank statement with transaction highlighted", "Bank complaint number/letters", "ATM slip or app screenshots", "Nodal officer correspondence"],
      help: "Your bank's Nodal Officer · RBI Ombudsman cms.rbi.org.in · Helpline 14448 · Cyber Crime 1930 for fraud."
    },
    {
      id: "money-recovery",
      cat: "money",
      title: "Loan Recovery Harassment / Threatening Calls",
      law: "RBI Fair Practices Code; RBI Guidelines on Recovery Agents; BNS, 2023 (criminal intimidation/harassment)",
      keywords: [
        "loan recovery harassment", "recovery agent calling", "loan EMI threat", "bank recovery agent harassing",
        "emi nahi diya to", "recovery wale pareshan kar rahe", "gaali de raha recovery", "loan app harassment",
        "threatening calls loan", "recovery agent ghar aa raha", "loan collection agent",
        "लोन रिकवरी एजेंट परेशान", "ईएमआई की धमकी", "रिकवरी कॉल", "लोन ऐप"
      ],
      facts: [
        "RBI guidelines require lenders and their recovery agents to act fairly: no harassment, threats, intimidation, public shaming or contacting unrelated persons; recovery visits/calls should be reasonable (generally not before 7 am or after 7 pm).",
        "You can complain to the lender's Nodal Officer and then the RBI Ombudsman. If agents threaten violence, defame you or share your data, file a police complaint/FIR and a cybercrime complaint for loan-app misuse."
      ],
      steps: [
        "Record/keep a log of calls (date, time, number, agent name, lender) and preserve threatening messages/voicemails.",
        "Send a written complaint to the lender's Grievance/Nodal Officer demanding stop of harassment and asking for your loan statement.",
        "Escalate to the RBI Ombudsman (cms.rbi.org.in / 14448) if the lender fails to stop it.",
        "If there are threats, public humiliation or privacy violations, file an FIR/police complaint and report unauthorized loan apps on cybercrime.gov.in."
      ],
      docs: ["Call logs and recordings", "Screenshots of threats/messages", "Loan agreement and statements", "Complaint to lender/Nodal Officer"],
      help: "Lender's Grievance/Nodal Officer · RBI Ombudsman 14448 / cms.rbi.org.in · Police 112/112 · Cyber Crime 1930."
    },
    {
      id: "money-insurance",
      cat: "money",
      title: "Insurance Claim Rejected / Delayed",
      law: "Insurance Act, 1938; IRDAI (Protection of Policyholders' Interests) Regulations; Insurance Ombudsman Rules, 2017",
      keywords: [
        "insurance claim rejected", "claim delayed insurance", "health insurance claim denied",
        "insurance company not paying", "policy claim refuse", "bima claim nahi mila",
        "insurance claim kaise kare", "insurance ombudsman", "term insurance claim",
        "बीमा क्लेम रिजेक्ट", "इंश्योरेंस क्लेम नहीं मिला", "बीमा कंपनी पैसे नहीं दे रही"
      ],
      facts: [
        "Insurers must decide claims within the timelines in IRDAI regulations and give written reasons for rejection. A claim cannot generally be rejected arbitrarily; policy terms, exclusions and disclosure details matter.",
        "You can approach the Insurance Ombudsman (Bima Bharosa) after the insurer rejects your complaint or fails to respond within one month. Complaint to the Ombudsman is generally to be filed within one year of the insurer's final decision/rejection; awards can be up to ₹30 lakh."
      ],
      steps: [
        "Read the rejection letter/policy wording and send a written representation to the insurer's Grievance Redressal Officer citing the policy clause.",
        "If unresolved, approach the Insurance Ombudsman online via bimabharosa.irdai.gov.in or call 155255 / 1800 425 4732 with policy and claim documents.",
        "Alternatively, file a consumer complaint before the Consumer Commission; for regulatory violations, complain to IRDAI.",
        "Keep all claim forms, medical records, policy copy, premium receipts and correspondence."
      ],
      docs: ["Policy document and premium receipts", "Claim form and supporting documents", "Rejection letter", "Complaints and replies"],
      help: "Insurer Grievance Redressal Officer · Insurance Ombudsman 155255 / bimabharosa.irdai.gov.in · IRDAI · Consumer Commission 1915."
    },
    /* ───────────── HEALTH ───────────── */
    {
      id: "health-negligence",
      cat: "health",
      title: "Medical Negligence / Wrong Treatment",
      law: "Consumer Protection Act, 2019; BNS, 2023 (negligent act causing death/hurt); Indian Medical Council Act, 1956",
      keywords: [
        "medical negligence", "doctor wrong treatment", "wrong operation", "hospital negligence",
        "doctor mistake", "ilaj galat", "operation galat", "doctor ne laparwahi ki", "hospital lapervahi",
        "patient died negligence", "medical malpractice", "wrong medicine doctor",
        "मेडिकल नेग्लिजेंस", "डॉक्टर की गलती", "गलत इलाज", "अस्पताल की लापरवाही"
      ],
      facts: [
        "Medical services fall within the Consumer Protection Act, 2019 (Indian Medical Association v V.P. Shantha). You can claim compensation for deficiency in service/negligence before the Consumer Commission.",
        "Criminal prosecution for medical negligence requires gross negligence (Jacob Mathew v State of Punjab); professional misconduct can be reported to the State Medical Council. Mere adverse outcome is not automatically negligence — expert evidence and medical records are key."
      ],
      steps: [
        "Obtain complete medical records (case sheet, discharge summary, prescriptions, test reports, consent forms) from the hospital; you are entitled to copies.",
        "Get an independent medical opinion from a qualified doctor/specialist to assess whether care fell below standards.",
        "Send a written complaint to the hospital's grievance officer and (if misconduct) the State Medical Council; seek compensation via the Consumer Commission.",
        "For a criminal case, consult a lawyer and file a complaint/FIR with the police/Magistrate supported by the expert opinion. Keep all original bills and records."
      ],
      docs: ["All medical records and discharge summary", "Prescriptions, test reports and bills", "Consent forms", "Expert opinion", "Complaint correspondence"],
      help: "Hospital Grievance Officer · State Medical Council · Consumer Commission (1915/e-Daakhil) · Police/Magistrate for gross negligence · Legal aid 15100."
    },
    {
      id: "health-emergency",
      cat: "health",
      title: "Hospital Refusing Emergency Treatment / Overcharging",
      law: "Parmanand Katara v Union of India (1989); Charter of Patients' Rights (2019); Clinical Establishments (Registration & Regulation) Act, 2010; CPA 2019",
      keywords: [
        "hospital refused emergency treatment", "hospital not admitting patient", "emergency treatment refusal",
        "hospital overcharging", "excess hospital bill", "private hospital refusing",
        "hospital ne मना kar diya", "emergency me भर्ती nahi kiya", "hospital zyada paisa maang raha",
        "bill zyada hospital", "patient ko le jaane se mana",
        "अस्पताल ने इलाज से मना किया", "इमरजेंसी में भर्ती नहीं", "अस्पताल ज्यादा पैसा"
      ],
      facts: [
        "The Supreme Court has held that every hospital, government or private, must provide immediate medical treatment to an emergency patient (Parmanand Katara v Union of India, 1989); refusing emergency care can violate patient rights and invite action.",
        "Hospitals must follow the Charter of Patients' Rights (2019), display rate lists and not force unnecessary procedures. Overcharging or denial of care can be complained to the state health authority/Clinical Establishment authority and the Consumer Commission."
      ],
      steps: [
        "If the patient is in danger, call 108/112 and take them to the nearest emergency department; note the hospital's refusal in writing or via witnesses/recording if safe.",
        "Collect the bill, rate list, prescriptions, admission records and names of doctors/staff involved.",
        "Complain to the hospital's grievance officer, the District Chief Medical Officer / State Health Department, and the local Clinical Establishment authority.",
        "For overcharging/deficiency, file a complaint on the National Consumer Helpline 1915 or e-Daakhil; for serious harm, consult a lawyer/legal aid."
      ],
      docs: ["Bills and rate list", "Admission/discharge records", "Names of staff and witnesses", "Photos/videos of refusal (if safe)", "Complaint acknowledgements"],
      help: "Dial 108/112 · District CMO / State Health Department · Clinical Establishment Authority · National Consumer Helpline 1915 · Legal aid 15100."
    },
    {
      id: "health-mental",
      cat: "health",
      title: "Mental Health Rights & Care",
      law: "Mental Healthcare Act, 2017 — Sec. 18–21, 27, 89–90; Tele-MANAS",
      keywords: [
        "mental health rights", "forced admission mental hospital", "mental hospital admission",
        "psychiatric treatment rights", "counselling help", "mental health complaint",
        "mental hospital me zabardasti", "psychiatric patient rights", "depression help",
        "मानसिक स्वास्थ्य", "मानसिक अस्पताल में जबरदस्ती", "डिप्रेशन में मदद"
      ],
      facts: [
        "The Mental Healthcare Act, 2017 gives every person the right to mental healthcare, confidentiality, dignity, access to records, and to give or refuse consent to treatment. Emergency treatment may be provided without consent only as permitted by the Act and must be reviewed.",
        "Admission/treatment cannot be arbitrary; a person can apply to the Mental Health Review Board and the State Mental Health Authority. Every person has the right to nominate a representative and to free/affordable treatment as provided."
      ],
      steps: [
        "For immediate emotional support, call Tele-MANAS 14416 or 1-800-891-4416 (24x7, multiple languages) or visit the nearest government hospital's psychiatry department.",
        "If admission/treatment is forced or rights are violated, seek a copy of the admission papers and contact the hospital's Medical Superintendent and the Mental Health Review Board/State Mental Health Authority.",
        "For free legal aid and advocacy, contact DLSA 15100; keep medical records and any discharge/consent papers.",
        "In an emergency where someone is at risk of self-harm, call 112/emergency services immediately."
      ],
      docs: ["Admission/consent papers", "Medical/prescription records", "Correspondence with hospital", "Identity and representative nomination"],
      help: "Tele-MANAS 14416 · Emergency 112 · State Mental Health Authority · Mental Health Review Board · DLSA 15100."
    },

    /* ───────────── EDUCATION ───────────── */
    {
      id: "edu-rte",
      cat: "education",
      title: "Right to Education / School Admission Denied / Capitation Fee",
      law: "Right of Children to Free and Compulsory Education Act, 2009 — Sec. 12, 13, 3; State RTE Rules",
      keywords: [
        "rte admission", "school admission denied", "free education", "capitation fee school",
        "private school refusing admission", "25% ews quota admission", "rte se admission kaise",
        "school ne admission nahi diya", "school fees nahi de sakte", "bache ka admission refused",
        "screening test school", "rte complaint",
        "आरटीई एडमिशन", "स्कूल में एडमिशन नहीं मिला", "कैपिटेशन फीस", "मुफ्त शिक्षा"
      ],
      facts: [
        "The RTE Act, 2009 guarantees free and compulsory elementary education for children aged 6–14 in neighbourhood schools. Private unaided schools must reserve at least 25% of Class 1 seats for children from weaker/economically weaker sections (reimbursed by government).",
        "Schools cannot charge capitation fees, conduct screening tests for entry into elementary classes, or deny admission based on caste/religion/disability/gender. No child can be held back or expelled up to elementary education (with limited exceptions for exams)."
      ],
      steps: [
        "Apply through the state RTE online/offline admission portal for the 25% EWS/DG quota and keep the acknowledgement.",
        "If admission is denied or fees/capitation are demanded, send a written complaint to the school and the District Education Officer / Basic Education Officer.",
        "Escalate to the State Commission for Protection of Child Rights (SCPCR) or the local authority; file a complaint with the Education Department and, if needed, the High Court (writ petition).",
        "Collect admission forms, rejection notes, fee receipts and portal screenshots as evidence."
      ],
      docs: ["Admission application/receipt", "Rejection note or fee demand", "Income/caste/category proof", "Age proof (birth certificate)", "Complaint copies"],
      help: "District Education Officer / Basic Education Officer · State Commission for Protection of Child Rights · Education Department · Legal aid 15100."
    },
    {
      id: "edu-fee",
      cat: "education",
      title: "School Fee Hike / Withholding Certificates",
      law: "State Fee Regulation Acts (various states); RTE Act, 2009; Consumer Protection Act, 2019 (where applicable)",
      keywords: [
        "school fee hike", "school fees bada diya", "school not giving transfer certificate", "tc not given",
        "marksheet withheld", "school certificate not issued", "school zyada fees maang raha",
        "fees due certificate rok di", "school fee refund", "school fee complaint",
        "school fees zyada badha di", "school fees badha di", "school fees zyada", "school fee zyada",
        "fees zyada badha di", "school fees double kar di", "school fees increase notification",
        "स्कूल फीस बढ़ा दी", "टीसी नहीं दे रहे", "स्कूल सर्टिफिकेट नहीं दिया", "फीस ज्यादा"
      ],
      facts: [
        "Several states have fee-regulation laws under which private schools must obtain approval before increasing fees and must follow prescribed accounting. Unapproved hikes can be challenged before the state fee regulatory committee/authority.",
        "Schools cannot unreasonably withhold transfer certificates (TC), marksheets or other documents of a student for unpaid fees or other disputes; states have directions on this. RTE prohibits detaining/expelling a child until completion of elementary education."
      ],
      steps: [
        "Ask the school for a written fee structure and the authority approving the fee hike; check state fee regulation rules.",
        "For withholding of certificates, send a written complaint to the Principal/Director of Education of the state; approach the state fee regulatory authority/committee.",
        "File a complaint with the State Commission for Protection of Child Rights (SCPCR) if a child's education is harmed, and with the Consumer Commission for deficiency in service if fees are unfairly charged.",
        "Preserve fee receipts, admission/withdrawal applications and all correspondence with the school."
      ],
      docs: ["Fee receipts and fee structure", "Approval letter from school for hike", "Application for TC/certificate", "School correspondence", "State fee rules/notification"],
      help: "State Education Department / Fee Regulatory Authority · SCPCR · Consumer Commission 1915 · Legal aid 15100."
    },
    {
      id: "edu-ragging",
      cat: "education",
      title: "Ragging / Harassment in School or College",
      law: "UGC Regulations on Curbing the Menace of Ragging, 2009; Supreme Court directions; BNS, 2023",
      keywords: [
        "ragging", "college ragging", "senior harassing juniors", "hostel ragging", "school bullying",
        "ragging complaint", "senior pareshan kar rahe", "college me ragging", "bullying school",
        "ragging helpline", "majboori harassment senior",
        "रैगिंग", "कॉलेज में रैगिंग", "सीनियर परेशान कर रहे", "स्कूल में बुलिंग"
      ],
      facts: [
        "Ragging is banned under UGC Regulations, 2009; colleges/universities must have Anti-Ragging Committees/Squads and take immediate action. Ragging is also a criminal offence (assault, criminal intimidation, wrongful confinement, etc.) under BNS.",
        "The national Anti-Ragging Helpline is 1800-180-5522 (24x7). Complaints can be made anonymously; institutions face penalties for failing to act. Bullying in schools can be reported to the school, SCPCR and police."
      ],
      steps: [
        "If in immediate danger, call 112 / campus security; get medical treatment and keep injury/medical records.",
        "Report to the college Anti-Ragging Committee/helpline 1800-180-5522/portal (antiragging.in) and the Head of Institution in writing.",
        "File a police complaint/FIR for assault, threats or wrongful confinement; inform the university/State Anti-Ragging Committee if the institution ignores it.",
        "Preserve messages/screenshots, witness names and a written diary of incidents; seek counselling support from the institution/Tele-MANAS 14416."
      ],
      docs: ["Written complaint to institution/helpline", "Medical records", "Screenshots/messages", "Witness details", "FIR/police complaint"],
      help: "Anti-Ragging Helpline 1800-180-5522 · antiragging.in · Anti-Ragging Committee of institution · Police 112 · Tele-MANAS 14416."
    },

    /* ───────────── WELFARE & DOCUMENTS ───────────── */
    {
      id: "welfare-ration",
      cat: "welfare",
      title: "Ration Card / PDS Entitlement Issue",
      law: "National Food Security Act, 2013 — Sec. 8, 14, 16; State PDS Rules; One Nation One Ration Card",
      keywords: [
        "ration card not made", "ration card rejected", "ration card nahi bana", "ration card application status",
        "ration nahi mil raha", "ration shop cheating", "rashan nahi diya", "ration dealer extra paisa",
        "ration card mein naam nahi", "pds complaint", "ration e-kyc", "ration card portability",
        "राशन कार्ड नहीं बना", "राशन नहीं मिल रहा", "राशन डीलर ज्यादा पैसे", "राशन कार्ड में नाम नहीं"
      ],
      facts: [
        "Under the National Food Security Act, 2013 (NFSA), eligible households get subsidised food grains through the PDS; priority households and Antyodaya households are covered. Under One Nation One Ration Card, beneficiaries can draw rations from any ePOS-enabled fair price shop.",
        "Every district has a District Grievance Redressal Officer (DGRO) under Sec. 14 NFSA, and every state has a State Food Commission (Sec. 16). Food Security Allowance is payable if entitled food grains are not supplied (Sec. 8)."
      ],
      steps: [
        "Check your ration card status on the state PDS/ration portal and complete e-KYC if pending; note rejection reasons in writing.",
        "Complain to the Fair Price Shop dealer in writing and to the Taluka/Block Supply Officer; call the state ration helpline/CM helpline.",
        "If not resolved, file a complaint with the District Grievance Redressal Officer (DGRO) and/or State Food Commission; use the central PDS grievance portal/CPGRAMS if needed.",
        "For overcharging or refusal to give the full entitlement, weigh the grain and keep the receipt/slip; report to the Supply Inspector."
      ],
      docs: ["Ration card/application copy", "e-KYC/rejection screenshot", "Receipts/transaction slips", "Complaint copies"],
      help: "Taluka/Block Supply Officer · District Grievance Redressal Officer (DGRO) · State Food Commission · State ration helpline · CPGRAMS."
    },
    {
      id: "welfare-aadhaar",
      cat: "welfare",
      title: "Aadhaar Correction / Service Denied for Lack of Aadhaar",
      law: "Aadhaar (Targeted Delivery of Financial and Other Subsidies, Benefits and Services) Act, 2016 — Sec. 7; Aadhaar Regulations",
      keywords: [
        "aadhaar correction", "aadhaar update", "aadhaar card nahi bana", "aadhaar name wrong",
        "aadhaar se service denied", "aadhaar mandatory", "aadhaar link issue", "aadhaar biometric not working",
        "aadhaar card update kaise", "aadhaar nahi hai to", "aadhaar mobile number change",
        "आधार कार्ड नहीं बना", "आधार में नाम गलत", "आधार अपडेट", "आधार के बिना सेवा नहीं"
      ],
      facts: [
        "Aadhaar is issued by UIDAI; you can update name/address/DOB/mobile at an Aadhaar Enrolment Centre or online for some details. Aadhaar is not mandatory for every service: for subsidised benefits under Sec. 7 of the Aadhaar Act, Aadhaar or an alternative/virtual ID may be required, and no service can be denied for want of Aadhaar without following the prescribed alternatives.",
        "You can complain about denial of service, biometric failure or data misuse to the UIDAI Regional Office/helpline 1947 and the sector regulator/ombudsman. Private entities should not force Aadhaar sharing without consent."
      ],
      steps: [
        "For corrections, visit an Aadhaar Enrolment/Update Centre (Aadhaar Seva Kendra) with proof of identity/address; update mobile number for OTP.",
        "If a service provider denies service for lack of Aadhaar/biometric authentication, demand the written reason and show an alternative ID/virtual ID; escalate to the department's nodal officer.",
        "Complain to UIDAI (1947 / uidai.gov.in) for Aadhaar issues; for denial of government service, approach the DGRO/CPGRAMS and the relevant Right to Service authority.",
        "Never share OTP or biometric details with unknown callers; report misuse to UIDAI and cybercrime 1930."
      ],
      docs: ["Aadhaar card/update request slip", "Rejection reason/screenshot", "Proof of identity/address", "Complaint acknowledgements"],
      help: "UIDAI Helpline 1947 · uidai.gov.in · Aadhaar Seva Kendra · CPGRAMS · Cyber Crime 1930."
    },
    {
      id: "welfare-pension",
      cat: "welfare",
      title: "Pension / Scholarship / DBT Money Not Received",
      law: "Relevant pension/scholarship schemes; Aadhaar Act Sec. 7; PFMS; CPGRAMS",
      keywords: [
        "pension not received", "pension nahi mila", "scholarship not received", "scholarship nahi mila",
        "dbt not credited", "paisa account me nahi aaya", "pension pending", "scholarship status",
        "dbt status pending", "old age pension nahi mila", "pensioner issue", "scholarship payment pending",
        "पेंशन नहीं मिला", "छात्रवृत्ति नहीं मिली", "डीबीटी नहीं आया", "पैसा खाते में नहीं आया"
      ],
      facts: [
        "Government pensions, scholarships and benefits are usually credited directly to the beneficiary's Aadhaar-linked bank account via DBT. Non-credit can be due to Aadhaar seeding, e-KYC, bank account status, name mismatch or sanction/pending verification.",
        "You can track DBT/payment status on PFMS/UMANG or the scheme portal, and escalate in writing through the sanctioning department and CPGRAMS (pgportal.gov.in)."
      ],
      steps: [
        "Check bank account (NPCI/Aadhaar seeding), e-KYC and the scheme status on the relevant portal (NSP for scholarships, PFMS for DBT, state pension portal).",
        "Submit a written grievance to the sanctioning authority/bank branch with the application number, bank details and UTR/transaction proof.",
        "Escalate to the Director/Deputy Director of the department, the state pension/scholarship nodal officer and CPGRAMS.",
        "If money was withdrawn fraudulently, inform the bank immediately and file a cybercrime complaint 1930."
      ],
      docs: ["Application/acknowledgement number", "Aadhaar and bank passbook copy", "PFMS/portal status screenshots", "Grievance copies"],
      help: "Sanctioning Authority/Bank branch · PFMS/UMANG · National Scholarship Portal (scholarships.gov.in) · CPGRAMS pgportal.gov.in."
    },
    {
      id: "welfare-certificate",
      cat: "welfare",
      title: "Caste / Income / Domicile Certificate Delayed or Rejected",
      law: "State Right to Public Services Acts; State Revenue Manuals; CPGRAMS",
      keywords: [
        "caste certificate not made", "income certificate delayed", "domicile certificate", "certificate application pending",
        "jati praman patra nahi mila", "aay praman patra", "niwas praman patra", "certificate rejected",
        "tehsildar certificate nahi de raha", "certificate status", "जाति प्रमाण पत्र", "आय प्रमाण पत्र", "निवास प्रमाण पत्र"
      ],
      facts: [
        "Revenue authorities (Tehsildar/SDM) issue caste, income, domicile and similar certificates, usually in a time limit fixed under the state's Right to Public Services Act (often 7–30 days). Delay or arbitrary rejection can be appealed to the designated appellate authority.",
        "An RTI application can reveal the status and reasons for delay; CPGRAMS and the state CM helpline/Jan Sunwai portal can escalate persistent inaction."
      ],
      steps: [
        "Apply through the state e-District/Seva portal or Tehsil office and keep the application number and acknowledgement.",
        "If the deadline passes, file a first appeal/complaint before the Appellate/Controlling Officer under the Right to Public Services Act and contact the Tehsildar.",
        "Use the state grievance portal/CPGRAMS and an RTI application to ask about the status and delay.",
        "If wrongly rejected, attach supporting documents (ration card, school certificate, land records, old certificate of family) and resubmit/re-appeal."
      ],
      docs: ["Application receipt/number", "Supporting documents submitted", "Rejection order", "Appeal/complaint copies"],
      help: "Tehsil/SDM Office · State e-District/Seva portal · Right to Services Appellate Authority · CPGRAMS."
    },
    {
      id: "welfare-mgnrega",
      cat: "welfare",
      title: "MGNREGA Job Card / Wages Delayed or Denied",
      law: "Mahatma Gandhi National Rural Employment Guarantee Act (MGNREGA), 2005 — Sec. 3(3), 14, 42; MGNREGA Guidelines",
      keywords: [
        "mgnrega", "job card not made", "nrega wages not paid", "mgnrega wage delay", "manrega kaam nahi mila",
        "job card nahi mila", "mgnrega me paisa nahi aaya", "nrega complaint", "muster roll payment",
        "mgnrega ombudsman", "मनरेगा", "जॉब कार्ड नहीं मिला", "मनरेगा मजदूरी नहीं मिली"
      ],
      facts: [
        "Every rural household can get a job card and demand up to 100 days of wage employment per year under MGNREGA. Work must be provided within 15 days of demand, failing which unemployment allowance is payable.",
        "Wages must be paid within 15 days of closure of the muster roll; delay attracts compensation (as per guidelines, interest at 0.05% per day of the delayed amount). Each district has an MGNREGA Ombudsman and a social audit mechanism."
      ],
      steps: [
        "Apply for a job card at the Gram Panchayat with family details and photos; give a written demand for work and keep a dated receipt.",
        "Check muster roll and payment status on nrega.nic.in; complain to the Gram Pradhan/Programme Officer (BDO) about missing wages.",
        "File a complaint with the District Programme Coordinator (District Magistrate), the MGNREGA Ombudsman, and the state MGNREGA helpline; use the public grievance portal.",
        "For persistent denial, approach the State Nodal Officer/Union Ministry of Rural Development and seek legal aid; social audit can be requested."
      ],
      docs: ["Job card", "Written work demand receipt", "Muster roll number/attendance", "Bank statement", "Complaint copies"],
      help: "Gram Panchayat · Programme Officer (BDO) · District Programme Coordinator · MGNREGA Ombudsman · nrega.nic.in."
    },
    {
      id: "welfare-grievance",
      cat: "welfare",
      title: "Government Complaint / Public Service Not Resolved (CPGRAMS & Right to Service)",
      law: "CPGRAMS (Centralized Public Grievance Redress and Monitoring System); State Right to Public Services Acts; RTI Act, 2005",
      keywords: [
        "government complaint not resolved", "public grievance", "cpgrams", "sarkari shikayat",
        "application pending government office", "babu file nahi kar raha", "right to service",
        "complaint pending department", "seva nahi mil rahi", "public service guarantee",
        "सरकारी शिकायत", "आवेदन पेंडिंग", "सेवा नहीं मिल रही", "पब्लिक ग्रिवांस"
      ],
      facts: [
        "CPGRAMS (pgportal.gov.in) is the central online platform for grievances against central government departments; most states have their own grievance portals/CM helplines. Grievances are tracked with a registration number and time-bound redressal targets.",
        "Many states have Right to Public Services Acts guaranteeing notified services within a fixed time, with a First Appellate Authority and a second appeal/commission. RTI can be used to find out the status and reasons for delay."
      ],
      steps: [
        "First submit a written application/complaint to the concerned office and get an acknowledgement number.",
        "If no action within the prescribed time, lodge a grievance on CPGRAMS (for central departments) or the state grievance portal/CM helpline; attach the application and acknowledgement.",
        "For notified services, file an appeal under the state Right to Service Act before the First Appellate Authority, then the Second Appellate Authority/Commission.",
        "File an RTI application for the file status/action taken; escalate to the department head/Minister's grievance cell or the Lokayukta if there is corruption."
      ],
      docs: ["Application and acknowledgement", "Grievance registration number", "Department replies", "Right to Service appeal papers"],
      help: "CPGRAMS pgportal.gov.in · State grievance portal/CM helpline · Right to Service Appellate Authority · RTI · Lokayukta (corruption)."
    },
    /* ───────────── SENIOR, CHILD & DISABILITY ───────────── */
    {
      id: "senior-maintenance",
      cat: "vulnerable",
      title: "Senior Citizen Neglect / Maintenance & Property Protection",
      law: "Maintenance and Welfare of Parents and Senior Citizens Act, 2007 — Sec. 4, 5, 9, 23; State amendments",
      keywords: [
        "senior citizen maintenance", "children not taking care of parents", "old age abuse", "parents neglected",
        "budhe maa baap ki dekhbhal nahi", "bacche paisa nahi de rahe", "buzurgon ka saath", "senior neglect",
        "children took property and abandoned", "elder abuse", "old parents maintenance",
        "बुजुर्गों की देखभाल नहीं", "माता पिता को भरण पोषण", "बच्चे पैसे नहीं दे रहे", "वृद्धाश्रम"
      ],
      facts: [
        "The Maintenance and Welfare of Parents and Senior Citizens Act, 2007 allows a senior citizen (60+) or parent to apply to the Maintenance Tribunal (usually presided over by the SDM) for monthly maintenance from children/relatives, up to ₹10,000 per month (higher in some states). Hearings are summary and time-bound.",
        "If a senior transferred property to a child on condition of care and the child neglects or refuses to maintain them, the transfer can be declared void by the Tribunal under Sec. 23. Neglect/abandonment can also be reported to the police and the Elder Line 14567."
      ],
      steps: [
        "Call Elder Line 14567 (toll-free) or 112 if the senior is in danger; get medical treatment if abused or neglected.",
        "File an application before the Sub-Divisional Magistrate/ Maintenance Tribunal with details of property, children's income and expenses; no lawyer is necessary.",
        "Seek interim maintenance and revocation of property transfer if applicable; keep copies of the transfer deed and proof of neglect.",
        "Approach the police for criminal offences (assault, intimidation, criminal breach of trust) and the State Legal Services Authority (15100) for free legal help."
      ],
      docs: ["Identity and age proof", "Property transfer deed (if any)", "Proof of neglect/medical records", "List of children and their addresses", "Application before Tribunal"],
      help: "Elder Line 14567 · SDM/Maintenance Tribunal · Police 112 · DLSA 15100 · Senior Citizens Welfare Department."
    },
    {
      id: "disability-rights",
      cat: "vulnerable",
      title: "Disability Rights / UDID / Discrimination",
      law: "Rights of Persons with Disabilities (RPwD) Act, 2016 — Sec. 3, 31, 32, 34, 80; UDID Guidelines",
      keywords: [
        "disability rights", "udid card", "disability certificate", "disabled job reservation",
        "accessibility issue", "divyangjan", "handicap certificate", "disability pension",
        "viklang", "disabled person discrimination", "ramp not available", "disability complaint",
        "दिव्यांग अधिकार", "विकलांग प्रमाण पत्र", "यूडीआईडी कार्ड", "दिव्यांग आरक्षण"
      ],
      facts: [
        "The RPwD Act, 2016 covers 21 specified disabilities and guarantees equality, non-discrimination, accessibility, free education for children with disabilities (6–18 years), 4% reservation in government jobs for benchmark disabilities and 5% reservation in higher education institutions.",
        "A UDID (Unique Disability ID) card and disability certificate are issued through the UDID portal/hospital boards. Complaints of denial of rights/accessibility can be made to the State/UT Commissioner for Persons with Disabilities (Sec. 80) within the prescribed time (generally 6 months to 2 years — verify your state rules)."
      ],
      steps: [
        "Apply for a disability certificate/UDID card through the UDID portal or district hospital medical board; keep the acknowledgement.",
        "Raise a written complaint with the institution/department denying a right or service; ask for the reason in writing.",
        "File a complaint before the State Commissioner for Persons with Disabilities and the department's nodal officer; for education denial, approach the education department/SCPCR.",
        "Use free legal aid (15100) for court/tribunal proceedings; keep medical records and disability certificate copies."
      ],
      docs: ["Disability certificate/UDID", "Written complaint to authority", "Proof of denial/discrimination", "Medical records"],
      help: "UDID portal (swavlambancard.gov.in) · State Commissioner for Persons with Disabilities · Department nodal officer · DLSA 15100."
    },
    {
      id: "child-rights",
      cat: "vulnerable",
      title: "Child Labour / Child Abuse / Child Rights",
      law: "Child and Adolescent Labour (Prohibition and Regulation) Act, 1986 (as amended 2016); POCSO Act, 2012; Juvenile Justice Act, 2015",
      keywords: [
        "child labour", "child working in shop", "child abuse", "child harassment", "bachche se kaam karwana",
        "baccha kaam kar raha", "child missing abuse", "child labour complaint", "child beating",
        "childline", "child rights", "bachche ko maarna", "बाल मजदूरी", "बच्चे से काम", "बाल शोषण", "बच्चे को मारना"
      ],
      facts: [
        "Employing a child below 14 years is prohibited (except in family enterprises/non-hazardous work after school hours or in entertainment as permitted), and adolescents (14–18) cannot be employed in hazardous occupations under the 2016 amendment.",
        "Child sexual abuse is covered by POCSO, 2012; child neglect/abuse falls under the Juvenile Justice Act, 2015. Childline 1098 (24x7) and the Child Welfare Committee (CWC) of each district can rescue and protect the child. Reporting is mandatory for institutions and citizens should report immediately."
      ],
      steps: [
        "Call Childline 1098 or 112 immediately; if a child is in immediate danger, contact the nearest police station and Child Welfare Committee.",
        "For child labour, note the establishment, location and employer details and report to the Labour Inspector/District Child Protection Officer/CWC.",
        "Do not try to confront the employer alone; police/CWC can conduct rescue with the Labour Department.",
        "For abuse/assault, ensure medical examination, preserve evidence and support the child during police/CWC proceedings; identity of the child is protected by law."
      ],
      docs: ["Child's details/photo (if missing)", "Location/employer details", "Photos/videos (if safe)", "Complaint acknowledgements"],
      help: "Childline 1098 · Police 112 · Child Welfare Committee (district) · Labour Department · District Child Protection Unit · NCPCR/SCPCR."
    },

    /* ───────────── TRANSPORT & TRAFFIC ───────────── */
    {
      id: "traffic-challan",
      cat: "transport",
      title: "Wrong Traffic Challan / Documents Seized / Harassment",
      law: "Motor Vehicles Act, 1988 (as amended 2019); MoRTH digital document advisories; State Traffic Rules",
      keywords: [
        "traffic challan", "wrong challan", "e-challan", "traffic police fined me", "challan galat hai",
        "gaadi pakad li", "licence seizure", "documents seized traffic police", "challan contest kaise",
        "vehicle towing challan", "traffic police harassment", "driving licence police ne le liya",
        "गलत चालान", "ट्रैफिक चालान", "गाड़ी पकड़ ली", "लाइसेंस जब्त"
      ],
      facts: [
        "Digital documents (DL, RC, insurance, PUC) shown via DigiLocker or mParivahan are legally valid as per MoRTH advisories (2020). Traffic police cannot seize original documents without a valid legal ground, and cannot demand bribes.",
        "Wrong or duplicate challans can be contested before the Traffic Court/Lok Adalat/virtual court; check the e-challan details on the state/Parivahan portal. Under the MV (Amendment) Act, 2019 penalties are higher, but they must be imposed as per law."
      ],
      steps: [
        "Note the officer's name/buckle number, time, place and challan number; politely ask for the reason of the challan/fine.",
        "Verify the challan online, collect photos/dashcam/witness evidence and contest it on the state e-challan/virtual court portal or before the traffic court/Lok Adalat.",
        "If documents are seized illegally or you face harassment/bribe demand, complain in writing to the Traffic Commissioner/SP (Traffic) and the state grievance portal.",
        "Carry digital copies via DigiLocker/mParivahan and a valid insurance/PUC; pay only genuine challans through the official portal."
      ],
      docs: ["Challan copy/number", "Vehicle documents (DL/RC/insurance/PUC)", "Photos/videos/dashcam", "Complaint to traffic authorities"],
      help: "State traffic police/SP (Traffic) · E-challan/virtual court portal · Lok Adalat · Grievance portal."
    },
    {
      id: "transport-accident",
      cat: "transport",
      title: "Road Accident — Compensation / Insurance Claim",
      law: "Motor Vehicles Act, 1988 — Sec. 164, 166, 161 (Hit & Run); Motor Vehicles (Amendment) Act, 2019",
      keywords: [
        "road accident compensation", "accident insurance claim", "hit and run", "car accident claim",
        "accident claim kaise", "gaadi se takkar", "accident me chot", "accident hua paisa",
        "motor accident claims tribunal", "mact", "road accident death compensation",
        "सड़क दुर्घटना", "एक्सीडेंट क्लेम", "हिट एंड रन", "दुर्घटना मुआवजा"
      ],
      facts: [
        "For a fault-based claim, file an application before the Motor Accident Claims Tribunal (MACT) under Sec. 166 of the MV Act. The 2019 amendment removed the earlier limitation period for claims, but file as early as possible. For death/grievous injury, Sec. 164 offers no-fault compensation (as notified: ₹5 lakh for death, ₹2.5 lakh for grievous hurt).",
        "Hit-and-run cases can claim from the Motor Vehicle Accident Fund (as notified: ₹2 lakh for death, ₹50,000 for grievous hurt). Insurance companies pay third-party liability; keep the FIR, medical records and policy details."
      ],
      steps: [
        "Call 112/108 immediately; get medical treatment and preserve all hospital records/receipts; get the vehicle number and photos of the scene if safe.",
        "File an FIR with police (or inform the police for hit-and-run) and request a detailed accident report (DAR); inform the vehicle's insurer.",
        "Engage a lawyer/legal aid to file the MACT claim with income proof (for compensation), disability certificate (if any) and dependents' details.",
        "For hit-and-run, apply to the designated claims enquirer/tribunal within the time notified; keep FIR and medical records ready."
      ],
      docs: ["FIR/detailed accident report", "Medical records, bills and disability certificate", "Vehicle insurance/policy details", "Photo/vehicle number/witness details", "Income proof/age proof"],
      help: "Police 112 · Ambulance 108 · Motor Accident Claims Tribunal (District Court) · Insurer · DLSA 15100."
    },

    /* ───────────── LEGAL AID & COURTS ───────────── */
    {
      id: "legal-aid",
      cat: "legal",
      title: "Free Legal Aid / How to Get a Lawyer",
      law: "Legal Services Authorities Act, 1987 — Sec. 12; Constitution Art. 39A; NALSA Regulations",
      keywords: [
        "free legal aid", "how to get a lawyer", "muft legal aid", "lawyer nahi hai paisa nahi",
        "legal service authority", "nalsa", "dlsa", "court case without lawyer", "free lawyer",
        "vakil ka paisa nahi", "legal help free", "legal aid eligibility",
        "मुफ्त कानूनी सहायता", "फ्री वकील", "वकील का पैसा नहीं", "लीगल एड"
      ],
      facts: [
        "Free legal aid is available under the Legal Services Authorities Act, 1987 to women, children, SC/ST members, persons with disabilities, victims of trafficking/disaster/ethnic violence, industrial workmen, persons in custody and persons whose income is below the state limit (limits vary; often ₹1–3 lakh).",
        "District Legal Services Authorities (DLSA) function at every district court; NALSA is the national body. Legal aid includes a free lawyer, preparation of petitions, court fee exemption and awareness/mediation services. Call 15100 or visit nalsa.gov.in."
      ],
      steps: [
        "Call the National Legal Services Helpline 15100 or visit your District Court's DLSA office/Front Office with ID and income proof.",
        "Submit a simple application stating your problem and that you seek legal aid; you can also apply online through the NALSA Legal Services Management System (LSMS) or get free pre-litigation advice on Tele-Law 14454.",
        "If eligible, a panel lawyer is assigned; cooperate with documents and attend hearings.",
        "For Lok Adalat settlement of small civil/cheque/traffic disputes, ask DLSA about pre-litigation mediation/Lok Adalat."
      ],
      docs: ["ID/address proof", "Income proof (or eligibility category proof, e.g., SC/ST/women)", "Related case documents/notices"],
      help: "NALSA Helpline 15100 · nalsa.gov.in · NALSA LSMS portal (scourtapp.nic.in/LSMS_New) · Tele-Law 14454 · District Legal Services Authority (DLSA) at your district court."
    },
    {
      id: "legal-limitation",
      cat: "legal",
      title: "Legal Notice, Limitation Periods & Filing a Case",
      law: "Limitation Act, 1963; CPC, 1908; Specific statutes (CPA, RTI Act, NI Act, etc.)",
      keywords: [
        "legal notice", "limitation period", "time limit to file case", "case file kaise kare",
        "court case procedure", "civil suit time limit", "3 saal limitation", "notice bhejna",
        "case kitne din me", "legal notice kaise likhe", "case file karne ka time",
        "लीगल नोटिस", "केस कितने दिन में", "सिविल केस", "लिमिटेशन पीरियड"
      ],
      facts: [
        "Civil claims are governed by the Limitation Act, 1963 (commonly 3 years for money recovery, breach of contract and many civil wrongs; 12 years for some property/possession claims) unless a special law prescribes another period. Consumer complaints must be filed within 2 years; cheque-bounce complaints follow 30 + 15 + 30 days; RTI appeals have 30/90-day windows.",
        "A legal notice is a formal written demand sent before filing a case (by registered post/email) giving the other side a chance to comply. It is not mandatory for every claim but creates a record; it should state facts, the legal basis, demand, and a deadline (commonly 15 days)."
      ],
      steps: [
        "Identify the correct forum and limitation period early; collect and organise documents and evidence.",
        "Send a clear legal notice (through an advocate or yourself) with date, facts, demand, deadline and mode of payment; keep postal receipt/acknowledgement.",
        "If the dispute is not resolved, file the appropriate case (civil suit, consumer complaint, criminal complaint/FIR, writ petition, etc.) before the forum with jurisdiction.",
        "Use DLSA legal aid (15100) if cost is a problem; consider mediation/Lok Adalat for faster settlement; always check whether a statutory pre-litigation notice (e.g., under NI Act) is mandatory."
      ],
      docs: ["All agreements/receipts/evidence", "Legal notice and postal proof", "Reply received", "Identity/address proof", "List of dates and cause of action"],
      help: "DLSA 15100 · Concerned court/forum (Civil Court, Consumer Commission, Tribunal) · Lok Adalat/Mediation Centre."
    }
  ];

  root.ADHIKAAR_CATEGORIES = CATEGORIES;
  root.ADHIKAAR_KB = KB;
})(typeof window !== "undefined" ? window : globalThis);
