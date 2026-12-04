(function () {
  "use strict";

  const STORAGE_KEY = "faiskola_teszt_progress_v1";
  const THEME_KEY = "faiskola_teszt_theme_v1";
  const LETTERS = ["a", "b", "c", "d", "e", "f"];

  const CATEGORY_MAP = {
    "set-zh-2025": "sample",
    "set-0": "sample",
    "set-photo-exam": "sample",
    "set-1": "basics",
    "set-2": "basics",
    "set-3": "basics",
    "set-4": "basics",
    "set-5": "veg",
    "set-6": "veg",
    "set-7": "veg",
    "set-8": "veg",
    "set-9": "rootstock",
    "set-10": "rootstock",
    "set-11": "rootstock",
    "set-12": "rootstock",
    "set-13": "rootstock",
    "set-14": "veg",
    "set-v2-1": "v2",
    "set-v2-2": "v2",
    "set-v2-3": "v2",
    "set-v2-4": "v2",
    "set-v2-5": "v2",
    "set-v2-6": "v2"
  };

  /* ------------------------------------------------------------------------
     State
     ------------------------------------------------------------------------ */
  const state = {
    allSets: [],
    glossary: [],
    glossaryCat: "all",
    glossaryQuery: "",
    glossaryRecallMode: false,
    glossaryRevealed: new Set(),
    filter: "all",
    progress: loadProgress(),
    activeSet: null,        // cloned working set object
    mode: "exam",           // "exam" | "practice"
    shuffleOptions: false,
    showKey: false,
    evaluated: false,
    answers: {},            // qId -> Set<number>
    checkedQuestions: {},   // qId -> boolean (used in practice mode)
    timerSeconds: 0,
    timerId: null
  };

  /* ------------------------------------------------------------------------
     DOM References
     ------------------------------------------------------------------------ */
  const el = {
    homeView: document.getElementById("home-view"),
    glossaryView: document.getElementById("glossary-view"),
    quizView: document.getElementById("quiz-view"),
    setsGrid: document.getElementById("sets-grid"),
    statTotalSets: document.getElementById("stat-total-sets"),
    statCompleted: document.getElementById("stat-completed"),
    statAverage: document.getElementById("stat-average"),
    brandHomeBtn: document.getElementById("brand-home-btn"),
    navTestsBtn: document.getElementById("nav-tests-btn"),
    navGlossaryBtn: document.getElementById("nav-glossary-btn"),
    navBackBtn: document.getElementById("nav-back-btn"),
    themeToggleBtn: document.getElementById("theme-toggle-btn"),
    themeIconMoon: document.getElementById("theme-icon-moon"),
    themeIconSun: document.getElementById("theme-icon-sun"),
    randomScopeSelect: document.getElementById("random-scope-select"),
    startRandomBtn: document.getElementById("start-random-btn"),
    resetProgressBtn: document.getElementById("reset-progress-btn"),
    filterTabs: Array.from(document.querySelectorAll("#home-view .filter-tab")),

    glossaryCount: document.getElementById("glossary-count"),
    glossarySearch: document.getElementById("glossary-search"),
    glossaryRecallBtn: document.getElementById("glossary-recall-btn"),
    glossaryCatTabs: Array.from(document.querySelectorAll("#glossary-cat-tabs .filter-tab")),
    glossaryGrid: document.getElementById("glossary-grid"),

    quizBadge: document.getElementById("quiz-badge"),
    quizTitle: document.getElementById("quiz-title"),
    quizSubtitle: document.getElementById("quiz-subtitle"),
    modeExamBtn: document.getElementById("mode-exam-btn"),
    modePracticeBtn: document.getElementById("mode-practice-btn"),
    quizTimer: document.getElementById("quiz-timer"),
    toggleKeyBtn: document.getElementById("toggle-key-btn"),
    shuffleOptsBtn: document.getElementById("shuffle-opts-btn"),
    printBtn: document.getElementById("print-btn"),
    qDots: document.getElementById("q-dots"),
    qProgressText: document.getElementById("q-progress-text"),
    resultCard: document.getElementById("result-card"),
    questionsList: document.getElementById("questions-list"),
    quizSubmitBar: document.getElementById("quiz-submit-bar"),
    submitStatusText: document.getElementById("submit-status-text"),
    restartQuizBtn: document.getElementById("restart-quiz-btn"),
    evaluateQuizBtn: document.getElementById("evaluate-quiz-btn")
  };

  /* ------------------------------------------------------------------------
     Helpers
     ------------------------------------------------------------------------ */
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function loadProgress() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch (_) {
      return {};
    }
  }

  function saveProgress() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.progress));
    } catch (_) {
      // ignore storage errors in restricted environments
    }
  }

  function initTheme() {
    let saved = null;
    try {
      saved = localStorage.getItem(THEME_KEY);
    } catch (_) {
      saved = null;
    }
    const prefersDark =
      window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
    applyTheme(saved || (prefersDark ? "dark" : "light"));
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    const isDark = theme === "dark";
    el.themeIconMoon.classList.toggle("hidden", isDark);
    el.themeIconSun.classList.toggle("hidden", !isDark);
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch (_) {
      // ignore
    }
  }

  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  function cloneQuestionWithOptionShuffle(q, shouldShuffle) {
    const cloned = {
      ...q,
      options: q.options.map((o) => (Array.isArray(o) ? o.slice() : o)),
      correct: q.correct.slice()
    };
    if (!shouldShuffle) return cloned;

    const indexed = cloned.options.map((opt, idx) => ({
      opt,
      isCorrect: cloned.correct.includes(idx)
    }));
    const shuffled = shuffleArray(indexed);
    cloned.options = shuffled.map((item) => item.opt);
    cloned.correct = shuffled
      .map((item, idx) => (item.isCorrect ? idx : -1))
      .filter((idx) => idx !== -1);
    return cloned;
  }

  function isQuestionCorrect(q, selectedSet) {
    if (!selectedSet || selectedSet.size === 0) return false;
    if (selectedSet.size !== q.correct.length) return false;
    return q.correct.every((idx) => selectedSet.has(idx));
  }

  function getHungarianGrade(pct) {
    if (pct >= 90) return { num: 5, label: "Jeles (5)", pass: true };
    if (pct >= 80) return { num: 4, label: "Jó (4)", pass: true };
    if (pct >= 65) return { num: 3, label: "Közepes (3)", pass: true };
    if (pct >= 50) return { num: 2, label: "Elégséges (2)", pass: true };
    return { num: 1, label: "Elégtelen (1)", pass: false };
  }

  function formatTime(sec) {
    const m = String(Math.floor(sec / 60)).padStart(2, "0");
    const s = String(sec % 60).padStart(2, "0");
    return `${m}:${s}`;
  }

  function stopTimer() {
    if (state.timerId) {
      clearInterval(state.timerId);
      state.timerId = null;
    }
  }

  function startTimer() {
    stopTimer();
    state.timerSeconds = 0;
    el.quizTimer.textContent = "00:00";
    state.timerId = setInterval(() => {
      state.timerSeconds += 1;
      el.quizTimer.textContent = formatTime(state.timerSeconds);
    }, 1000);
  }

  /* ------------------------------------------------------------------------
     Home / Library Rendering
     ------------------------------------------------------------------------ */
  function renderHomeStats() {
    const totalSets = state.allSets.length;
    const totalQuestions = state.allSets.reduce((acc, s) => acc + s.questions.length, 0);
    el.statTotalSets.textContent = String(totalSets);
    el.statTotalSets.nextElementSibling.textContent = `Feladatsor (${totalQuestions} kérdés)`;

    const completedEntries = state.allSets
      .map((s) => state.progress[s.id])
      .filter(Boolean);

    el.statCompleted.textContent = `${completedEntries.length} / ${totalSets}`;

    if (completedEntries.length === 0) {
      el.statAverage.textContent = "–";
    } else {
      const avg = Math.round(
        completedEntries.reduce((sum, item) => sum + item.bestPct, 0) / completedEntries.length
      );
      el.statAverage.textContent = `${avg}%`;
    }
  }

  function renderSetsGrid() {
    const filtered = state.allSets.filter((setObj) => {
      if (state.filter === "all") return true;
      return CATEGORY_MAP[setObj.id] === state.filter;
    });

    el.setsGrid.innerHTML = filtered
      .map((setObj) => {
        const rec = state.progress[setObj.id];
        let scoreBadge = "";
        if (rec) {
          const cls =
            rec.bestPct >= 80
              ? "badge-score-good"
              : rec.bestPct >= 50
              ? "badge-score-mid"
              : "badge-score-low";
          scoreBadge = `<span class="badge ${cls}" title="Legjobb eredmény (${rec.attempts} próbálkozás)">Legjobb: ${rec.bestPct}%</span>`;
        }

        const isFeatured = Boolean(setObj.featured);
        const isV2 = setObj.version === "v2";
        const isSample = setObj.number === 0 || setObj.id === "set-photo-exam";
        const badgeClass = isFeatured
          ? "badge badge-featured"
          : isSample
          ? "badge badge-sample"
          : isV2
          ? "badge badge-v2"
          : "badge";
        const cardClass = isFeatured
          ? "set-card set-card-featured"
          : isV2
          ? "set-card set-card-v2"
          : "set-card";
        const sourcesHtml = (setObj.sources || [])
          .map((src) => `<span class="meta-pill">${escapeHtml(src)}</span>`)
          .join("");

        return `
          <article class="${cardClass}">
            <div class="set-card-head">
              <span class="${badgeClass}">${escapeHtml(setObj.badge)}</span>
              ${scoreBadge}
            </div>
            <h3>${escapeHtml(setObj.title)}</h3>
            <p class="set-card-desc">${escapeHtml(setObj.subtitle)}</p>
            <div class="set-card-meta">
              <span class="meta-pill">${setObj.questions.length} kérdés</span>
              ${sourcesHtml}
            </div>
            <div class="set-card-actions">
              <button type="button" class="btn btn-primary btn-sm" data-open-set="${escapeHtml(setObj.id)}" data-open-mode="exam">
                Vizsgamód
              </button>
              <button type="button" class="btn btn-soft btn-sm" data-open-set="${escapeHtml(setObj.id)}" data-open-mode="practice">
                Gyakorlás
              </button>
              <button type="button" class="btn btn-sm" data-open-set="${escapeHtml(setObj.id)}" data-open-mode="key" title="Megoldókulcs megtekintése">
                Kulcs
              </button>
            </div>
          </article>
        `;
      })
      .join("");
  }

  function normalizeText(str) {
    return String(str)
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
  }

  function renderGlossary() {
    const q = normalizeText(state.glossaryQuery.trim());
    const filtered = state.glossary.filter((item) => {
      if (state.glossaryCat !== "all" && item.category !== state.glossaryCat) return false;
      if (!q) return true;
      return (
        normalizeText(item.term).includes(q) ||
        normalizeText(item.definition).includes(q) ||
        normalizeText(item.categoryLabel).includes(q)
      );
    });

    el.glossaryCount.textContent = String(filtered.length);
    el.glossaryRecallBtn.textContent = state.glossaryRecallMode
      ? "Kikérdező mód: BE"
      : "Kikérdező mód: KI";
    el.glossaryRecallBtn.classList.toggle("btn-primary", state.glossaryRecallMode);
    el.glossaryRecallBtn.classList.toggle("btn-soft", !state.glossaryRecallMode);

    if (filtered.length === 0) {
      el.glossaryGrid.innerHTML = `
        <div class="glossary-empty">
          Nincs a keresésnek megfelelő fogalom. Próbálj másik kulcsszót vagy válts az „Összes” témakörre!
        </div>
      `;
      return;
    }

    el.glossaryGrid.innerHTML = filtered
      .map((item) => {
        const isHidden = state.glossaryRecallMode && !state.glossaryRevealed.has(item.term);
        const bodyHtml = isHidden
          ? `<button type="button" class="btn btn-soft btn-sm glossary-reveal-btn" data-reveal-term="${escapeHtml(item.term)}">Definíció megmutatása</button>`
          : `<p class="glossary-def">${escapeHtml(item.definition)}</p>`;

        return `
          <article class="glossary-card">
            <div class="glossary-card-head">
              <h2 class="glossary-term">${escapeHtml(item.term)}</h2>
              <span class="badge">${escapeHtml(item.categoryLabel)}</span>
            </div>
            ${bodyHtml}
          </article>
        `;
      })
      .join("");
  }

  function showHomeView() {
    stopTimer();
    state.activeSet = null;
    el.quizView.classList.add("hidden");
    el.glossaryView.classList.add("hidden");
    el.navBackBtn.classList.add("hidden");
    el.homeView.classList.remove("hidden");
    el.navTestsBtn.classList.add("active");
    el.navGlossaryBtn.classList.remove("active");
    renderHomeStats();
    renderSetsGrid();
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  function showGlossaryView() {
    stopTimer();
    state.activeSet = null;
    el.quizView.classList.add("hidden");
    el.homeView.classList.add("hidden");
    el.navBackBtn.classList.add("hidden");
    el.glossaryView.classList.remove("hidden");
    el.navTestsBtn.classList.remove("active");
    el.navGlossaryBtn.classList.add("active");
    renderGlossary();
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  /* ------------------------------------------------------------------------
     Quiz Session Launch & Random Generator
     ------------------------------------------------------------------------ */
  function openSet(setObj, options = {}) {
    const mode = options.mode === "practice" ? "practice" : "exam";
    const showKey = Boolean(options.showKey);
    const keepShuffle = options.keepShuffle !== undefined ? options.keepShuffle : state.shuffleOptions;

    state.mode = mode;
    state.showKey = showKey;
    state.shuffleOptions = keepShuffle;
    state.evaluated = false;
    state.answers = {};
    state.checkedQuestions = {};

    state.activeSet = {
      ...setObj,
      sourceSet: setObj,
      questions: setObj.questions.map((q) => cloneQuestionWithOptionShuffle(q, state.shuffleOptions))
    };

    el.homeView.classList.add("hidden");
    el.glossaryView.classList.add("hidden");
    el.quizView.classList.remove("hidden");
    el.navBackBtn.classList.remove("hidden");
    el.navTestsBtn.classList.add("active");
    el.navGlossaryBtn.classList.remove("active");

    renderQuizHeader();
    renderQuizWorkspace();

    if (!showKey) {
      startTimer();
    } else {
      stopTimer();
      el.quizTimer.textContent = "Kulcs";
    }

    window.scrollTo({ top: 0, behavior: "instant" });
  }

  function buildRandomSet(scope) {
    const matchingSets = state.allSets.filter((s) => {
      if (scope === "all") return true;
      return CATEGORY_MAP[s.id] === scope;
    });

    const pool = [];
    matchingSets.forEach((s) => {
      s.questions.forEach((q) => pool.push(q));
    });

    // Balance: include up to 2 diagram questions, 1 order question, and fill rest randomly
    const diagrams = shuffleArray(pool.filter((q) => Boolean(q.diagram)));
    const orders = shuffleArray(pool.filter((q) => q.type === "order"));
    const regular = shuffleArray(pool.filter((q) => !q.diagram && q.type !== "order"));

    const chosen = [];
    const usedIds = new Set();

    function pickFrom(list, maxCount) {
      let count = 0;
      for (const item of list) {
        if (count >= maxCount || chosen.length >= 20) break;
        if (!usedIds.has(item.id)) {
          usedIds.add(item.id);
          chosen.push(item);
          count += 1;
        }
      }
    }

    pickFrom(orders, 1);
    pickFrom(diagrams, 2);
    pickFrom(regular, 17);
    if (chosen.length < 20) {
      pickFrom(shuffleArray(pool), 20 - chosen.length);
    }

    const scopeLabels = {
      all: "Teljes tananyag",
      v2: "V2 tesztsorok – teljes tananyag",
      basics: "Alapok, magtermesztés, klón & vírus",
      veg: "Dugványozás, bujtás, oltás & szemzés",
      rootstock: "Alanytáblázat & agrotechnika"
    };

    return {
      id: "random-exam",
      number: 99,
      version: scope === "v2" ? "v2" : undefined,
      badge: scope === "v2" ? "V2 • Véletlen vizsga" : "Véletlen vizsga",
      title: `Véletlen próbavizsga – ${scopeLabels[scope] || "Teljes tananyag"}`,
      subtitle: "20 véletlenszerűen összeállított, vegyes típusú kérdés a választott témakörből",
      sources: [scopeLabels[scope] || "Vegyes"],
      isEphemeral: true,
      questions: shuffleArray(chosen)
    };
  }

  /* ------------------------------------------------------------------------
     Quiz Rendering
     ------------------------------------------------------------------------ */
  function renderQuizHeader() {
    const s = state.activeSet;
    el.quizBadge.textContent = s.badge;
    el.quizBadge.className = s.featured
      ? "badge badge-featured"
      : s.number === 0 || s.id === "set-photo-exam"
      ? "badge badge-sample"
      : s.version === "v2"
      ? "badge badge-v2"
      : "badge";
    el.quizTitle.textContent = s.title;
    el.quizSubtitle.textContent = s.subtitle;

    el.modeExamBtn.classList.toggle("active", state.mode === "exam");
    el.modePracticeBtn.classList.toggle("active", state.mode === "practice");
    el.toggleKeyBtn.classList.toggle("btn-soft", state.showKey);
    el.toggleKeyBtn.textContent = state.showKey ? "Megoldókulcs: BE" : "Megoldókulcs";
    el.shuffleOptsBtn.classList.toggle("btn-soft", state.shuffleOptions);
    el.shuffleOptsBtn.textContent = state.shuffleOptions ? "Keverés: BE" : "Keverés";
  }

  function renderQuizWorkspace() {
    renderNavigator();
    renderResultBanner();
    renderQuestionsList();
    renderSubmitBar();
  }

  function renderNavigator() {
    const qs = state.activeSet.questions;
    let answeredCount = 0;

    el.qDots.innerHTML = qs
      .map((q, idx) => {
        const sel = state.answers[q.id];
        const hasAns = sel && sel.size > 0;
        if (hasAns) answeredCount += 1;

        const isRevealed = state.evaluated || Boolean(state.checkedQuestions[q.id]);
        let cls = "q-dot";
        if (isRevealed) {
          cls += isQuestionCorrect(q, sel) ? " correct" : " wrong";
        } else if (hasAns) {
          cls += " answered";
        }

        return `<button type="button" class="${cls}" data-jump-q="${idx}" aria-label="${idx + 1}. kérdés">${idx + 1}</button>`;
      })
      .join("");

    el.qProgressText.textContent = `${answeredCount} / ${qs.length}`;
  }

  function renderResultBanner() {
    if (!state.evaluated) {
      el.resultCard.classList.add("hidden");
      el.resultCard.innerHTML = "";
      return;
    }

    const qs = state.activeSet.questions;
    let correctCount = 0;
    const wrongQuestions = [];

    qs.forEach((q) => {
      if (isQuestionCorrect(q, state.answers[q.id])) {
        correctCount += 1;
      } else {
        wrongQuestions.push(q);
      }
    });

    const pct = Math.round((correctCount / qs.length) * 100);
    const grade = getHungarianGrade(pct);

    el.resultCard.classList.remove("hidden");
    el.resultCard.innerHTML = `
      <div class="result-top">
        <div>
          <div class="result-score-big">${correctCount} / ${qs.length} pont (${pct}%)</div>
          <div class="quiz-subtitle">Eltelt idő: ${formatTime(state.timerSeconds)} • Helyes válaszok aránya</div>
        </div>
        <span class="result-grade ${grade.pass ? "grade-pass" : "grade-fail"}">${grade.label}</span>
      </div>
      <div class="result-bar" aria-hidden="true">
        <div class="result-bar-fill" style="width: ${pct}%"></div>
      </div>
      <div class="result-actions">
        <button type="button" class="btn btn-primary btn-sm" id="res-restart-btn">Feladatsor újrakezdése</button>
        ${
          wrongQuestions.length > 0
            ? `<button type="button" class="btn btn-soft btn-sm" id="res-retry-wrong-btn">Csak a hibásak újrapróbálása (${wrongQuestions.length})</button>`
            : ""
        }
        <button type="button" class="btn btn-sm" id="res-home-btn">Másik feladatsor választása</button>
      </div>
    `;

    const restartBtn = document.getElementById("res-restart-btn");
    const retryWrongBtn = document.getElementById("res-retry-wrong-btn");
    const homeBtn = document.getElementById("res-home-btn");

    if (restartBtn) {
      restartBtn.addEventListener("click", () => {
        openSet(state.activeSet.sourceSet, {
          mode: state.mode,
          showKey: false,
          keepShuffle: state.shuffleOptions
        });
      });
    }

    if (retryWrongBtn) {
      retryWrongBtn.addEventListener("click", () => {
        const retrySet = {
          id: `${state.activeSet.id}-retry`,
          number: state.activeSet.number,
          badge: "Javító gyakorlás",
          title: `${state.activeSet.title} – Hibás kérdések`,
          subtitle: `Az előző kitöltésben elrontott ${wrongQuestions.length} kérdés célzott ismétlése`,
          sources: state.activeSet.sources,
          isEphemeral: true,
          questions: wrongQuestions
        };
        openSet(retrySet, { mode: "practice", showKey: false, keepShuffle: state.shuffleOptions });
      });
    }

    if (homeBtn) {
      homeBtn.addEventListener("click", showHomeView);
    }
  }

  function renderSubmitBar() {
    if (state.showKey) {
      el.quizSubmitBar.classList.add("hidden");
      return;
    }
    el.quizSubmitBar.classList.remove("hidden");

    const qs = state.activeSet.questions;
    const answered = qs.filter((q) => state.answers[q.id] && state.answers[q.id].size > 0).length;

    if (state.evaluated) {
      el.submitStatusText.textContent = "A feladatsor kiértékelve. Görgess fel az összegzéshez, vagy kezdj új kitöltést.";
      el.evaluateQuizBtn.textContent = "Újra kiértékelés";
      el.evaluateQuizBtn.disabled = true;
    } else {
      el.evaluateQuizBtn.disabled = false;
      el.evaluateQuizBtn.textContent = "Feladatsor kiértékelése";
      el.submitStatusText.textContent =
        answered === qs.length
          ? `Mind a ${qs.length} kérdésre válaszoltál – készen állsz a kiértékelésre!`
          : `Megválaszolva: ${answered} / ${qs.length} kérdés.`;
    }
  }

  function renderQuestionsList() {
    const qs = state.activeSet.questions;
    const diagrams = window.FAISKOLA_DIAGRAMS || {};

    el.questionsList.innerHTML = qs
      .map((q, idx) => {
        const sel = state.answers[q.id] || new Set();
        const isChecked = state.evaluated || Boolean(state.checkedQuestions[q.id]);
        const revealSolution = isChecked || state.showKey;
        const locked = state.evaluated || Boolean(state.checkedQuestions[q.id]) || state.showKey;
        const isCorrect = isQuestionCorrect(q, sel);

        let cardClass = "q-card";
        let statusTag = "";
        if (isChecked) {
          cardClass += isCorrect ? " state-correct" : " state-wrong";
          statusTag = isCorrect
            ? `<span class="q-status-tag ok">Helyes</span>`
            : `<span class="q-status-tag err">Hibás</span>`;
        }

        const hintHtml = q.hint
          ? `<span class="q-hint">(${escapeHtml(q.hint)})</span>`
          : q.type === "multi"
          ? `<span class="q-hint">(Több jó válasz lehetséges)</span>`
          : "";

        let diagramHtml = "";
        if (q.diagram && diagrams[q.diagram]) {
          const d = diagrams[q.diagram];
          diagramHtml = `
            <div class="diagram-box">
              ${d.svg}
              ${d.caption ? `<div class="diagram-caption">${escapeHtml(d.caption)}</div>` : ""}
            </div>
          `;
        }

        let optionsHtml = "";
        if (q.type === "order") {
          const orderGridClass = q.options.length === 4 ? "order-grid cols-4" : "order-grid";
          optionsHtml = `
            <div class="${orderGridClass}" role="group" aria-label="${idx + 1}. kérdés sorrend-opciók">
              ${q.options
                .map((colItems, optIdx) => {
                  const isSel = sel.has(optIdx);
                  const isAns = q.correct.includes(optIdx);
                  let colClass = "order-col";
                  let colHeadSuffix = "";

                  if (revealSolution) {
                    if (isAns) {
                      colClass += " is-correct";
                      colHeadSuffix = "<span>(Helyes sorrend)</span>";
                    } else if (isSel && !isAns) {
                      colClass += " is-wrong";
                      colHeadSuffix = "<span>(Hibás)</span>";
                    }
                  } else if (isSel) {
                    colClass += " selected";
                  }

                  const itemsHtml = colItems
                    .map(
                      (step, stepIdx) =>
                        `<li><span class="order-step-idx">${stepIdx + 1}.</span><span>${escapeHtml(step)}</span></li>`
                    )
                    .join("");

                  return `
                    <button type="button" class="${colClass}" data-q-id="${escapeHtml(q.id)}" data-opt-idx="${optIdx}" ${locked ? "disabled" : ""}>
                      <span class="order-col-head">
                        <span>${LETTERS[optIdx]}.</span>
                        ${colHeadSuffix}
                      </span>
                      <ol class="order-col-body">${itemsHtml}</ol>
                    </button>
                  `;
                })
                .join("")}
            </div>
          `;
        } else {
          const isMulti = q.type === "multi";
          optionsHtml = `
            <div class="options-list" role="group" aria-label="${idx + 1}. kérdés válaszlehetőségek">
              ${q.options
                .map((optText, optIdx) => {
                  const isSel = sel.has(optIdx);
                  const isAns = q.correct.includes(optIdx);
                  let btnClass = isMulti ? "opt-btn multi" : "opt-btn";

                  if (revealSolution) {
                    if (isAns) {
                      btnClass += " is-correct";
                    } else if (isSel && !isAns) {
                      btnClass += " is-wrong";
                    }
                  } else if (isSel) {
                    btnClass += " selected";
                  }

                  return `
                    <button type="button" class="${btnClass}" data-q-id="${escapeHtml(q.id)}" data-opt-idx="${optIdx}" aria-pressed="${isSel}" ${locked ? "disabled" : ""}>
                      <span class="opt-marker">${LETTERS[optIdx]}</span>
                      <span class="opt-text">${escapeHtml(optText)}</span>
                    </button>
                  `;
                })
                .join("")}
            </div>
          `;
        }

        const practiceCheckBtn =
          state.mode === "practice" && !locked
            ? `<div><button type="button" class="btn btn-soft btn-sm q-practice-btn" data-check-q="${escapeHtml(q.id)}" ${sel.size === 0 ? "disabled" : ""}>Válasz ellenőrzése</button></div>`
            : "";

        const explanationHtml =
          revealSolution && q.explanation
            ? `<div class="explanation-box"><strong>Magyarázat:</strong> ${escapeHtml(q.explanation)}</div>`
            : "";

        const footerHtml =
          practiceCheckBtn || explanationHtml
            ? `<div class="q-footer">${practiceCheckBtn}${explanationHtml}</div>`
            : "";

        return `
          <article id="q-card-${idx}" class="${cardClass}">
            <div class="q-head">
              <p class="q-title"><span class="q-num">${idx + 1}.</span> ${escapeHtml(q.prompt)}${hintHtml}</p>
              ${statusTag}
            </div>
            ${diagramHtml}
            ${optionsHtml}
            ${footerHtml}
          </article>
        `;
      })
      .join("");
  }

  /* ------------------------------------------------------------------------
     User Interactions
     ------------------------------------------------------------------------ */
  function handleOptionSelect(qId, optIdx) {
    if (!state.activeSet || state.evaluated || state.showKey || state.checkedQuestions[qId]) return;
    const q = state.activeSet.questions.find((item) => item.id === qId);
    if (!q) return;

    if (!state.answers[qId]) {
      state.answers[qId] = new Set();
    }

    if (q.type === "multi") {
      if (state.answers[qId].has(optIdx)) {
        state.answers[qId].delete(optIdx);
      } else {
        state.answers[qId].add(optIdx);
      }
    } else {
      state.answers[qId] = new Set([optIdx]);
    }

    renderQuizWorkspace();
  }

  function handleCheckSingleQuestion(qId) {
    if (!state.activeSet || state.evaluated) return;
    const sel = state.answers[qId];
    if (!sel || sel.size === 0) return;
    state.checkedQuestions[qId] = true;
    renderQuizWorkspace();
  }

  function evaluateQuiz() {
    if (!state.activeSet || state.evaluated) return;
    stopTimer();
    state.evaluated = true;

    const qs = state.activeSet.questions;
    const correctCount = qs.filter((q) => isQuestionCorrect(q, state.answers[q.id])).length;
    const pct = Math.round((correctCount / qs.length) * 100);

    if (!state.activeSet.isEphemeral) {
      const prev = state.progress[state.activeSet.id];
      state.progress[state.activeSet.id] = {
        bestPct: prev ? Math.max(prev.bestPct, pct) : pct,
        lastPct: pct,
        attempts: prev ? prev.attempts + 1 : 1,
        updatedAt: Date.now()
      };
      saveProgress();
    }

    renderQuizWorkspace();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  /* ------------------------------------------------------------------------
     Event Wiring
     ------------------------------------------------------------------------ */
  function bindEvents() {
    el.brandHomeBtn.addEventListener("click", showHomeView);
    el.navTestsBtn.addEventListener("click", showHomeView);
    el.navGlossaryBtn.addEventListener("click", showGlossaryView);
    el.navBackBtn.addEventListener("click", showHomeView);

    el.themeToggleBtn.addEventListener("click", () => {
      const curr = document.documentElement.getAttribute("data-theme") || "light";
      applyTheme(curr === "dark" ? "light" : "dark");
    });

    el.filterTabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        state.filter = tab.getAttribute("data-filter") || "all";
        el.filterTabs.forEach((t) => t.classList.toggle("active", t === tab));
        renderSetsGrid();
      });
    });

    el.glossarySearch.addEventListener("input", (evt) => {
      state.glossaryQuery = evt.target.value || "";
      renderGlossary();
    });

    el.glossaryRecallBtn.addEventListener("click", () => {
      state.glossaryRecallMode = !state.glossaryRecallMode;
      state.glossaryRevealed = new Set();
      renderGlossary();
    });

    el.glossaryCatTabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        state.glossaryCat = tab.getAttribute("data-gcat") || "all";
        el.glossaryCatTabs.forEach((t) => t.classList.toggle("active", t === tab));
        renderGlossary();
      });
    });

    el.glossaryGrid.addEventListener("click", (evt) => {
      const btn = evt.target.closest("[data-reveal-term]");
      if (!btn) return;
      state.glossaryRevealed.add(btn.getAttribute("data-reveal-term"));
      renderGlossary();
    });

    el.setsGrid.addEventListener("click", (evt) => {
      const btn = evt.target.closest("[data-open-set]");
      if (!btn) return;
      const setId = btn.getAttribute("data-open-set");
      const openMode = btn.getAttribute("data-open-mode");
      const setObj = state.allSets.find((s) => s.id === setId);
      if (!setObj) return;
      openSet(setObj, {
        mode: openMode === "practice" ? "practice" : "exam",
        showKey: openMode === "key"
      });
    });

    el.startRandomBtn.addEventListener("click", () => {
      const scope = el.randomScopeSelect.value || "all";
      const randSet = buildRandomSet(scope);
      openSet(randSet, { mode: "exam", showKey: false, keepShuffle: true });
    });

    el.resetProgressBtn.addEventListener("click", () => {
      if (Object.keys(state.progress).length === 0) return;
      if (window.confirm("Biztosan törlöd az összes mentett eredményt?")) {
        state.progress = {};
        saveProgress();
        renderHomeStats();
        renderSetsGrid();
      }
    });

    el.modeExamBtn.addEventListener("click", () => {
      if (!state.activeSet || state.mode === "exam") return;
      state.mode = "exam";
      renderQuizHeader();
      renderQuizWorkspace();
    });

    el.modePracticeBtn.addEventListener("click", () => {
      if (!state.activeSet || state.mode === "practice") return;
      state.mode = "practice";
      renderQuizHeader();
      renderQuizWorkspace();
    });

    el.toggleKeyBtn.addEventListener("click", () => {
      if (!state.activeSet) return;
      state.showKey = !state.showKey;
      renderQuizHeader();
      renderQuizWorkspace();
    });

    el.shuffleOptsBtn.addEventListener("click", () => {
      if (!state.activeSet) return;
      const nextShuffle = !state.shuffleOptions;
      openSet(state.activeSet.sourceSet, {
        mode: state.mode,
        showKey: state.showKey,
        keepShuffle: nextShuffle
      });
    });

    el.printBtn.addEventListener("click", () => {
      window.print();
    });

    el.qDots.addEventListener("click", (evt) => {
      const dot = evt.target.closest("[data-jump-q]");
      if (!dot) return;
      const idx = dot.getAttribute("data-jump-q");
      const target = document.getElementById(`q-card-${idx}`);
      if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
    });

    el.questionsList.addEventListener("click", (evt) => {
      const checkBtn = evt.target.closest("[data-check-q]");
      if (checkBtn) {
        handleCheckSingleQuestion(checkBtn.getAttribute("data-check-q"));
        return;
      }

      const optEl = evt.target.closest("[data-q-id][data-opt-idx]");
      if (optEl && !optEl.disabled) {
        handleOptionSelect(
          optEl.getAttribute("data-q-id"),
          Number(optEl.getAttribute("data-opt-idx"))
        );
      }
    });

    el.evaluateQuizBtn.addEventListener("click", evaluateQuiz);

    el.restartQuizBtn.addEventListener("click", () => {
      if (!state.activeSet) return;
      openSet(state.activeSet.sourceSet, {
        mode: state.mode,
        showKey: false,
        keepShuffle: state.shuffleOptions
      });
    });
  }

  /* ------------------------------------------------------------------------
     Bootstrap
     ------------------------------------------------------------------------ */
  function init() {
    initTheme();
    state.allSets = (window.FAISKOLA_TEST_SETS || []).slice().sort((a, b) => a.number - b.number);
    state.glossary = (window.FAISKOLA_GLOSSARY || [])
      .slice()
      .sort((a, b) => a.term.localeCompare(b.term, "hu"));
    bindEvents();
    showHomeView();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
