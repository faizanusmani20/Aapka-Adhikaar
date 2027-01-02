/* Adhikaar next-step links: guidance topic -> related document generator / deadline tool.
   Educational shortcuts only; users should still review the generated draft and dates. */
(function (root) {
  "use strict";

  const GUIDE_ACTIONS = {
    "tenant-deposit": { generator: "rent" },
    "consumer-defective": { generator: "consumer", deadline: "consumer" },
    "consumer-overcharge": { generator: "consumer", deadline: "consumer" },
    "consumer-service": { generator: "consumer", deadline: "consumer" },
    "consumer-food": { generator: "consumer", deadline: "consumer" },
    "rti-apply": { generator: "rti", deadline: "rti-reply" },
    "rti-delay": { generator: "rti-appeal", deadline: "rti-reply" },
    "rti-appeal": { generator: "rti-appeal", deadline: "rti-appeal" },
    "rti-exempt": { generator: "rti", deadline: "rti-reply" },
    "work-salary": { generator: "labour" },
    "work-termination": { generator: "labour" },
    "work-harassment": { generator: "posh", deadline: "posh" },
    "work-pf": { generator: "labour" },
    "work-gratuity": { generator: "labour" },
    "work-maternity": { generator: "labour" },
    "police-fir": { generator: "police" },
    "police-refuse": { generator: "police" },
    "cyber-upi": { generator: "cyber" },
    "cyber-hacking": { generator: "cyber" },
    "cyber-harassment": { generator: "cyber" },
    "cyber-sextortion": { generator: "cyber" },
    "money-cheque": { generator: "cheque-notice", deadline: "cheque" },
    "money-insurance": { deadline: "insurance" },
    "legal-aid": { generator: "legal-aid" }
  };

  root.AdhikaarGuideActions = GUIDE_ACTIONS;
})(typeof window !== "undefined" ? window : globalThis);
