/* Adhikaar app logic — offline-first, storage-safe, no dependencies. */
(function () {
  "use strict";

  const KB = window.ADHIKAAR_KB || [];
  const CATS = window.ADHIKAAR_CATEGORIES || {};
  const M = window.AdhikaarMatcher;
  const GENERATORS = window.AdhikaarGenerators || [];
  const TOOLS = window.AdhikaarTools || { DEADLINES: [], HELPLINE_GROUPS: [], STATE_LSAS: [] };
  const STATE_LSAS = TOOLS.STATE_LSAS || [];
  const GLOSSARY = window.AdhikaarGlossary || [];
  const GUIDE_ACTIONS = window.AdhikaarGuideActions || {};
  const G = window.gsap || null;

  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));
  const on = (el, evt, handler, opts) => { if (el) el.addEventListener(evt, handler, opts); };
  const prefersReducedMotion = () => !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  const store = {
    get(key, fallback) {
      try {
        const raw = localStorage.getItem(key);
        return raw == null ? fallback : JSON.parse(raw);
      } catch (e) { return fallback; }
    },
    set(key, value) {
      try { localStorage.setItem(key, JSON.stringify(value)); return true; } catch (e) { return false; }
    },
    remove(key) { try { localStorage.removeItem(key); } catch (e) {} }
  };

  function escapeHTML(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, ch => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
    }[ch]));
  }

  function categoryLabel(cat) {
    return (CATS[cat] && CATS[cat].label) || cat || "General";
  }

  function toast(message) {
    const el = $("#toast");
    if (!el) return;
    el.textContent = message;
    el.classList.add("show");
    clearTimeout(window.__toastTimer);
    window.__toastTimer = setTimeout(() => el.classList.remove("show"), 2400);
  }

  function localISODate(d) {
    const date = d || new Date();
    return date.getFullYear() + "-" + String(date.getMonth() + 1).padStart(2, "0") + "-" + String(date.getDate()).padStart(2, "0");
  }

  function getParams() {
    try { return new URLSearchParams(location.search || ""); }
    catch (e) { return new URLSearchParams(""); }
  }

  function getParam(name) {
    return getParams().get(name) || "";
  }

  /* Slide-out navigation between the static pages, with a safe fallback. */
  let leaveFallback = null;
  function navigateTo(url) {
    const main = document.querySelector("main");
    if (!main || prefersReducedMotion()) {
      window.location.href = url;
      return;
    }
    if (main.classList.contains("page-leaving")) return;
    main.classList.add("page-leaving");
    clearTimeout(leaveFallback);
    leaveFallback = setTimeout(() => main.classList.remove("page-leaving"), 1600);
    setTimeout(() => { window.location.href = url; }, 170);
  }

  function downloadFile(filename, content, mime) {
    const blob = new Blob([content], { type: mime || "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function downloadText(filename, text) {
    downloadFile(filename, text, "text/plain;charset=utf-8");
  }

  async function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
    try {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand("copy");
      ta.remove();
      return ok;
    } catch (e) { return false; }
  }

  /* ───── Speech synthesis (Listen) ───── */
  const canSpeak = "speechSynthesis" in window;
  let speakingBtn = null;
  let speakingDefaultLabel = "";

  function resetSpeakButton() {
    if (speakingBtn) {
      speakingBtn.textContent = speakingDefaultLabel || "Listen";
      speakingBtn.classList.remove("is-saved");
    }
    speakingBtn = null;
    speakingDefaultLabel = "";
  }

  function stopSpeaking() {
    if (canSpeak) {
      try { window.speechSynthesis.cancel(); } catch (e) {}
    }
    resetSpeakButton();
  }

  function toggleSpeak(text, btn) {
    if (!canSpeak) { toast("Listen is not supported in this browser"); return; }
    if (speakingBtn === btn) { stopSpeaking(); return; }
    const synth = window.speechSynthesis;
    stopSpeaking();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = /[\u0900-\u097F]/.test(text) ? "hi-IN" : "en-IN";
    utter.rate = 0.98;
    speakingBtn = btn;
    speakingDefaultLabel = btn.textContent;
    btn.textContent = "⏹ Stop";
    utter.onend = resetSpeakButton;
    utter.onerror = resetSpeakButton;
    try { synth.speak(utter); } catch (e) { resetSpeakButton(); toast("Listen is not supported here"); }
  }

  /* ───── Categories & topic grid ───── */
  const categoryRow = $("#categoryRow");
  const topicGrid = $("#topicGrid");
  const queryInput = $("#queryInput");
  const submitBtn = $("#submitBtn");
  const caseFile = $("#caseFile");
  const resultSection = $("#resultSection");
  const resultMeta = $("#resultMeta");
  const charCount = $("#charCount");
  const searchHint = $("#searchHint");
  let activeCat = "all";

  function renderCategories() {
    const cats = Object.keys(CATS);
    if (categoryRow) {
      categoryRow.innerHTML = `<button class="chip active" type="button" data-cat="all">All</button>` +
        cats.map(cat => `<button class="chip" type="button" data-cat="${escapeHTML(cat)}">${escapeHTML(CATS[cat].label)}</button>`).join("");
    }
    if (topicGrid) {
      topicGrid.innerHTML = cats.map(cat => (
        `<a class="topic-card" href="rights.html?cat=${encodeURIComponent(cat)}" data-cat="${escapeHTML(cat)}">` +
        `<span class="topic-icon" aria-hidden="true">${escapeHTML(CATS[cat].icon)}</span>` +
        `<strong>${escapeHTML(CATS[cat].label)}</strong><small>${escapeHTML(CATS[cat].blurb)}</small></a>`
      )).join("");
    }
  }

  function setCategory(cat) {
    activeCat = CATS[cat] ? cat : "all";
    if (categoryRow) $$(".chip", categoryRow).forEach(c => c.classList.toggle("active", c.dataset.cat === activeCat));
    if (topicGrid) $$(".topic-card", topicGrid).forEach(c => c.classList.toggle("active", c.dataset.cat === activeCat));
    const label = $("#activeTopic");
    if (label) label.textContent = activeCat === "all" ? "All topics" : CATS[activeCat].label;
  }

  on(categoryRow, "click", e => {
    const chip = e.target.closest(".chip");
    if (!chip) return;
    setCategory(chip.dataset.cat);
    if (queryInput && caseFile && queryInput.value.trim() && caseFile.querySelector(".result-card-inner, .no-match")) submitQuery();
  });

  /* ───── Guidance rendering ───── */
  function renderEmpty(message) {
    if (!caseFile || !resultMeta) return;
    caseFile.innerHTML = `
      <div class="result-empty">
        <div class="empty-icon">✦</div>
        <h3>Start with your situation</h3>
        <p>${escapeHTML(message || "Your guidance will appear here.")}</p>
        <div class="empty-tip"><span>Tip</span> You don't need legal words. Just explain what happened — English, Hinglish or हिंदी.</div>
      </div>`;
    resultMeta.textContent = "Waiting for your question";
  }

  function guidanceTextFor(entry) {
    return [
      entry.title,
      entry.law,
      "",
      "What this means:",
      ...entry.facts.map(f => "• " + f),
      "",
      "What you can do now:",
      ...entry.steps.map((s, i) => `${i + 1}. ${s}`),
      "",
      "Documents to keep:",
      ...entry.docs.map(d => "• " + d),
      "",
      "Where to go / who can help:",
      entry.help,
      "",
      "Adhikaar guidance — educational information only, not legal advice. Verify current rules, fees and timelines before filing."
    ].join("\n");
  }

  function confidenceTone(label) {
    if (label === "Strong match") return "strong";
    if (label === "Good match" || label === "Saved case") return "good";
    return "possible";
  }

  function animateResultIn(container) {
    if (!container) return;
    if (G && !prefersReducedMotion()) {
      G.fromTo(container.children,
        { opacity: 0, y: 14 },
        { opacity: 1, y: 0, duration: 0.42, ease: "power2.out", clearProps: "opacity,transform" }
      );
      return;
    }
    container.classList.remove("result-visible");
    void container.offsetWidth;
    container.classList.add("result-visible");
  }

  /* ───── Action checklist (saved per topic) ───── */
  const CHECKLIST_KEY = "adhikaar:checklist";

  function getChecklists() {
    const c = store.get(CHECKLIST_KEY, {});
    return c && typeof c === "object" && !Array.isArray(c) ? c : {};
  }
  function getChecklist(entryId) {
    const arr = getChecklists()[entryId];
    return Array.isArray(arr) ? arr : [];
  }
  function saveChecklist(entryId, done) {
    const all = getChecklists();
    all[entryId] = done;
    store.set(CHECKLIST_KEY, all);
  }

  function stepsProgressHTML(entry, done) {
    const count = entry.steps.reduce((n, _, i) => n + (done[i] ? 1 : 0), 0);
    const pct = entry.steps.length ? Math.round((count / entry.steps.length) * 100) : 0;
    return {
      count,
      bar: `<div class="steps-progress">
        <span id="stepsProgressText">${count} of ${entry.steps.length} steps done</span>
        <div class="steps-bar" aria-hidden="true"><span id="stepsBarFill" style="width:${pct}%"></span></div>
        <button class="steps-reset" id="stepsReset" type="button">Reset</button>
      </div>`
    };
  }

  function updateStepsProgress(entry, container) {
    const root = container || document;
    const done = getChecklist(entry.id);
    const count = entry.steps.reduce((n, _, i) => n + (done[i] ? 1 : 0), 0);
    const text = $("#stepsProgressText", root);
    if (text) text.textContent = `${count} of ${entry.steps.length} steps done`;
    const fill = $("#stepsBarFill", root);
    if (fill) fill.style.width = (entry.steps.length ? Math.round((count / entry.steps.length) * 100) : 0) + "%";
  }

  function newCaseId() {
    return "AK-" + Math.floor(1000 + Math.random() * 9000);
  }

  function guidanceActionLinksHTML(entry, opts) {
    const action = GUIDE_ACTIONS[entry.id] || {};
    const links = [];
    if (action.generator) {
      const gen = (GENERATORS || []).find(g => g.id === action.generator);
      if (gen) {
        links.push(`<a class="next-action next-primary" href="documents.html?gen=${encodeURIComponent(gen.id)}">
          <span class="next-kicker">Create a draft</span><strong>${escapeHTML(gen.label)} <span aria-hidden="true">→</span></strong></a>`);
      }
    }
    if (action.deadline) {
      const sc = (TOOLS.DEADLINES || []).find(d => d.id === action.deadline);
      if (sc) {
        links.push(`<a class="next-action" href="tools.html?deadline=${encodeURIComponent(sc.id)}">
          <span class="next-kicker">Check your timeline</span><strong>${escapeHTML(String(sc.label).split(/[—–]/)[0].trim())} <span aria-hidden="true">→</span></strong></a>`);
      }
    }
    if (!opts.library) {
      links.push(`<a class="next-action" href="rights.html?guide=${encodeURIComponent(entry.id)}">
        <span class="next-kicker">Rights library</span><strong>Open this guide <span aria-hidden="true">→</span></strong></a>`);
    }
    if (!links.length) return "";
    return `<section class="next-steps" aria-label="Useful next steps">
      <div class="block-title"><span>→</span> Take it further</div>
      <div class="next-grid">${links.join("")}</div>
    </section>`;
  }

  function guideCardHTML(entry, opts) {
    const done = getChecklist(entry.id);
    const progress = stepsProgressHTML(entry, done);
    const confidence = opts.confidence || "Good match";
    const saved = getHistory().some(item => item.entryId === entry.id);
    const related = !opts.library && opts.runnerUp && opts.runnerUp.id !== entry.id
      ? `<div class="related-row"><span>Related topic:</span><button class="related-btn" type="button" data-id="${escapeHTML(opts.runnerUp.id)}">${escapeHTML(opts.runnerUp.title)}</button></div>`
      : "";
    let libraryBar = "";
    let libraryNav = "";
    if (opts.library) {
      libraryBar = `<div class="library-guide-bar">
        <a class="section-link" href="rights.html"><span aria-hidden="true">←</span> All guides</a>
        <span class="panel-label">Rights library</span>
      </div>`;
      const idx = KB.findIndex(e => e.id === entry.id);
      const prev = idx > 0 ? KB[idx - 1] : null;
      const next = idx >= 0 && idx < KB.length - 1 ? KB[idx + 1] : null;
      libraryNav = `<nav class="library-guide-nav" aria-label="More guides">
        ${prev ? `<a class="guide-step prev" href="rights.html?guide=${encodeURIComponent(prev.id)}"><small><span aria-hidden="true">←</span> Previous guide</small><strong>${escapeHTML(prev.title)}</strong></a>` : `<span></span>`}
        ${next ? `<a class="guide-step next" href="rights.html?guide=${encodeURIComponent(next.id)}"><small>Next guide <span aria-hidden="true">→</span></small><strong>${escapeHTML(next.title)}</strong></a>` : ""}
      </nav>`;
    }
    return `${libraryBar}
      <article class="result-card-inner">
        <header class="result-header">
          <div>
            <span class="result-kicker">${escapeHTML(categoryLabel(entry.cat))}</span>
            <div class="case-id">${opts.library ? "Plain-language guide" : `CASE ${escapeHTML(opts.caseId || newCaseId())}`}</div>
          </div>
          <span class="confidence ${opts.library ? "good" : confidenceTone(confidence)}"><span class="confidence-dot"></span>${escapeHTML(opts.library ? "Library guide" : confidence)}</span>
        </header>

        <div class="result-main">
          <div class="result-title-row">
            <div class="law-icon" aria-hidden="true">⚖</div>
            <div>
              <h2>${escapeHTML(entry.title)}</h2>
              <p class="law-ref">${escapeHTML(entry.law)}</p>
            </div>
          </div>

          <section class="guidance-block">
            <div class="block-title"><span>01</span> What this means</div>
            <ul class="guidance-list">${entry.facts.map(f => `<li>${escapeHTML(f)}</li>`).join("")}</ul>
          </section>

          <section class="guidance-block">
            <div class="block-title"><span>02</span> What you can do now</div>
            ${progress.bar}
            <ol class="steps-list">${entry.steps.map((s, i) => (
              `<li class="step-item${done[i] ? " done" : ""}">
                <label class="step-row">
                  <input class="step-toggle" type="checkbox" data-step="${i}"${done[i] ? " checked" : ""} aria-label="Mark step ${i + 1} done">
                  <span class="step-number">${i + 1}</span>
                  <span class="step-text">${escapeHTML(s)}</span>
                </label>
              </li>`
            )).join("")}</ol>
          </section>

          <section class="guidance-block">
            <div class="block-title"><span>03</span> Documents to keep</div>
            <ul class="docs-list">${entry.docs.map(d => `<li>${escapeHTML(d)}</li>`).join("")}</ul>
          </section>

          <div class="help-box">
            <strong>Where to go / who can help</strong>
            <p>${escapeHTML(entry.help)}</p>
          </div>

          ${guidanceActionLinksHTML(entry, opts)}

          <div class="result-actions">
            <button class="secondary-btn" id="copyGuidance" type="button">Copy guidance</button>
            <button class="secondary-btn${saved ? " is-saved" : ""}" id="saveGuidance" type="button"${saved ? " disabled" : ""}>${saved ? "Saved ✓" : "Save case"}</button>
            <button class="secondary-btn" id="shareGuidance" type="button">Share</button>
            <button class="secondary-btn" id="downloadGuidance" type="button">Download .txt</button>
            <button class="secondary-btn" id="listenGuidance" type="button">Listen</button>
          </div>

          ${related}

          <div class="result-note">
            <strong>Important:</strong> This is plain-language educational guidance from Adhikaar's offline knowledge base, not professional legal advice. Rules, fees, timelines and helpline numbers can vary by state and change over time. Verify current rules before acting.
          </div>
        </div>
      </article>
      ${libraryNav}`;
  }

  function renderGuideCard(container, entry, opts) {
    if (!container || !entry) return;
    const options = opts || {};
    container._guideEntry = entry;
    container.innerHTML = guideCardHTML(entry, Object.assign({}, options, { caseId: options.caseId || newCaseId() }));
    const guidanceText = guidanceTextFor(entry);

    const copyBtn = $("#copyGuidance", container);
    on(copyBtn, "click", async () => {
      const ok = await copyText(guidanceText);
      toast(ok ? "Guidance copied" : "Copy is unavailable in this browser");
    });

    const saveBtn = $("#saveGuidance", container);
    on(saveBtn, "click", function () {
      addToHistory(entry, options.query || "");
      this.textContent = "Saved ✓";
      this.classList.add("is-saved");
      this.disabled = true;
      toast("Saved to your cases");
    });

    const shareBtn = $("#shareGuidance", container);
    on(shareBtn, "click", async () => {
      if (navigator.share) {
        try { await navigator.share({ title: entry.title, text: guidanceText }); return; } catch (e) { return; }
      }
      const ok = await copyText(guidanceText);
      toast(ok ? "Guidance copied — ready to share" : "Sharing is unavailable here");
    });

    const downloadBtn = $("#downloadGuidance", container);
    on(downloadBtn, "click", () => {
      downloadText(`Adhikaar_${entry.id}.txt`, guidanceText);
      toast("Guidance downloaded");
    });

    const listenBtn = $("#listenGuidance", container);
    on(listenBtn, "click", function () {
      toggleSpeak(guidanceText, this);
    });
  }

  function wireGuideContainer(container, options) {
    if (!container || container._adhikaarWired) return;
    container._adhikaarWired = true;
    const opts = options || {};
    container.addEventListener("click", e => {
      if (opts.allowSuggestions) {
        const sug = e.target.closest(".suggestion");
        if (sug && queryInput && submitBtn) {
          if (sug.dataset.searchAll) {
            setCategory("all");
            submitQuery();
            return;
          }
          queryInput.value = sug.dataset.fill || "";
          updateCount();
          submitQuery();
          return;
        }
      }
      const rel = e.target.closest(".related-btn");
      if (rel) {
        const entry = M.findById(rel.dataset.id);
        if (entry) {
          renderGuideCard(container, entry, {
            confidence: "Good match", query: queryInput ? queryInput.value.trim() : "", runnerUp: null, caseId: newCaseId()
          });
          if (resultMeta) resultMeta.textContent = `Good match · ${categoryLabel(entry.cat)}`;
          animateResultIn(container);
        }
        return;
      }
      const reset = e.target.closest("#stepsReset");
      const active = container._guideEntry;
      if (reset && active) {
        saveChecklist(active.id, []);
        $$(".step-toggle", container).forEach(cb => {
          cb.checked = false;
          const li = cb.closest(".step-item");
          if (li) li.classList.remove("done");
        });
        updateStepsProgress(active, container);
        toast("Checklist reset");
      }
    });
    container.addEventListener("change", e => {
      const cb = e.target.closest(".step-toggle");
      const active = container._guideEntry;
      if (!cb || !active) return;
      const i = Number(cb.dataset.step);
      const done = getChecklist(active.id).slice();
      done[i] = cb.checked;
      saveChecklist(active.id, done);
      const li = cb.closest(".step-item");
      if (li) li.classList.toggle("done", cb.checked);
      updateStepsProgress(active, container);
    });
  }

  function renderResult(result, query) {
    if (!caseFile) return;
    if (!result || !result.entry) {
      caseFile._guideEntry = null;
      const allBtn = activeCat !== "all"
        ? `<button class="suggestion" type="button" data-search-all="1">Search all topics instead</button>` : "";
      caseFile.innerHTML = `
        <div class="no-match">
          <div class="no-match-icon">?</div>
          <h3>We couldn't confidently match that</h3>
          <p>Try describing what happened with a little more detail, or choose a topic above.</p>
          <div class="suggestion-row">
            <button class="suggestion" type="button" data-fill="Mera landlord security deposit wapas nahi de raha">Security deposit</button>
            <button class="suggestion" type="button" data-fill="Product damaged hai aur seller refund nahi de raha">Refund</button>
            <button class="suggestion" type="button" data-fill="Mujhe government office se information chahiye">Government information</button>
            ${allBtn}
          </div>
        </div>`;
      if (resultMeta) resultMeta.textContent = "No confident match";
      animateResultIn(caseFile);
      return;
    }

    const entry = result.entry;
    const confidence = result.confidence || "Good match";
    renderGuideCard(caseFile, entry, { confidence, query, runnerUp: result.runnerUp, caseId: newCaseId() });
    if (resultMeta) resultMeta.textContent = `${confidence} · ${categoryLabel(entry.cat)}`;
    animateResultIn(caseFile);
  }

  function submitQuery() {
    if (!queryInput || !submitBtn) return;
    hideSuggestions();
    const query = queryInput.value.trim();
    if (!query) {
      queryInput.focus();
      queryInput.classList.add("shake");
      setTimeout(() => queryInput.classList.remove("shake"), 450);
      toast("Tell us what happened first");
      return;
    }
    submitBtn.classList.add("loading");
    const label = $(".btn-label", submitBtn);
    if (label) label.textContent = "Finding guidance…";
    setTimeout(() => {
      let result = null;
      try { result = M.match(query, { category: activeCat }); } catch (e) { result = null; }
      renderResult(result, query);
      submitBtn.classList.remove("loading");
      if (label) label.textContent = "Get my guidance";
      if (resultSection) resultSection.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth", block: "nearest" });
    }, 260);
  }

  function updateCount() {
    if (!queryInput) return;
    const count = queryInput.value.length;
    if (charCount) charCount.textContent = `${count}/600`;
    if (searchHint) searchHint.textContent = count > 520 ? "Keep it short and focused." : "You can write in English, Hindi or Hinglish.";
  }

  /* ───── Live topic suggestions while typing ───── */
  const suggestionsEl = $("#querySuggestions");
  const suggestionIndex = KB.map(entry => {
    const words = new Set();
    [entry.title].concat(entry.keywords || []).forEach(text => M.tokenize(text).forEach(t => words.add(t)));
    return { entry, words: Array.from(words), titleNorm: M.normalize(entry.title) };
  });
  let suggestionItems = [];
  let suggestionActive = -1;

  function getSuggestions(query) {
    const toks = M.tokenize(query).filter(t => t.length >= 2);
    if (!toks.length) return [];
    const scored = [];
    suggestionIndex.forEach(item => {
      let score = 0;
      let hits = 0;
      toks.forEach(t => {
        let best = 0;
        item.words.forEach(w => {
          if (w === t) best = Math.max(best, 3);
          else if (w.startsWith(t)) best = Math.max(best, 2);
        });
        if (best) { score += best; hits++; }
        if (item.titleNorm.indexOf(t) !== -1) score += 1;
      });
      if (hits > 0) scored.push({ entry: item.entry, score });
    });
    scored.sort((a, b) => b.score - a.score || a.entry.title.localeCompare(b.entry.title));
    return scored.slice(0, 6).map(s => s.entry);
  }

  function hideSuggestions() {
    if (!suggestionsEl) return;
    suggestionsEl.hidden = true;
    suggestionsEl.innerHTML = "";
    suggestionItems = [];
    suggestionActive = -1;
    if (queryInput) queryInput.setAttribute("aria-expanded", "false");
  }

  function setActiveSuggestion(index) {
    if (!suggestionItems.length) return;
    suggestionActive = (index + suggestionItems.length) % suggestionItems.length;
    $$(".query-suggestion", suggestionsEl).forEach((el, i) => {
      const on = i === suggestionActive;
      el.classList.toggle("active", on);
      el.setAttribute("aria-selected", on ? "true" : "false");
    });
  }

  function renderSuggestions() {
    if (!suggestionsEl) return;
    const raw = queryInput.value.trim();
    if (raw.length < 2) { hideSuggestions(); return; }
    const list = getSuggestions(raw);
    if (!list.length) { hideSuggestions(); return; }
    suggestionItems = list;
    suggestionActive = -1;
    suggestionsEl.innerHTML = list.map((entry, i) => (
      `<button class="query-suggestion" type="button" role="option" id="qs-${i}" aria-selected="false" data-idx="${i}">` +
      `<span class="qs-title">${escapeHTML(entry.title)}</span><span class="qs-cat">${escapeHTML(categoryLabel(entry.cat))}</span></button>`
    )).join("");
    suggestionsEl.hidden = false;
    queryInput.setAttribute("aria-expanded", "true");
  }

  function chooseSuggestion(entry) {
    if (!entry) return;
    queryInput.value = entry.title;
    updateCount();
    hideSuggestions();
    submitQuery();
  }

  if (suggestionsEl) {
    suggestionsEl.addEventListener("click", e => {
      const btn = e.target.closest(".query-suggestion");
      if (!btn) return;
      chooseSuggestion(suggestionItems[Number(btn.dataset.idx)]);
    });
    document.addEventListener("click", e => {
      if (!e.target.closest(".search-wrap")) hideSuggestions();
    });
  }
  if (queryInput) {
    queryInput.setAttribute("aria-expanded", "false");
    queryInput.setAttribute("aria-autocomplete", "list");
    on(queryInput, "input", () => {
      updateCount();
      renderSuggestions();
    });
    on(queryInput, "keydown", e => {
      if (!suggestionsEl || suggestionsEl.hidden) {
        if ((e.ctrlKey || e.metaKey) && e.key === "Enter") submitQuery();
        return;
      }
      if (e.key === "ArrowDown") { e.preventDefault(); setActiveSuggestion(suggestionActive + 1); return; }
      if (e.key === "ArrowUp") { e.preventDefault(); setActiveSuggestion(suggestionActive - 1); return; }
      if (e.key === "Escape") { hideSuggestions(); return; }
      if (e.key === "Enter" && !e.ctrlKey && !e.metaKey) {
        if (suggestionActive >= 0) { e.preventDefault(); chooseSuggestion(suggestionItems[suggestionActive]); }
        else { hideSuggestions(); submitQuery(); }
        return;
      }
      if ((e.ctrlKey || e.metaKey) && e.key === "Enter") submitQuery();
    });
  }
  on(submitBtn, "click", submitQuery);
  on($("#clearQuery"), "click", () => {
    if (!queryInput) return;
    queryInput.value = "";
    updateCount();
    hideSuggestions();
    queryInput.focus();
  });

  $$("[data-ex]").forEach(btn => {
    btn.addEventListener("click", () => {
      if (!queryInput) return;
      queryInput.value = btn.dataset.ex || "";
      updateCount();
      hideSuggestions();
      queryInput.focus();
      const box = $("#searchBox");
      if (box) {
        box.classList.add("focused");
        setTimeout(() => box.classList.remove("focused"), 500);
      }
    });
  });

  /* ───── Saved cases (history) ───── */
  const HISTORY_KEY = "adhikaar:history";
  const historyList = $("#historyList");
  const historyCount = $("#historyCount");

  function getHistory() {
    const h = store.get(HISTORY_KEY, []);
    return Array.isArray(h) ? h.filter(i => i && M.findById(i.entryId)) : [];
  }

  function renderHistory() {
    if (!historyList || !historyCount) return;
    const list = getHistory();
    historyCount.textContent = `${list.length} saved`;
    if (!list.length) {
      historyList.innerHTML = `<div class="history-empty">No saved cases yet. Search for your situation on the home page or open a guide in the library and click <strong>Save case</strong> to keep it here for later.</div>`;
      return;
    }
    historyList.innerHTML = list.map(item => {
      const entry = M.findById(item.entryId);
      const note = item.note || "";
      const date = new Date(item.savedAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
      return `<div class="history-item">
        <button class="history-open" type="button" data-id="${escapeHTML(item.entryId)}">
          <strong>${escapeHTML(entry.title)}</strong>
          <span>${escapeHTML(item.query || "")}</span>
          <small>${escapeHTML(date)} · ${escapeHTML(categoryLabel(entry.cat))}</small>
        </button>
        <button class="history-delete" type="button" data-delete="${escapeHTML(item.entryId)}" aria-label="Delete saved case">✕</button>
        <details class="history-note">
          <summary>${note.trim() ? "Your note" : "Add note"}</summary>
          <textarea class="history-note-input" data-note="${escapeHTML(item.entryId)}" rows="2" maxlength="1000" placeholder="Dates, reference numbers, what you did next…">${escapeHTML(note)}</textarea>
        </details>
      </div>`;
    }).join("") + `<div class="history-clear-row"><button class="example-rti" type="button" id="historyClear">Clear all saved cases</button></div>`;
  }

  function addToHistory(entry, query) {
    const existing = getHistory().find(item => item.entryId === entry.id);
    const list = getHistory().filter(item => item.entryId !== entry.id);
    const item = { entryId: entry.id, query, savedAt: Date.now() };
    if (existing && existing.note) item.note = existing.note;
    list.unshift(item);
    store.set(HISTORY_KEY, list.slice(0, 30));
    renderHistory();
  }

  on(historyList, "click", e => {
    const open = e.target.closest(".history-open");
    if (open) {
      const entry = M.findById(open.dataset.id);
      if (!entry) { toast("This saved case is no longer available"); return; }
      navigateTo(`rights.html?guide=${encodeURIComponent(entry.id)}`);
      return;
    }
    const del = e.target.closest(".history-delete");
    if (del) {
      const list = getHistory().filter(item => item.entryId !== del.dataset.delete);
      store.set(HISTORY_KEY, list);
      renderHistory();
      toast("Saved case removed");
      return;
    }
    if (e.target.closest("#historyClear")) {
      if (!window.confirm("Clear all saved cases from this browser?")) return;
      store.remove(HISTORY_KEY);
      renderHistory();
      toast("All saved cases cleared");
    }
  });

  on(historyList, "change", e => {
    const ta = e.target.closest(".history-note-input");
    if (!ta) return;
    const list = getHistory().map(item => item.entryId === ta.dataset.note
      ? Object.assign({}, item, { note: ta.value.slice(0, 1000) })
      : item);
    store.set(HISTORY_KEY, list);
    const det = ta.closest(".history-note");
    if (det) det.querySelector("summary").textContent = ta.value.trim() ? "Your note" : "Add note";
    toast("Note saved");
  });

  /* ───── Backup & restore (local data only) ───── */
  function exportBackup() {
    const payload = {
      app: "Adhikaar",
      version: 1,
      exportedAt: new Date().toISOString(),
      data: {
        history: getHistory(),
        drafts: getDrafts(),
        checklist: getChecklists()
      }
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `Adhikaar_Backup_${localISODate()}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    toast("Backup exported");
  }

  function importBackupFile(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      let payload = null;
      try { payload = JSON.parse(String(reader.result || "")); } catch (e) { payload = null; }
      const data = payload && payload.data;
      if (!payload || payload.app !== "Adhikaar" || !data || typeof data !== "object" || Array.isArray(data)) {
        toast("Couldn't restore: this is not an Adhikaar backup file");
        return;
      }
      if (!window.confirm("Replace saved cases, notes, checklists and drafts on this device with this backup?")) return;

      const history = Array.isArray(data.history)
        ? data.history.filter(i => i && typeof i.entryId === "string" && M.findById(i.entryId)).slice(0, 30).map(i => ({
            entryId: i.entryId,
            query: typeof i.query === "string" ? i.query.slice(0, 600) : "",
            savedAt: Number(i.savedAt) || Date.now(),
            note: typeof i.note === "string" ? i.note.slice(0, 1000) : ""
          }))
        : [];
      const rawDrafts = data.drafts && typeof data.drafts === "object" && !Array.isArray(data.drafts) ? data.drafts : {};
      const drafts = {};
      GENERATORS.forEach(g => {
        const d = rawDrafts[g.id];
        if (d && typeof d === "object" && !Array.isArray(d)) {
          drafts[g.id] = {
            values: d.values && typeof d.values === "object" && !Array.isArray(d.values) ? d.values : {},
            text: typeof d.text === "string" ? d.text : ""
          };
        }
      });
      const rawChecklist = data.checklist && typeof data.checklist === "object" && !Array.isArray(data.checklist) ? data.checklist : {};
      const checklist = {};
      KB.forEach(entry => {
        const arr = rawChecklist[entry.id];
        if (Array.isArray(arr)) checklist[entry.id] = arr.slice(0, entry.steps.length).map(Boolean);
      });

      store.set(HISTORY_KEY, history);
      store.set(DRAFTS_KEY, drafts);
      store.set(CHECKLIST_KEY, checklist);
      renderHistory();
      if (docTabs && docFields) selectGenerator(currentGen ? currentGen.id : (GENERATORS[0] && GENERATORS[0].id));
      if (libraryGrid) {
        renderLibrary();
        if (libraryGuide && !libraryGuide.hidden && libraryGuide._guideEntry) showLibraryGuide(libraryGuide._guideEntry.id, true);
      }
      toast("Backup restored");
    };
    reader.onerror = () => toast("Couldn't read the backup file");
    reader.readAsText(file);
  }

  const exportDataBtn = $("#exportData");
  if (exportDataBtn) exportDataBtn.addEventListener("click", exportBackup);
  const importDataInput = $("#importData");
  if (importDataInput) {
    importDataInput.addEventListener("change", () => {
      importBackupFile(importDataInput.files && importDataInput.files[0]);
      importDataInput.value = "";
    });
  }

  /* ───── Document generators ───── */
  const DRAFTS_KEY = "adhikaar:drafts";
  const DOC_PLACEHOLDER = "Fill the form and click “Generate document”. Your draft will appear here — review and edit it before filing.";
  const docTabs = $("#docTabs");
  const docFields = $("#docFields");
  const docOutput = $("#docOutput");
  const docTitle = $("#docTitle");
  const docBadge = $("#docBadge");
  const docDraftBadge = $("#docDraftBadge");
  const docPreviewCard = $("#docPreviewCard");
  let currentGen = GENERATORS[0] || null;
  let currentDocText = "";
  let hasGeneratedDoc = false;

  function getDrafts() {
    const d = store.get(DRAFTS_KEY, {});
    return d && typeof d === "object" && !Array.isArray(d) ? d : {};
  }
  function saveDraft(id, values, text) {
    const drafts = getDrafts();
    drafts[id] = { values, text: text || "" };
    store.set(DRAFTS_KEY, drafts);
  }

  function fieldHTML(f, value) {
    const id = `doc-${f.id}`;
    const req = f.required ? ` <span class="req-star" aria-hidden="true">*</span>` : "";
    const v = value == null ? "" : value;
    if (f.type === "checkbox") {
      return `<label class="field-check" for="${id}"><input id="${id}" type="checkbox" data-field="${f.id}"${v ? " checked" : ""}><span>${escapeHTML(f.label)}</span></label>`;
    }
    if (f.type === "select") {
      const opts = (f.options || []).map(o => `<option value="${escapeHTML(o)}"${o === v ? " selected" : ""}>${escapeHTML(o)}</option>`).join("");
      return `<div class="field"><label for="${id}">${escapeHTML(f.label)}${req}</label><select id="${id}" data-field="${f.id}">${opts}</select></div>`;
    }
    if (f.type === "textarea") {
      const rows = f.rows || 3;
      return `<div class="field"><label for="${id}">${escapeHTML(f.label)}${req}</label><textarea id="${id}" data-field="${f.id}" rows="${rows}" placeholder="${escapeHTML(f.placeholder || "")}">${escapeHTML(v)}</textarea></div>`;
    }
    return `<div class="field"><label for="${id}">${escapeHTML(f.label)}${req}</label><input id="${id}" type="${escapeHTML(f.type || "text")}" data-field="${f.id}" value="${escapeHTML(v)}" placeholder="${escapeHTML(f.placeholder || "")}" autocomplete="off"></div>`;
  }

  function readFormValues(gen) {
    const values = {};
    if (!docFields) return values;
    (gen.fields || []).forEach(f => {
      const el = docFields.querySelector(`[data-field="${f.id}"]`);
      if (!el) return;
      if (f.type === "checkbox") values[f.id] = el.checked;
      else values[f.id] = el.value;
    });
    return values;
  }

  function applyValuesToForm(gen, values) {
    (gen.fields || []).forEach(f => {
      const el = docFields.querySelector(`[data-field="${f.id}"]`);
      if (!el) return;
      if (f.type === "checkbox") el.checked = !!(values && values[f.id]);
      else el.value = values && values[f.id] != null ? values[f.id] : (f.type === "select" ? (f.options || [""])[0] : "");
    });
    $$(".invalid", docFields).forEach(el => el.classList.remove("invalid"));
  }

  function setPreview(text, label) {
    currentDocText = text || "";
    if (!docOutput || !docDraftBadge || !docPreviewCard) return;
    docOutput.textContent = currentDocText || DOC_PLACEHOLDER;
    docDraftBadge.textContent = label || (currentDocText ? "Ready" : "Draft");
    docPreviewCard.classList.toggle("ready", !!currentDocText);
  }

  function selectGenerator(id) {
    if (!docTabs || !docFields || !docOutput || !docTitle || !docBadge || !docPreviewCard) return;
    const gen = GENERATORS.find(g => g.id === id) || GENERATORS[0];
    if (!gen) return;
    currentGen = gen;
    hasGeneratedDoc = false;
    $$(".doc-tab", docTabs).forEach(t => {
      const on = t.dataset.gen === gen.id;
      t.classList.toggle("active", on);
      t.setAttribute("aria-selected", on ? "true" : "false");
    });
    docTitle.textContent = gen.label;
    docBadge.textContent = gen.badge || "Draft";
    const drafts = getDrafts();
    const draft = drafts[gen.id];
    const initial = draft && draft.values ? draft.values : {};
    docFields.innerHTML = (gen.fields || []).map(f => fieldHTML(f, initial[f.id])).join("");
    if (draft && draft.text) {
      setPreview(draft.text, "Saved draft");
      hasGeneratedDoc = true;
    } else {
      setPreview("", "Draft");
    }
  }

  function buildCurrentDoc() {
    if (!currentGen) return "";
    try { return currentGen.build(readFormValues(currentGen)); }
    catch (e) { return ""; }
  }

  function refreshLivePreview() {
    if (!currentGen) return;
    const values = readFormValues(currentGen);
    if (hasGeneratedDoc) {
      const text = buildCurrentDoc();
      setPreview(text, "Ready");
      saveDraft(currentGen.id, values, text);
    } else {
      saveDraft(currentGen.id, values, "");
    }
  }

  function generateDocument(validate) {
    if (!currentGen) return;
    const values = readFormValues(currentGen);
    $$(".invalid", docFields).forEach(el => el.classList.remove("invalid"));
    if (validate) {
      const missing = [];
      let firstEl = null;
      (currentGen.fields || []).forEach(f => {
        if (!f.required) return;
        const el = docFields.querySelector(`[data-field="${f.id}"]`);
        const val = f.type === "checkbox" ? el.checked : String(el.value || "").trim();
        if (!val) {
          missing.push(f.label);
          el.classList.add("invalid");
          if (!firstEl) firstEl = el;
        }
      });
      if (missing.length) {
        toast(`Please fill: ${missing.slice(0, 2).join(", ")}${missing.length > 2 ? "…" : ""}`);
        if (firstEl) { firstEl.focus(); }
        return;
      }
    }
    const text = currentGen.build(values);
    hasGeneratedDoc = true;
    setPreview(text, "Ready");
    saveDraft(currentGen.id, values, text);
    toast("Document generated — review before submitting");
  }

  function renderDocTabs() {
    if (!docTabs) return;
    docTabs.innerHTML = GENERATORS.map(g => `<button class="doc-tab" type="button" role="tab" data-gen="${escapeHTML(g.id)}" aria-selected="false">${escapeHTML(g.label)}</button>`).join("");
    const count = $("#docCount");
    if (count) count.textContent = `${GENERATORS.length} templates`;
  }

  on(docTabs, "click", e => {
    const tab = e.target.closest(".doc-tab");
    if (tab) selectGenerator(tab.dataset.gen);
  });

  on(docFields, "input", () => {
    if (!currentGen) return;
    if (hasGeneratedDoc) {
      // Live update after first generation
      const text = buildCurrentDoc();
      setPreview(text, "Ready");
      saveDraft(currentGen.id, readFormValues(currentGen), text);
    } else {
      saveDraft(currentGen.id, readFormValues(currentGen), "");
    }
    $$(".invalid", docFields).forEach(el => {
      const f = (currentGen.fields || []).find(x => x.id === el.dataset.field);
      if (!f || !f.required) return;
      const val = f.type === "checkbox" ? el.checked : String(el.value || "").trim();
      if (val) el.classList.remove("invalid");
    });
  });

  on($("#docGenerate"), "click", () => generateDocument(true));

  on($("#docExample"), "click", () => {
    if (!currentGen) return;
    applyValuesToForm(currentGen, currentGen.example || {});
    hasGeneratedDoc = true;
    const text = buildCurrentDoc();
    setPreview(text, "Example draft");
    saveDraft(currentGen.id, readFormValues(currentGen), text);
    toast("Example filled — edit it for your situation");
  });

  on($("#docClear"), "click", () => {
    if (!currentGen) return;
    applyValuesToForm(currentGen, {});
    hasGeneratedDoc = false;
    setPreview("", "Draft");
    const drafts = getDrafts();
    delete drafts[currentGen.id];
    store.set(DRAFTS_KEY, drafts);
    toast("Form cleared");
  });

  function requireDocText() {
    if (!currentDocText) {
      toast("Generate your document first");
      return false;
    }
    return true;
  }

  on($("#docCopy"), "click", async () => {
    if (!requireDocText()) return;
    const ok = await copyText(currentDocText);
    toast(ok ? "Document copied" : "Copy is unavailable in this browser");
  });

  on($("#docDownload"), "click", () => {
    if (!requireDocText()) return;
    downloadText((currentGen && currentGen.filename) || "Adhikaar_Document.txt", currentDocText);
    toast("Document downloaded");
  });

  on($("#docPrint"), "click", () => {
    if (!requireDocText()) return;
    const title = (currentGen && currentGen.label) || "Adhikaar document";
    const w = window.open("", "_blank");
    if (!w) { toast("Allow pop-ups to print this document"); return; }
    w.document.open();
    w.document.write(`<!DOCTYPE html><html><head><meta charset="utf-8"><title>${escapeHTML(title)}</title>` +
      `<style>body{font-family:Georgia,"Times New Roman",serif;white-space:pre-wrap;line-height:1.65;padding:36px;max-width:820px;margin:auto;font-size:14px;color:#111}@media print{body{padding:0;max-width:none}}</style>` +
      `</head><body>${escapeHTML(currentDocText)}</body></html>`);
    w.document.close();
    w.focus();
    setTimeout(() => { try { w.print(); } catch (e) {} }, 200);
  });

  on($("#docListen"), "click", function () {
    if (!requireDocText()) return;
    toggleSpeak(currentDocText, this);
  });

  /* ───── Deadline calculator ───── */
  const deadlineType = $("#deadlineType");
  const deadlineDate = $("#deadlineDate");
  const deadlineDateLabel = $("#deadlineDateLabel");
  const deadlineResult = $("#deadlineResult");

  let lastDeadline = null;

  function initDeadlines() {
    if (!deadlineType || !deadlineDate || !deadlineDateLabel) return;
    const requested = getParam("deadline");
    deadlineType.innerHTML = TOOLS.DEADLINES.map(d => `<option value="${escapeHTML(d.id)}">${escapeHTML(d.label)}</option>`).join("");
    if (TOOLS.DEADLINES.some(d => d.id === requested)) deadlineType.value = requested;
    const startParam = parseISODate(getParam("start"));
    deadlineDate.value = startParam ? localISODate(startParam) : localISODate();
    syncDeadlineLabel();
    if (TOOLS.DEADLINES.some(d => d.id === requested)) calculateDeadline();
  }

  function currentScenario() {
    if (!deadlineType) return null;
    return TOOLS.DEADLINES.find(d => d.id === deadlineType.value) || TOOLS.DEADLINES[0];
  }

  function syncDeadlineLabel() {
    if (!deadlineDateLabel) return;
    const sc = currentScenario();
    deadlineDateLabel.textContent = sc ? sc.startLabel : "Start date";
  }

  function parseISODate(iso) {
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(iso || ""));
    if (!m) return null;
    const d = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
    return isNaN(d.getTime()) ? null : d;
  }

  function addMonthsClamped(date, months) {
    const y = date.getFullYear();
    const m = date.getMonth();
    const day = date.getDate();
    const first = new Date(y, m + months, 1);
    const lastDay = new Date(first.getFullYear(), first.getMonth() + 1, 0).getDate();
    return new Date(first.getFullYear(), first.getMonth(), Math.min(day, lastDay));
  }

  function addOffset(date, add) {
    if (!add) return new Date(date);
    if (add.years) return addMonthsClamped(date, add.years * 12);
    if (add.months) return addMonthsClamped(date, add.months);
    if (add.days) {
      const d = new Date(date);
      d.setDate(d.getDate() + add.days);
      return d;
    }
    return new Date(date);
  }

  function formatLongDate(d) {
    return d.toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "long", year: "numeric" });
  }

  function diffDays(target) {
    const today = new Date();
    const t0 = new Date(today.getFullYear(), today.getMonth(), today.getDate());
    const t1 = new Date(target.getFullYear(), target.getMonth(), target.getDate());
    return Math.round((t1 - t0) / 86400000);
  }

  function calculateDeadline() {
    if (!deadlineDate || !deadlineResult) return;
    const sc = currentScenario();
    if (!sc) return;
    const start = parseISODate(deadlineDate.value);
    if (!start) {
      toast("Choose a valid start date");
      deadlineDate.focus();
      return;
    }
    const items = sc.milestones.map(ms => ({ label: ms.label, date: addOffset(start, ms.add), note: ms.note || "" }));
    lastDeadline = { scenario: sc, start, items };
    const rows = items.map(item => {
      const diff = diffDays(item.date);
      let cls = "ok", status;
      if (diff < 0) { cls = "overdue"; status = `passed ${Math.abs(diff)} day${Math.abs(diff) === 1 ? "" : "s"} ago`; }
      else if (diff === 0) { cls = "soon"; status = "Today"; }
      else { cls = diff <= 7 ? "soon" : "ok"; status = `in ${diff} day${diff === 1 ? "" : "s"}`; }
      return `<li class="deadline-item ${cls}">
        <div><strong>${escapeHTML(item.label)}</strong><span class="deadline-date">${escapeHTML(formatLongDate(item.date))}</span></div>
        <span class="deadline-status">${escapeHTML(status)}</span>
        ${item.note ? `<p class="deadline-note">${escapeHTML(item.note)}</p>` : ""}
      </li>`;
    }).join("");
    deadlineResult.innerHTML = `
      <p class="deadline-summary"><strong>${escapeHTML(sc.label)}</strong><br>Start date: ${escapeHTML(formatLongDate(start))}</p>
      <ul class="deadline-list">${rows}</ul>
      <div class="deadline-actions">
        <button class="secondary-btn" id="deadlineIcs" type="button">Add reminders to calendar (.ics)</button>
      </div>
      <p class="deadline-tip">${escapeHTML(sc.note || "")}</p>
      <p class="deadline-tip">Dates are calculated from the date you entered. Court holidays, state rules and facts can change the computation — verify before relying on a deadline. The calendar file adds all-day reminders 3 days before each date.</p>`;
  }

  function downloadDeadlineICS() {
    if (!lastDeadline) { toast("Calculate deadlines first"); return; }
    if (!TOOLS.buildDeadlineICS) { toast("Calendar export is unavailable"); return; }
    const ics = TOOLS.buildDeadlineICS(lastDeadline.scenario, lastDeadline.start, lastDeadline.items);
    downloadFile(`Adhikaar_Deadlines_${lastDeadline.scenario.id}_${localISODate(lastDeadline.start)}.ics`, ics, "text/calendar;charset=utf-8");
    toast("Calendar file downloaded — open it to add reminders");
  }

  on(deadlineType, "change", () => {
    syncDeadlineLabel();
    if (deadlineResult && deadlineResult.innerHTML.trim()) calculateDeadline();
  });
  on($("#calcDeadline"), "click", calculateDeadline);
  on(deadlineResult, "click", e => {
    if (e.target.closest("#deadlineIcs")) downloadDeadlineICS();
  });
  on(deadlineDate, "keydown", e => { if (e.key === "Enter") calculateDeadline(); });

  /* ───── Helplines ───── */
  const helplineGrid = $("#helplineGrid");
  const helplineSearch = $("#helplineSearch");
  const HELPLINES = [];
  (TOOLS.HELPLINE_GROUPS || []).forEach(group => {
    (group.items || []).forEach(item => HELPLINES.push(Object.assign({ groupLabel: group.label, groupId: group.id }, item)));
  });

  function telHref(number) {
    return "tel:" + String(number || "").replace(/[^\d+]/g, "");
  }

  function renderHelplines() {
    if (!helplineGrid || !helplineSearch) return;
    const q = String(helplineSearch.value || "").trim().toLowerCase();
    const list = HELPLINES.filter(item => {
      if (!q) return true;
      const hay = [item.name, item.number, item.alt, item.note, item.tags, item.groupLabel, item.url].join(" ").toLowerCase();
      return q.split(/\s+/).every(term => hay.includes(term));
    });
    if (!list.length) {
      helplineGrid.innerHTML = `<div class="helpline-empty">No helplines match “${escapeHTML(helplineSearch.value.trim())}”. Try another word like “women”, “cyber”, “consumer” or “legal”.</div>`;
      return;
    }
    helplineGrid.innerHTML = list.map(item => {
      const numbers = [];
      if (item.number) numbers.push(`<a class="helpline-num" href="${escapeHTML(telHref(item.number))}">${escapeHTML(item.number)}</a>`);
      if (item.alt) numbers.push(`<a class="helpline-alt" href="${escapeHTML(telHref(item.alt))}">${escapeHTML(item.alt)}</a>`);
      const url = item.url ? `<a class="helpline-link" href="${escapeHTML(item.url)}" target="_blank" rel="noopener">${escapeHTML(item.url.replace(/^https?:\/\//, ""))}</a>` : "";
      return `<article class="helpline-card">
        <span class="helpline-cat">${escapeHTML(item.groupLabel)}</span>
        <h3>${escapeHTML(item.name)}</h3>
        ${numbers.length ? `<div>${numbers.join(" ")}</div>` : ""}
        ${url}
        ${item.note ? `<p class="helpline-note">${escapeHTML(item.note)}</p>` : ""}
      </article>`;
    }).join("");
  }

  on(helplineSearch, "input", renderHelplines);

  /* ───── State/UT legal aid picker + eligibility check ───── */
  let lastEligibility = null;

  function lsaResultHTML(state) {
    const item = STATE_LSAS.find(s => s.state === state);
    if (!item) return "";
    return `<span>SLSA for <strong>${escapeHTML(item.state)}</strong>:</span> ` +
      `<a href="${escapeHTML(item.url)}" target="_blank" rel="noopener noreferrer">${escapeHTML(item.url.replace(/^https?:\/\//, "").replace(/\/$/, ""))}</a>` +
      ` <span class="lsa-hint">Or call 15100 to reach the DLSA in your district.</span>`;
  }

  function initLSAPicker() {
    const sel = $("#lsaState");
    const out = $("#lsaResult");
    if (!sel) return;
    sel.innerHTML = `<option value="">Select your state or union territory…</option>` +
      STATE_LSAS.map(s => `<option value="${escapeHTML(s.state)}">${escapeHTML(s.state)}</option>`).join("");
    on(sel, "change", () => {
      if (out) out.innerHTML = lsaResultHTML(sel.value);
      if (lastEligibility) runEligibilityCheck(lastEligibility);
    });
  }

  function runEligibilityCheck(categories) {
    const resultEl = $("#eligibilityResult");
    if (!resultEl || !TOOLS.checkLegalAidEligibility) return;
    const stateSel = $("#lsaState");
    const state = stateSel ? stateSel.value : "";
    const result = TOOLS.checkLegalAidEligibility({ categories });
    lastEligibility = categories.slice();
    const slsa = STATE_LSAS.find(s => s.state === state);
    const slsaLink = slsa
      ? `<a class="next-action" href="${escapeHTML(slsa.url)}" target="_blank" rel="noopener noreferrer"><span class="next-kicker">${escapeHTML(slsa.state)} SLSA</span><strong>${escapeHTML(slsa.url.replace(/^https?:\/\//, "").replace(/\/$/, ""))} <span aria-hidden="true">↗</span></strong></a>`
      : "";
    const draftLink = `<a class="next-action" href="documents.html?gen=legal-aid"><span class="next-kicker">Ready to apply?</span><strong>Create legal aid application draft <span aria-hidden="true">→</span></strong></a>`;
    const links = result.status === "eligible"
      ? [
          draftLink,
          `<a class="next-action" href="https://scourtapp.nic.in/LSMS_New/" target="_blank" rel="noopener noreferrer"><span class="next-kicker">Apply online</span><strong>NALSA LSMS portal <span aria-hidden="true">↗</span></strong></a>`,
          slsaLink,
          `<a class="next-action" href="tel:15100"><span class="next-kicker">Call for help</span><strong>NALSA helpline 15100</strong></a>`
        ]
      : [
          `<a class="next-action next-primary" href="tel:14454"><span class="next-kicker">Free legal advice for all</span><strong>Tele-Law 14454</strong></a>`,
          `<a class="next-action" href="tel:15100"><span class="next-kicker">Ask your DLSA</span><strong>NALSA helpline 15100</strong></a>`,
          slsaLink,
          draftLink
        ];
    resultEl.hidden = false;
    resultEl.className = `elig-result ${result.status}`;
    resultEl.innerHTML = `
      <h4>${escapeHTML(result.title)}</h4>
      <p>${escapeHTML(result.summary)}</p>
      <ol class="elig-steps">${result.nextSteps.map(s => `<li>${escapeHTML(s)}</li>`).join("")}</ol>
      <div class="next-grid">${links.filter(Boolean).join("")}</div>
      <p class="elig-note"><strong>Note:</strong> This checker uses only what you ticked and does not decide eligibility. The DLSA verifies your documents and the current State / UT income limit.</p>`;
  }

  function initEligibility() {
    const form = $("#eligibilityForm");
    const catsEl = $("#eligibilityCats");
    if (!form || !catsEl) return;
    catsEl.innerHTML = (TOOLS.LEGAL_AID_CATEGORIES || []).map(c =>
      `<label class="field-check elig-check"><input type="checkbox" name="elig" value="${escapeHTML(c.id)}"><span>${escapeHTML(c.label)}</span></label>`
    ).join("");
    on(form, "submit", e => {
      e.preventDefault();
      const selected = $$("input[name='elig']:checked", form).map(i => i.value);
      runEligibilityCheck(selected);
      const res = $("#eligibilityResult");
      if (res && res.scrollIntoView) res.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth", block: "nearest" });
    });
    on($("#eligReset"), "click", () => {
      $$("input[name='elig']", form).forEach(i => { i.checked = false; });
      lastEligibility = null;
      const res = $("#eligibilityResult");
      if (res) { res.hidden = true; res.innerHTML = ""; }
    });
  }

  /* ───── Plain-language legal glossary ───── */
  const glossaryGrid = $("#glossaryGrid");
  const glossarySearch = $("#glossarySearch");
  const glossaryEmpty = $("#glossaryEmpty");
  const glossaryCount = $("#glossaryCount");

  function renderGlossary() {
    if (!glossaryGrid || !glossarySearch) return;
    if (glossaryCount) glossaryCount.textContent = `${GLOSSARY.length} terms`;
    const raw = String(glossarySearch.value || "").trim();
    const q = raw.toLowerCase();
    const list = GLOSSARY.filter(item => {
      if (!q) return true;
      const hay = [item.term, item.tag, item.meaning].join(" ").toLowerCase();
      return q.split(/\s+/).every(term => hay.indexOf(term) !== -1);
    });
    if (!list.length) {
      glossaryGrid.innerHTML = "";
      if (glossaryEmpty) {
        glossaryEmpty.hidden = false;
        glossaryEmpty.textContent = `No terms match “${raw}”. Try “bail”, “FIR”, “maintenance” or “RTI”.`;
      }
      return;
    }
    if (glossaryEmpty) glossaryEmpty.hidden = true;
    glossaryGrid.innerHTML = list.map(item => (
      `<article class="glossary-card">
        <div class="glossary-top"><h4>${escapeHTML(item.term)}</h4><span class="glossary-tag">${escapeHTML(item.tag)}</span></div>
        <p>${escapeHTML(item.meaning)}</p>
        ${item.kb ? `<a class="glossary-link" href="rights.html?guide=${encodeURIComponent(item.kb)}">Open related guide <span aria-hidden="true">→</span></a>` : ""}
      </article>`
    )).join("");
  }

  on(glossarySearch, "input", renderGlossary);

  /* ───── Voice input ───── */
  function initVoice() {
    const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const btn = $("#voiceBtn");
    const lang = $("#voiceLang");
    const hint = $("#voiceHint");
    if (!btn || !lang || !hint) return;
    if (!Recognition) {
      btn.hidden = true; lang.hidden = true; hint.hidden = true;
      return;
    }
    btn.hidden = false; lang.hidden = false; hint.hidden = false;
    let recognition = null;
    let listening = false;

    btn.addEventListener("click", () => {
      if (listening) {
        try { recognition && recognition.stop(); } catch (e) {}
        return;
      }
      try {
        recognition = new Recognition();
        recognition.lang = lang.value || "en-IN";
        recognition.interimResults = false;
        recognition.continuous = false;
        recognition.maxAlternatives = 1;
        recognition.onstart = () => {
          listening = true;
          btn.textContent = "⏹ Stop";
          btn.classList.add("listening");
          toast("Listening… speak now");
        };
        recognition.onresult = e => {
          let transcript = "";
          for (let i = 0; i < e.results.length; i++) {
            transcript += " " + e.results[i][0].transcript;
          }
          transcript = transcript.trim();
          if (transcript) {
            const cur = queryInput.value.trim();
            queryInput.value = (cur ? cur + " " : "") + transcript;
            updateCount();
            queryInput.focus();
            toast("Voice captured — review and press Get my guidance");
          }
        };
        recognition.onerror = e => {
          const err = e && e.error ? e.error : "unknown";
          if (err === "not-allowed" || err === "service-not-allowed") toast("Microphone permission is needed for voice input");
          else if (err !== "aborted") toast("Voice input error: " + err);
        };
        recognition.onend = () => {
          listening = false;
          btn.textContent = "🎙 Speak";
          btn.classList.remove("listening");
        };
        recognition.start();
      } catch (err) {
        listening = false;
        btn.textContent = "🎙 Speak";
        btn.classList.remove("listening");
        toast("Voice input is not supported in this browser");
      }
    });
  }

  /* ───── Rights library (rights.html) ───── */
  const libraryGrid = $("#libraryGrid");
  const librarySearch = $("#librarySearch");
  const libraryCats = $("#libraryCats");
  const libraryCount = $("#libraryCount");
  const libraryEmpty = $("#libraryEmpty");
  const libraryBrowse = $("#libraryBrowse");
  const libraryGuide = $("#libraryGuide");
  let libraryCat = "all";
  let libraryIndex = null;

  function getLibraryIndex() {
    if (!libraryIndex) {
      libraryIndex = KB.map(entry => ({
        entry,
        hay: [entry.title, entry.law, categoryLabel(entry.cat), entry.help]
          .concat(entry.keywords || [], entry.facts || [], entry.steps || [], entry.docs || [])
          .join(" ").toLowerCase()
      }));
    }
    return libraryIndex;
  }

  function renderLibraryCats() {
    if (!libraryCats) return;
    libraryCats.innerHTML = `<button class="chip${libraryCat === "all" ? " active" : ""}" type="button" data-cat="all">All <span class="chip-count">${KB.length}</span></button>` +
      Object.keys(CATS).map(cat => {
        const n = KB.filter(e => e.cat === cat).length;
        return `<button class="chip${libraryCat === cat ? " active" : ""}" type="button" data-cat="${escapeHTML(cat)}">${escapeHTML(CATS[cat].label)} <span class="chip-count">${n}</span></button>`;
      }).join("");
  }

  function renderLibrary() {
    if (!libraryGrid) return;
    const q = String((librarySearch && librarySearch.value) || "").trim().toLowerCase();
    const terms = q ? q.split(/\s+/).filter(Boolean) : [];
    const list = getLibraryIndex().filter(({ entry, hay }) => {
      if (libraryCat !== "all" && entry.cat !== libraryCat) return false;
      return terms.every(t => hay.indexOf(t) !== -1);
    }).map(x => x.entry);
    if (libraryCount) libraryCount.textContent = list.length === KB.length ? `${KB.length} guides` : `${list.length} of ${KB.length} guides`;
    if (!list.length) {
      libraryGrid.innerHTML = "";
      if (libraryEmpty) libraryEmpty.hidden = false;
      return;
    }
    if (libraryEmpty) libraryEmpty.hidden = true;
    libraryGrid.innerHTML = list.map(entry => {
      const done = getChecklist(entry.id);
      const doneCount = entry.steps.reduce((n, _, i) => n + (done[i] ? 1 : 0), 0);
      const snippet = String((entry.facts && entry.facts[0]) || "");
      const short = snippet.length > 150 ? snippet.slice(0, 150).trim() + "…" : snippet;
      const progress = doneCount ? `<span class="library-progress">${doneCount}/${entry.steps.length} steps done</span>` : "";
      return `<a class="library-card" href="rights.html?guide=${encodeURIComponent(entry.id)}">
        <span class="library-cat">${escapeHTML(categoryLabel(entry.cat))}</span>
        <h3>${escapeHTML(entry.title)}</h3>
        <p class="library-law">${escapeHTML(entry.law)}</p>
        <p class="library-snippet">${escapeHTML(short)}</p>
        <span class="library-foot"><span class="library-more">Read guide <span aria-hidden="true">→</span></span>${progress}</span>
      </a>`;
    }).join("");
  }

  function showLibraryGuide(id, skipScroll) {
    if (!libraryGuide || !libraryBrowse) return;
    const entry = M.findById(id);
    if (!entry) {
      document.body.classList.remove("guide-open");
      libraryBrowse.hidden = false;
      libraryGuide.hidden = true;
      libraryGuide.innerHTML = "";
      document.title = "Rights Library — Adhikaar";
      toast("That guide was not found — browse the library instead");
      return;
    }
    document.body.classList.add("guide-open");
    libraryBrowse.hidden = true;
    libraryGuide.hidden = false;
    renderGuideCard(libraryGuide, entry, { confidence: "Good match", query: "", runnerUp: null, caseId: newCaseId(), library: true });
    document.title = `${entry.title} — Adhikaar Rights Library`;
    animateResultIn(libraryGuide);
    if (!skipScroll) {
      const top = libraryGuide.getBoundingClientRect().top + window.pageYOffset - 92;
      window.scrollTo({ top: Math.max(0, top), behavior: prefersReducedMotion() ? "auto" : "smooth" });
    }
  }

  function initLibrary() {
    if (!libraryGrid) return;
    wireGuideContainer(libraryGuide);
    const params = getParams();
    const catParam = params.get("cat");
    if (catParam && CATS[catParam]) libraryCat = catParam;
    renderLibraryCats();
    if (librarySearch) {
      const qParam = params.get("q");
      if (qParam) librarySearch.value = qParam;
      on(librarySearch, "input", renderLibrary);
    }
    on(libraryCats, "click", e => {
      const chip = e.target.closest(".chip");
      if (!chip) return;
      libraryCat = CATS[chip.dataset.cat] ? chip.dataset.cat : "all";
      $$(".chip", libraryCats).forEach(c => c.classList.toggle("active", c.dataset.cat === libraryCat));
      renderLibrary();
    });
    $$("[data-library-clear]").forEach(btn => {
      on(btn, "click", () => {
        libraryCat = "all";
        if (librarySearch) librarySearch.value = "";
        $$(".chip", libraryCats).forEach(c => c.classList.toggle("active", c.dataset.cat === "all"));
        renderLibrary();
        if (librarySearch) librarySearch.focus();
      });
    });
    renderLibrary();
    const guideParam = params.get("guide");
    if (guideParam) showLibraryGuide(guideParam, true);
  }

  /* ───── Slide page transitions between the static pages ───── */
  function initPageTransitions() {
    const main = document.querySelector("main");
    if (!main) return;
    document.addEventListener("click", e => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = e.target.closest && e.target.closest("a[href]");
      if (!link || link.target === "_blank" || link.hasAttribute("download") || link.dataset.noTransition !== undefined) return;
      const raw = link.getAttribute("href") || "";
      if (!raw || raw.charAt(0) === "#") return;
      if (/^(tel:|mailto:|sms:|javascript:)/i.test(raw)) return;
      let url;
      try { url = new URL(link.href, location.href); } catch (err) { return; }
      if (url.protocol !== "file:" && url.protocol !== "http:" && url.protocol !== "https:") return;
      if (url.protocol !== location.protocol || url.host !== location.host) return;
      if (url.pathname === location.pathname && url.search === location.search) return;
      if (!/\.html?$/i.test(url.pathname)) return;
      if (prefersReducedMotion()) return;
      e.preventDefault();
      navigateTo(url.href);
    });
    window.addEventListener("pageshow", e => {
      if (e.persisted) main.classList.remove("page-leaving");
    });
  }

  /* ───── Mobile navigation ───── */
  function initMobileMenu() {
    const toggle = $("#menuToggle");
    const menu = $("#mobileMenu");
    if (!toggle || !menu) return;

    function closeMenu(returnFocus) {
      if (!menu.classList.contains("open")) return;
      menu.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Open menu");
      if (returnFocus) toggle.focus();
    }

    function openMenu() {
      menu.classList.add("open");
      toggle.setAttribute("aria-expanded", "true");
      toggle.setAttribute("aria-label", "Close menu");
      if (G && !prefersReducedMotion()) {
        G.fromTo(menu, { opacity: 0, y: -8 }, { opacity: 1, y: 0, duration: 0.22, ease: "power2.out", clearProps: "opacity,transform" });
      }
    }

    toggle.addEventListener("click", () => {
      if (menu.classList.contains("open")) closeMenu(false);
      else openMenu();
    });

    menu.addEventListener("click", e => {
      if (e.target.closest("a")) closeMenu(false);
    });

    document.addEventListener("click", e => {
      if (!menu.classList.contains("open")) return;
      if (e.target.closest("#mobileMenu") || e.target.closest("#menuToggle")) return;
      closeMenu(false);
    });

    document.addEventListener("keydown", e => {
      if (e.key === "Escape" && menu.classList.contains("open")) closeMenu(true);
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 900) closeMenu(false);
    });
  }

  /* ───── PWA: install button + service worker ───── */
  function initPWA() {
    const installBtn = $("#installBtn");
    let deferred = null;
    window.addEventListener("beforeinstallprompt", e => {
      e.preventDefault();
      deferred = e;
      if (installBtn) installBtn.hidden = false;
    });
    on(installBtn, "click", async () => {
      if (!deferred) { if (installBtn) installBtn.hidden = true; return; }
      try {
        deferred.prompt();
        await deferred.userChoice;
      } catch (e) {}
      deferred = null;
      if (installBtn) installBtn.hidden = true;
    });
    window.addEventListener("appinstalled", () => {
      if (installBtn) installBtn.hidden = true;
      toast("Adhikaar installed — you can open it offline");
    });
    if ("serviceWorker" in navigator && (location.protocol === "https:" || location.protocol === "http:")) {
      const hadController = !!navigator.serviceWorker.controller;
      let reloadedForUpdate = false;
      navigator.serviceWorker.addEventListener("controllerchange", () => {
        // A newer service worker took over an already-open tab: reload once so the
        // fresh HTML/CSS/JS (not the previous cached build) is shown immediately.
        if (hadController && !reloadedForUpdate) {
          reloadedForUpdate = true;
          location.reload();
        }
      });
      window.addEventListener("load", () => {
        navigator.serviceWorker.register("sw.js").catch(() => {});
      });
    }
  }

  /* ───── Init ───── */
  initPageTransitions();
  wireGuideContainer(caseFile, { allowSuggestions: true });
  if (categoryRow || topicGrid) {
    renderCategories();
    setCategory("all");
  }
  if (queryInput) {
    updateCount();
    renderEmpty();
    initVoice();
  }
  initLibrary();
  if (docTabs) {
    renderDocTabs();
    const genParam = getParam("gen");
    const initialGen = GENERATORS.some(g => g.id === genParam) ? genParam : (GENERATORS[0] ? GENERATORS[0].id : "");
    selectGenerator(initialGen);
  }
  initDeadlines();
  if (helplineGrid) renderHelplines();
  initLSAPicker();
  initEligibility();
  if (glossaryGrid) renderGlossary();
  renderHistory();
  initMobileMenu();
  initPWA();

  // Stop speech if user leaves the page
  window.addEventListener("beforeunload", () => { if (canSpeak) { try { window.speechSynthesis.cancel(); } catch (e) {} } });
})();
