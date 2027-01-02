# Adhikaar — Offline Upgrade Plan

## 1. Goal

Turn Adhikaar from a single static demo page into a **fully offline, installable, multilingual (English + Hinglish + हिंदी) legal-awareness web app** with:

- A much broader and more accurate knowledge base (Indian law, updated for BNS/BNSS/BSA 2023 and the 2019–2025 reforms).
- A smarter matching engine that understands English, Romanized Hinglish and Devanagari Hindi, tolerates spelling mistakes, and handles word-order/grammar slack.
- Multiple offline document generators, deadline calculator, saved cases, helpline directory and accessibility helpers.
- Zero network dependency: works by double-clicking `index.html` and as an installable PWA when served over HTTP(S) or localhost.

> **Nature of the app:** educational, plain-language guidance with disclaimers. Not a substitute for a lawyer. Every result tells the user to verify current rules, fees and timelines before filing.

## 2. Non-goals

- No backend, accounts, analytics or network calls. Everything runs and stays in the browser.
- No AI/LLM calls. Guidance comes from a curated, auditable static knowledge base.
- Not a filing portal — generated documents are drafts to review, print and submit offline.

## 3. Offline & PWA architecture

- **No external requests**: remove Google Fonts CDN, use an offline system font stack; all assets — including the local GSAP and Three.js bundles — are stored in `vendor/`.
- **Scripts are classic (non-module) IIFEs** so they load over `file://` without CORS errors.
- **PWA layer**: `manifest.webmanifest` (app shortcuts to Library, Documents, Tools and Helplines), `icons/`, and `sw.js` (cache-first, versioned cache `adhikaar-v8`, all six pages precached, navigation fallback that resolves `?guide=` / `?deadline=` style URLs with `ignoreSearch`). The service worker registers only on `http(s)`/`localhost`; `file://` still works fully offline without it.
- **Storage**: `localStorage` with safe try/catch wrappers for saved cases, notes, action checklists and generator drafts, plus local JSON backup/restore. Works on `file://` in modern browsers; degrades gracefully if blocked.
- **Install button** appears only when the browser fires `beforeinstallprompt`.

## 4. File structure

```
index.html              Home: hero, topic grid, problem search + guidance
rights.html             Rights library: searchable/filterable grid + guide detail view
documents.html          Document studio: 11 offline draft templates
tools.html              Deadlines (+ .ics), saved cases, backup, glossary
helplines.html          Helplines, State LSA picker, free legal-aid eligibility check
about.html              Features, how it works, FAQ, privacy & disclaimer
style.css               Full light-theme styling + slide transitions + responsive
manifest.webmanifest    PWA metadata + shortcuts
sw.js                   Service worker (offline cache, adhikaar-v8)
PLAN.md                 This plan
icons/                  icon.svg, icon-192.png, icon-512.png
vendor/
  gsap.min.js           GSAP 3.13.0 (local, offline)
  three.min.js          Three.js r149 UMD (local, offline)
js/
  kb.js                 Knowledge base data + category metadata
  matcher.js            Normalization, Devanagari transliteration, scoring engine
  generators.js         11 document templates (fields + build functions)
  guide-actions.js      Guide → generator / deadline deep-link map
  tools.js              Deadline scenarios, helpline directory, State LSAs, .ics export, legal-aid eligibility
  glossary.js           80 plain-language legal terms with guide links
  statue-data.js        Bundled CC0 classical statue scan geometry (trimmed, base64)
  hero.js               GSAP page motion + Three.js classical Lady Justice statue (with fallback)
  app.js                UI state, rendering, storage, library, transitions, mobile nav, PWA, speech
tests/
  matcher.test.mjs      Matcher behaviour and KB integrity tests
  content.test.mjs      KB, generator, tools, glossary, guide-action and eligibility tests
```

## 5. Knowledge base expansion

### 5.1 Data model (per entry)

