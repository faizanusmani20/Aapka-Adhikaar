/* Adhikaar offline document generators — drafts to review before filing. */
(function (root) {
  "use strict";

  function todayLong() {
    return new Date().toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });
  }

  function fmtDate(iso, fallback) {
    if (!iso) return fallback || "[date]";
    const d = new Date(iso + (String(iso).length === 10 ? "T00:00:00" : ""));
    if (isNaN(d.getTime())) return iso;
    return d.toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });
  }

  function clean(v) {
    return String(v == null ? "" : v).trim();
  }

  function numbered(text) {
    const items = clean(text).split(/\r?\n/).map(s => s.replace(/^\s*(?:\d+[.)]|[-*•])\s*/, "").trim()).filter(Boolean);
    if (!items.length) return ["1. [Your question here]"];
    return items.map((it, i) => `${i + 1}. ${it}`);
  }

  const yesNo = (flag) => flag === true || flag === "true" || flag === "on" || flag === "yes";

  const generators = [
    /* 1. RTI APPLICATION */
    {
      id: "rti",
      label: "RTI Application",
      badge: "Sec 6(1) RTI Act 2005",
      filename: "Adhikaar_RTI_Application.txt",
      fields: [
        { id: "dept", label: "Department / Public Authority", type: "text", required: true, placeholder: "e.g. Municipal Corporation of Mathura" },
        { id: "name", label: "Your name", type: "text", required: true, placeholder: "e.g. Rohit Sharma" },
        { id: "address", label: "Your address", type: "textarea", required: true, placeholder: "House no., street, city, district, state, PIN" },
        { id: "contact", label: "Phone / email (optional)", type: "text", placeholder: "e.g. 98xxxxxx / rohit@example.com" },
        { id: "question", label: "Information you want (one question per line)", type: "textarea", required: true, rows: 4, placeholder: "e.g. Why was my ration card application rejected and what is its current status?" },
        { id: "feeMode", label: "How are you paying the ₹10 fee?", type: "select", options: ["Indian Postal Order", "Demand Draft", "Court Fee Stamp", "Cash (in person, with receipt)", "Online (RTI portal)"] },
        { id: "bpl", label: "I belong to a BPL household (fee exempt)", type: "checkbox" },
        { id: "place", label: "Place", type: "text", placeholder: "e.g. Mathura" }
      ],
      example: {
        dept: "Municipal Corporation, Mathura", name: "Rohit Sharma",
        address: "12, Krishna Nagar, Mathura, Uttar Pradesh 281001", contact: "rohit.sharma@example.com",
        question: "Why was my ration card application no. RC-2026-12345 rejected?\nWhat is the current status of the application?",
        feeMode: "Indian Postal Order", bpl: false, place: "Mathura"
      },
      build(v) {
        const feeLine = yesNo(v.bpl)
          ? "I belong to a Below Poverty Line (BPL) household and am exempt from the application fee (copy of BPL certificate enclosed)."
          : `I am enclosing the prescribed application fee of Rs. 10/- by ${clean(v.feeMode) || "Indian Postal Order"}.`;
        return [
          "To,",
          "The Public Information Officer (PIO),",
          clean(v.dept) || "[Department / Public Authority]",
          "",
          "Subject: Application under Section 6(1) of the Right to Information Act, 2005",
          "",
          "Respected Sir/Madam,",
          "",
          `I, ${clean(v.name) || "[Your Name]"}, resident of ${clean(v.address) || "[Your Address]"}, wish to seek the following information under the Right to Information Act, 2005:`,
          "",
          ...numbered(v.question),
          "",
          "I request that the above information be provided to me within the statutory period of 30 days as prescribed under Section 7(1) of the RTI Act, 2005 (or within 48 hours where the information concerns the life or liberty of a person).",
          "",
          feeLine,
          "",
          "Please send the reply by post at the address mentioned above" + (clean(v.contact) ? ` or on the contact details below` : "") + ".",
          "",
          "Thanking you,",
          "",
          "Yours faithfully,",
          clean(v.name) || "[Your Name]",
          ...(clean(v.contact) ? [`Contact: ${clean(v.contact)}`] : []),
          `Date: ${todayLong()}`,
          `Place: ${clean(v.place) || "__________________"}`
        ].join("\n");
      }
    },

    /* 2. RTI FIRST APPEAL */
    {
      id: "rti-appeal",
      label: "RTI First Appeal",
      badge: "Sec 19(1) RTI Act 2005",
      filename: "Adhikaar_RTI_First_Appeal.txt",
      fields: [
        { id: "dept", label: "Department / Public Authority", type: "text", required: true, placeholder: "e.g. Municipal Corporation, Mathura" },
        { id: "name", label: "Your name", type: "text", required: true },
        { id: "address", label: "Your address", type: "textarea", required: true },
        { id: "rtiDate", label: "Date RTI application was filed", type: "date", required: true },
        { id: "refNo", label: "RTI receipt / registration number (optional)", type: "text" },
        { id: "reason", label: "What went wrong?", type: "select", options: [
          "No reply within 30 days (deemed refusal)",
          "RTI application was rejected",
          "Incomplete or wrong information given",
          "Excessive fee demanded"
        ] },
        { id: "question", label: "What information did you ask for?", type: "textarea", required: true, rows: 3 },
        { id: "grounds", label: "Additional grounds (optional)", type: "textarea", rows: 2, placeholder: "Explain briefly why the refusal/delay is wrong" },
        { id: "place", label: "Place", type: "text" }
      ],
      example: {
        dept: "Municipal Corporation, Mathura", name: "Rohit Sharma",
        address: "12, Krishna Nagar, Mathura, Uttar Pradesh 281001", rtiDate: "2027-01-05", refNo: "RTI/2027/118",
        reason: "No reply within 30 days (deemed refusal)",
        question: "Why was my ration card application no. RC-2026-12345 rejected and what is its current status?",
        grounds: "The statutory 30-day period expired on 4 February 2027 and no reply has been received.", place: "Mathura"
      },
      build(v) {
        const reasonMap = {
          "No reply within 30 days (deemed refusal)": "failed to furnish any reply within the statutory period of 30 days, resulting in a deemed refusal under Section 7(2) of the RTI Act, 2005",
          "RTI application was rejected": "refused to provide the information requested by the application",
          "Incomplete or wrong information given": "provided incomplete or incorrect information in response to the application",
          "Excessive fee demanded": "demanded a fee not permissible under the RTI Act, 2005 and the RTI (Fee and Cost) Rules"
        };
        const reason = reasonMap[clean(v.reason)] || reasonMap["No reply within 30 days (deemed refusal)"];
        const grounds = clean(v.grounds)
          ? ["Grounds:", clean(v.grounds), ""]
          : [];
        return [
          "To,",
          "The First Appellate Authority,",
          clean(v.dept) || "[Department / Public Authority]",
          "",
          "Subject: First Appeal under Section 19(1) of the Right to Information Act, 2005",
          "",
          `Reference: RTI application dated ${fmtDate(v.rtiDate)}` + (clean(v.refNo) ? ` (Receipt/Registration No. ${clean(v.refNo)})` : "") + ` submitted to the Public Information Officer, ${clean(v.dept) || "[Department]"}.`,
          "",
          "Respected Sir/Madam,",
          "",
          `I, ${clean(v.name) || "[Your Name]"}, resident of ${clean(v.address) || "[Your Address]"}, filed the above RTI application seeking the following information:`,
          "",
          ...numbered(v.question),
          "",
          `The Public Information Officer has ${reason}. Being aggrieved, I respectfully file this First Appeal under Section 19(1) of the Right to Information Act, 2005.`,
          "",
          ...grounds,
          "Prayer: Kindly direct the Public Information Officer to furnish the requested information within the prescribed time, and take such further action under the Act as deemed fit.",
          "",
          "Annexures: Copy of RTI application; proof of submission/postal receipt; copy of reply (if any).",
          "",
          "Thanking you,",
          "",
          "Yours faithfully,",
          clean(v.name) || "[Your Name]",
          `Date: ${todayLong()}`,
          `Place: ${clean(v.place) || "__________________"}`
        ].join("\n");
      }
    },

    /* 3. CONSUMER COMPLAINT */
    {
      id: "consumer",
      label: "Consumer Complaint",
      badge: "Sec 35 CPA 2019",
      filename: "Adhikaar_Consumer_Complaint.txt",
      fields: [
        { id: "district", label: "District (Commission)", type: "text", required: true, placeholder: "e.g. Mathura" },
        { id: "complainant", label: "Your name", type: "text", required: true },
        { id: "complainantAddress", label: "Your address", type: "textarea", required: true },
        { id: "contact", label: "Phone / email", type: "text" },
        { id: "opposite", label: "Opposite Party (seller / company / service provider)", type: "text", required: true },
        { id: "oppositeAddress", label: "Opposite Party address (optional)", type: "textarea" },
        { id: "purchaseDate", label: "Date of purchase / service", type: "date" },
        { id: "product", label: "Product / service", type: "text", placeholder: "e.g. Smartphone Model X, order no. 123" },
        { id: "amount", label: "Amount paid (Rs.)", type: "text", placeholder: "e.g. 14999" },
        { id: "invoiceNo", label: "Invoice / order number", type: "text" },
        { id: "details", label: "What went wrong? (facts in brief)", type: "textarea", required: true, rows: 4 },
        { id: "complaintDate", label: "Date you complained to the seller (optional)", type: "date" },
        { id: "relief", label: "What do you want? (relief)", type: "textarea", rows: 2, placeholder: "e.g. Refund of Rs. 14,999; compensation of Rs. 5,000; litigation costs" },
        { id: "place", label: "Place", type: "text" }
      ],
      example: {
        district: "Mathura", complainant: "Rohit Sharma", complainantAddress: "12, Krishna Nagar, Mathura, Uttar Pradesh 281001",
        contact: "rohit.sharma@example.com", opposite: "QuickKart Online Pvt. Ltd.", oppositeAddress: "Plot 5, Sector 18, Noida, Uttar Pradesh",
        purchaseDate: "2026-11-10", product: "Smartphone Model X (Order No. QK-99123)", amount: "14999", invoiceNo: "QK-99123",
        details: "The smartphone delivered on 12 November 2026 had a cracked screen and would not charge. The Opposite Party's customer care was informed the same day with photographs, but it has neither replaced the phone nor refunded the amount despite several follow-ups.",
        complaintDate: "2026-11-12", relief: "Refund of Rs. 14,999/- along with interest; compensation of Rs. 5,000/- for mental agony and litigation costs.", place: "Mathura"
      },
      build(v) {
        const facts = [];
        const purchaseDate = fmtDate(v.purchaseDate, "[date of purchase]");
        facts.push(`On ${purchaseDate}, the Complainant purchased ${clean(v.product) || "the goods/service"} from the Opposite Party for Rs. ${clean(v.amount) || "[amount]"}${clean(v.invoiceNo) ? ` vide invoice/order no. ${clean(v.invoiceNo)}` : ""}.`);
        facts.push(clean(v.details) || "[Describe what went wrong]");
        if (clean(v.complaintDate)) {
          facts.push(`The Complainant raised a written complaint with the Opposite Party on ${fmtDate(v.complaintDate)}, but the Opposite Party failed to resolve the issue.`);
        } else {
          facts.push("The Complainant approached the Opposite Party to resolve the issue, but it failed to do so.");
        }
        const relief = clean(v.relief) || "Refund/replacement of the product or service, compensation for loss and mental agony, and costs of the proceedings.";
        return [
          "To,",
          "The President,",
          `District Consumer Disputes Redressal Commission, ${clean(v.district) || "[District]"}`,
          "",
          "Complainant:",
          `${clean(v.complainant) || "[Your Name]"},`,
          clean(v.complainantAddress) || "[Your Address]",
          ...(clean(v.contact) ? [`Phone/Email: ${clean(v.contact)}`] : []),
          "",
          "Opposite Party:",
          clean(v.opposite) || "[Opposite Party Name]",
          ...(clean(v.oppositeAddress) ? [clean(v.oppositeAddress)] : []),
          "",
          "Subject: Complaint under Section 35 of the Consumer Protection Act, 2019 regarding deficiency in service / unfair trade practice",
          "",
          "Facts of the case:",
          ...facts.map((f, i) => `${i + 1}. ${f}`),
          "",
          `Relief sought: ${relief}`,
          "",
          "Documents annexed:",
          "1. Copy of invoice/bill and payment proof",
          "2. Photographs/video of the defective product or evidence of deficiency",
          "3. Copies of written complaints and replies (including emails/chats)",
          "4. Warranty card / service records / other supporting documents",
          "",
          "Declaration: The Complainant declares that the facts stated above are true to the best of my knowledge and belief and that no other complaint has been filed before any other forum in respect of the same cause of action.",
          "",
          `Date: ${todayLong()}`,
          `Place: ${clean(v.place) || "__________________"}`,
          "",
          `Signature: ${clean(v.complainant) || "__________________"}`,
          "(Complainant)"
        ].join("\n");
      }
    },

    /* 4. POLICE COMPLAINT / FIR */
    {
      id: "police",
      label: "Police / FIR Complaint",
      badge: "BNSS 2023 — Sec 173",
      filename: "Adhikaar_Police_Complaint.txt",
      fields: [
        { id: "policeStation", label: "Police station", type: "text", required: true, placeholder: "e.g. Kotwali Police Station" },
        { id: "district", label: "District", type: "text" },
        { id: "name", label: "Your name", type: "text", required: true },
        { id: "address", label: "Your address", type: "textarea", required: true },
        { id: "contact", label: "Phone / email", type: "text" },
        { id: "incidentDate", label: "Date of incident", type: "date", required: true },
        { id: "incidentTime", label: "Time of incident (approx.)", type: "text", placeholder: "e.g. 7:30 PM" },
        { id: "incidentPlace", label: "Place of incident", type: "text", required: true },
        { id: "offenceType", label: "Type of offence", type: "select", options: ["Theft", "Robbery / Snatching", "Cheating / Online Fraud", "Assault / Hurt", "Criminal Intimidation / Threats", "Missing Person", "Other"] },
        { id: "details", label: "What happened? (facts)", type: "textarea", required: true, rows: 4 },
        { id: "accused", label: "Accused / suspect details (if known)", type: "textarea", rows: 2 },
        { id: "property", label: "Property lost / damaged (if any)", type: "text" },
        { id: "place", label: "Place", type: "text" }
      ],
      example: {
        policeStation: "Kotwali Police Station", district: "Mathura", name: "Rohit Sharma",
        address: "12, Krishna Nagar, Mathura, Uttar Pradesh 281001", contact: "98xxxxxx01",
        incidentDate: "2026-12-20", incidentTime: "7:30 PM", incidentPlace: "Near Krishna Nagar market, Mathura",
        offenceType: "Theft", details: "My black motorcycle (UP-85 AB 1234) was parked outside Krishna Nagar market at about 7:30 PM on 20 December 2026. When I returned at 8:15 PM, it was missing. Nearby shopkeepers saw an unidentified person riding it away.",
        accused: "Unidentified person, seen by shopkeepers (description: approx. 5'8\", dark jacket)", property: "Motorcycle UP-85 AB 1234, black, with helmet", place: "Mathura"
      },
      build(v) {
        return [
          "To,",
          "The Station House Officer (SHO),",
          `${clean(v.policeStation) || "[Police Station]"} Police Station${clean(v.district) ? `, ${clean(v.district)}` : ""}`,
          "",
          `Subject: Complaint for registration of FIR under Section 173 of the Bharatiya Nagarik Suraksha Sanhita, 2023 — ${clean(v.offenceType) || "cognizable offence"}`,
          "",
          "Respected Sir/Madam,",
          "",
          `I, ${clean(v.name) || "[Your Name]"}, resident of ${clean(v.address) || "[Your Address]"}${clean(v.contact) ? `, contact: ${clean(v.contact)}` : ""}, wish to lodge the following complaint:`,
          "",
          `1. Date and time of incident: ${fmtDate(v.incidentDate)}${clean(v.incidentTime) ? ` at about ${clean(v.incidentTime)}` : ""}`,
          `2. Place of incident: ${clean(v.incidentPlace) || "[Place of incident]"}`,
          `3. Nature of offence: ${clean(v.offenceType) || "[Offence]"}`,
          `4. Facts of the incident: ${clean(v.details) || "[Describe what happened]"}`,
          ...(clean(v.accused) ? [`5. Accused/suspect details (if known): ${clean(v.accused)}`] : []),
          ...(clean(v.property) ? [`6. Property lost/damaged (if any): ${clean(v.property)}`] : []),
          "",
          "I request you to kindly register an FIR on this complaint and provide me a free copy of the FIR as required under law. If no action is taken, I shall be constrained to approach the Superintendent of Police under Section 173(4) of the BNSS, 2023 and/or the Judicial Magistrate under Section 175(3) of the BNSS, 2023.",
          "",
          "Thanking you,",
          "",
          "Yours faithfully,",
          clean(v.name) || "[Your Name]",
          `Date: ${todayLong()}`,
          `Place: ${clean(v.place) || "__________________"}`,
          "",
          "(Enclosures: ID proof, photographs, invoices/IMEI proof, other evidence)"
        ].join("\n");
      }
    },

    /* 5. RENT DEPOSIT DEMAND NOTICE */
    {
      id: "rent",
      label: "Rent Deposit Notice",
      badge: "Model Tenancy Act 2021",
      filename: "Adhikaar_Rent_Deposit_Notice.txt",
      fields: [
        { id: "tenantName", label: "Your name (tenant)", type: "text", required: true },
        { id: "tenantAddress", label: "Your current address", type: "textarea" },
        { id: "landlordName", label: "Landlord's name", type: "text", required: true },
        { id: "landlordAddress", label: "Landlord's address", type: "textarea" },
        { id: "premises", label: "Rented premises address", type: "textarea", required: true },
        { id: "agreementDate", label: "Rent agreement date", type: "date" },
        { id: "monthlyRent", label: "Monthly rent (Rs.)", type: "text" },
        { id: "depositAmount", label: "Security deposit paid (Rs.)", type: "text", required: true },
        { id: "vacateDate", label: "Date you vacated", type: "date" },
        { id: "refundAmount", label: "Amount demanded back (Rs.)", type: "text" },
        { id: "place", label: "Place", type: "text" }
      ],
      example: {
        tenantName: "Rohit Sharma", tenantAddress: "B-45, Gokul Colony, Mathura, Uttar Pradesh 281001",
        landlordName: "Suresh Agarwal", landlordAddress: "B-12, Dampier Nagar, Mathura, Uttar Pradesh",
        premises: "Flat 2B, Krishna Apartments, Dampier Nagar, Mathura", agreementDate: "2024-06-01",
        monthlyRent: "8000", depositAmount: "16000", vacateDate: "2026-11-30", refundAmount: "16000", place: "Mathura"
      },
      build(v) {
        const rent = clean(v.monthlyRent) ? ` at a monthly rent of Rs. ${clean(v.monthlyRent)}/-` : "";
        const agreement = clean(v.agreementDate) ? ` under a rent agreement dated ${fmtDate(v.agreementDate)}` : "";
        const vacated = clean(v.vacateDate) ? `I vacated the premises on ${fmtDate(v.vacateDate)} and handed over vacant possession.` : "I have vacated the premises and handed over vacant possession.";
        return [
          `From: ${clean(v.tenantName) || "[Your Name]"}${clean(v.tenantAddress) ? ", " + clean(v.tenantAddress) : ""}`,
          "",
          `To: ${clean(v.landlordName) || "[Landlord's Name]"}${clean(v.landlordAddress) ? ", " + clean(v.landlordAddress) : ""}`,
          "",
          `Date: ${todayLong()}`,
          "",
          `Subject: Demand Notice for Refund of Security Deposit — ${clean(v.premises) || "[Rented Premises]"}`,
          "",
          "Sir/Madam,",
          "",
          `1. I was a tenant of the premises at ${clean(v.premises) || "[Rented Premises]"}${agreement}${rent}.`,
          `2. I paid a security deposit of Rs. ${clean(v.depositAmount) || "[Deposit Amount]"}/-, which is refundable after permissible deductions, if any, under the agreement and applicable law.`,
          `3. ${vacated} All rent and dues were cleared, and no damage beyond normal wear and tear was caused to the premises.`,
          "4. Under the Model Tenancy Act, 2021 (and the applicable state rent law and the terms of the rent agreement), the security deposit is required to be refunded after deducting only agreed dues and proven damage beyond normal wear and tear. Despite repeated requests, you have failed to refund the deposit.",
          `5. I hereby call upon you to refund Rs. ${clean(v.refundAmount) || clean(v.depositAmount) || "[Amount]"}/- within 15 days of receipt of this notice, failing which I will be constrained to initiate appropriate proceedings before the Rent Authority/Civil Court/Consumer Commission at your risk as to costs and consequences, along with interest.`,
          "",
          "A copy of this notice is retained for my records.",
          "",
          "Yours sincerely,",
          clean(v.tenantName) || "[Your Name]",
          `Date: ${todayLong()}`,
          `Place: ${clean(v.place) || "__________________"}`
        ].join("\n");
      }
    },

    /* 6. LABOUR COMMISSIONER COMPLAINT */
    {
      id: "labour",
      label: "Labour Complaint",
      badge: "Wages / Termination",
      filename: "Adhikaar_Labour_Complaint.txt",
      fields: [
        { id: "office", label: "Labour Commissioner / Inspector office (district)", type: "text", required: true, placeholder: "e.g. Labour Commissioner, Mathura" },
        { id: "name", label: "Your name", type: "text", required: true },
        { id: "address", label: "Your address", type: "textarea", required: true },
        { id: "contact", label: "Phone / email", type: "text" },
        { id: "employer", label: "Employer / company name", type: "text", required: true },
        { id: "employerAddress", label: "Employer address (optional)", type: "textarea" },
        { id: "designation", label: "Your designation / nature of work", type: "text" },
        { id: "joiningDate", label: "Date of joining", type: "date" },
        { id: "lastDate", label: "Last working date (if applicable)", type: "date" },
        { id: "salary", label: "Monthly salary (Rs.)", type: "text" },
        { id: "issueType", label: "Type of complaint", type: "select", options: ["Salary / wages not paid", "Wrongful termination / no notice", "PF / ESI not deposited", "Maternity benefit denied", "Other labour issue"] },
        { id: "monthsDue", label: "Months / amount due (if wages)", type: "text", placeholder: "e.g. 3 months — Rs. 45,000" },
        { id: "details", label: "Details of the complaint", type: "textarea", required: true, rows: 4 },
        { id: "place", label: "Place", type: "text" }
      ],
      example: {
        office: "Office of the Labour Commissioner, Mathura", name: "Rohit Sharma",
        address: "12, Krishna Nagar, Mathura, Uttar Pradesh 281001", contact: "98xxxxxx01",
        employer: "ABC Manufacturing Pvt. Ltd.", employerAddress: "Industrial Area, Mathura",
        designation: "Machine Operator", joiningDate: "2023-04-01", lastDate: "2026-11-15", salary: "15000",
        issueType: "Salary / wages not paid", monthsDue: "3 months — Rs. 45,000",
        details: "I worked with the employer from April 2023 to November 2026. My salary for September, October and November 2026 (Rs. 45,000 in total) has not been paid despite repeated written requests. My PF contributions for the same period have also not been deposited.",
        place: "Mathura"
      },
      build(v) {
        const emp = clean(v.employer) || "[Employer Name]";
        return [
          "To,",
          clean(v.office) || "[Labour Commissioner / Labour Inspector Office]",
          "",
          `Subject: Complaint regarding ${clean(v.issueType) || "labour law violation"} against ${emp}`,
          "",
          "Respected Sir/Madam,",
          "",
          `I, ${clean(v.name) || "[Your Name]"}, resident of ${clean(v.address) || "[Your Address]"}${clean(v.contact) ? `, contact: ${clean(v.contact)}` : ""}, wish to file the following complaint against my employer, ${emp}${clean(v.employerAddress) ? `, ${clean(v.employerAddress)}` : ""}:`,
          "",
          `1. I was employed with the employer${clean(v.designation) ? ` as ${clean(v.designation)}` : ""}${clean(v.joiningDate) ? ` from ${fmtDate(v.joiningDate)}` : ""}${clean(v.lastDate) ? ` up to ${fmtDate(v.lastDate)}` : ""}.`,
          ...(clean(v.salary) ? [`2. My last drawn monthly salary was Rs. ${clean(v.salary)}/-.`] : []),
          `3. Nature of complaint: ${clean(v.issueType) || "[Issue]"}.${clean(v.monthsDue) ? ` Amount/period due: ${clean(v.monthsDue)}.` : ""}`,
          `4. Details: ${clean(v.details) || "[Describe the issue]"}`,
          "",
          "I request you to kindly take cognizance of this complaint, initiate conciliation/inspection and direct the employer to pay my dues and comply with the applicable labour law.",
          "",
          "Annexures: Appointment letter, salary slips, bank statements, attendance records, PF passbook, written communications with the employer.",
          "",
          "Thanking you,",
          "",
          "Yours faithfully,",
          clean(v.name) || "[Your Name]",
          `Date: ${todayLong()}`,
          `Place: ${clean(v.place) || "__________________"}`
        ].join("\n");
      }
    }
  ];

  root.AdhikaarGenerators = generators;
  root.AdhikaarGeneratorHelp = { fmtDate, todayLong };
})(typeof window !== "undefined" ? window : globalThis);
