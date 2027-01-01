/* Adhikaar app logic — offline-first, storage-safe, no dependencies. */
(function () {
  "use strict";

  const KB = window.ADHIKAAR_KB || [];
  const CATS = window.ADHIKAAR_CATEGORIES || {};
  const M = window.AdhikaarMatcher;
  const GENERATORS = window.AdhikaarGenerators || [];
  const TOOLS = window.AdhikaarTools || { DEADLINES: [], HELPLINE_GROUPS: [] };
  const G = window.gsap || null;

  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));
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

  function downloadText(filename, text) {
    const blob = new Blob([text], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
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
    categoryRow.innerHTML = `<button class="chip active" type="button" data-cat="all">All</button>` +
      cats.map(cat => `<button class="chip" type="button" data-cat="${escapeHTML(cat)}">${escapeHTML(CATS[cat].label)}</button>`).join("");
    topicGrid.innerHTML = cats.map(cat => (
      `<button class="topic-card" type="button" data-cat="${escapeHTML(cat)}">` +
      `<span class="topic-icon" aria-hidden="true">${escapeHTML(CATS[cat].icon)}</span>` +
      `<strong>${escapeHTML(CATS[cat].label)}</strong><small>${escapeHTML(CATS[cat].blurb)}</small></button>`
    )).join("");
  }

  function setCategory(cat) {
    activeCat = CATS[cat] ? cat : "all";
    $$(".chip", categoryRow).forEach(c => c.classList.toggle("active", c.dataset.cat === activeCat));
    $$(".topic-card", topicGrid).forEach(c => c.classList.toggle("active", c.dataset.cat === activeCat));
    $("#activeTopic").textContent = activeCat === "all" ? "All topics" : CATS[activeCat].label;
  }

  categoryRow.addEventListener("click", e => {
    const chip = e.target.closest(".chip");
    if (!chip) return;
    setCategory(chip.dataset.cat);
    if (queryInput.value.trim() && $("#caseFile").querySelector(".result-card-inner, .no-match")) submitQuery();
  });

  topicGrid.addEventListener("click", e => {
    const card = e.target.closest(".topic-card");
    if (!card) return;
    setCategory(card.dataset.cat);
    const box = $("#searchBox");
    box.scrollIntoView({ behavior: "smooth", block: "center" });
    setTimeout(() => queryInput.focus(), 350);
  });

  /* ───── Guidance rendering ───── */
  function renderEmpty(message) {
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

  function animateResultIn() {
    if (G && !prefersReducedMotion()) {
      G.fromTo(caseFile.children,
        { opacity: 0, y: 14 },
        { opacity: 1, y: 0, duration: 0.42, ease: "power2.out", clearProps: "opacity,transform" }
      );
      return;
    }
    resultSection.classList.remove("result-visible");
    void resultSection.offsetWidth;
    resultSection.classList.add("result-visible");
  }

  function renderResult(result, query) {
    if (!result || !result.entry) {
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
      resultMeta.textContent = "No confident match";
      animateResultIn();
      return;
    }

    const entry = result.entry;
    const confidence = result.confidence || "Good match";
    const caseId = "AK-" + Math.floor(1000 + Math.random() * 9000);
    const saved = getHistory().some(item => item.entryId === entry.id);
    const related = result.runnerUp && result.runnerUp.id !== entry.id
      ? `<div class="related-row"><span>Related topic:</span><button class="related-btn" type="button" data-id="${escapeHTML(result.runnerUp.id)}">${escapeHTML(result.runnerUp.title)}</button></div>`
      : "";

    caseFile.innerHTML = `
      <article class="result-card-inner">
        <header class="result-header">
          <div>
            <span class="result-kicker">${escapeHTML(categoryLabel(entry.cat))}</span>
            <div class="case-id">CASE ${caseId}</div>
          </div>
          <span class="confidence ${confidenceTone(confidence)}"><span class="confidence-dot"></span>${escapeHTML(confidence)}</span>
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
            <ol class="steps-list">${entry.steps.map((s, i) => `<li><span class="step-number">${i + 1}</span><span>${escapeHTML(s)}</span></li>`).join("")}</ol>
          </section>

          <section class="guidance-block">
            <div class="block-title"><span>03</span> Documents to keep</div>
            <ul class="docs-list">${entry.docs.map(d => `<li>${escapeHTML(d)}</li>`).join("")}</ul>
          </section>

          <div class="help-box">
            <strong>Where to go / who can help</strong>
            <p>${escapeHTML(entry.help)}</p>
          </div>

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
      </article>`;

    resultMeta.textContent = `${confidence} · ${categoryLabel(entry.cat)}`;
    const guidanceText = guidanceTextFor(entry);

    $("#copyGuidance").addEventListener("click", async () => {
      const ok = await copyText(guidanceText);
      toast(ok ? "Guidance copied" : "Copy is unavailable in this browser");
    });

    $("#saveGuidance").addEventListener("click", function () {
      addToHistory(entry, query || "");
      this.textContent = "Saved ✓";
      this.classList.add("is-saved");
      this.disabled = true;
      toast("Saved to your cases");
    });

    $("#shareGuidance").addEventListener("click", async () => {
      if (navigator.share) {
        try { await navigator.share({ title: entry.title, text: guidanceText }); return; } catch (e) { return; }
      }
      const ok = await copyText(guidanceText);
      toast(ok ? "Guidance copied — ready to share" : "Sharing is unavailable here");
    });

    $("#downloadGuidance").addEventListener("click", () => {
      downloadText(`Adhikaar_${entry.id}.txt`, guidanceText);
      toast("Guidance downloaded");
    });

    $("#listenGuidance").addEventListener("click", function () {
      toggleSpeak(guidanceText, this);
    });

    animateResultIn();
  }

  caseFile.addEventListener("click", e => {
    const sug = e.target.closest(".suggestion");
    if (sug) {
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
    const rel = e.target.closest(".related-btn");
    if (rel) {
      const entry = M.findById(rel.dataset.id);
      if (entry) renderResult({ entry, confidence: "Good match", runnerUp: null }, queryInput.value.trim());
    }
  });

  function submitQuery() {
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
    label.textContent = "Finding guidance…";
    setTimeout(() => {
      let result = null;
      try { result = M.match(query, { category: activeCat }); } catch (e) { result = null; }
      renderResult(result, query);
      submitBtn.classList.remove("loading");
      label.textContent = "Get my guidance";
      resultSection.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }, 260);
  }

  function updateCount() {
    const count = queryInput.value.length;
    charCount.textContent = `${count}/600`;
    searchHint.textContent = count > 520 ? "Keep it short and focused." : "You can write in English, Hindi or Hinglish.";
  }

  queryInput.addEventListener("input", updateCount);
  queryInput.addEventListener("keydown", e => {
    if ((e.ctrlKey || e.metaKey) && e.key === "Enter") submitQuery();
  });
  submitBtn.addEventListener("click", submitQuery);
  $("#clearQuery").addEventListener("click", () => {
    queryInput.value = "";
    updateCount();
    queryInput.focus();
  });

  $$("[data-ex]").forEach(btn => {
    btn.addEventListener("click", () => {
      queryInput.value = btn.dataset.ex || "";
      updateCount();
      queryInput.focus();
      const box = $("#searchBox");
      box.classList.add("focused");
      setTimeout(() => box.classList.remove("focused"), 500);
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
    const list = getHistory();
    historyCount.textContent = `${list.length} saved`;
    if (!list.length) {
      historyList.innerHTML = `<div class="history-empty">No saved cases yet. Search for your situation and click <strong>Save case</strong> to keep it here for later.</div>`;
      return;
    }
    historyList.innerHTML = list.map(item => {
      const entry = M.findById(item.entryId);
      const date = new Date(item.savedAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
      return `<div class="history-item">
        <button class="history-open" type="button" data-id="${escapeHTML(item.entryId)}">
          <strong>${escapeHTML(entry.title)}</strong>
          <span>${escapeHTML(item.query || "")}</span>
          <small>${escapeHTML(date)} · ${escapeHTML(categoryLabel(entry.cat))}</small>
        </button>
        <button class="history-delete" type="button" data-delete="${escapeHTML(item.entryId)}" aria-label="Delete saved case">✕</button>
      </div>`;
    }).join("") + `<div class="history-clear-row"><button class="example-rti" type="button" id="historyClear">Clear all saved cases</button></div>`;
  }

  function addToHistory(entry, query) {
    const list = getHistory().filter(item => item.entryId !== entry.id);
    list.unshift({ entryId: entry.id, query, savedAt: Date.now() });
    store.set(HISTORY_KEY, list.slice(0, 30));
    renderHistory();
  }

  historyList.addEventListener("click", e => {
    const open = e.target.closest(".history-open");
    if (open) {
      const entry = M.findById(open.dataset.id);
      if (!entry) { toast("This saved case is no longer available"); return; }
      const item = getHistory().find(i => i.entryId === open.dataset.id);
      queryInput.value = item && item.query ? item.query : "";
      updateCount();
      setCategory("all");
      renderResult({ entry, confidence: "Saved case", runnerUp: null }, queryInput.value);
      resultSection.scrollIntoView({ behavior: "smooth", block: "nearest" });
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
    docOutput.textContent = currentDocText || DOC_PLACEHOLDER;
    docDraftBadge.textContent = label || (currentDocText ? "Ready" : "Draft");
    docPreviewCard.classList.toggle("ready", !!currentDocText);
  }

  function selectGenerator(id) {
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
    docTabs.innerHTML = GENERATORS.map(g => `<button class="doc-tab" type="button" role="tab" data-gen="${escapeHTML(g.id)}" aria-selected="false">${escapeHTML(g.label)}</button>`).join("");
    const count = $("#docCount");
    if (count) count.textContent = `${GENERATORS.length} templates`;
  }

  docTabs.addEventListener("click", e => {
    const tab = e.target.closest(".doc-tab");
    if (tab) selectGenerator(tab.dataset.gen);
  });

  docFields.addEventListener("input", () => {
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

  $("#docGenerate").addEventListener("click", () => generateDocument(true));

  $("#docExample").addEventListener("click", () => {
    if (!currentGen) return;
    applyValuesToForm(currentGen, currentGen.example || {});
    hasGeneratedDoc = true;
    const text = buildCurrentDoc();
    setPreview(text, "Example draft");
    saveDraft(currentGen.id, readFormValues(currentGen), text);
    toast("Example filled — edit it for your situation");
  });

  $("#docClear").addEventListener("click", () => {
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

  $("#docCopy").addEventListener("click", async () => {
    if (!requireDocText()) return;
    const ok = await copyText(currentDocText);
    toast(ok ? "Document copied" : "Copy is unavailable in this browser");
  });

  $("#docDownload").addEventListener("click", () => {
    if (!requireDocText()) return;
    downloadText((currentGen && currentGen.filename) || "Adhikaar_Document.txt", currentDocText);
    toast("Document downloaded");
  });

  $("#docPrint").addEventListener("click", () => {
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

  $("#docListen").addEventListener("click", function () {
    if (!requireDocText()) return;
    toggleSpeak(currentDocText, this);
  });

  /* ───── Deadline calculator ───── */
  const deadlineType = $("#deadlineType");
  const deadlineDate = $("#deadlineDate");
  const deadlineDateLabel = $("#deadlineDateLabel");
  const deadlineResult = $("#deadlineResult");

  function initDeadlines() {
    deadlineType.innerHTML = TOOLS.DEADLINES.map(d => `<option value="${escapeHTML(d.id)}">${escapeHTML(d.label)}</option>`).join("");
    deadlineDate.value = localISODate();
    syncDeadlineLabel();
  }

  function currentScenario() {
    return TOOLS.DEADLINES.find(d => d.id === deadlineType.value) || TOOLS.DEADLINES[0];
  }

  function syncDeadlineLabel() {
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
    const sc = currentScenario();
    if (!sc) return;
    const start = parseISODate(deadlineDate.value);
    if (!start) {
      toast("Choose a valid start date");
      deadlineDate.focus();
      return;
    }
    const rows = sc.milestones.map(ms => {
      const target = addOffset(start, ms.add);
      const diff = diffDays(target);
      let cls = "ok", status;
      if (diff < 0) { cls = "overdue"; status = `passed ${Math.abs(diff)} day${Math.abs(diff) === 1 ? "" : "s"} ago`; }
      else if (diff === 0) { cls = "soon"; status = "Today"; }
      else { cls = diff <= 7 ? "soon" : "ok"; status = `in ${diff} day${diff === 1 ? "" : "s"}`; }
      return `<li class="deadline-item ${cls}">
        <div><strong>${escapeHTML(ms.label)}</strong><span class="deadline-date">${escapeHTML(formatLongDate(target))}</span></div>
        <span class="deadline-status">${escapeHTML(status)}</span>
        ${ms.note ? `<p class="deadline-note">${escapeHTML(ms.note)}</p>` : ""}
      </li>`;
    }).join("");
    deadlineResult.innerHTML = `
      <p class="deadline-summary"><strong>${escapeHTML(sc.label)}</strong><br>Start date: ${escapeHTML(formatLongDate(start))}</p>
      <ul class="deadline-list">${rows}</ul>
      <p class="deadline-tip">${escapeHTML(sc.note || "")}</p>
      <p class="deadline-tip">Dates are calculated from the date you entered. Court holidays, state rules and facts can change the computation — verify before relying on a deadline.</p>`;
  }

  deadlineType.addEventListener("change", () => {
    syncDeadlineLabel();
    if (deadlineResult.innerHTML.trim()) calculateDeadline();
  });
  $("#calcDeadline").addEventListener("click", calculateDeadline);
  deadlineDate.addEventListener("keydown", e => { if (e.key === "Enter") calculateDeadline(); });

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

  helplineSearch.addEventListener("input", renderHelplines);

  /* ───── Voice input ───── */
  function initVoice() {
    const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const btn = $("#voiceBtn");
    const lang = $("#voiceLang");
    const hint = $("#voiceHint");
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
      installBtn.hidden = false;
    });
    installBtn.addEventListener("click", async () => {
      if (!deferred) { installBtn.hidden = true; return; }
      try {
        deferred.prompt();
        await deferred.userChoice;
      } catch (e) {}
      deferred = null;
      installBtn.hidden = true;
    });
    window.addEventListener("appinstalled", () => {
      installBtn.hidden = true;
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
  renderCategories();
  setCategory("all");
  updateCount();
  renderEmpty();
  renderDocTabs();
  selectGenerator(GENERATORS[0] ? GENERATORS[0].id : "");
  initDeadlines();
  renderHelplines();
  renderHistory();
  initVoice();
  initMobileMenu();
  initPWA();

  // Stop speech if user leaves the page
  window.addEventListener("beforeunload", () => { if (canSpeak) { try { window.speechSynthesis.cancel(); } catch (e) {} } });
})();
