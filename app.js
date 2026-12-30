(function () {
  const App = window.PhilmontApp;
  const STORAGE_KEY = "philmont_2027_trek_answers_v1";

  const state = {
    view: "welcome",
    questionIndex: 0,
    maxVisitedIndex: 0,
    answers: {},
    hasCompletedQuiz: false,
    lastScoring: null,
    expandedCards: {},
    compareIds: [],
    browseDiff: "all",
    browseTag: "all"
  };

  function escapeHtml(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function loadState() {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === "object" && parsed.answers) {
        state.answers = parsed.answers;
        state.hasCompletedQuiz = Boolean(parsed.hasCompletedQuiz);
        state.maxVisitedIndex = Number(parsed.maxVisitedIndex) || 0;
        if (state.hasCompletedQuiz) {
          state.lastScoring = App.scoreTreks(state.answers);
          state.compareIds = state.lastScoring.results.slice(0, 4).map((r) => r.trek.id);
        }
      }
    } catch (_err) {
      // Ignore storage errors (e.g., restricted file:// contexts)
    }
  }

  function saveState() {
    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          answers: state.answers,
          hasCompletedQuiz: state.hasCompletedQuiz,
          maxVisitedIndex: state.maxVisitedIndex
        })
      );
    } catch (_err) {
      // Ignore storage errors
    }
  }

  function getQuestion(idx) {
    return App.QUESTIONS[idx];
  }

  function isQuestionAnswered(q) {
    const val = state.answers[q.id];
    if (q.type === "multi") {
      return Array.isArray(val) && val.length > 0;
    }
    return Boolean(val);
  }

  function setView(nextView) {
    state.view = nextView;
    document.querySelectorAll(".view").forEach((el) => {
      el.classList.toggle("active", el.id === "view-" + nextView);
    });
    document.querySelectorAll(".nav-tab").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.nav === nextView);
    });

    const navResultsBtn = document.getElementById("navResultsBtn");
    navResultsBtn.disabled = !state.hasCompletedQuiz;

    const resumeBtn = document.getElementById("resumeResultsBtn");
    resumeBtn.hidden = !state.hasCompletedQuiz;

    if (nextView === "quiz") {
      renderQuizStep();
    } else if (nextView === "results") {
      if (!state.lastScoring) {
        state.lastScoring = App.scoreTreks(state.answers);
      }
      if (state.compareIds.length === 0) {
        state.compareIds = state.lastScoring.results.slice(0, 4).map((r) => r.trek.id);
      }
      renderResults();
    } else if (nextView === "browse") {
      renderBrowse();
    }

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  /* ================= QUIZ WIZARD ================= */
  function renderQuizStep() {
    const total = App.QUESTIONS.length;
    const q = getQuestion(state.questionIndex);
    if (!q) return;

    if (state.questionIndex > state.maxVisitedIndex) {
      state.maxVisitedIndex = state.questionIndex;
    }

    document.getElementById("quizCategory").textContent = q.category;
    document.getElementById("quizProgressText").textContent =
      "Question " + (state.questionIndex + 1) + " of " + total;

    const pct = Math.round(((state.questionIndex + 1) / total) * 100);
    document.getElementById("quizProgressFill").style.width = pct + "%";
    const bar = document.getElementById("quizProgressBar");
    bar.setAttribute("aria-valuenow", String(state.questionIndex + 1));

    // Step dots
    const dotsEl = document.getElementById("quizStepDots");
    dotsEl.innerHTML = App.QUESTIONS.map((item, i) => {
      const answered = isQuestionAnswered(item);
      const isCurrent = i === state.questionIndex;
      const canJump = i <= state.maxVisitedIndex || answered || state.hasCompletedQuiz;
      const cls = ["step-dot", answered ? "answered" : "", isCurrent ? "current" : ""]
        .filter(Boolean)
        .join(" ");
      return (
        '<button type="button" class="' + cls + '" data-step-jump="' + i + '" ' +
        (canJump ? "" : "disabled") +
        ' title="' + escapeHtml(item.shortLabel) + '">' + (i + 1) + "</button>"
      );
    }).join("");

    document.getElementById("quizPrompt").textContent = q.prompt;
    document.getElementById("quizDescription").textContent = q.description;

    const optsEl = document.getElementById("quizOptions");
    optsEl.className = "quiz-options" + (q.type === "scale" ? " scale-grid" : "");

    const currentAns = state.answers[q.id];
    let helper = "";

    if (q.type === "scale") {
      helper = "Pick the level that best matches how excited you are for this activity.";
      optsEl.innerHTML = App.SCALE_LEVELS.map((lvl) => {
        const selected = currentAns === lvl.value;
        return (
          '<button type="button" class="option-card' + (selected ? " selected" : "") + '" ' +
          'data-q-type="scale" data-value="' + escapeHtml(lvl.value) + '">' +
          '<span class="option-indicator">' + (selected ? "✓" : "") + "</span>" +
          '<span class="option-body">' +
          '<span class="option-title">' + escapeHtml(lvl.label) + "</span>" +
          '<span class="option-hint">' + escapeHtml(lvl.hint) + "</span>" +
          "</span></button>"
        );
      }).join("");
    } else if (q.type === "single") {
      helper = "Choose the single option that fits you best.";
      optsEl.innerHTML = q.options.map((opt) => {
        const selected = currentAns === opt.id;
        return (
          '<button type="button" class="option-card' + (selected ? " selected" : "") + '" ' +
          'data-q-type="single" data-value="' + escapeHtml(opt.id) + '">' +
          '<span class="option-indicator">' + (selected ? "✓" : "") + "</span>" +
          '<span class="option-body">' +
          '<span class="option-title">' + escapeHtml(opt.label) + "</span>" +
          '<span class="option-hint">' + escapeHtml(opt.hint) + "</span>" +
          "</span></button>"
        );
      }).join("");
    } else if (q.type === "multi") {
      const selectedArr = Array.isArray(currentAns) ? currentAns : [];
      helper = "Pick as many options as you like, or choose the 'None' option.";
      optsEl.innerHTML = q.options.map((opt) => {
        const selected = selectedArr.includes(opt.id);
        const cls = [
          "option-card",
          selected ? "selected" : "",
          opt.penalty ? "penalty-opt" : ""
        ]
          .filter(Boolean)
          .join(" ");
        return (
          '<button type="button" class="' + cls + '" ' +
          'data-q-type="multi" data-value="' + escapeHtml(opt.id) + '">' +
          '<span class="option-indicator checkbox">' + (selected ? "✓" : "") + "</span>" +
          '<span class="option-body">' +
          '<span class="option-title">' + escapeHtml(opt.label) + "</span>" +
          '<span class="option-hint">' + escapeHtml(opt.hint) + "</span>" +
          "</span></button>"
        );
      }).join("");
    }

    document.getElementById("quizHelperHint").textContent = helper;

    const prevBtn = document.getElementById("quizPrevBtn");
    prevBtn.textContent = state.questionIndex === 0 ? "← Back to Home" : "← Back";

    const nextBtn = document.getElementById("quizNextBtn");
    const isLast = state.questionIndex === total - 1;
    nextBtn.textContent = isLast ? "See My Rankings →" : "Next →";
    nextBtn.disabled = !isQuestionAnswered(q);
  }

  function handleOptionClick(type, value) {
    const q = getQuestion(state.questionIndex);
    if (!q) return;

    if (type === "scale" || type === "single") {
      state.answers[q.id] = value;
    } else if (type === "multi") {
      const opt = q.options.find((o) => o.id === value);
      if (!opt) return;

      let list = Array.isArray(state.answers[q.id]) ? state.answers[q.id].slice() : [];
      const exists = list.includes(value);

      if (exists) {
        list = list.filter((id) => id !== value);
      } else if (opt.exclusive) {
        list = [value];
      } else {
        // Remove any exclusive ("none") option
        list = list.filter((id) => {
          const other = q.options.find((o) => o.id === id);
          return other && !other.exclusive;
        });
        // Remove mutually excluded options (e.g., burro <-> avoid_burro)
        if (Array.isArray(opt.excludes)) {
          list = list.filter((id) => !opt.excludes.includes(id));
        }
        list.push(value);
      }
      state.answers[q.id] = list;
    }

    saveState();
    renderQuizStep();
  }

  function advanceQuiz() {
    const q = getQuestion(state.questionIndex);
    if (!q || !isQuestionAnswered(q)) return;

    if (state.questionIndex < App.QUESTIONS.length - 1) {
      state.questionIndex += 1;
      saveState();
      renderQuizStep();
    } else {
      finishQuiz();
    }
  }

  function finishQuiz() {
    state.hasCompletedQuiz = true;
    state.lastScoring = App.scoreTreks(state.answers);
    state.compareIds = state.lastScoring.results.slice(0, 4).map((r) => r.trek.id);
    saveState();
    setView("results");
  }

  /* ================= SVG ELEVATION PROFILE ================= */
  function buildElevationSvg(trek) {
    const pts = trek.elevationPoints || [];
    const labels = trek.elevationLabels || [];
    if (pts.length < 2) return "";

    const w = 620;
    const h = 115;
    const padL = 48;
    const padR = 16;
    const padT = 14;
    const padB = 22;
    const minY = 6000;
    const maxY = 13000;
    const innerW = w - padL - padR;
    const innerH = h - padT - padB;

    const coords = pts.map((val, i) => {
      const x = padL + (i / (pts.length - 1)) * innerW;
      const y = padT + (1 - (val - minY) / (maxY - minY)) * innerH;
      return { x, y, val, label: labels[i] || "D" + (i + 1) };
    });

    const linePath = coords.map((c, i) => (i === 0 ? "M" : "L") + c.x.toFixed(1) + "," + c.y.toFixed(1)).join(" ");
    const areaPath =
      linePath +
      " L" + coords[coords.length - 1].x.toFixed(1) + "," + (padT + innerH) +
      " L" + coords[0].x.toFixed(1) + "," + (padT + innerH) + " Z";

    const gridLines = [6000, 8000, 10000, 12000]
      .map((elev) => {
        const y = padT + (1 - (elev - minY) / (maxY - minY)) * innerH;
        return (
          '<line x1="' + padL + '" y1="' + y.toFixed(1) + '" x2="' + (w - padR) + '" y2="' + y.toFixed(1) +
          '" stroke="#ddd3bf" stroke-dasharray="3,3" stroke-width="1" />' +
          '<text x="' + (padL - 6) + '" y="' + (y + 3).toFixed(1) +
          '" text-anchor="end" font-size="9.5" fill="#555c57">' + (elev / 1000) + "k'</text>"
        );
      })
      .join("");

    const xLabels = coords
      .map((c) => {
        return (
          '<circle cx="' + c.x.toFixed(1) + '" cy="' + c.y.toFixed(1) + '" r="3.4" fill="#b84a27" stroke="#fffdf9" stroke-width="1.2" />' +
          '<text x="' + c.x.toFixed(1) + '" y="' + (h - 5) +
          '" text-anchor="middle" font-size="9.5" fill="#555c57">' + escapeHtml(c.label) + "</text>"
        );
      })
      .join("");

    return (
      '<div class="elev-chart-wrap">' +
      '<div class="elev-chart-title">Elevation Profile Overview (6,000\' – 13,000\') &bull; Highest: ' +
      escapeHtml(trek.highestPoint) + "</div>" +
      '<svg class="elev-svg" viewBox="0 0 ' + w + " " + h + '" role="img" aria-label="Elevation profile for Trek ' +
      escapeHtml(trek.id) + '">' +
      gridLines +
      '<path d="' + areaPath + '" fill="rgba(36, 74, 56, 0.14)" />' +
      '<path d="' + linePath + '" fill="none" stroke="#244a38" stroke-width="2.4" stroke-linejoin="round" />' +
      xLabels +
      "</svg></div>"
    );
  }

  /* ================= ITINERARY DRAWER ================= */
  function buildDetailsDrawer(trek, key) {
    const isOpen = Boolean(state.expandedCards[key]);
    if (!isOpen) return "";

    const rows = trek.days
      .map((d) => {
        const flags = [];
        if (d.isStaffed) flags.push('<span class="flag-tag">Staffed</span>');
        if (d.isDry) flags.push('<span class="flag-tag dry">Dry</span>');
        if (d.hasShowers) flags.push('<span class="flag-tag shower">Showers</span>');
        const milesText = d.miles === 0 ? "—" : d.miles.toFixed(1) + (d.milesOptional ? "m" : "");
        const gainLoss =
          d.gain === 0 && d.loss === 0
            ? "—"
            : "+" + d.gain.toLocaleString() + "' / -" + d.loss.toLocaleString() + "'";
        return (
          '<tr class="' + (d.isStaffed ? "staffed-row" : "") + '">' +
          "<td><strong>Day " + d.day + "</strong></td>" +
          "<td>" + escapeHtml(d.camp) +
          (flags.length ? ' <span class="day-camp-flags">' + flags.join("") + "</span>" : "") +
          (d.foodPickup ? '<div style="font-size:0.74rem;color:#555c57;">Food: ' + escapeHtml(d.foodPickup) + "</div>" : "") +
          "</td>" +
          "<td>" + escapeHtml(milesText) + "</td>" +
          "<td>" + escapeHtml(gainLoss) + "</td>" +
          "<td>" + escapeHtml(d.programs) + "</td>" +
          "</tr>"
        );
      })
      .join("");

    const watchHtml = trek.watchOuts.length
      ? '<div class="watchout-strip"><strong>Good to Know / Watch-Outs:</strong><ul>' +
        trek.watchOuts.map((w) => "<li>" + escapeHtml(w) + "</li>").join("") +
        "</ul></div>"
      : "";

    return (
      '<div class="details-drawer">' +
      buildElevationSvg(trek) +
      '<div class="details-meta-row">' +
      '<div class="details-meta-box"><strong>Conservation Project</strong>Day ' +
      trek.conservation.day + " @ " + escapeHtml(trek.conservation.location) +
      " (" + escapeHtml(trek.conservation.time) + ") — " + escapeHtml(trek.conservation.project) + "</div>" +
      '<div class="details-meta-box"><strong>Trailheads &amp; Maps</strong>Start: ' +
      escapeHtml(trek.trailheads.start) + "<br>End: " + escapeHtml(trek.trailheads.end) +
      " &bull; Maps: " + escapeHtml(trek.trailheads.sectionalMaps) + "</div>" +
      '<div class="details-meta-box"><strong>Camps Summary</strong>' +
      trek.campsSummary.staffed + " Staffed, " + trek.campsSummary.trail + " Trail" +
      (trek.campsSummary.layover ? ", " + trek.campsSummary.layover + " Layover" : "") +
      "<br>Dry: " + escapeHtml(trek.campsSummary.dryNote) +
      " &bull; Showers: " + (trek.campsSummary.showerCamps.length ? escapeHtml(trek.campsSummary.showerCamps.join(", ")) : "None listed") +
      "</div></div>" +
      '<div class="table-scroll"><table class="day-table">' +
      "<thead><tr><th>Day</th><th>Camp</th><th>Mi</th><th>Gain / Loss</th><th>Programs &amp; Highlights</th></tr></thead>" +
      "<tbody>" + rows + "</tbody></table></div>" +
      watchHtml +
      "</div>"
    );
  }

  /* ================= RESULTS VIEW ================= */
  function buildRankedCard(r) {
    const t = r.trek;
    const key = "results-" + t.id;
    const isTop4 = r.rank <= 4;
    const cardCls = [
      "trek-card",
      isTop4 ? "top-pick" : "",
      r.rank === 1 ? "rank-1" : ""
    ]
      .filter(Boolean)
      .join(" ");

    const badges = [
      '<span class="badge ' + (t.difficulty === "C" ? "badge-c" : "badge-r") + '">' +
        escapeHtml(t.difficultyLabel) + " (" + escapeHtml(t.difficulty) + ")</span>"
    ];
    if (isTop4) badges.push('<span class="badge badge-top4">Top 4 Pick</span>');
    if (t.id === "9-4") badges.push('<span class="badge badge-new">New for 2027</span>');
    if (t.flags.burroMandatory) badges.push('<span class="badge badge-warn">Mandatory Burro</span>');
    if (t.flags.burnScar) badges.push('<span class="badge badge-warn">Burn Recovery Area</span>');

    const matchesHtml = r.matchedReasons.length
      ? r.matchedReasons
          .map(
            (m) =>
              '<li><span class="r-label">' + escapeHtml(m.label) + ':</span> ' +
              '<span class="r-detail">' + escapeHtml(m.detail) + "</span></li>"
          )
          .join("")
      : '<li><span class="r-detail">No strong positive matches from your current answers.</span></li>';

    const tradeoffsHtml = r.tradeoffReasons.length
      ? r.tradeoffReasons
          .map(
            (m) =>
              '<li class="severity-' + escapeHtml(m.severity) + '"><span class="r-label">' +
              escapeHtml(m.label) + ':</span> <span class="r-detail">' + escapeHtml(m.detail) + "</span></li>"
          )
          .join("")
      : '<li><span class="r-detail">No major conflicts with your preferences!</span></li>';

    const isOpen = Boolean(state.expandedCards[key]);

    return (
      '<article class="' + cardCls + '" id="ranked-card-' + escapeHtml(t.id) + '">' +
      '<div class="trek-card-head">' +
      '<div class="trek-identity">' +
      '<div class="rank-badge">#' + r.rank + "</div>" +
      '<div>' +
      '<div class="trek-title-row"><h3>' + escapeHtml(t.title) + "</h3>" + badges.join(" ") + "</div>" +
      '<div class="trek-subtitle">' + escapeHtml(t.subtitle) + " &bull; " + escapeHtml(t.region) + "</div>" +
      "</div></div>" +
      '<div class="match-box"><div class="match-pct">' + r.matchPct + '%</div><div class="match-label">Match Score</div></div>' +
      "</div>" +

      '<div class="quick-stats">' +
      '<span class="quick-stat"><strong>Distance:</strong> ' + t.miles + " mi</span>" +
      '<span class="quick-stat"><strong>Highest Point:</strong> ' + escapeHtml(t.highestPoint) + "</span>" +
      '<span class="quick-stat"><strong>Camps:</strong> ' + t.campsSummary.staffed + " staffed, " + t.campsSummary.trail + " trail" +
      (t.campsSummary.layover ? ", 1 layover" : "") + "</span>" +
      '<span class="quick-stat"><strong>Showers:</strong> ' + t.campsSummary.showersCount + " camp" + (t.campsSummary.showersCount === 1 ? "" : "s") + "</span>" +
      '<span class="quick-stat"><strong>Elev Range:</strong> ' + t.minElev.toLocaleString() + "'–" + t.maxElev.toLocaleString() + "'</span>" +
      "</div>" +

      '<div class="narrative-box"><strong class="nar-label">Why Trek ' + escapeHtml(t.id) + " Ranked #" + r.rank + "</strong>" +
      escapeHtml(r.narrative) + "</div>" +

      '<div class="reasons-grid">' +
      '<div class="reason-col matches"><h4>What Matches Your Answers</h4><ul class="reason-list">' + matchesHtml + "</ul></div>" +
      '<div class="reason-col tradeoffs"><h4>Why Not Higher / Watch-Outs</h4><ul class="reason-list">' + tradeoffsHtml + "</ul></div>" +
      "</div>" +

      '<div class="cat-bars">' +
      '<div class="cat-bar-row"><div class="cat-bar-top"><span>Activities</span><span>' + r.categoryScores.activities + '%</span></div>' +
      '<div class="cat-bar-track"><div class="cat-bar-fill" style="width:' + r.categoryScores.activities + '%"></div></div></div>' +
      '<div class="cat-bar-row"><div class="cat-bar-top"><span>Peaks &amp; Vibe</span><span>' + r.categoryScores.terrainAndPeaks + '%</span></div>' +
      '<div class="cat-bar-track"><div class="cat-bar-fill rust" style="width:' + r.categoryScores.terrainAndPeaks + '%"></div></div></div>' +
      '<div class="cat-bar-row"><div class="cat-bar-top"><span>Pace &amp; Comfort</span><span>' + r.categoryScores.paceAndComfort + '%</span></div>' +
      '<div class="cat-bar-track"><div class="cat-bar-fill gold" style="width:' + r.categoryScores.paceAndComfort + '%"></div></div></div>' +
      "</div>" +

      '<div class="card-actions">' +
      '<button type="button" class="btn btn-outline btn-sm" data-toggle-details="' + escapeHtml(key) + '">' +
      (isOpen ? "Hide Day-by-Day Itinerary ▲" : "Inspect Day-by-Day Itinerary &amp; Elevation ▼") + "</button>" +
      '<span style="font-size:0.78rem;color:#555c57;">' + escapeHtml(t.updatedFrom) + "</span>" +
      "</div>" +
      buildDetailsDrawer(t, key) +
      "</article>"
    );
  }

  function renderResults() {
    const scoring = state.lastScoring || App.scoreTreks(state.answers);
    const results = scoring.results;

    const topFour = results.slice(0, 4);
    const rest = results.slice(4);

    document.getElementById("resultsSubtitle").textContent = scoring.summaryStats.isAllNeutral
      ? "Every question was set to neutral/none — pick a few Must Haves using 'Adjust My Answers' for personalized rankings!"
      : "Scored across all " + scoring.summaryStats.answeredCount + " questions for Treks 9-1 through 9-8 (Challenging & Rugged only).";

    document.getElementById("topFourGrid").innerHTML = topFour
      .map((r) => {
        return (
          '<div class="podium-tile' + (r.rank === 1 ? " rank-1" : "") + '" data-jump-card="ranked-card-' + escapeHtml(r.trek.id) + '">' +
          '<div class="podium-tile-top"><span class="podium-rank">#' + r.rank + " Pick</span>" +
          '<span class="podium-pct">' + r.matchPct + "%</span></div>" +
          '<div class="podium-id">Trek ' + escapeHtml(r.trek.id) + "</div>" +
          '<div class="podium-sub">' + escapeHtml(r.trek.subtitle) + "</div>" +
          '<div class="podium-meta">' + escapeHtml(r.trek.difficultyLabel) + " &bull; " + r.trek.miles + " mi &bull; " +
          r.trek.campsSummary.staffed + " staffed</div></div>"
        );
      })
      .join("");

    document.getElementById("rankedTopFourList").innerHTML = topFour.map(buildRankedCard).join("");
    document.getElementById("rankedRestList").innerHTML = rest.map(buildRankedCard).join("");

    renderTweakGrid();
    renderCompare();
  }

  function renderTweakGrid() {
    const grid = document.getElementById("tweakGrid");
    if (!grid) return;

    grid.innerHTML = App.QUESTIONS.map((q) => {
      const val = state.answers[q.id];
      if (q.type === "scale") {
        const opts = App.SCALE_LEVELS.map(
          (l) =>
            '<option value="' + escapeHtml(l.value) + '"' + (val === l.value ? " selected" : "") + ">" +
            escapeHtml(l.label) + "</option>"
        ).join("");
        return (
          '<div class="tweak-item"><label for="tweak-' + escapeHtml(q.id) + '">' +
          escapeHtml(q.shortLabel) + "</label>" +
          '<select id="tweak-' + escapeHtml(q.id) + '" data-tweak-select="' + escapeHtml(q.id) + '">' +
          opts + "</select></div>"
        );
      }
      if (q.type === "single") {
        const opts = q.options
          .map(
            (o) =>
              '<option value="' + escapeHtml(o.id) + '"' + (val === o.id ? " selected" : "") + ">" +
              escapeHtml(o.label.split("—")[0].trim()) + "</option>"
          )
          .join("");
        return (
          '<div class="tweak-item"><label for="tweak-' + escapeHtml(q.id) + '">' +
          escapeHtml(q.shortLabel) + "</label>" +
          '<select id="tweak-' + escapeHtml(q.id) + '" data-tweak-select="' + escapeHtml(q.id) + '">' +
          opts + "</select></div>"
        );
      }
      const arr = Array.isArray(val) ? val : [];
      const checks = q.options
        .map(
          (o) =>
            '<label class="tweak-check"><input type="checkbox" data-tweak-multi="' + escapeHtml(q.id) +
            '" value="' + escapeHtml(o.id) + '"' + (arr.includes(o.id) ? " checked" : "") + " /> " +
            escapeHtml(o.label.split("(")[0].trim()) + "</label>"
        )
        .join("");
      return (
        '<div class="tweak-item"><span class="tweak-item-title">' + escapeHtml(q.shortLabel) +
        '</span><div class="tweak-multi-list">' + checks + "</div></div>"
      );
    }).join("");
  }

  function renderCompare() {
    const picker = document.getElementById("compareCheckboxes");
    const wrap = document.getElementById("compareTableWrap");
    if (!picker || !wrap) return;

    const results = (state.lastScoring || App.scoreTreks(state.answers)).results;
    const rankMap = {};
    results.forEach((r) => {
      rankMap[r.trek.id] = r;
    });

    picker.innerHTML = results
      .map((r) => {
        const checked = state.compareIds.includes(r.trek.id);
        return (
          '<label class="compare-chip"><input type="checkbox" data-compare-id="' + escapeHtml(r.trek.id) + '"' +
          (checked ? " checked" : "") + " /> #" + r.rank + " Trek " + escapeHtml(r.trek.id) + "</label>"
        );
      })
      .join("");

    const selected = state.compareIds
      .map((id) => rankMap[id])
      .filter(Boolean)
      .slice(0, 4);

    if (selected.length === 0) {
      wrap.innerHTML = "<p>Select up to 4 treks above to compare them side by side.</p>";
      return;
    }

    const headCols = selected
      .map((r) => "<th>#" + r.rank + " Trek " + escapeHtml(r.trek.id) + " (" + r.matchPct + "%)</th>")
      .join("");

    function row(label, fn) {
      return "<tr><th>" + escapeHtml(label) + "</th>" + selected.map((r) => "<td>" + fn(r.trek, r) + "</td>").join("") + "</tr>";
    }

    wrap.innerHTML =
      '<table class="compare-table"><thead><tr><th>Category</th>' + headCols + "</tr></thead><tbody>" +
      row("Difficulty & Miles", (t) => escapeHtml(t.difficultyLabel) + " (" + t.difficulty + ") &bull; " + t.miles + " mi") +
      row("Region", (t) => escapeHtml(t.region)) +
      row("Highest Point", (t) => escapeHtml(t.highestPoint)) +
      row("Camp Elevations", (t) => t.minElev.toLocaleString() + "' – " + t.maxElev.toLocaleString() + "'") +
      row("Staffed / Trail", (t) => t.campsSummary.staffed + " staffed, " + t.campsSummary.trail + " trail" + (t.campsSummary.layover ? ", 1 layover" : "")) +
      row("Dry Camps", (t) => escapeHtml(t.campsSummary.dryNote)) +
      row("Showers", (t) => (t.campsSummary.showerCamps.length ? escapeHtml(t.campsSummary.showerCamps.join(", ")) : "None listed")) +
      row("Feasts", (t) => {
        const list = [];
        if (t.flags.hasChuckwagon) list.push("Chuckwagon Dinner");
        if (t.flags.hasAbreuDinner) list.push("Abreu Family Dinner");
        return list.length ? escapeHtml(list.join(" + ")) : "None";
      }) +
      row("Special Notes", (t) => {
        const notes = [];
        if (t.flags.burroMandatory) notes.push("Mandatory Burro");
        if (t.flags.horseRide) notes.push("Horse Ride");
        if (t.flags.mountainBiking) notes.push("Mountain Biking");
        if (t.flags.burnScar) notes.push("Burn Recovery Zone");
        if (t.flags.valleVidal) notes.push("Valle Vidal");
        if (t.flags.fishing) notes.push("Self-Guided Fishing");
        return notes.length ? escapeHtml(notes.join(", ")) : "—";
      }) +
      row("Top Highlights", (t) => escapeHtml(t.highlights.slice(0, 3).join("; "))) +
      "</tbody></table>";
  }

  function copyTopFourSummary() {
    const scoring = state.lastScoring || App.scoreTreks(state.answers);
    const top4 = scoring.results.slice(0, 4);
    const lines = [
      "Here are my Top 4 Philmont 2027 9-day trek selections (from 9-1 through 9-8):",
      ""
    ];
    top4.forEach((r) => {
      const reasons = r.matchedReasons
        .slice(0, 3)
        .map((m) => m.label.replace(/^[^:]+:\s*/, ""))
        .join(", ");
      lines.push(
        r.rank + ". Trek " + r.trek.id + " (" + r.trek.difficultyLabel + ", " + r.trek.miles + " mi — " + r.matchPct + "% match)" +
          (reasons ? "\n   Why: " + reasons : "")
      );
    });

    const text = lines.join("\n");
    const toast = document.getElementById("copyToast");

    function showToast(msg) {
      toast.textContent = msg;
      toast.hidden = false;
      window.setTimeout(() => {
        toast.hidden = true;
      }, 3600);
    }

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard
        .writeText(text)
        .then(() => showToast("Copied your Top 4 summary! Paste it into an email or message to your crew."))
        .catch(() => fallbackCopy(text, showToast));
    } else {
      fallbackCopy(text, showToast);
    }
  }

  function fallbackCopy(text, showToast) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      showToast("Copied your Top 4 summary! Paste it into an email or message to your crew.");
    } catch (_err) {
      window.prompt("Copy your Top 4 summary below:", text);
    }
    document.body.removeChild(ta);
  }

  /* ================= BROWSE VIEW ================= */
  function renderBrowse() {
    const listEl = document.getElementById("browseList");
    const filtered = App.TREKS.filter((t) => {
      if (state.browseDiff !== "all" && t.difficulty !== state.browseDiff) return false;
      if (state.browseTag !== "all") {
        if (state.browseTag === "horses") {
          return t.featureTags.includes("horses") || t.featureTags.includes("bikes");
        }
        return t.featureTags.includes(state.browseTag);
      }
      return true;
    });

    if (filtered.length === 0) {
      listEl.innerHTML =
        '<div class="panel-card"><p style="margin:0;">No treks match both filters right now. Try switching Difficulty or Feature back to <strong>All</strong>.</p></div>';
      return;
    }

    listEl.innerHTML = filtered
      .map((t) => {
        const key = "browse-" + t.id;
        const isOpen = Boolean(state.expandedCards[key]);
        const badges = [
          '<span class="badge ' + (t.difficulty === "C" ? "badge-c" : "badge-r") + '">' +
            escapeHtml(t.difficultyLabel) + " (" + escapeHtml(t.difficulty) + ")</span>"
        ];
        if (t.id === "9-4") badges.push('<span class="badge badge-new">New for 2027</span>');
        if (t.flags.burroMandatory) badges.push('<span class="badge badge-warn">Mandatory Burro</span>');
        if (t.flags.burnScar) badges.push('<span class="badge badge-warn">Burn Recovery Area</span>');

        return (
          '<article class="trek-card">' +
          '<div class="trek-card-head">' +
          '<div class="trek-identity">' +
          '<div class="rank-badge" style="font-size:0.95rem;">' + escapeHtml(t.id) + "</div>" +
          '<div><div class="trek-title-row"><h3>' + escapeHtml(t.title) + "</h3>" + badges.join(" ") + "</div>" +
          '<div class="trek-subtitle">' + escapeHtml(t.subtitle) + " &bull; " + escapeHtml(t.region) + "</div></div>" +
          "</div></div>" +

          '<div class="quick-stats">' +
          '<span class="quick-stat"><strong>Distance:</strong> ' + t.miles + " mi</span>" +
          '<span class="quick-stat"><strong>Highest Point:</strong> ' + escapeHtml(t.highestPoint) + "</span>" +
          '<span class="quick-stat"><strong>Camps:</strong> ' + t.campsSummary.staffed + " staffed, " + t.campsSummary.trail + " trail" +
          (t.campsSummary.layover ? ", 1 layover" : "") + "</span>" +
          '<span class="quick-stat"><strong>Showers:</strong> ' + t.campsSummary.showersCount + "</span>" +
          '<span class="quick-stat"><strong>Elev Range:</strong> ' + t.minElev.toLocaleString() + "'–" + t.maxElev.toLocaleString() + "'</span>" +
          "</div>" +

          '<p style="font-size:0.92rem;color:#363d38;margin-bottom:0.45rem;">' + escapeHtml(t.overview) + "</p>" +
          '<ul class="highlight-ul">' + t.highlights.map((h) => "<li>" + escapeHtml(h) + "</li>").join("") + "</ul>" +

          '<div class="card-actions">' +
          '<button type="button" class="btn btn-outline btn-sm" data-toggle-details="' + escapeHtml(key) + '">' +
          (isOpen ? "Hide Day-by-Day Itinerary ▲" : "Inspect Day-by-Day Itinerary &amp; Elevation ▼") + "</button>" +
          '<span style="font-size:0.78rem;color:#555c57;">' + escapeHtml(t.updatedFrom) + "</span>" +
          "</div>" +
          buildDetailsDrawer(t, key) +
          "</article>"
        );
      })
      .join("");
  }

  /* ================= EVENT BINDING ================= */
  function bindEvents() {
    // Header nav
    document.getElementById("brandHome").addEventListener("click", () => setView("welcome"));
    document.getElementById("brandHome").addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") setView("welcome");
    });

    document.querySelectorAll(".nav-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (!btn.disabled) setView(btn.dataset.nav);
      });
    });

    document.getElementById("resetBtn").addEventListener("click", () => {
      const hasAny = Object.keys(state.answers).length > 0;
      if (hasAny && !window.confirm("Clear all saved answers and start over?")) {
        return;
      }
      state.answers = {};
      state.questionIndex = 0;
      state.maxVisitedIndex = 0;
      state.hasCompletedQuiz = false;
      state.lastScoring = null;
      state.expandedCards = {};
      state.compareIds = [];
      try {
        window.localStorage.removeItem(STORAGE_KEY);
      } catch (_err) {}
      setView("welcome");
    });

    // Welcome buttons
    document.getElementById("startQuizBtn").addEventListener("click", () => {
      state.questionIndex = 0;
      setView("quiz");
    });
    document.getElementById("resumeResultsBtn").addEventListener("click", () => setView("results"));
    document.getElementById("welcomeBrowseBtn").addEventListener("click", () => setView("browse"));
    document.getElementById("browseStartQuizBtn").addEventListener("click", () => {
      state.questionIndex = 0;
      setView("quiz");
    });

    // Quiz controls
    document.getElementById("quizOptions").addEventListener("click", (e) => {
      const card = e.target.closest(".option-card");
      if (!card) return;
      handleOptionClick(card.dataset.qType, card.dataset.value);
    });

    document.getElementById("quizStepDots").addEventListener("click", (e) => {
      const dot = e.target.closest("[data-step-jump]");
      if (!dot || dot.disabled) return;
      state.questionIndex = Number(dot.dataset.stepJump);
      renderQuizStep();
    });

    document.getElementById("quizPrevBtn").addEventListener("click", () => {
      if (state.questionIndex === 0) {
        setView("welcome");
      } else {
        state.questionIndex -= 1;
        renderQuizStep();
      }
    });

    document.getElementById("quizNextBtn").addEventListener("click", advanceQuiz);

    // Keyboard shortcuts in quiz view
    document.addEventListener("keydown", (e) => {
      if (state.view !== "quiz") return;
      if (e.target && (e.target.tagName === "INPUT" || e.target.tagName === "SELECT" || e.target.tagName === "TEXTAREA")) {
        return;
      }
      if (e.key === "Enter") {
        const q = getQuestion(state.questionIndex);
        if (q && isQuestionAnswered(q) && document.activeElement.tagName !== "BUTTON") {
          e.preventDefault();
          advanceQuiz();
        }
      } else if (e.key === "ArrowLeft" && state.questionIndex > 0) {
        state.questionIndex -= 1;
        renderQuizStep();
      } else if (e.key === "ArrowRight") {
        const q = getQuestion(state.questionIndex);
        if (q && isQuestionAnswered(q) && state.questionIndex < App.QUESTIONS.length - 1) {
          state.questionIndex += 1;
          renderQuizStep();
        }
      }
    });

    // Results toolbar
    document.getElementById("copySummaryBtn").addEventListener("click", copyTopFourSummary);
    document.getElementById("printResultsBtn").addEventListener("click", () => window.print());

    document.getElementById("toggleTweakBtn").addEventListener("click", () => {
      const d = document.getElementById("tweakDrawer");
      d.hidden = !d.hidden;
    });
    document.getElementById("closeTweakBtn").addEventListener("click", () => {
      document.getElementById("tweakDrawer").hidden = true;
    });

    document.getElementById("toggleCompareBtn").addEventListener("click", () => {
      const s = document.getElementById("compareSection");
      s.hidden = !s.hidden;
      if (!s.hidden) renderCompare();
    });
    document.getElementById("closeCompareBtn").addEventListener("click", () => {
      document.getElementById("compareSection").hidden = true;
    });

    // Live tweak drawer changes
    document.getElementById("tweakGrid").addEventListener("change", (e) => {
      const sel = e.target.closest("[data-tweak-select]");
      if (sel) {
        state.answers[sel.dataset.tweakSelect] = sel.value;
        state.lastScoring = App.scoreTreks(state.answers);
        saveState();
        renderResults();
        return;
      }
      const chk = e.target.closest("[data-tweak-multi]");
      if (chk) {
        const qId = chk.dataset.tweakMulti;
        const q = App.QUESTIONS.find((item) => item.id === qId);
        const opt = q && q.options.find((o) => o.id === chk.value);
        if (!q || !opt) return;

        let list = Array.isArray(state.answers[qId]) ? state.answers[qId].slice() : [];
        if (chk.checked) {
          if (opt.exclusive) {
            list = [opt.id];
          } else {
            list = list.filter((id) => {
              const other = q.options.find((o) => o.id === id);
              return other && !other.exclusive;
            });
            if (Array.isArray(opt.excludes)) {
              list = list.filter((id) => !opt.excludes.includes(id));
            }
            if (!list.includes(opt.id)) list.push(opt.id);
          }
        } else {
          list = list.filter((id) => id !== opt.id);
        }
        state.answers[qId] = list;
        state.lastScoring = App.scoreTreks(state.answers);
        saveState();
        renderResults();
      }
    });

    // Compare picker
    document.getElementById("compareCheckboxes").addEventListener("change", (e) => {
      const chk = e.target.closest("[data-compare-id]");
      if (!chk) return;
      const id = chk.dataset.compareId;
      if (chk.checked) {
        if (!state.compareIds.includes(id)) {
          if (state.compareIds.length >= 4) {
            chk.checked = false;
            return;
          }
          state.compareIds.push(id);
        }
      } else {
        state.compareIds = state.compareIds.filter((x) => x !== id);
      }
      renderCompare();
    });

    // Jump from podium to card & expand itinerary drawers
    document.querySelector(".main-container").addEventListener("click", (e) => {
      const jump = e.target.closest("[data-jump-card]");
      if (jump) {
        const el = document.getElementById(jump.dataset.jumpCard);
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }

      const toggleBtn = e.target.closest("[data-toggle-details]");
      if (toggleBtn) {
        const key = toggleBtn.dataset.toggleDetails;
        state.expandedCards[key] = !state.expandedCards[key];
        if (state.view === "results") renderResults();
        if (state.view === "browse") renderBrowse();
      }
    });

    // Browse filters
    document.querySelectorAll("[data-diff]").forEach((chip) => {
      chip.addEventListener("click", () => {
        state.browseDiff = chip.dataset.diff;
        document.querySelectorAll("[data-diff]").forEach((c) => c.classList.toggle("active", c === chip));
        renderBrowse();
      });
    });

    document.querySelectorAll("[data-tag]").forEach((chip) => {
      chip.addEventListener("click", () => {
        state.browseTag = chip.dataset.tag;
        document.querySelectorAll("[data-tag]").forEach((c) => c.classList.toggle("active", c === chip));
        renderBrowse();
      });
    });
  }

  function init() {
    loadState();
    bindEvents();
    const resumeBtn = document.getElementById("resumeResultsBtn");
    const navResultsBtn = document.getElementById("navResultsBtn");
    resumeBtn.hidden = !state.hasCompletedQuiz;
    navResultsBtn.disabled = !state.hasCompletedQuiz;
    setView("welcome");
  }

  document.addEventListener("DOMContentLoaded", init);
})();
