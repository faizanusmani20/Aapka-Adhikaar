/* Adhikaar offline tools: deadline scenarios and helpline directory. */
(function (root) {
  "use strict";

  const DEADLINES = [
    {
      id: "rti-reply",
      label: "RTI application — reply & first appeal window",
      startLabel: "Date RTI application was submitted / received by PIO",
      note: "The PIO must reply within 30 days (48 hours where life or liberty is involved). If there is no reply or you are unsatisfied, a First Appeal can be filed within 30 days after the reply period ends or the decision is received.",
      milestones: [
        { label: "PIO reply due", add: { days: 30 }, note: "48 hours for life/liberty matters (Sec 7(1), RTI Act 2005)" },
        { label: "Last date to file First Appeal (if no reply/decision)", add: { days: 60 }, note: "30 days after the 30-day reply period ends (Sec 19(1))" }
      ]
    },
    {
      id: "rti-appeal",
      label: "RTI First Appeal — decision & second appeal",
      startLabel: "Date you filed the First Appeal",
      note: "The First Appellate Authority should decide within 30 days (extendable by up to 15 days with reasons). A Second Appeal lies to the Information Commission within 90 days of the First Appeal order.",
      milestones: [
        { label: "First Appellate Authority decision due", add: { days: 30 }, note: "Extendable by 15 days with recorded reasons" },
        { label: "Second Appeal window (assuming order on day 30)", add: { days: 120 }, note: "90 days from the First Appeal order date" }
      ]
    },
    {
      id: "consumer",
      label: "Consumer complaint — 2-year limitation",
      startLabel: "Date of cause of action (purchase / defect / deficiency occurred)",
      note: "A consumer complaint must be filed within 2 years from the date the cause of action arose (Sec 69, Consumer Protection Act 2019). Delay can be condoned only in exceptional cases with reasons.",
      milestones: [
        { label: "Last date to file consumer complaint", add: { years: 2 }, note: "District Commission up to ₹50 lakh; State ₹50 lakh–₹2 crore; National above ₹2 crore" }
      ]
    },
    {
      id: "cheque",
      label: "Cheque bounce (Sec 138 NI Act) — notice & complaint",
      startLabel: "Date you received the cheque return memo from the bank",
      note: "The dates below assume the legal demand notice is sent and received on the last permitted day (day 30). Sending it earlier shifts the payment and complaint dates earlier.",
      milestones: [
        { label: "Send legal demand notice to the drawer", add: { days: 30 }, note: "Within 30 days of receiving the return memo" },
        { label: "15-day payment period for the drawer ends", add: { days: 45 }, note: "15 days from receipt of notice" },
        { label: "Last date to file Sec 138 complaint", add: { days: 75 }, note: "Within 30 days after the 15-day payment period expires" }
      ]
    },
    {
      id: "posh",
      label: "POSH (workplace sexual harassment) — complaint window",
      startLabel: "Date of the incident (or last incident in a series)",
      note: "A written complaint goes to the Internal Committee (or Local Committee) within 3 months; the committee may extend it by a further 3 months for recorded reasons. Inquiry is to be completed within 90 days and employer action within 60 days of the report.",
      milestones: [
        { label: "Last date to file POSH complaint", add: { months: 3 }, note: "Within 3 months of the incident" },
        { label: "Maximum extended complaint limit", add: { months: 6 }, note: "Only if the committee allows the extension with reasons" }
      ]
    },
    {
      id: "insurance",
      label: "Insurance claim rejected — Ombudsman complaint",
      startLabel: "Date the insurer rejected the claim / gave its final reply",
      note: "Approach the Insurance Ombudsman (Bima Bharosa) if the insurer rejects your grievance or does not respond within one month. Complaints are generally to be filed within 1 year of the insurer's final decision; awards can be up to ₹30 lakh.",
      milestones: [
        { label: "Last date to approach Insurance Ombudsman", add: { years: 1 }, note: "Keep the rejection letter, policy and claim papers" }
      ]
    }
  ];

  const HELPLINE_GROUPS = [
    {
      id: "emergency", label: "Emergency",
      items: [
        { name: "National Emergency (Police / Fire / Ambulance)", number: "112", tags: "emergency police fire ambulance" },
        { name: "Police", number: "100", tags: "police fir crime" },
        { name: "Fire", number: "101", tags: "fire emergency" },
        { name: "Ambulance", number: "108", tags: "ambulance medical emergency hospital" },
        { name: "Disaster Management", number: "1078", tags: "disaster flood earthquake ndma" }
      ]
    },
    {
      id: "women-child", label: "Women & Child",
      items: [
        { name: "Women Helpline (24x7)", number: "181", tags: "women domestic violence harassment" },
        { name: "Women in Distress", number: "1091", tags: "women distress help" },
        { name: "Childline", number: "1098", tags: "child missing abuse labour pocso" },
        { name: "Anti-Ragging Helpline", number: "1800-180-5522", tags: "ragging college school bullying", url: "https://www.antiragging.in" }
      ]
    },
    {
      id: "cyber", label: "Cyber Crime",
      items: [
        { name: "Cyber Financial Fraud Helpline", number: "1930", tags: "upi fraud otp online bank money sextortion", url: "https://cybercrime.gov.in", note: "Report online fraud immediately; the helpline operates 24x7 for financial cyber fraud." }
      ]
    },
    {
      id: "consumer", label: "Consumer",
      items: [
        { name: "National Consumer Helpline", number: "1915", tags: "consumer refund product service complaint", url: "https://consumerhelpline.gov.in" },
        { name: "e-Jagriti (Consumer Complaint Portal)", url: "https://e-jagriti.gov.in", tags: "consumer commission online complaint daakhil jagriti", note: "File and track consumer complaints before District/State/National Commissions." }
      ]
    },
    {
      id: "legal", label: "Legal Aid & Rights",
      items: [
        { name: "NALSA Legal Aid Helpline", number: "15100", tags: "free lawyer legal aid nalsa dlsa court", url: "https://nalsa.gov.in", note: "Free legal aid for eligible persons; connects to District Legal Services Authorities." },
        { name: "Tele-Law (Free Pre-Litigation Advice)", number: "14454", tags: "free legal advice lawyer tele law pre litigation disha", url: "https://www.tele-law.in", note: "Free legal advice for all citizens through phone/video facilities, the Tele-Law app and CSCs." },
        { name: "NALSA Legal Services Management System (LSMS)", url: "https://scourtapp.nic.in/LSMS_New/", tags: "legal aid apply online track application nalsa dlsa lsms", note: "Apply for legal aid, victim compensation or pre-arrest assistance and track applications online." },
        { name: "National Human Rights Commission", url: "https://nhrc.nic.in", tags: "human rights police misconduct custody" },
        { name: "CPGRAMS (Public Grievances)", url: "https://pgportal.gov.in", tags: "government grievance complaint pension service" }
      ]
    },
    {
      id: "money", label: "Money, Bank & Insurance",
      items: [
        { name: "RBI Complaint Centre / Ombudsman", number: "14448", tags: "bank rbi ombudsman unauthorized debit upi loan recovery", url: "https://cms.rbi.org.in" },
        { name: "Insurance Ombudsman (Bima Bharosa)", number: "155255", alt: "1800-425-4732", tags: "insurance claim rejected policy ombudsman", url: "https://bimabharosa.irdai.gov.in" },
        { name: "EPFO Helpdesk", number: "14470", tags: "pf epf esi provident fund", url: "https://www.epfindia.gov.in" },
        { name: "Aadhaar (UIDAI) Helpline", number: "1947", tags: "aadhaar uidai update correction", url: "https://uidai.gov.in" }
      ]
    },
    {
      id: "health", label: "Health & Mental Health",
      items: [
        { name: "Tele-MANAS (Mental Health)", number: "14416", alt: "1-800-891-4416", tags: "mental health depression counselling suicide", url: "https://telemanas.mohfw.gov.in", note: "24x7 free mental health support in multiple languages." },
        { name: "Ayushman Bharat (PM-JAY)", number: "14555", tags: "health insurance ayushman hospital scheme" }
      ]
    },
    {
      id: "welfare", label: "Senior, Welfare & Portals",
      items: [
        { name: "Elder Line", number: "14567", tags: "senior citizen elder abuse pension maintenance", note: "Toll-free helpline for senior citizens." },
        { name: "RTI Online Portal", url: "https://rtionline.gov.in", tags: "rti right to information application central", note: "For RTI applications/appeals to central government bodies." },
        { name: "National Scholarship Portal", url: "https://scholarships.gov.in", tags: "scholarship student dbt" },
        { name: "MGNREGA Portal", url: "https://nrega.nic.in", tags: "mgnrega nrega job card wages" }
      ]
    },
    {
      id: "transport", label: "Transport",
      items: [
        { name: "RailMadad", number: "139", tags: "railway train travel complaint", url: "https://railmadad.indianrailways.gov.in" }
      ]
    }
  ];

  const STATE_LSAS = [
    { state: "Andhra Pradesh", url: "https://andhrapradesh.nalsa.gov.in/" },
    { state: "Arunachal Pradesh", url: "https://arunachalpradesh.nalsa.gov.in/" },
    { state: "Assam", url: "https://assam.nalsa.gov.in/" },
    { state: "Bihar", url: "https://patnahighcourt.gov.in/bslsa/" },
    { state: "Chandigarh", url: "https://chandigarh.nalsa.gov.in/" },
    { state: "Chhattisgarh", url: "https://chhattisgarh.nalsa.gov.in/" },
    { state: "Dadra and Nagar Haveli", url: "https://dadraandnagarhaveli.nalsa.gov.in/" },
    { state: "Daman and Diu", url: "https://damananddiu.nalsa.gov.in/" },
    { state: "Delhi", url: "https://delhi.nalsa.gov.in/" },
    { state: "Goa", url: "https://goa.nalsa.gov.in/" },
    { state: "Gujarat", url: "https://gujarat.nalsa.gov.in/" },
    { state: "Haryana", url: "https://haryana.nalsa.gov.in/" },
    { state: "Himachal Pradesh", url: "https://himachalpradesh.nalsa.gov.in/" },
    { state: "Jammu and Kashmir", url: "https://jammukashmir.nalsa.gov.in/" },
    { state: "Jharkhand", url: "https://jhalsa.org/" },
    { state: "Karnataka", url: "https://karnataka.nalsa.gov.in/" },
    { state: "Kerala", url: "https://kerala.nalsa.gov.in/" },
    { state: "Ladakh", url: "https://ladakh.nalsa.gov.in/" },
    { state: "Madhya Pradesh", url: "https://madhyapradesh.nalsa.gov.in/" },
    { state: "Maharashtra", url: "https://maharashtra.nalsa.gov.in/" },
    { state: "Manipur", url: "https://manipur.nalsa.gov.in/" },
    { state: "Meghalaya", url: "https://meghalaya.nalsa.gov.in/" },
    { state: "Mizoram", url: "https://mizoram.nalsa.gov.in/" },
    { state: "Nagaland", url: "https://nagaland.nalsa.gov.in/" },
    { state: "Odisha", url: "https://www.oslsa.nic.in/" },
    { state: "Puducherry", url: "https://puducherry.nalsa.gov.in/" },
    { state: "Punjab", url: "https://punjab.nalsa.gov.in/" },
    { state: "Rajasthan", url: "https://rajasthan.nalsa.gov.in/" },
    { state: "Sikkim", url: "https://sikkim.nalsa.gov.in/" },
    { state: "Tamil Nadu", url: "https://tamilnadu.nalsa.gov.in/" },
    { state: "Telangana", url: "https://telangana.nalsa.gov.in/te/" },
    { state: "Tripura", url: "https://tripura.nalsa.gov.in/" },
    { state: "Uttarakhand", url: "https://uttarakhand.nalsa.gov.in/" },
    { state: "Uttar Pradesh", url: "https://uttarpradesh.nalsa.gov.in/" },
    { state: "West Bengal", url: "https://westbengal.nalsa.gov.in/" }
  ];

  /* Build an offline calendar (.ics) file for deadline reminders. Dates are all-day events. */
  function icsPad(n) {
    return String(n).padStart(2, "0");
  }

  function icsDateValue(d) {
    return `${d.getFullYear()}${icsPad(d.getMonth() + 1)}${icsPad(d.getDate())}`;
  }

  function icsUtcStamp(d) {
    return `${d.getUTCFullYear()}${icsPad(d.getUTCMonth() + 1)}${icsPad(d.getUTCDate())}T` +
      `${icsPad(d.getUTCHours())}${icsPad(d.getUTCMinutes())}${icsPad(d.getUTCSeconds())}Z`;
  }

  function icsEscape(text) {
    return String(text == null ? "" : text)
      .replace(/\\/g, "\\\\")
      .replace(/;/g, "\\;")
      .replace(/,/g, "\\,")
      .replace(/\r?\n/g, "\\n");
  }

  function buildDeadlineICS(scenario, start, items, stamp) {
    const sc = scenario || {};
    const now = stamp instanceof Date ? stamp : new Date();
    const uidBase = "adhikaar-" + String(sc.id || "deadline") + "-" + now.getTime();
    const lines = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Adhikaar//Offline Legal Tools//EN",
      "CALSCALE:GREGORIAN",
      "METHOD:PUBLISH"
    ];
    (items || []).forEach((item, i) => {
      const date = item.date;
      const end = new Date(date.getFullYear(), date.getMonth(), date.getDate() + 1);
      const description = [
        sc.label || "Legal deadline",
        item.label || "Deadline",
        item.note || "",
        start ? `Start date: ${icsDateValue(start)}` : "",
        "Educational reminder only — verify dates, court holidays and current rules before relying on it. Free legal aid: 15100."
      ].filter(Boolean).join("\n");
      lines.push(
        "BEGIN:VEVENT",
        `UID:${uidBase}-${i}@adhikaar.local`,
        `DTSTAMP:${icsUtcStamp(now)}`,
        `DTSTART;VALUE=DATE:${icsDateValue(date)}`,
        `DTEND;VALUE=DATE:${icsDateValue(end)}`,
        `SUMMARY:${icsEscape("Adhikaar deadline: " + (item.label || "Legal deadline"))}`,
        `DESCRIPTION:${icsEscape(description)}`,
        "BEGIN:VALARM",
        "ACTION:DISPLAY",
        `DESCRIPTION:${icsEscape("Upcoming: " + (item.label || "Legal deadline"))}`,
        "TRIGGER:-P3D",
        "END:VALARM",
        "END:VEVENT"
      );
    });
    lines.push("END:VCALENDAR");
    return lines.join("\r\n") + "\r\n";
  }

  /* Section 12, Legal Services Authorities Act, 1987 — self-declared eligibility check.
     Educational only: the DLSA verifies eligibility and documents. */
  const LEGAL_AID_CATEGORIES = [
    { id: "woman-child", label: "I am a woman or a child" },
    { id: "scst", label: "I belong to a Scheduled Caste or Scheduled Tribe" },
    { id: "disability", label: "I have a disability or mental illness" },
    { id: "trafficking", label: "I am a victim of human trafficking or begar" },
    { id: "disaster", label: "I am a victim of a disaster, ethnic violence, caste atrocity, flood, drought, earthquake or industrial disaster" },
    { id: "workman", label: "I am an industrial workman" },
    { id: "custody", label: "I am in custody (prison or juvenile home)" },
    { id: "income", label: "My family income is within the limit my State / UT has notified for free legal aid" }
  ];

  function checkLegalAidEligibility(input) {
    const known = new Set(LEGAL_AID_CATEGORIES.map(c => c.id));
    const selected = Array.isArray(input && input.categories) ? input.categories.filter(id => known.has(id)) : [];
    const onlyIncome = selected.length === 1 && selected[0] === "income";
    if (selected.length) {
      return {
        status: "eligible",
        basis: onlyIncome ? "income" : selected.includes("income") ? "category-and-income" : "category",
        categories: selected.slice(),
        title: onlyIncome ? "You may qualify under the income limit" : "You likely qualify for free legal aid",
        summary: onlyIncome
          ? "Free legal aid is available to people whose family income is within the limit notified by their State / UT (Section 12(h), Legal Services Authorities Act, 1987). The DLSA will verify your income proof against the current state limit."
          : "Under Section 12 of the Legal Services Authorities Act, 1987, people in the categories you selected are entitled to free legal services without any income test. The DLSA will verify your documents.",
        nextSteps: [
          "Call 15100 or visit your District Legal Services Authority (DLSA) front office with ID, proof of the category or income you selected, and case papers.",
          "You can also apply online through NALSA's Legal Services Management System (LSMS), or use Adhikaar's legal aid application draft.",
          "If you need advice before filing a case, Tele-Law (14454) offers free pre-litigation legal advice to all citizens."
        ]
      };
    }
    return {
      status: "not-clear",
      basis: "none",
      categories: [],
      title: "Not automatically covered — but you can still get help",
      summary: "On the answers given, you do not fall in one of the automatic categories under Section 12. Whether you qualify on income depends on the limit notified by your State / UT. Even if full legal aid is refused, free pre-litigation advice, Lok Adalat and mediation may still be available.",
      nextSteps: [
        "Call 15100 and ask your DLSA about the current income limit for free legal aid in your district.",
        "Call Tele-Law on 14454 for free legal advice before filing any case.",
        "Ask your DLSA about Lok Adalat or mediation if your dispute can be settled."
      ]
    };
  }

  root.AdhikaarTools = {
    DEADLINES, HELPLINE_GROUPS, STATE_LSAS, LEGAL_AID_CATEGORIES,
    buildDeadlineICS, checkLegalAidEligibility
  };
})(typeof window !== "undefined" ? window : globalThis);