| Field | Purpose |
|---|---|
| `id` | Stable slug (used for saved history) |
| `cat` | Category key |
| `title` | Plain-language issue name |
| `law` | Primary statute / provision reference |
| `keywords` | English, Hinglish and Devanagari trigger phrases (natural sentences + short terms) |
| `facts` | "What this means" — accurate plain-language explanation |
| `steps` | "What you can do now" — ordered, practical actions |
| `docs` | Evidence/documents to preserve |
| `help` | Where to complain / who can help (authority, portal, helpline) |

### 5.2 Categories and coverage (target ~60 entries)

1. **Rent & Landlord** — deposit refund, illegal eviction/no notice, repairs & habitability, unfair rent hike/agreement clauses.
2. **Consumer** — defective product/refund/e-commerce, overcharging/misleading ads/dark patterns, service deficiency, food safety/adulteration.
3. **RTI & Govt Information** — filing RTI, no reply/deemed refusal, rejection & first/second appeal, fee/exemptions/third-party info.
4. **Workplace** — unpaid wages (Code on Wages 2019), wrongful termination (Industrial Relations Code 2020), POSH harassment, PF/ESI not deposited, gratuity (Code on Social Security 2020), maternity benefits.
5. **Police & FIR** — filing FIR/Zero FIR/e-FIR, police refusing FIR, police misconduct/custody, arrest rights, missing person/child.
6. **Property & Land** — encroachment/illegal possession, builder delay/RERA, registration/mutation/fraud, inheritance & daughter's share.
7. **Family & Safety** — domestic violence (PWDVA 2005), dowry demand/cruelty, maintenance (BNSS 144), divorce & custody, child/forced marriage, sexual assault & POCSO.
8. **Cyber & Online** — UPI/OTP/online fraud, hacking/identity theft, cyberbullying/NCII/stalking, sextortion, data privacy (DPDP Act 2023 + Rules 2025).
9. **Money, Bank & Insurance** — cheque bounce (NI Act 138), unauthorised debit/failed transaction & RBI Ombudsman, loan-recovery harassment, insurance claim rejection.
10. **Health** — medical negligence, emergency treatment refusal/overcharging, mental health rights (MHCA 2017).
11. **Education** — RTE 2009 admissions/fees, school fee hike/withholding certificates, ragging.
12. **Welfare & Documents** — ration card/PDS (NFSA 2013), Aadhaar correction/denial, pension/scholarship DBT, caste/income/domicile certificates, MGNREGA wages, CPGRAMS public grievance.
13. **Senior, Child & Disability** — senior-citizen maintenance (2007 Act), disability rights (RPwD 2016), child labour & child protection.
14. **Transport & Traffic** — wrong traffic challan/documents, road accident compensation/MV Act.
15. **Legal Aid & Courts** — free legal aid (NALSA/DLSA), legal notice/limitation & filing basics.

### 5.3 Accuracy rules

- Prefer current statutes (BNS/BNSS/BSA 2023, labour codes effective 21 Nov 2025, DPDP Rules 2025 phased) and mention older names in parentheses where helpful.
- Avoid over-specific numbers when states vary; say "varies by state / verify".
- Never promise outcomes; include the disclaimer in results, documents and footer.
- Every entry ends up in `tests` validating required fields and that obvious sample queries hit the right topic.

## 6. Matching engine (`js/matcher.js`)

Pipeline (identical for query and KB text):

1. **Devanagari → Latin transliteration** (vowels, matras, consonants, virama, anusvara, nukta letters, digits).
2. **Token normalization**: lowercase, strip punctuation, map `z→j, q→k, w→v, x→ks`, collapse repeated letters (`aa→a`, `chh→ch`), then variant dictionary (`nhi→nahi`, `rha→raha`, `paise/pese→paisa`, `kr→kar`, `kyun→kyu`, etc.).
3. **Scoring** against each KB entry (optionally filtered by category):
   - Multi-word keyword phrase found contiguously in the query → strong bonus (weighted by IDF of its content words).
   - Exact content-token match → `idf × 1.5`.
   - Fuzzy match via consonant skeleton (same first letter, length close) → `idf × 0.5` (handles `police/pulis`, transliteration drift, typos).
   - Stopwords (English + Hinglish filler words) ignored for token scoring but kept for phrase matching.
