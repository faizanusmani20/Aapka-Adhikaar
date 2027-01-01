import { test } from "node:test";
import assert from "node:assert/strict";
import "../js/kb.js";
import "../js/matcher.js";

const KB = globalThis.ADHIKAAR_KB;
const CATS = globalThis.ADHIKAAR_CATEGORIES;
const M = globalThis.AdhikaarMatcher;

test("knowledge base integrity", () => {
  assert.ok(Array.isArray(KB));
  assert.ok(KB.length >= 55, `expected 55+ entries, got ${KB.length}`);
  const ids = new Set();
  for (const e of KB) {
    assert.ok(e.id, "entry id missing");
    assert.ok(!ids.has(e.id), `duplicate id: ${e.id}`);
    ids.add(e.id);
    assert.ok(CATS[e.cat], `unknown category ${e.cat} in ${e.id}`);
    for (const field of ["title", "law", "help", "cat"]) {
      assert.ok(typeof e[field] === "string" && e[field].trim(), `${e.id}.${field} missing`);
    }
    for (const field of ["keywords", "facts", "steps", "docs"]) {
      assert.ok(Array.isArray(e[field]) && e[field].length > 0, `${e.id}.${field} empty`);
    }
    assert.ok(e.keywords.length >= 5, `${e.id} needs more keywords`);
    assert.ok(e.keywords.some(k => /[\u0900-\u097F]/.test(k)), `${e.id} has no Devanagari keyword`);
  }
  const usedCats = new Set(KB.map(e => e.cat));
  assert.equal(usedCats.size, Object.keys(CATS).length, "every category should have entries");
});

test("matches English queries", () => {
  const cases = [
    ["Landlord is not returning my security deposit even after 2 months", "tenant-deposit"],
    ["I bought a phone online and it arrived damaged, seller refuses refund", "consumer-defective"],
    ["police is refusing to register my FIR", "police-refuse"],
    ["service not working complaint", "consumer-service"],
    ["cheque bounce notice", "money-cheque"],
    ["insurance claim rejected", "money-insurance"],
    ["builder delayed possession", "property-builder"],
    ["school fees zyada badha di", "edu-fee"],
    ["ragging in college", "edu-ragging"],
    ["free legal aid", "legal-aid"],
    ["data leak privacy", "cyber-privacy"]
  ];
  for (const [q, expected] of cases) {
    const r = M.match(q);
    assert.ok(r, `no match for: ${q}`);
    assert.equal(r.entry.id, expected, `wrong match for: ${q}`);
  }
});

test("matches Hinglish queries", () => {
  const cases = [
    ["Mera landlord security deposit wapas nahi de raha hai", "tenant-deposit"],
    ["ghar khali karo bina notice", "tenant-eviction"],
    ["product damaged hai aur seller refund nahi de raha", "consumer-defective"],
    ["salary nahi mili company ne 2 mahine se", "work-salary"],
    ["salary nahi aayi 2 mahine", "work-salary"],
    ["police fir nahi likh rahi", "police-refuse"],
    ["zameen par kabza ho gaya", "property-encroach"],
    ["beti ka paitrik sampatti me hissa nahi mil raha", "property-inheritance"],
    ["husband maar raha hai", "family-dv"],
    ["dahej maang rahe hain", "family-dowry"],
    ["UPI se paise kat gaye", "cyber-upi"],
    ["loan app blackmail", "cyber-sextortion"],
    ["loan recovery agent gaali de raha hai", "money-recovery"],
    ["makan malik ne ghar par lock laga diya", "tenant-eviction"],
    ["hospital ne emergency me bharti nahi kiya", "health-emergency"],
    ["morphed photo viral kar raha hai blackmail", "cyber-harassment"],
    ["ration nahi mil raha", "welfare-ration"],
    ["bijli ka bill zyada aa gaya", "consumer-overcharge"],
    ["gum ho gaya bachcha", "police-missing"],
    ["pf passbook me paisa nahi aaya", "work-pf"],
    ["gratuity nahi mila", "work-gratuity"],
    ["maternity leave nahi mili", "work-maternity"],
    ["posh complaint office harassment", "work-harassment"],
    ["divyang certificate", "disability-rights"],
    ["accident me compensation", "transport-accident"],
    ["buzurgon ki dekhbhal nahi", "senior-maintenance"],
    ["pension nahi aaya", "welfare-pension"],
    ["loan app se paisa kat gaya", "cyber-upi"]
  ];
  for (const [q, expected] of cases) {
    const r = M.match(q);
    assert.ok(r, `no match for: ${q}`);
    assert.equal(r.entry.id, expected, `wrong match for: ${q} (got ${r.entry.id})`);
  }
});

test("matches Devanagari Hindi queries", () => {
  const cases = [
    ["मकान मालिक डिपॉजिट वापस नहीं दे रहा", "tenant-deposit"],
    ["यूपीआई से पैसे कट गए", "cyber-upi"],
    ["बिना नोटिस नौकरी से निकाल दिया", "work-termination"],
    ["दहेज की मांग", "family-dowry"],
    ["घरेलू हिंसा", "family-dv"],
    ["बाल विवाह हो रहा है", "family-childmarriage"],
    ["बच्चे से काम करवा रहे हैं", "child-rights"],
    ["राशन नहीं मिल रहा", "welfare-ration"],
    ["वेतन नहीं मिला", "work-salary"],
    ["आरटीआई का जवाब नहीं आया", "rti-delay"],
    ["बुजुर्गों की देखभाल नहीं", "senior-maintenance"],
    ["फ्री वकील", "legal-aid"],
    ["गलत चालान", "traffic-challan"],
    ["पैतृक संपत्ति में बेटी का हिस्सा", "property-inheritance"]
  ];
  for (const [q, expected] of cases) {
    const r = M.match(q);
    assert.ok(r, `no match for: ${q}`);
    assert.equal(r.entry.id, expected, `wrong match for: ${q} (got ${r.entry.id})`);
  }
});

test("tolerates typos and mixed spelling", () => {
  const cases = [
    ["depost wapas nahi mila", "tenant-deposit"],
    ["polce complaint nahi li", "police-refuse"],
    ["sevice not working complaint", "consumer-service"],
    ["child labdour", "child-rights"],
    ["dhej ki demand", "family-dowry"],
    ["aadhar update", "welfare-aadhaar"]
  ];
  for (const [q, expected] of cases) {
    const r = M.match(q);
    assert.ok(r, `no match for: ${q}`);
    assert.equal(r.entry.id, expected, `wrong match for: ${q} (got ${r.entry.id})`);
  }
});

test("returns null for filler / garbage queries", () => {
  for (const q of ["hello how are you", "mera kuch problem hai please help", "good morning", "what is this", "", "   "]) {
    assert.equal(M.match(q), null, `expected null for: ${q}`);
  }
});

test("category filter restricts matching", () => {
  assert.equal(M.match("landlord deposit", { category: "consumer" }), null);
  const r = M.match("landlord deposit", { category: "tenant" });
  assert.ok(r);
  assert.equal(r.entry.cat, "tenant");
});

test("explain returns ranked hits", () => {
  const rows = M.explain("security deposit not returned");
  assert.ok(rows.length > 0);
  assert.equal(rows[0].id, "tenant-deposit");
  assert.ok(rows[0].hits.length > 0);
});

test("findById works for saved cases", () => {
  assert.equal(M.findById("tenant-deposit").id, "tenant-deposit");
  assert.equal(M.findById("does-not-exist"), null);
});
