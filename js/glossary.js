/* Adhikaar plain-language legal glossary — educational only, not legal advice. */
(function (root) {
  "use strict";

  const GLOSSARY = [
    /* Police, FIR & criminal procedure */
    { term: "FIR (First Information Report)", tag: "Police & FIR", meaning: "The first written record police make of information about a cognizable offence. You are entitled to a free copy of the FIR.", kb: "police-fir" },
    { term: "Zero FIR", tag: "Police & FIR", meaning: "An FIR that any police station must register even if the offence happened outside its jurisdiction, and then transfer it to the right police station.", kb: "police-fir" },
    { term: "Cognizable offence", tag: "Police & FIR", meaning: "An offence for which police can register an FIR and investigate without a Magistrate's permission, such as theft, assault or cheating.", kb: "police-fir" },
    { term: "Non-cognizable offence", tag: "Police & FIR", meaning: "An offence for which police cannot investigate without a Magistrate's order. The police station records it and you may apply to the Magistrate under BNSS Sec 175(3).", kb: "police-refuse" },
    { term: "Charge sheet (police report)", tag: "Police & FIR", meaning: "The final report police file before the Magistrate after investigation (BNSS 2023, Sec 193; earlier CrPC Sec 173).", kb: "police-fir" },
    { term: "Complaint case", tag: "Police & FIR", meaning: "A criminal case started by the victim directly before a Magistrate, usually when police refuse to register an FIR or the offence is non-cognizable.", kb: "police-refuse" },
    { term: "Bail", tag: "Police & FIR", meaning: "The temporary release of an accused person from custody, usually on conditions such as furnishing sureties and attending court, while the case continues.", kb: "police-arrest" },
    { term: "Anticipatory bail", tag: "Police & FIR", meaning: "Bail granted in advance by a Sessions Court or High Court to a person who fears arrest in a non-bailable offence (BNSS 2023, Sec 482; earlier CrPC Sec 438).", kb: "police-arrest" },
    { term: "Bailable offence", tag: "Police & FIR", meaning: "An offence shown as bailable in the BNSS schedule; bail is generally a matter of right if the accused is ready to furnish bail." },
    { term: "Non-bailable offence", tag: "Police & FIR", meaning: "An offence where bail is not automatic and the court decides whether to grant it, considering the facts and the law." },
    { term: "Arrest memo", tag: "Police & FIR", meaning: "A written record of the arrest with the officer's name and the grounds. In most cases a relative or friend must be informed (BNSS Sec 47–48; Constitution Art 22).", kb: "police-arrest" },
    { term: "Production within 24 hours", tag: "Police & FIR", meaning: "An arrested person must be produced before a Magistrate within 24 hours of arrest, excluding travel time (Constitution Art 22(2); BNSS Sec 58).", kb: "police-arrest" },
    { term: "Remand", tag: "Police & FIR", meaning: "An order by a Magistrate sending an arrested person to judicial or police custody while the investigation or trial continues.", kb: "police-arrest" },
    { term: "Summons", tag: "Courts", meaning: "A court order requiring a person to appear before it or produce documents on a stated date." },
    { term: "Warrant", tag: "Courts", meaning: "A court order authorising the arrest of a person or a search or seizure." },
    { term: "Quashing", tag: "Courts", meaning: "Setting aside an FIR, charge sheet or criminal proceeding by a High Court, usually by exercising its inherent power under BNSS 2023, Sec 528 (earlier CrPC Sec 482)." },
    { term: "Acquittal", tag: "Courts", meaning: "A court's finding that the accused is not guilty of the offence." },
    { term: "Conviction", tag: "Courts", meaning: "A court's finding that the accused is guilty of the offence." },

    /* Courts, civil & general procedure */
    { term: "Limitation", tag: "Courts", meaning: "The time limit fixed by law for filing a case or application. Filing after the limit can make the case time-barred.", kb: "legal-limitation" },
    { term: "Condonation of delay", tag: "Courts", meaning: "A court or forum excusing a delay in filing if there was sufficient cause, but only where the law permits it.", kb: "legal-limitation" },
    { term: "Cause of action", tag: "Courts", meaning: "The event or set of facts that gives a person the right to file a legal case.", kb: "legal-limitation" },
    { term: "Jurisdiction", tag: "Courts", meaning: "The authority of a court or forum to hear a case, fixed by territory, subject-matter or money value." },
    { term: "Affidavit", tag: "Documents", meaning: "A written statement of facts sworn on oath before a person authorised to administer oaths, such as a notary or court officer." },
    { term: "Notarisation", tag: "Documents", meaning: "Certification of a document or signature by a Notary Public. It verifies the signature, not necessarily the truth of the contents." },
    { term: "Power of Attorney", tag: "Documents", meaning: "A document by which one person authorises another to act on their behalf in specified matters.", kb: "property-registration" },
    { term: "Legal notice", tag: "Documents", meaning: "A formal written demand or warning sent before starting legal action, usually giving the other side a fixed time to comply." },
    { term: "Interim relief", tag: "Courts", meaning: "Temporary protection or an order granted while a case is pending, such as a stay order or a protection order under the Domestic Violence Act.", kb: "family-dv" },
    { term: "Ex parte", tag: "Courts", meaning: "An order or proceeding decided in the absence of one party who did not appear despite being served notice." },
    { term: "Decree", tag: "Courts", meaning: "The formal order of a civil court that finally decides the rights of the parties in a suit." },
    { term: "Appeal", tag: "Courts", meaning: "A request to a higher court or authority to review a decision of a lower court or authority." },
    { term: "Revision", tag: "Courts", meaning: "A higher court's power to examine the record of a lower court in certain cases, usually to correct legal errors." },
    { term: "Writ petition", tag: "Courts", meaning: "A petition to a High Court (Constitution Art 226) or the Supreme Court (Art 32) for enforcement of fundamental rights or other legal rights." },
    { term: "PIL (Public Interest Litigation)", tag: "Courts", meaning: "A petition filed for the benefit of the public or a disadvantaged group rather than only for the petitioner's own interest." },
    { term: "Suo motu", tag: "Courts", meaning: "An action taken by a court or authority on its own initiative, without anyone filing a case or complaint." },
    { term: "Lok Adalat", tag: "Courts", meaning: "A statutory settlement forum under the Legal Services Authorities Act, 1987. Its award is final and treated as a decree of a civil court; court fees are refunded for settled cases.", kb: "legal-aid" },
    { term: "Mediation", tag: "Courts", meaning: "A voluntary process where a neutral mediator helps the parties reach their own settlement. The mediator does not decide the case." },
    { term: "Arbitration", tag: "Courts", meaning: "A process where parties refer a dispute to a private arbitrator or tribunal whose award is enforceable like a court decree." },
    { term: "Victim compensation", tag: "Courts", meaning: "Financial support for victims or their dependants, available through statutory victim compensation schemes and legal services authorities.", kb: "legal-aid" },

    /* RTI */
    { term: "RTI (Right to Information)", tag: "RTI", meaning: "The right to seek information held by a public authority under the RTI Act, 2005. The reply is normally due within 30 days (48 hours for life or liberty).", kb: "rti-apply" },
    { term: "PIO (Public Information Officer)", tag: "RTI", meaning: "The officer designated by a public authority to receive RTI applications and reply within the prescribed time.", kb: "rti-apply" },
    { term: "First Appellate Authority (FAA)", tag: "RTI", meaning: "An officer senior to the PIO who hears a first appeal if the PIO refuses, delays or gives incomplete information. File within 30 days.", kb: "rti-appeal" },
    { term: "Deemed refusal", tag: "RTI", meaning: "If the PIO does not reply within the statutory 30 days, the request is treated as refused and you can file a First Appeal.", kb: "rti-delay" },
    { term: "Section 8 exemption", tag: "RTI", meaning: "Categories of information exempt from disclosure under Sec 8 of the RTI Act, such as national security, personal privacy without public interest or fiduciary information.", kb: "rti-exempt" },
    { term: "Information Commission", tag: "RTI", meaning: "The Central Information Commission (CIC) or State Information Commission (SIC), which hears second appeals and complaints under the RTI Act and can impose penalties.", kb: "rti-appeal" },

    /* Consumer */
    { term: "Consumer", tag: "Consumer", meaning: "A person who buys goods or hires services for personal use, not for resale or a commercial purpose. E-commerce purchases are covered.", kb: "consumer-defective" },
    { term: "Deficiency in service", tag: "Consumer", meaning: "Any shortcoming or imperfection in the quality, nature or manner of performance of a service that a consumer is entitled to receive.", kb: "consumer-service" },
    { term: "Unfair trade practice", tag: "Consumer", meaning: "A deceptive or unfair method used to promote the sale of goods or services, such as false claims or misleading advertisements.", kb: "consumer-overcharge" },
    { term: "Product liability", tag: "Consumer", meaning: "The responsibility of a manufacturer or seller to compensate for harm caused by a defective product under the Consumer Protection Act, 2019.", kb: "consumer-defective" },
    { term: "e-Jagriti", tag: "Consumer", meaning: "The national online portal for filing and tracking consumer complaints before the District, State and National Consumer Commissions (earlier called e-Daakhil).", kb: "consumer-service" },

    /* Workplace */
    { term: "POSH Act", tag: "Workplace", meaning: "The Sexual Harassment of Women at Workplace (Prevention, Prohibition and Redressal) Act, 2013, which requires workplaces to prevent and redress sexual harassment.", kb: "work-harassment" },
    { term: "Internal Committee (IC)", tag: "Workplace", meaning: "A committee set up in every workplace with 10 or more employees to receive and inquire into POSH complaints.", kb: "work-harassment" },
    { term: "Local Committee (LC)", tag: "Workplace", meaning: "A district-level committee that handles POSH complaints from workplaces with fewer than 10 employees or where the complaint is against the employer.", kb: "work-harassment" },
    { term: "Gratuity", tag: "Workplace", meaning: "A lump-sum payment to an employee who has completed five years of continuous service, payable on leaving the job under the Payment of Gratuity Act, 1972.", kb: "work-gratuity" },
    { term: "Provident Fund (PF)", tag: "Workplace", meaning: "A retirement savings fund managed by EPFO, built from monthly deductions from an employee's salary plus the employer's contribution.", kb: "work-pf" },
    { term: "ESI", tag: "Workplace", meaning: "Employees' State Insurance — a social security scheme providing medical and cash benefits to covered employees and their families.", kb: "work-pf" },
    { term: "Retrenchment", tag: "Workplace", meaning: "Termination of a workman's service because of surplus staff or redundancy, subject to notice, compensation and other conditions in industrial law.", kb: "work-termination" },

    /* Money & banking */
    { term: "Cheque dishonour (Sec 138 NI Act)", tag: "Money & Bank", meaning: "Dishonour of a cheque for insufficiency of funds or a similar reason is an offence if the drawer fails to pay within 15 days of a demand notice. A complaint may follow.", kb: "money-cheque" },
    { term: "Cheque return memo", tag: "Money & Bank", meaning: "The bank's advice or slip stating that a cheque was returned unpaid and why. The 30-day period for the demand notice starts from its receipt.", kb: "money-cheque" },
    { term: "Ombudsman", tag: "Money & Bank", meaning: "An independent authority that resolves complaints against banks, NBFCs or insurers, such as the RBI Integrated Ombudsman or the Insurance Ombudsman.", kb: "money-bank" },
    { term: "UTR (Unique Transaction Reference)", tag: "Money & Bank", meaning: "A unique number generated for a bank or UPI transfer. Quote it when reporting a failed or fraudulent transaction so it can be traced.", kb: "cyber-upi" },
    { term: "Chargeback", tag: "Money & Bank", meaning: "A request to reverse a card or payment transaction through the bank or card network, usually within a limited time and with proof of the dispute.", kb: "money-bank" },

    /* Family */
    { term: "Domestic violence", tag: "Family", meaning: "Under the Protection of Women from Domestic Violence Act, 2005, it includes physical, sexual, verbal, emotional and economic abuse. Protection, residence, monetary and custody orders are available.", kb: "family-dv" },
    { term: "Protection order", tag: "Family", meaning: "A Magistrate's order under the Domestic Violence Act restraining the respondent from committing or aiding acts of domestic violence or contacting the aggrieved person.", kb: "family-dv" },
    { term: "Maintenance", tag: "Family", meaning: "Financial support ordered by a court for a spouse, child or parent who cannot maintain themselves. The criminal remedy is BNSS 2023, Sec 144 (earlier CrPC Sec 125).", kb: "family-maintenance" },
    { term: "Alimony", tag: "Family", meaning: "Maintenance paid by one spouse to the other during or after matrimonial or divorce proceedings.", kb: "family-divorce" },
    { term: "Custody", tag: "Family", meaning: "The court's decision on which parent the child will live with and how the other parent can meet or care for the child.", kb: "family-divorce" },
    { term: "Dowry", tag: "Family", meaning: "Property or valuable security demanded or given in connection with a marriage. Demanding or giving dowry is prohibited under the Dowry Prohibition Act, 1961.", kb: "family-dowry" },

    /* Property */
    { term: "RERA", tag: "Property", meaning: "The Real Estate (Regulation and Development) Act, 2016. It requires projects and agents to be registered with the state RERA authority and provides a complaint forum for homebuyers.", kb: "property-builder" },
    { term: "Encroachment", tag: "Property", meaning: "Illegal occupation of land or property belonging to someone else. Remedies include police complaint, civil suit and revenue authority action.", kb: "property-encroach" },
    { term: "Mutation", tag: "Property", meaning: "Entry of a person's name in revenue records after a sale, inheritance or gift. It records possession/liability for revenue and is not by itself proof of ownership.", kb: "property-registration" },
    { term: "Legal heir", tag: "Property", meaning: "A person entitled to inherit property when someone dies without a valid will, as per the applicable succession law.", kb: "property-inheritance" },
    { term: "Succession certificate", tag: "Property", meaning: "A certificate from a civil court that lets legal heirs collect debts, bank deposits and securities left by a deceased person.", kb: "property-inheritance" },

    /* Cyber & privacy */
    { term: "DPDP Act", tag: "Cyber & Privacy", meaning: "The Digital Personal Data Protection Act, 2023. It gives individuals rights over their personal data and imposes duties on organisations that process it.", kb: "cyber-privacy" },
    { term: "Data fiduciary", tag: "Cyber & Privacy", meaning: "An organisation that decides the purpose and means of processing personal data. It must follow consent, security and notice obligations under the DPDP Act.", kb: "cyber-privacy" },
    { term: "NCRP", tag: "Cyber & Privacy", meaning: "The National Cyber Crime Reporting Portal (cybercrime.gov.in), where cyber crimes, especially financial fraud, can be reported online. Helpline: 1930.", kb: "cyber-upi" },
    { term: "Golden hour (cyber fraud)", tag: "Cyber & Privacy", meaning: "The first few hours after an online financial fraud. Reporting to 1930 or NCRP immediately improves the chance of freezing or tracing the money.", kb: "cyber-upi" },

    /* Legal aid & access to justice */
    { term: "Legal aid", tag: "Legal aid", meaning: "Free legal services — such as a lawyer, drafting help, court-fee exemption and Lok Adalat support — for eligible people under the Legal Services Authorities Act, 1987. Helpline: 15100.", kb: "legal-aid" },
    { term: "DLSA (District Legal Services Authority)", tag: "Legal aid", meaning: "The legal services body at the district court that receives legal-aid applications, assigns panel lawyers and organises Lok Adalats. Call 15100 to reach your DLSA.", kb: "legal-aid" },
    { term: "NALSA", tag: "Legal aid", meaning: "The National Legal Services Authority, which coordinates free legal aid across India through State and District Legal Services Authorities. Helpline: 15100.", kb: "legal-aid" },
    { term: "Tele-Law", tag: "Legal aid", meaning: "A free pre-litigation legal advice service that connects citizens with panel lawyers by phone, video or the Tele-Law app. Toll-free number: 14454.", kb: "legal-aid" }
  ];

  root.AdhikaarGlossary = GLOSSARY;
})(typeof window !== "undefined" ? window : globalThis);