4. **Threshold + confidence**: no match below minimum score; otherwise return best entry + runner-up + label (`Strong` / `Good` / `Possible` match).
5. Category chip filters the search; if nothing matches within the active category, offer "Search all topics".

## 7. New features

### 7.1 Document generators (11 templates)

Tabs with dynamic forms, live draft preview, validation, copy, download `.txt`, print, listen, fill example, clear, `?gen=` deep links and auto-saved drafts per template:

1. RTI Application — Sec 6(1) RTI Act 2005 (multi-question, fee/BPL options).
2. RTI First Appeal — Sec 19(1) (no reply / rejection / partial info).
3. Consumer Complaint — Sec 35 CPA 2019 (opposite party, facts, relief).
4. Police Complaint / FIR Request — BNSS 2023 (offence type, incident details).
5. Rent Deposit Refund Demand Notice — Model Tenancy Act / state rent law.
6. Complaint to Labour Commissioner — unpaid wages / termination.
7. Cheque Bounce / Dishonour Notice — Sec 138 NI Act 1881.
8. Cyber Crime Complaint — National Cyber Crime Reporting Portal / Sec 66C–66D IT Act.
9. POSH Complaint — Sexual Harassment of Women at Workplace Act 2013 (Internal/Local Committee).
10. Insurance Claim / Ombudsman Complaint — policy rejection / delay.
11. Legal Aid Application — Sec 12 Legal Services Authorities Act 1987 to DLSA.

### 7.2 Tools

- **Deadline calculator** (date input → computed dates + days remaining/overdue):
  - RTI reply + first-appeal window
  - RTI first appeal → response + second appeal window
  - Consumer complaint (2 years)
  - Cheque bounce 30 + 15 + 30 days
  - POSH complaint (3 + 3 months extension)
  - Insurance Ombudsman (1 year from rejection)
- **Calendar export**: every deadline calculation can be downloaded as an `.ics` file with reminders three days before each date.
- **Saved cases, checklists & backup**: save guidance results, tick off action steps, add notes, reopen cases in the library, and export/restore everything as a local JSON backup. Nothing leaves the device.
- **Glossary**: 80 plain-language legal terms with links to the related guide.
- **Rights library**: search and category filters across all 61 guides, dedicated guide pages with previous/next navigation and deep links (`rights.html?guide=<id>`).
- **Helplines & legal aid**: searchable directory of trusted national numbers/portals with `tel:` links (28 entries), NALSA/DLSA explainer, State/UT Legal Services Authority picker (35 States/UTs), Tele-Law 14454 and NALSA LSMS links, plus a self-declared Section 12 eligibility checker that routes users to 15100, LSMS, Tele-Law or a legal-aid draft.
- **FAQ & About**: explains what the app is, how matching works, privacy, installability and limitations.
- **Deep links**: guide results link to the relevant document generator or deadline calculator, and generators/deadlines can be opened directly via `?gen=` / `?deadline=`.
- **Accessibility & convenience**: light theme only (no theme toggle), text-to-speech "Listen" (Web Speech API), voice input for the search box (SpeechRecognition when supported), copy/share/download/print, keyboard shortcuts (Ctrl/⌘+Enter), toasts, skip link, focus styles, reduced-motion support.
- **Hero motion**: `js/hero.js` assembles a realistic classical Lady Justice from the CC0 "Greek Goddess Marble Statue" scan (`js/statue-data.js`, trimmed to drop its original square base), a code-built bronze sword and balance scales, and an octagonal stone pedestal. Local studio lighting, a generated PMREM environment and self-shadowing give it a carved-marble look. GSAP drives the entry, statue sway, scale-beam tilt, drifting dust and pointer parallax. Falls back to a static `.statue-fallback` when WebGL/Three.js/scan data is unavailable; reduced-motion users get a static statue and no entrance animations.
- **GitHub link**: "Star on GitHub" button in the header, mobile menu and footer pointing to `https://github.com/faizanusmani20/Aapka-Adhikaar`.

