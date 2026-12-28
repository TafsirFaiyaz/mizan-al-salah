/* 99 Names of Allah: Hifz Memorization Tracker & Recall Quiz Mode */
(function () {
  "use strict";

  const STORAGE_KEY = "mizan_hifz_names";
  let memorized = new Set(loadList());
  let quizMode = false;
  let filterMode = "all"; // all | learning | memorized

  function loadList() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function saveList() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(Array.from(memorized)));
    } catch {
      // ignore
    }
  }

  function updateSummary() {
    const count = memorized.size;
    const countEl = document.getElementById("namesHifzCount");
    const barEl = document.getElementById("namesHifzBarFill");
    if (countEl) countEl.textContent = `${count} / 99`;
    if (barEl) barEl.style.width = ((count / 99) * 100).toFixed(1) + "%";
  }

  function applyFilters() {
    const cards = Array.from(document.querySelectorAll("article.name"));
    const searchInput = document.getElementById("searchInput");
    const q = searchInput ? searchInput.value.trim().toLowerCase() : "";

    cards.forEach((card) => {
      const id = card.id;
      const isMem = memorized.has(id);
      const matchFilter =
        filterMode === "all" || (filterMode === "memorized" && isMem) || (filterMode === "learning" && !isMem);
      const matchSearch = !q || card.textContent.toLowerCase().includes(q);
      card.classList.toggle("hidden", !(matchFilter && matchSearch));
    });

    document.querySelectorAll("section.group").forEach((grp) => {
      const hasVisible = Array.from(grp.querySelectorAll("article.name")).some((c) => !c.classList.contains("hidden"));
      grp.style.display = hasVisible ? "" : "none";
    });
  }

  function boot() {
    const hero = document.querySelector(".lib-hero");
    const searchBar = document.querySelector(".lib-search-bar");
    if (!hero || !searchBar || document.getElementById("namesHifzPanel")) return;

    const panel = document.createElement("div");
    panel.id = "namesHifzPanel";
    panel.className = "hifz-panel";
    panel.innerHTML = `
      <div class="hifz-top">
        <div class="hifz-progress-info">
          <span class="hifz-eyebrow">Hifz Memorization Helper</span>
          <strong id="namesHifzCount">0 / 99</strong>
        </div>
        <div class="hifz-actions">
          <button type="button" class="hifz-btn" id="namesQuizBtn" aria-pressed="false">Quiz Mode: Hide Meanings</button>
          <div class="qe-view-pills" role="group" aria-label="Filter memorized names">
            <button type="button" class="qe-view-btn active" data-nh-filter="all">All (99)</button>
            <button type="button" class="qe-view-btn" data-nh-filter="learning">Learning</button>
            <button type="button" class="qe-view-btn" data-nh-filter="memorized">Memorized</button>
          </div>
        </div>
      </div>
      <div class="progress-track">
        <div class="progress-fill" id="namesHifzBarFill" style="width: 0%"></div>
      </div>
      <p class="hifz-hint" id="namesQuizHint" hidden>Quiz mode is active: meanings and reflections are blurred. Tap any name card to reveal and check yourself.</p>
    `;
    searchBar.insertAdjacentElement("afterend", panel);

    const quizBtn = document.getElementById("namesQuizBtn");
    const quizHint = document.getElementById("namesQuizHint");
    quizBtn.addEventListener("click", () => {
      quizMode = !quizMode;
      document.body.classList.toggle("names-quiz-mode", quizMode);
      quizBtn.classList.toggle("active", quizMode);
      quizBtn.setAttribute("aria-pressed", String(quizMode));
      quizBtn.textContent = quizMode ? "Quiz Mode: On (Tap to Reveal)" : "Quiz Mode: Hide Meanings";
      if (quizHint) quizHint.hidden = !quizMode;
      if (!quizMode) {
        document.querySelectorAll("article.name.revealed").forEach((c) => c.classList.remove("revealed"));
      }
    });

    panel.querySelectorAll("[data-nh-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        filterMode = btn.dataset.nhFilter;
        panel.querySelectorAll("[data-nh-filter]").forEach((b) => b.classList.toggle("active", b === btn));
        applyFilters();
      });
    });

    // Wire per-name Memorized button + tap-to-reveal in quiz mode
    document.querySelectorAll("article.name").forEach((card) => {
      const id = card.id;
      const isMem = memorized.has(id);
      card.classList.toggle("is-memorized", isMem);

      const memBtn = document.createElement("button");
      memBtn.type = "button";
      memBtn.className = `hifz-check-btn ${isMem ? "checked" : ""}`;
      memBtn.setAttribute("aria-pressed", String(isMem));
      memBtn.textContent = isMem ? "✓ Memorized" : "Mark Memorized";
      memBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        if (memorized.has(id)) {
          memorized.delete(id);
        } else {
          memorized.add(id);
        }
        const nowMem = memorized.has(id);
        card.classList.toggle("is-memorized", nowMem);
        memBtn.classList.toggle("checked", nowMem);
        memBtn.setAttribute("aria-pressed", String(nowMem));
        memBtn.textContent = nowMem ? "✓ Memorized" : "Mark Memorized";
        saveList();
        updateSummary();
        if (filterMode !== "all") applyFilters();
      });

      const body = card.querySelector(".n-body");
      if (body) {
        const footer = document.createElement("div");
        footer.className = "name-card-actions";
        footer.appendChild(memBtn);
        body.appendChild(footer);
      }

      card.addEventListener("click", (e) => {
        if (!quizMode) return;
        if (e.target.closest("button, a")) return;
        card.classList.toggle("revealed");
      });
    });

    const searchInput = document.getElementById("searchInput");
    if (searchInput) {
      searchInput.addEventListener("input", applyFilters);
    }

    updateSummary();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
