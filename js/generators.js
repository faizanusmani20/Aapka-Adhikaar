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
    },

    /* 7. CHEQUE BOUNCE LEGAL NOTICE */
    {
      id: "cheque-notice",
      label: "Cheque Bounce Notice",
      badge: "Sec 138 NI Act 1881",
      filename: "Adhikaar_Cheque_Bounce_Notice.txt",
      fields: [
        { id: "payeeName", label: "Your name (payee / holder of cheque)", type: "text", required: true },
        { id: "payeeAddress", label: "Your address", type: "textarea", required: true },
        { id: "drawerName", label: "Drawer's name (who issued the cheque)", type: "text", required: true },
        { id: "drawerAddress", label: "Drawer's address", type: "textarea", required: true },
        { id: "chequeNumber", label: "Cheque number", type: "text", required: true, placeholder: "e.g. 123456" },
        { id: "chequeDate", label: "Date on the cheque", type: "date", required: true },
        { id: "chequeAmount", label: "Cheque amount (Rs.)", type: "text", required: true, placeholder: "e.g. 50000" },
        { id: "bankName", label: "Drawer's bank and branch", type: "text", placeholder: "e.g. State Bank of India, Mathura Branch" },
        { id: "returnDate", label: "Date of cheque return memo", type: "date", required: true },
        { id: "returnReason", label: "Reason for dishonour", type: "select", options: ["Insufficient funds", "Funds insufficient / exceeds arrangement", "Account closed", "Signature mismatch", "Payment stopped by drawer", "Other reason"] },
        { id: "liability", label: "What was the cheque issued for?", type: "text", required: true, placeholder: "e.g. repayment of a loan / payment for goods supplied" },
        { id: "place", label: "Place", type: "text" }
      ],
      example: {
        payeeName: "Rohit Sharma", payeeAddress: "12, Krishna Nagar, Mathura, Uttar Pradesh 281001",
        drawerName: "Suresh Agarwal", drawerAddress: "B-12, Dampier Nagar, Mathura, Uttar Pradesh",
        chequeNumber: "123456", chequeDate: "2026-12-01", chequeAmount: "50000",
        bankName: "State Bank of India, Mathura Branch", returnDate: "2026-12-20",
        returnReason: "Insufficient funds", liability: "repayment of a friendly loan of Rs. 50,000 advanced in October 2026",
        place: "Mathura"
      },
      build(v) {
        const amount = clean(v.chequeAmount) || "[Amount]";
        const chequeNo = clean(v.chequeNumber) || "[Cheque No.]";
        const bank = clean(v.bankName) ? ` drawn on ${clean(v.bankName)}` : "";
        const reason = clean(v.returnReason) || "Insufficient funds";
        return [
          `From: ${clean(v.payeeName) || "[Your Name]"}${clean(v.payeeAddress) ? ", " + clean(v.payeeAddress) : ""}`,
          "",
          `To: ${clean(v.drawerName) || "[Drawer's Name]"}${clean(v.drawerAddress) ? ", " + clean(v.drawerAddress) : ""}`,
          "",
          `Date: ${todayLong()}`,
          "",
          `Subject: Statutory Legal Notice under Section 138 of the Negotiable Instruments Act, 1881 — Dishonour of Cheque No. ${chequeNo}`,
          "",
          "Sir/Madam,",
          "",
          `1. You issued a cheque bearing No. ${chequeNo} dated ${fmtDate(v.chequeDate)} for Rs. ${amount}/-${bank} in my favour towards discharge of a legally enforceable debt/liability, namely ${clean(v.liability) || "[state the liability]"}.`,
          `2. I presented the said cheque for encashment within its validity period. The cheque was returned unpaid by your banker with the return memo dated ${fmtDate(v.returnDate)} for the reason "${reason}".`,
          "3. The dishonour of the cheque for the above reason attracts Section 138 of the Negotiable Instruments Act, 1881, under which you are liable to be punished with imprisonment for a term which may be extended to two years, or with a fine which may extend to twice the amount of the cheque, or with both.",
          `4. I hereby call upon you to pay the cheque amount of Rs. ${amount}/- together with the costs of this notice within 15 days of receipt of this notice.`,
          "5. Please note that this notice is being sent within 30 days of receipt of the cheque return memo, as required by Section 138. If you fail to make the payment within the said period of 15 days, I shall be constrained to file a complaint under Section 138 of the Negotiable Instruments Act, 1881 against you before the competent court, entirely at your risk as to costs and consequences.",
          "",
          "A copy of this notice is retained for my records.",
          "",
          "Yours sincerely,",
          clean(v.payeeName) || "[Your Name]",
          `Date: ${todayLong()}`,
          `Place: ${clean(v.place) || "__________________"}`
        ].join("\n");
      }
    },

    /* 8. CYBER CRIME COMPLAINT */
    {
      id: "cyber",
      label: "Cyber Crime Complaint",
      badge: "BNSS 2023 / IT Act 2000",
      filename: "Adhikaar_Cyber_Crime_Complaint.txt",
      fields: [
        { id: "name", label: "Your name", type: "text", required: true },
        { id: "address", label: "Your address", type: "textarea", required: true },
        { id: "contact", label: "Phone / email", type: "text" },
        { id: "district", label: "District / cyber crime cell", type: "text", required: true, placeholder: "e.g. Mathura" },
        { id: "incidentDate", label: "Date of incident", type: "date", required: true },
        { id: "fraudType", label: "Type of cyber crime", type: "select", options: ["UPI / payment app fraud", "OTP / bank account fraud", "Online shopping / marketplace fraud", "Social media hacking / impersonation", "Sextortion / intimate image abuse", "Cyber stalking / harassment", "Investment / loan app scam", "Other"] },
        { id: "amountLost", label: "Amount lost (Rs.), if any", type: "text", placeholder: "e.g. 15000" },
        { id: "platform", label: "App / website / bank involved", type: "text", placeholder: "e.g. XYZ UPI app, State Bank of India" },
        { id: "txnRefs", label: "Transaction / UTR / account details (optional)", type: "textarea", rows: 2 },
        { id: "details", label: "What happened? (facts)", type: "textarea", required: true, rows: 4 },
        { id: "place", label: "Place", type: "text" }
      ],
      example: {
        name: "Rohit Sharma", address: "12, Krishna Nagar, Mathura, Uttar Pradesh 281001", contact: "98xxxxxx01",
        district: "Mathura", incidentDate: "2026-12-27", fraudType: "UPI / payment app fraud", amountLost: "15000",
        platform: "XYZ UPI app / State Bank of India",
        txnRefs: "UTR 123456789012; Debit from A/c XX1234 at 6:42 PM",
        details: "I received a call from an unknown number claiming to be from my bank's customer care. The caller asked me to install a screen-sharing app to 'update KYC' and then sent a payment request. On approving it, Rs. 15,000 was debited from my account and transferred to an unknown UPI ID. The caller's number is now switched off.",
        place: "Mathura"
      },
      build(v) {
        const type = clean(v.fraudType) || "cyber crime";
        return [
          "To,",
          "The Station House Officer / In-charge,",
          `Cyber Crime Police Station / Nodal Cyber Crime Cell, ${clean(v.district) || "[District]"}`,
          "",
          `Subject: Complaint regarding ${type} — request for registration of FIR and urgent action`,
          "",
          "Respected Sir/Madam,",
          "",
          `I, ${clean(v.name) || "[Your Name]"}, resident of ${clean(v.address) || "[Your Address]"}${clean(v.contact) ? `, contact: ${clean(v.contact)}` : ""}, wish to lodge the following complaint:`,
          "",
          `1. Date of incident: ${fmtDate(v.incidentDate)}`,
          `2. Nature of cyber crime: ${type}`,
          ...(clean(v.amountLost) ? [`3. Amount lost: Rs. ${clean(v.amountLost)}/-`] : []),
          ...(clean(v.platform) ? [`${clean(v.amountLost) ? "4" : "3"}. Platform / app / bank involved: ${clean(v.platform)}`] : []),
          ...(clean(v.txnRefs) ? [`Transaction / reference details: ${clean(v.txnRefs)}`] : []),
          `Facts of the incident: ${clean(v.details) || "[Describe what happened]"}`,
          "",
          "I request you to kindly register an FIR, initiate urgent action to trace and freeze the fraudulent transaction/accounts, and preserve the relevant electronic records. I have also reported / will report the incident on the National Cyber Crime Reporting Portal (cybercrime.gov.in) and helpline 1930.",
          "",
          "Annexures: Screenshots of chats/calls/transactions, bank statement, UTR details, URLs/account IDs of the accused, and any other evidence.",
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

    /* 9. POSH COMPLAINT */
    {
      id: "posh",
      label: "POSH Complaint",
      badge: "Sec 9 POSH Act 2013",
      filename: "Adhikaar_POSH_Complaint.txt",
      fields: [
        { id: "organisation", label: "Organisation / workplace name", type: "text", required: true },
        { id: "committee", label: "Complaint to", type: "select", options: ["Internal Committee (IC)", "Local Committee (LC)"] },
        { id: "name", label: "Your name (complainant)", type: "text", required: true },
        { id: "designation", label: "Designation / department", type: "text" },
        { id: "contact", label: "Phone / email", type: "text" },
        { id: "incidentDate", label: "Date of incident (or last incident)", type: "date", required: true },
        { id: "incidentPlace", label: "Place of incident", type: "text", placeholder: "e.g. Office, 3rd floor, after 7 PM" },
        { id: "incidentType", label: "Nature of harassment", type: "select", options: ["Unwelcome physical contact or advances", "Sexually coloured remarks or jokes", "Showing pornography / explicit content", "Unwanted messages, calls or requests", "Demand for sexual favour (quid pro quo)", "Stalking or following", "Other"] },
        { id: "respondent", label: "Respondent details (name/designation, if known)", type: "textarea", rows: 2 },
        { id: "details", label: "What happened? (facts, dates, sequence)", type: "textarea", required: true, rows: 4 },
        { id: "witnesses", label: "Witnesses (names/contact, if any)", type: "textarea", rows: 2 },
        { id: "relief", label: "Relief / action requested (optional)", type: "textarea", rows: 2 },
        { id: "place", label: "Place", type: "text" }
      ],
      example: {
        organisation: "ABC Manufacturing Pvt. Ltd.", committee: "Internal Committee (IC)", name: "Rohit Sharma",
        designation: "Machine Operator, Production Department", contact: "98xxxxxx01", incidentDate: "2026-12-10",
        incidentPlace: "Production floor and supervisor's cabin, night shift",
        incidentType: "Sexually coloured remarks or jokes",
        respondent: "Mr. X, Shift Supervisor, Production Department",
        details: "On 10 December 2026, during the night shift, my supervisor made repeated sexually coloured remarks about me and touched my shoulder despite my clear objection. When I protested, he warned me not to complain. Two other workers were present nearby and saw and heard part of the incident.",
        witnesses: "Co-worker A (production line), Co-worker B (packing section)",
        relief: "Conduct an inquiry, ensure I am not subjected to retaliation, and take appropriate action against the respondent as per the POSH Act and service rules.",
        place: "Mathura"
      },
      build(v) {
        const org = clean(v.organisation) || "[Organisation]";
        const committee = clean(v.committee) || "Internal Committee (IC)";
        return [
          "To,",
          "The Presiding Officer,",
          `${committee},`,
          org,
          "",
          "Subject: Written complaint under Section 9 of the Sexual Harassment of Women at Workplace (Prevention, Prohibition and Redressal) Act, 2013",
          "",
          "Respected Sir/Madam,",
          "",
          `1. Complainant: ${clean(v.name) || "[Your Name]"}${clean(v.designation) ? `, ${clean(v.designation)}` : ""}, ${org}${clean(v.contact) ? `, contact: ${clean(v.contact)}` : ""}.`,
          `2. Date and place of incident: ${fmtDate(v.incidentDate)}${clean(v.incidentPlace) ? `, ${clean(v.incidentPlace)}` : ""}.`,
          `3. Nature of sexual harassment: ${clean(v.incidentType) || "[Nature of harassment]"}.`,
          ...(clean(v.respondent) ? [`4. Respondent: ${clean(v.respondent)}.`] : []),
          `5. Facts of the incident: ${clean(v.details) || "[Describe what happened]"}`,
          ...(clean(v.witnesses) ? [`6. Witnesses: ${clean(v.witnesses)}`] : []),
          "",
          "I submit that the above conduct amounts to sexual harassment as defined under Section 2(n) of the Act. I request the Committee to conduct an inquiry in accordance with the Act, provide appropriate interim relief, and take recommended action against the respondent. Kindly ensure confidentiality and protect me from retaliation.",
          ...(clean(v.relief) ? ["", `Relief / action requested: ${clean(v.relief)}`] : []),
          "",
          "Note: A complaint is ordinarily to be made within 3 months of the incident (or the last incident in a series); the Committee may extend this by a further 3 months for reasons recorded in writing.",
          "",
          "Annexures: Copies of messages/emails, witness details, medical records or other supporting evidence.",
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

    /* 10. RTI SECOND APPEAL */
    {
      id: "rti-second",
      label: "RTI Second Appeal",
      badge: "Sec 19(3) RTI Act 2005",
      filename: "Adhikaar_RTI_Second_Appeal.txt",
      fields: [
        { id: "commission", label: "Information Commission", type: "select", options: ["Central Information Commission", "State Information Commission"] },
        { id: "dept", label: "Department / Public Authority", type: "text", required: true },
        { id: "name", label: "Your name (appellant)", type: "text", required: true },
        { id: "address", label: "Your address", type: "textarea", required: true },
        { id: "rtiDate", label: "Date RTI application was filed", type: "date", required: true },
        { id: "refNo", label: "RTI receipt / registration number (optional)", type: "text" },
        { id: "appealDate", label: "Date First Appeal was filed", type: "date", required: true },
        { id: "faaOrderDate", label: "Date of First Appellate Authority's order (if any)", type: "date" },
        { id: "faaReason", label: "What happened in the First Appeal?", type: "select", options: ["No decision by First Appellate Authority", "First Appeal rejected", "Information still not provided", "Incomplete or incorrect information given", "Excessive fee demanded"] },
        { id: "question", label: "What information did you ask for?", type: "textarea", required: true, rows: 3 },
        { id: "grounds", label: "Grounds of appeal (optional)", type: "textarea", rows: 2 },
        { id: "place", label: "Place", type: "text" }
      ],
      example: {
        commission: "Central Information Commission", dept: "Municipal Corporation, Mathura",
        name: "Rohit Sharma", address: "12, Krishna Nagar, Mathura, Uttar Pradesh 281001",
        rtiDate: "2027-01-05", refNo: "RTI/2027/118", appealDate: "2027-02-16", faaOrderDate: "2027-03-20",
        faaReason: "Information still not provided",
        question: "Why was my ration card application no. RC-2026-12345 rejected and what is its current status?",
        grounds: "The First Appellate Authority disposed of my appeal without directing the Public Information Officer to supply the information sought.",
        place: "Mathura"
      },
      build(v) {
        const dept = clean(v.dept) || "[Department / Public Authority]";
        const reasonMap = {
          "No decision by First Appellate Authority": "has failed to decide my First Appeal within the statutory period of 30 days, resulting in a deemed dismissal of the appeal",
          "First Appeal rejected": "dismissed my First Appeal without directing the Public Information Officer to furnish the information",
          "Information still not provided": "disposed of my First Appeal, but the requested information has still not been furnished to me",
          "Incomplete or incorrect information given": "disposed of my First Appeal, but the information furnished is incomplete or incorrect",
          "Excessive fee demanded": "disposed of my First Appeal without addressing the excessive fee demanded by the Public Information Officer"
        };
        const outcome = reasonMap[clean(v.faaReason)] || reasonMap["Information still not provided"];
        return [
          "To,",
          "The Registrar / Secretary,",
          clean(v.commission) || "Central Information Commission",
          "",
          "Subject: Second Appeal under Section 19(3) of the Right to Information Act, 2005",
          "",
          `1. Appellant: ${clean(v.name) || "[Your Name]"}, resident of ${clean(v.address) || "[Your Address]"}.`,
          `2. Public Authority: ${dept}.`,
          `3. I filed an application dated ${fmtDate(v.rtiDate)} under Section 6(1) of the Right to Information Act, 2005` + (clean(v.refNo) ? ` (Receipt/Registration No. ${clean(v.refNo)})` : "") + ", seeking the following information:",
          ...numbered(v.question),
          `4. The Public Information Officer failed to furnish the requested information within the statutory period of 30 days, resulting in a deemed refusal under Section 7(2) of the Act.`,
          `5. Being aggrieved, I filed a First Appeal dated ${fmtDate(v.appealDate)} before the First Appellate Authority, ${dept}. The First Appellate Authority${clean(v.faaOrderDate) ? ` vide order dated ${fmtDate(v.faaOrderDate)}` : ""} ${outcome}.`,
          "6. Being still aggrieved, I file this Second Appeal under Section 19(3) of the Right to Information Act, 2005 within 90 days of the order / deemed decision of the First Appellate Authority.",
          ...(clean(v.grounds) ? ["", "Grounds of appeal:", clean(v.grounds)] : []),
          "",
          "Prayer:",
          "1. Direct the Public Information Officer to furnish the information sought within such time as this Commission may direct;",
          "2. Initiate penalty proceedings under Section 20 of the Act for the delay/refusal in furnishing the information;",
          "3. Pass such further orders as this Commission deems fit.",
          "",
          "Annexures: Copy of RTI application; proof of submission; copy of First Appeal; copy of First Appellate Authority's order (if any); copies of replies, if any.",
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

    /* 11. LEGAL AID APPLICATION (NALSA / DLSA) */
    {
      id: "legal-aid",
      label: "Legal Aid Application",
      badge: "Sec 12 Legal Services Authorities Act 1987",
      filename: "Adhikaar_Legal_Aid_Application.txt",
      fields: [
        { id: "state", label: "State / Union Territory", type: "text", required: true, placeholder: "e.g. Uttar Pradesh" },
        { id: "district", label: "District / DLSA office", type: "text", required: true, placeholder: "e.g. Mathura" },
        { id: "name", label: "Your full name", type: "text", required: true, placeholder: "e.g. Rohit Sharma" },
        { id: "gender", label: "Gender", type: "select", options: ["Male", "Female", "Other", "Prefer not to say"] },
        { id: "age", label: "Age", type: "text", placeholder: "e.g. 34" },
        { id: "address", label: "Residential address", type: "textarea", required: true, placeholder: "House no., street, village/town, district, state, PIN" },
        { id: "contact", label: "Phone / email", type: "text", placeholder: "e.g. 98xxxxxx / name@example.com" },
        { id: "occupation", label: "Occupation / employment status", type: "text", placeholder: "e.g. daily-wage worker, unemployed, student" },
        { id: "nationality", label: "Nationality", type: "text", placeholder: "e.g. Indian" },
        { id: "scst", label: "I belong to a Scheduled Caste or Scheduled Tribe", type: "checkbox" },
        { id: "income", label: "Annual family income (Rs.)", type: "text", placeholder: "e.g. 120000. State income limits vary." },
        { id: "category", label: "Eligibility category that applies (if any)", type: "select", options: [
          "Woman or child",
          "Member of a Scheduled Caste or Scheduled Tribe",
          "Person with disability / mental illness",
          "Industrial workman",
          "Person in custody",
          "Victim of trafficking, disaster, ethnic violence or caste atrocity",
          "Low-income household (within state limit)",
          "Other / not sure"
        ] },
        { id: "caseType", label: "Nature of the legal problem", type: "select", options: [
          "Civil matter", "Criminal matter", "Family / matrimonial matter", "Land / revenue matter",
          "Labour / employment matter", "Consumer matter", "Other"
        ] },
        { id: "court", label: "Court / authority where the matter is pending or will be filed (if known)", type: "text", placeholder: "e.g. District Court, Mathura / not filed yet" },
        { id: "facts", label: "Brief facts of your problem", type: "textarea", required: true, rows: 4, placeholder: "What happened, when, and what you need help with" },
        { id: "reason", label: "Why do you need free legal aid?", type: "textarea", required: true, rows: 2, placeholder: "e.g. I cannot afford a lawyer and need help filing a case" },
        { id: "documents", label: "Documents you can attach (optional)", type: "textarea", rows: 2, placeholder: "e.g. Aadhaar, income certificate, notices, FIR copy, rent agreement" },
        { id: "place", label: "Place", type: "text", placeholder: "e.g. Mathura" }
      ],
      example: {
        state: "Uttar Pradesh", district: "Mathura", name: "Rohit Sharma", gender: "Male", age: "34",
        address: "12, Krishna Nagar, Mathura, Uttar Pradesh 281001", contact: "98xxxxxx01",
        occupation: "Daily-wage worker", nationality: "Indian", scst: false, income: "120000",
        category: "Low-income household (within state limit)", caseType: "Labour / employment matter",
        court: "District Court, Mathura", facts: "My employer has not paid my wages for the last three months despite repeated written requests. I want to file a complaint before the Labour Commissioner/Court but cannot afford a lawyer.",
        reason: "I am a daily-wage worker with no savings and cannot pay for a lawyer or court expenses.",
        documents: "Aadhaar card, wage slips, bank statement, written requests to the employer, appointment letter",
        place: "Mathura"
      },
      build(v) {
        const state = clean(v.state) || "[State / Union Territory]";
        const district = clean(v.district) || "[District]";
        const name = clean(v.name) || "[Your Name]";
        const age = clean(v.age);
        const nationality = clean(v.nationality) || "Indian";
        const category = clean(v.category);
        const scst = yesNo(v.scst);
        const income = clean(v.income);
        const court = clean(v.court);
        return [
          "To,",
          "The Secretary / Front Office,",
          `District Legal Services Authority (DLSA), ${district},`,
          state,
          "",
          "Subject: Application for free legal aid under Section 12 of the Legal Services Authorities Act, 1987",
          "",
          "Respected Sir/Madam,",
          "",
          "I respectfully submit the following particulars for your consideration:",
          "",
          `1. Name: ${name}${age ? `, Age: ${age}` : ""}${clean(v.gender) ? `, Gender: ${clean(v.gender)}` : ""}`,
          `2. Address: ${clean(v.address) || "[Your Address]"}`,
          ...(clean(v.contact) ? [`3. Contact: ${clean(v.contact)}`] : []),
          `4. Occupation / employment status: ${clean(v.occupation) || "[Occupation / employment status]"}`,
          `5. Nationality: ${nationality}`,
          `6. Eligibility category: ${category || "Not sure — please guide me"}${scst ? "; Scheduled Caste / Scheduled Tribe (certificate enclosed or will be produced)" : ""}.`,
          `7. Annual family income: Rs. ${income || "[Annual income]"} (income proof enclosed or will be produced).`,
          `8. Nature of the legal problem: ${clean(v.caseType) || "[Nature of the legal problem]"}.`,
          ...(court ? [`9. Court / authority concerned: ${court}.`] : []),
          "",
          "Brief facts of the problem:",
          clean(v.facts) || "[Describe what happened and what help you need]",
          "",
          "Reason for seeking free legal aid:",
          clean(v.reason) || "[Explain why you cannot afford a lawyer]",
          "",
          "I request that I may be provided free legal aid, including the assistance of a lawyer, preparation of the necessary petition/application, and such other legal services as I may be entitled to under the Legal Services Authorities Act, 1987. I am willing to produce any further documents or affidavit that may be required.",
          ...(clean(v.documents) ? ["", `Documents enclosed / available: ${clean(v.documents)}`] : []),
          "",
          "I declare that the facts stated above are true to the best of my knowledge and belief.",
          "",
          "Thanking you,",
          "",
          "Yours faithfully,",
          name,
          `Date: ${todayLong()}`,
          `Place: ${clean(v.place) || "__________________"}`,
          "",
          "Note: You can apply in person at your DLSA front office, by post/email, by calling 15100, or online through the NALSA Legal Services Management System (https://scourtapp.nic.in/LSMS_New/). This draft is an educational template — the Legal Services Authority decides eligibility and may ask for additional documents."
        ].join("\n");
      }
    }
  ];

  root.AdhikaarGenerators = generators;
  root.AdhikaarGeneratorHelp = { fmtDate, todayLong };
})(typeof window !== "undefined" ? window : globalThis);
