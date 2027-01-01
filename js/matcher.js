/* Adhikaar matching engine: English + Hinglish + Devanagari Hindi, typo tolerant. */
(function (root) {
  "use strict";

  const CONS = {
    "क": "k", "ख": "kh", "ग": "g", "घ": "gh", "ङ": "ng",
    "च": "ch", "छ": "chh", "ज": "j", "झ": "jh", "ञ": "ny",
    "ट": "t", "ठ": "th", "ड": "d", "ढ": "dh", "ण": "n",
    "त": "t", "थ": "th", "द": "d", "ध": "dh", "न": "n",
    "प": "p", "फ": "ph", "ब": "b", "भ": "bh", "म": "m",
    "य": "y", "र": "r", "ल": "l", "व": "v", "श": "sh", "ष": "sh",
    "स": "s", "ह": "h", "ळ": "l"
  };
  const NUKTA = { "क": "q", "ख": "kh", "ग": "g", "ज": "z", "ड": "r", "ढ": "rh", "फ": "f", "य": "y" };
  const INDEP = {
    "अ": "a", "आ": "aa", "इ": "i", "ई": "ee", "उ": "u", "ऊ": "oo", "ऋ": "ri",
    "ए": "e", "ऐ": "ai", "ओ": "o", "औ": "au", "ऍ": "e", "ऑ": "o"
  };
  const MATRA = {
    "ा": "aa", "ि": "i", "ी": "ee", "ु": "u", "ू": "oo", "ृ": "ri",
    "े": "e", "ै": "ai", "ो": "o", "ौ": "au", "ॉ": "o", "ॅ": "e"
  };
  const VIRAMA = "\u094D", NUKTA_CHAR = "\u093C", ANUSVARA = "\u0902", CHANDRABINDU = "\u0901", VISARGA = "\u0903";

  function transliterateDevanagari(input) {
    let out = "";
    for (let i = 0; i < input.length; i++) {
      const ch = input[i];
      if (ch >= "०" && ch <= "९") { out += String(ch.charCodeAt(0) - 0x0966); continue; }
      if (ch === NUKTA_CHAR) continue;
      if (input[i + 1] === NUKTA_CHAR && NUKTA[ch]) {
        out += NUKTA[ch];
        i++;
        const nx = input[i + 1];
        if (nx && MATRA[nx]) { out += MATRA[nx]; i++; }
        else if (nx === VIRAMA) { i++; }
        else { out += "a"; }
        continue;
      }
      if (CONS[ch]) {
        out += CONS[ch];
        const nx = input[i + 1];
        if (nx && MATRA[nx]) { out += MATRA[nx]; i++; }
        else if (nx === VIRAMA) { i++; }
        else if (nx === ANUSVARA || nx === CHANDRABINDU || nx === VISARGA) { out += "a"; }
        else { out += "a"; }
        continue;
      }
      if (INDEP[ch]) { out += INDEP[ch]; continue; }
      if (MATRA[ch]) { out += MATRA[ch]; continue; }
      if (ch === ANUSVARA || ch === CHANDRABINDU) { out += "n"; continue; }
      if (ch === VISARGA) { out += "h"; continue; }
      if (ch === VIRAMA) continue;
      out += ch;
    }
    return out;
  }

  const VARIANT = {
    nhi: "nahi", nhii: "nahi", nahin: "nahi", nai: "nahi",
    rha: "raha", rhta: "raha", rhi: "rahi", rhe: "rahe",
    kr: "kar", kro: "karo", kre: "kare",
    paise: "paisa", pese: "paisa", pesa: "paisa", payse: "paisa",
    gya: "gaya", kyun: "kyu",
    tankhwah: "tankha", tankhwa: "tankha", tankhawah: "tankha",
    pani: "pani", panee: "pani"
  };

  const STOP = new Set((
    "a an the is am are was were be been being have has had do does did will would shall should can could may might must " +
    "i me my mine we us our you your yours he she it they them their his her him this that these those and or but if then so " +
    "not no nor of in on at to for from by with about as into over after before under again further once here there when where " +
    "why how what which who whom whose all any both each few more most other some such only own same too very just please help " +
    "need want know tell get got give given make made take taken issue problem query thing things something someone " +
    "mera meri mere mujhe mujhko main mai hum ham hamara hamari hamare apna apni apne kya kyu kaise kese kaun kab kaha kahan " +
    "hai hain ho hu hun hota hoti hote raha rahi rahe gaya gayi gaye diya di liya li kar karo karna karta karti karte kiya kiye " +
    "ke ki ka ko se me mein par pe aur ya toh to bhi ek yeh ye wo voh is us uski uska unka unki unke kuch koi batao bataiye madad " +
    "chahiye chahiya chaiye milta milti milte mila mili mile hua hui hue huaa wala wali wale vala vali vale saath liye tarah jaise " +
    "na nahi ab jab tab agar bas sirf bahut zyada thoda karwa karwana hoga hogi honge tha thi the aata aati aate aaya aayi aaye " +
    "dena deta deti dete dunga mat bhai ji sir madam hello hi hey thanks thank kripya din days day time baad hamesha kabhi " +
    "someone anybody everybody something anything everything kisi kis kisiko laga lagi lage samajh samaj"
  ).split(/\s+/).filter(Boolean).map(normalizeToken));

  function normalizeToken(raw) {
    let t = String(raw).toLowerCase().replace(/[^a-z0-9]/g, "");
    if (!t) return "";
    t = t.replace(/z/g, "j").replace(/q/g, "k").replace(/w/g, "v").replace(/x/g, "ks");
    t = t.replace(/([a-z])\1+/g, "$1");
    if (VARIANT[t]) t = VARIANT[t];
    return t;
  }

  function skeleton(token) {
    return token.replace(/[aeiou]/g, "");
  }

  function tokenize(input) {
    const latin = transliterateDevanagari(String(input || "")).toLowerCase();
    return latin.split(/[^a-z0-9]+/).map(normalizeToken).filter(Boolean);
  }

  function normalize(input) {
    return tokenize(input).join(" ");
  }

  const indexCache = new WeakMap();

  function buildIndex(kb) {
    if (indexCache.has(kb)) return indexCache.get(kb);
    const docs = [];
    const df = new Map();
    kb.forEach((entry, idx) => {
      const phraseTokens = [];
      const tokenSet = new Set();
      const addText = (text) => {
        const toks = tokenize(text);
        toks.forEach(t => tokenSet.add(t));
      };
      (entry.keywords || []).forEach(k => {
        addText(k);
        const toks = tokenize(k);
        if (toks.length >= 2) phraseTokens.push(toks);
      });
      addText(entry.title || "");
      (entry.examples || []).forEach(addText);
      tokenSet.forEach(t => df.set(t, (df.get(t) || 0) + 1));
      const skelMap = new Map();
      tokenSet.forEach(t => {
        if (t.length < 3) return;
        const sk = skeleton(t);
        if (sk.length < 2) return;
        if (!skelMap.has(sk)) skelMap.set(sk, []);
        skelMap.get(sk).push(t);
      });
      docs.push({ entry, idx, tokenSet, phraseTokens, skelMap, tokenList: Array.from(tokenSet) });
    });
    const index = { kb, docs, df, N: kb.length };
    indexCache.set(kb, index);
    return index;
  }

  function idf(index, token) {
    const df = index.df.get(token) || 0;
    return Math.log(1 + index.N / (1 + df));
  }

  function withinOneEdit(a, b) {
    if (a === b) return true;
    const la = a.length, lb = b.length;
    if (Math.abs(la - lb) > 1) return false;
    if (la === lb) {
      let diff = 0;
      for (let i = 0; i < la; i++) {
        if (a[i] !== b[i]) { diff++; if (diff > 1) return false; }
      }
      return true;
    }
    const short = la < lb ? a : b;
    const long = la < lb ? b : a;
    let i = 0, j = 0, skipped = false;
    while (i < short.length && j < long.length) {
      if (short[i] === long[j]) { i++; j++; continue; }
      if (skipped) return false;
      skipped = true;
      j++;
    }
    return true;
  }

  function tokensSimilar(a, b) {
    if (a === b) return true;
    if (a.length < 5 || b.length < 5) return false;
    if (a[0] !== b[0]) return false;
    if (Math.abs(a.length - b.length) > 2) return false;
    const sa = skeleton(a), sb = skeleton(b);
    if (sa.length < 3 || sb.length < 3) return false;
    return sa === sb || withinOneEdit(sa, sb);
  }

  function containsPhrase(qTokens, phrase) {
    if (phrase.length > qTokens.length) return false;
    outer: for (let i = 0; i <= qTokens.length - phrase.length; i++) {
      for (let j = 0; j < phrase.length; j++) {
        if (!tokensSimilar(qTokens[i + j], phrase[j])) continue outer;
      }
      return true;
    }
    return false;
  }

  const MIN_SCORE = 2.5;

  function labelFor(score) {
    if (score >= 12) return "Strong match";
    if (score >= 6) return "Good match";
    return "Possible match";
  }

  function prepareQuery(query) {
    const qTokens = tokenize(query);
    const contentTokens = [];
    const seen = new Set();
    qTokens.forEach(t => {
      if (t.length < 2 || STOP.has(t) || seen.has(t)) return;
      seen.add(t);
      contentTokens.push(t);
    });
    return { qTokens, contentTokens };
  }

  function scoreDoc(index, doc, qTokens, contentTokens) {
    let score = 0;
    const hits = [];

    // Exact and fuzzy token scoring
    for (const qt of contentTokens) {
      if (doc.tokenSet.has(qt)) {
        score += idf(index, qt) * 1.5;
        hits.push("=" + qt);
      } else if (qt.length >= 3) {
        const sk = skeleton(qt);
        if (sk.length >= 2) {
          let fuzzyHit = false;
          const cands = doc.skelMap.get(sk);
          if (cands && cands.some(ct => ct[0] === qt[0] && Math.abs(ct.length - qt.length) <= 2)) {
            fuzzyHit = true;
          } else {
            for (const [csk, ctoks] of doc.skelMap) {
              if (csk[0] !== sk[0] || Math.abs(csk.length - sk.length) > 1) continue;
              if (withinOneEdit(csk, sk) && ctoks.some(ct => ct[0] === qt[0] && Math.abs(ct.length - qt.length) <= 2)) {
                fuzzyHit = true;
                break;
              }
            }
          }
          if (fuzzyHit) {
            score += idf(index, qt) * 0.5;
            hits.push("~" + qt);
          }
        }
      }
    }

    // Phrase bonus for contiguous keyword matches
    for (const phrase of doc.phraseTokens) {
      if (!phrase.some(t => !STOP.has(t))) continue;
      if (containsPhrase(qTokens, phrase)) {
        let w = 2.0 + 0.6 * (phrase.length - 1);
        phrase.forEach(t => { if (!STOP.has(t)) w += 0.8 * idf(index, t); });
        score += w;
        hits.push('"' + phrase.join(" ") + '"');
      }
    }
    return { score, hits };
  }

  function match(query, options) {
    const opts = options || {};
    const kb = opts.kb || root.ADHIKAAR_KB || [];
    const category = opts.category || "all";
    const index = buildIndex(kb);
    const { qTokens, contentTokens } = prepareQuery(query);
    if (!qTokens.length || !contentTokens.length) return null;

    let best = null;
    let runnerUp = null;
    for (const doc of index.docs) {
      if (category !== "all" && doc.entry.cat !== category) continue;
      const { score } = scoreDoc(index, doc, qTokens, contentTokens);
      if (score <= 0) continue;
      if (!best || score > best.score) {
        runnerUp = best;
        best = { entry: doc.entry, score };
      } else if (!runnerUp || score > runnerUp.score) {
        runnerUp = { entry: doc.entry, score };
      }
    }

    if (!best || best.score < MIN_SCORE) return null;
    return {
      entry: best.entry,
      score: Math.round(best.score * 100) / 100,
      confidence: labelFor(best.score),
      runnerUp: runnerUp && runnerUp.score >= MIN_SCORE ? runnerUp.entry : null,
      runnerUpScore: runnerUp ? Math.round(runnerUp.score * 100) / 100 : 0
    };
  }

  function explain(query, options) {
    const opts = options || {};
    const kb = opts.kb || root.ADHIKAAR_KB || [];
    const index = buildIndex(kb);
    const { qTokens, contentTokens } = prepareQuery(query);
    const rows = [];
    for (const doc of index.docs) {
      const { score, hits } = scoreDoc(index, doc, qTokens, contentTokens);
      if (score > 0) rows.push({ id: doc.entry.id, score: Math.round(score * 100) / 100, hits });
    }
    rows.sort((a, b) => b.score - a.score);
    return rows;
  }

  function findById(id, kb) {
    const list = kb || root.ADHIKAAR_KB || [];
    return list.find(e => e.id === id) || null;
  }

  function search(query, category) {
    return match(query, { category: category || "all" });
  }

  root.AdhikaarMatcher = {
    transliterateDevanagari,
    normalize,
    tokenize,
    normalizeToken,
    skeleton,
    buildIndex,
    match,
    explain,
    search,
    findById,
    MIN_SCORE
  };
})(typeof window !== "undefined" ? window : globalThis);