## 8. UI/UX changes

- Same brand identity (green/amber, Manrope-like headings via system stack) with a clean, light-only theme; the site is split into six true pages (`index.html`, `rights.html`, `documents.html`, `tools.html`, `helplines.html`, `about.html`) with shared header/footer, active-page highlighting, Previous/Next pager cards and slide/fade page transitions (skipped for reduced motion, modified clicks, external links and hash-only links).
- Navigation: Rights library · Documents · Tools · Helplines · About plus Install (when available), Star on GitHub and "Get help" (links to the home search box).
- Mobile navigation: hamburger menu under 900px with dropdown links, GitHub star link and CTA; closes on link click, Escape, outside click or resize to desktop.
- Home hero: GSAP-animated headline/copy/CTA and a realistic Three.js marble Lady Justice statue (sword, bronze scales, stone pedestal) with floating info cards and "Lady Justice — the law is blind" caption; other pages skip Three.js and show a compact page header.
- Topic grid links to the Rights library by category; category chips on the home search filter matching in place (single source of truth from KB metadata).
- Result card adds "Documents to keep", "Where to go / help", match confidence, related topics, "Take it further" cards (generator / deadline / library), and actions (Copy, Save, Share, Listen, Download .txt, checkbox checklist with progress).
- Library cards show category, law, a short snippet and checklist progress; guide detail pages have Previous/Next guide navigation and real links; searching supports multiple words across title, law, category, facts, steps and documents.
- Compact, scannable layout: horizontal icon+text topic cards, dense multi-column helpline cards, pill-style hero proof points, section accent bars, a filled topbar CTA and a service-worker update auto-reload so new styles appear without manual cache clearing.
- Mobile-first responsive polish: horizontally scrollable chip/doc tab rows, touch-friendly controls, 16px inputs (no iOS zoom), stacked tool/card layouts, no horizontal page overflow at 320–1440px.

## 9. Testing & verification

- `node --test tests/matcher.test.mjs tests/content.test.mjs`:
  - KB integrity (unique ids, valid categories, non-empty fields, Devanagari + Hinglish keywords present).
  - English, Hinglish, Devanagari and typo queries resolve to expected entries; stopword-only/garbage queries return no match; category filtering works.
  - Generator, glossary, guide-action target, helpline, deadline `.ics` and Section 12 legal-aid eligibility checks.
- Syntax check every JS file with `node --check`.
- Headless Chrome smoke checks: light-only theme, GitHub star links, local GSAP/Three.js load + Lady Justice hero (or WebGL fallback), mobile menu behaviour, no external requests, all six pages and deep links (`?guide=`, `?gen=`, `?deadline=`), slide transitions, PWA/service-worker offline navigation (including query URLs), and no horizontal overflow at 320–1440px.
- Manual smoke checks via a local static server (PWA/service worker) and direct `file://` open.

## 10. Rollout order

1. `plan.md`
2. `js/kb.js` (knowledge base + categories)
3. `js/matcher.js` + tests and tuning
4. `js/generators.js`, `js/tools.js`
5. `index.html`, `style.css`, `js/app.js`, `vendor/`, `js/statue-data.js`, `js/hero.js`
6. PWA files (`manifest.webmanifest`, `sw.js`, icons)
7. Run tests, syntax checks, fix issues, summarize usage.

## 11. Known limits (to state in UI)

- Laws, fee amounts, helpline numbers and portal names change; app content is educational and needs periodic review.
- Speech recognition/voice support depends on browser and may require internet despite the rest of the app being offline.
- localStorage data is per-browser/device and can be cleared by the user; the backup export is the only way to move it between browsers.
- The legal-aid eligibility checker uses self-declared Section 12 categories and does not verify documents or hard-code State/UT income limits; only the DLSA can confirm eligibility.
- Generated drafts, deadlines and guidance are educational starting points and must be reviewed against current rules, formats, fees and facts before filing.
