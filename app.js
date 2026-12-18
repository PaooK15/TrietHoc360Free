(function () {
  "use strict";

  const DATA = window.TRIET_DATA;
  const CLOS = DATA.CLOS;
  const CHAPTERS = DATA.CHAPTERS;
  const QUESTIONS = DATA.QUESTIONS;
  const EXAM_MATRIX = DATA.EXAM_MATRIX;
  const LEVELS = CLOS.map((c) => c.id);
  const COUNTS = ["5", "10", "15", "20", "30", "50", "100", "all"];
  const LETTERS = ["A", "B", "C", "D"];
  const STORAGE_KEY = "triet_free_progress_v3";

  const qById = new Map(QUESTIONS.map((q) => [q.id, q]));
  const chById = new Map(CHAPTERS.map((c) => [c.id, c]));
  const cloById = new Map(CLOS.map((c) => [c.id, c]));

  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));

  let progress = loadProgress();
  let filters = {
    chapters: CHAPTERS.map((c) => c.id),
    topic: "all",
    levels: LEVELS.slice(),
    count: "10",
    order: "random",
    shuffleOptions: true,
    onlyUnseen: false
  };

  let session = null; // { mode: 'practice'|'exam', items: [], index: 0, timerId: null, remainingSec: 0, totalSec: 0 }
  let lastResult = null;
  let reviewFilter = "all";
  let toastTimer = null;
  let audioCtx = null;

  function loadProgress() {
    const fallback = { results: {}, flagged: [], soundOn: true };
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return fallback;
      const parsed = JSON.parse(raw);
      const rawResults = parsed && typeof parsed.results === "object" && parsed.results ? parsed.results : {};
      const validResults = {};
      Object.keys(rawResults).forEach((id) => {
        if (qById.has(id) && (rawResults[id] === "correct" || rawResults[id] === "wrong")) {
          validResults[id] = rawResults[id];
        }
      });
      return {
        results: validResults,
        flagged: Array.isArray(parsed && parsed.flagged) ? parsed.flagged.filter((id) => qById.has(id)) : [],
        soundOn: parsed && typeof parsed.soundOn === "boolean" ? parsed.soundOn : true
      };
    } catch (_) {
      return fallback;
    }
  }

  function saveProgress() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch (_) {
      // Bỏ qua nếu trình duyệt chặn localStorage
    }
  }

  function showToast(msg) {
    const el = $("#toast");
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.hidden = true;
    }, 3000);
  }

  function playTone(isCorrect) {
    if (!progress.soundOn) return;
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      if (!audioCtx) audioCtx = new Ctx();
      const now = audioCtx.currentTime;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      if (isCorrect) {
        osc.type = "sine";
        osc.frequency.setValueAtTime(523.25, now);
        osc.frequency.setValueAtTime(659.25, now + 0.08);
        gain.gain.setValueAtTime(0.08, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
        osc.start(now);
        osc.stop(now + 0.25);
      } else {
        osc.type = "triangle";
        osc.frequency.setValueAtTime(240, now);
        osc.frequency.setValueAtTime(190, now + 0.1);
        gain.gain.setValueAtTime(0.08, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.26);
        osc.start(now);
        osc.stop(now + 0.27);
      }
    } catch (_) {
      // Bỏ qua nếu AudioContext không được phép
    }
  }

  function shuffle(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  function formatSec(sec) {
    const s = Math.max(0, sec);
    const m = Math.floor(s / 60);
    const r = s % 60;
    return String(m).padStart(2, "0") + ":" + String(r).padStart(2, "0");
  }

  function stopTimer() {
    if (session && session.timerId) {
      clearInterval(session.timerId);
      session.timerId = null;
    }
  }

  function showView(viewName, skipConfirm) {
    if (!skipConfirm && session && session.mode === "exam" && !$("#v-quiz").hidden && viewName !== "quiz" && viewName !== "result") {
      if (!window.confirm("Bạn đang trong bài thi thử. Rời trang sẽ hủy bài thi hiện tại, bạn có chắc chắn không?")) {
        return;
      }
    }
    if (viewName !== "quiz") {
      stopTimer();
    }

    ["home", "setup", "exam", "quiz", "result"].forEach((name) => {
      $("#v-" + name).hidden = name !== viewName;
    });

    const navTarget = viewName === "quiz" || viewName === "result"
      ? (session && session.mode === "exam" ? "exam" : "setup")
      : viewName;

    $$("[data-nav]").forEach((btn) => {
      if (btn.classList.contains("navbutton") || btn.closest(".bottomnav")) {
        btn.classList.toggle("active", btn.dataset.nav === navTarget);
      }
    });

    if (viewName === "setup") {
      renderSetup();
    }
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  // ==================== SETUP & PROGRESS ====================
  function getMatchingQuestions() {
    return QUESTIONS.filter((q) => {
      if (!filters.chapters.includes(q.chapter)) return false;
      if (filters.topic !== "all" && q.topic !== filters.topic) return false;
      if (!filters.levels.includes(q.level)) return false;
      return true;
    });
  }

  function renderProgressDashboard() {
    const total = QUESTIONS.length;
    let done = 0;
    let mastered = 0;
    let wrong = 0;

    QUESTIONS.forEach((q) => {
      const r = progress.results[q.id];
      if (r === "correct" || r === "wrong") done++;
      if (r === "correct") mastered++;
      if (r === "wrong") wrong++;
    });

    const pct = total ? Math.round((done / total) * 100) : 0;
    $("#po-pct").textContent = pct + "%";
    const fill = $("#po-fill");
    fill.style.width = pct + "%";
    fill.classList.toggle("full", pct === 100);

    $("#po-done").textContent = done + " / " + total + " câu";
    $("#po-unseen").textContent = (total - done) + " câu";
    $("#po-mastered").textContent = mastered + " câu";
    $("#po-wrong").textContent = wrong + " câu";

    $("#po-chapters").innerHTML = CHAPTERS.map((ch) => {
      const chQs = QUESTIONS.filter((q) => q.chapter === ch.id);
      const chDone = chQs.filter((q) => progress.results[q.id]).length;
      return `<span class="po-ch-pill">${ch.short}: ${chDone}/${chQs.length}</span>`;
    }).join("");

    $("#cnt-wrong").textContent = wrong;
    $("#cnt-flagged").textContent = progress.flagged.length;
  }

  function renderChapterChips() {
    const container = $("#cfg-chapters");
    container.innerHTML = CHAPTERS.map((ch) => {
      const chQs = QUESTIONS.filter((q) => q.chapter === ch.id);
      const chDone = chQs.filter((q) => progress.results[q.id]).length;
      const selected = filters.chapters.includes(ch.id);
      return `<button type="button" class="chip${selected ? " selected" : ""}" data-ch="${ch.id}">${ch.title} · ${chDone}/${chQs.length} đã ôn</button>`;
    }).join("");

    $$("[data-ch]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = Number(btn.dataset.ch);
        if (filters.chapters.includes(id)) {
          if (filters.chapters.length === 1) {
            showToast("Cần chọn ít nhất 1 chương kiến thức.");
            return;
          }
          filters.chapters = filters.chapters.filter((x) => x !== id);
        } else {
          filters.chapters.push(id);
        }
        renderSetupFilters();
      });
    });
  }

  function renderTopicSelect() {
    const select = $("#cfg-topic");
    const validTopics = [];
    CHAPTERS.forEach((ch) => {
      if (filters.chapters.includes(ch.id)) {
        ch.topics.forEach((t) => validTopics.push({ chapter: ch.id, topic: t }));
      }
    });

    if (filters.topic !== "all" && !validTopics.some((item) => item.topic === filters.topic)) {
      filters.topic = "all";
    }

    const opts = ['<option value="all">Tất cả mục kiến thức</option>'];
    validTopics.forEach((item) => {
      const sel = filters.topic === item.topic ? " selected" : "";
      opts.push(`<option value="${item.topic}"${sel}>${item.topic}</option>`);
    });
    select.innerHTML = opts.join("");
  }

  function renderLevelChips() {
    $("#cfg-levels").innerHTML = CLOS.map((clo) => {
      const selected = filters.levels.includes(clo.id);
      return `<button type="button" class="chip${selected ? " selected" : ""}" data-lv="${clo.id}" title="${clo.desc}">${clo.label}</button>`;
    }).join("");

    $$("[data-lv]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const lv = btn.dataset.lv;
        if (filters.levels.includes(lv)) {
          if (filters.levels.length === 1) {
            showToast("Cần chọn ít nhất 1 chuẩn đầu ra.");
            return;
          }
          filters.levels = filters.levels.filter((x) => x !== lv);
        } else {
          filters.levels.push(lv);
        }
        renderSetupFilters();
      });
    });
  }

  function renderCountAndOrderChips() {
    $("#cfg-counts").innerHTML = COUNTS.map((c) => {
      const label = c === "all" ? "Tất cả" : c + " câu";
      const selected = filters.count === c;
      return `<button type="button" class="chip${selected ? " selected" : ""}" data-count="${c}">${label}</button>`;
    }).join("");

    $$("[data-count]").forEach((btn) => {
      btn.addEventListener("click", () => {
        filters.count = btn.dataset.count;
        renderSetupFilters();
      });
    });

    const orders = [
      { id: "random", label: "Ngẫu nhiên" },
      { id: "ordered", label: "Theo thứ tự" }
    ];
    $("#cfg-order").innerHTML = orders.map((o) => {
      return `<button type="button" class="chip${filters.order === o.id ? " selected" : ""}" data-order="${o.id}">${o.label}</button>`;
    }).join("");

    $$("[data-order]").forEach((btn) => {
      btn.addEventListener("click", () => {
        filters.order = btn.dataset.order;
        renderSetupFilters();
      });
    });
  }

  function renderSetupSummary() {
    const matched = getMatchingQuestions();
    const unseenMatched = matched.filter((q) => !progress.results[q.id]);
    const pool = filters.onlyUnseen ? unseenMatched : matched;
    const requested = filters.count === "all" ? pool.length : Math.min(Number(filters.count), pool.length);

    $("#lbl-only-unseen").textContent = `Chỉ ôn các câu chưa làm (còn ${unseenMatched.length}/${matched.length} câu phù hợp)`;

    if (filters.chapters.length === CHAPTERS.length) {
      $("#sum-ch").textContent = `Tất cả (${CHAPTERS.length} chương)`;
    } else {
      $("#sum-ch").textContent = filters.chapters
        .slice()
        .sort((a, b) => a - b)
        .map((id) => "Chương " + id)
        .join(", ");
    }

    $("#sum-topic").textContent = filters.topic === "all" ? "Tất cả mục" : filters.topic;
    $("#sum-level").textContent = filters.levels.length === LEVELS.length ? "Tất cả (4 CĐR)" : filters.levels.join(", ");
    $("#sum-count").textContent = `${requested} / ${pool.length} câu`;
    $("#sum-order").textContent = filters.order === "random" ? "Ngẫu nhiên" : "Theo thứ tự";

    const startBtn = $("#btn-start-practice");
    startBtn.disabled = pool.length === 0;
  }

  function renderSetupFilters() {
    renderChapterChips();
    renderTopicSelect();
    renderLevelChips();
    renderCountAndOrderChips();
    renderSetupSummary();
  }

  function renderSetup() {
    renderProgressDashboard();
    renderSetupFilters();
  }

  // ==================== SESSION CREATION ====================
  function createSessionItems(questionList, shuffleOpts) {
    return questionList.map((q) => ({
      q: q,
      optionOrder: shuffleOpts ? shuffle([0, 1, 2, 3]) : [0, 1, 2, 3],
      selectedOrigIdx: null,
      checked: false
    }));
  }

  function startPractice(questionList, shuffleOpts) {
    if (!questionList.length) {
      showToast("Không có câu hỏi phù hợp với bộ lọc hiện tại.");
      return;
    }
    stopTimer();
    session = {
      mode: "practice",
      items: createSessionItems(questionList, shuffleOpts),
      index: 0,
      timerId: null,
      remainingSec: 0,
      totalSec: 0
    };
    showView("quiz", true);
    renderQuizView();
  }

  function startExam() {
    const picked = [];
    for (const row of EXAM_MATRIX.rows) {
      const specs = [
        { level: "CLO1", need: row.clo1 },
        { level: "CLO2", need: row.clo2 },
        { level: "CLO3", need: row.clo3 },
        { level: "CLO5", need: row.clo5 }
      ];
      for (const spec of specs) {
        const bucket = shuffle(QUESTIONS.filter((q) => q.chapter === row.chapter && q.level === spec.level));
        if (bucket.length < spec.need) {
          showToast("Ngân hàng câu hỏi chưa đủ cho ma trận thi thử.");
          return;
        }
        picked.push(...bucket.slice(0, spec.need));
      }
    }

    stopTimer();
    const totalSec = EXAM_MATRIX.durationMinutes * 60;
    session = {
      mode: "exam",
      items: createSessionItems(shuffle(picked), true),
      index: 0,
      timerId: null,
      remainingSec: totalSec,
      totalSec: totalSec
    };

    showView("quiz", true);
    renderQuizView();

    session.timerId = setInterval(() => {
      if (!session || session.mode !== "exam") return;
      session.remainingSec--;
      updateExamTimerUI();
      if (session.remainingSec <= 0) {
        stopTimer();
        showToast("Đã hết thời gian làm bài! Hệ thống tự động nộp bài.");
        finishSession(true);
      }
    }, 1000);
  }

  function updateExamTimerUI() {
    const box = $("#exam-timer-box");
    const txt = $("#exam-timer");
    if (!session || session.mode !== "exam") {
      box.hidden = true;
      return;
    }
    box.hidden = false;
    txt.textContent = formatSec(session.remainingSec);
    box.classList.toggle("urgent", session.remainingSec <= 300);
  }

  // ==================== QUIZ & EXAM RENDERER ====================
  function renderQuizView() {
    if (!session) return;
    const isExam = session.mode === "exam";
    const total = session.items.length;
    const item = session.items[session.index];
    const q = item.q;
    const ch = chById.get(q.chapter);

    $("#quiz-crumb-parent").textContent = isExam ? "Thi thử" : "Ôn tập";
    $("#quiz-crumb-leaf").textContent = isExam ? "Đang làm bài" : "Làm câu hỏi";
    $("#sidebar-title").textContent = isExam ? "Tiến độ bài thi" : "Lượt ôn hiện tại";

    $("#q-pill").textContent = isExam
      ? `Câu ${session.index + 1} / ${total}`
      : `Câu ${session.index + 1} / ${total} · ${q.id}`;
    const isFlagged = progress.flagged.includes(q.id);
    const flagBtn = $("#btn-flag");
    flagBtn.textContent = isFlagged ? "★ Đã đánh dấu" : "☆ Đánh dấu";
    flagBtn.classList.toggle("flagged", isFlagged);

    const cloMeta = cloById.get(q.level);
    $("#q-progress").style.width = Math.round(((session.index + 1) / total) * 100) + "%";
    const metaEl = $("#q-meta");
    metaEl.hidden = isExam;
    metaEl.textContent = isExam ? "" : `${ch.title} · ${q.topic} · ${cloMeta ? cloMeta.label : q.level}`;
    $("#q-stem").textContent = q.question;

    // Render 4 options
    const answersEl = $("#q-answers");
    answersEl.innerHTML = item.optionOrder.map((origIdx, dispIdx) => {
      const classes = ["answer"];
      let hintHtml = "";

      if (item.checked) {
        const isCorrectOpt = origIdx === q.answer;
        const isUserPick = origIdx === item.selectedOrigIdx;
        if (isCorrectOpt && isUserPick) {
          classes.push("correct");
          hintHtml = '<span class="ans-hint">✓ Bạn đã chọn đúng</span>';
        } else if (isCorrectOpt) {
          classes.push("correct");
          hintHtml = '<span class="ans-hint">✓ Đáp án đúng</span>';
        } else if (isUserPick) {
          classes.push("wrong");
          hintHtml = '<span class="ans-hint">⊗ Phương án bạn đã chọn (Chưa chính xác)</span>';
        } else {
          classes.push("muted-option");
        }
      } else if (origIdx === item.selectedOrigIdx) {
        classes.push("selected");
      }

      return `
        <button type="button" class="${classes.join(" ")}" data-orig-idx="${origIdx}"${item.checked ? " disabled" : ""}>
          <span class="ans-letter">${LETTERS[dispIdx]}</span>
          <span class="ans-body">
            <span class="ans-text">${q.options[origIdx]}</span>
            ${hintHtml}
          </span>
        </button>
      `;
    }).join("");

    $$("#q-answers .answer").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (item.checked) return;
        item.selectedOrigIdx = Number(btn.dataset.origIdx);
        renderQuizView();
      });
    });

    // Practice-only action bar & feedback
    $("#practice-action-bar").hidden = isExam;
    $("#stat-correct-row").hidden = isExam;

    const soundBtn = $("#btn-sound");
    soundBtn.textContent = progress.soundOn ? "🔊 Âm thanh: Bật" : "🔇 Âm thanh: Tắt";

    const checkBtn = $("#btn-check");
    checkBtn.disabled = item.checked || item.selectedOrigIdx === null;
    checkBtn.textContent = item.checked ? "Đã kiểm tra đáp án" : "Kiểm tra đáp án";

    const fbStack = $("#feedback-stack");
    if (!isExam && item.checked) {
      fbStack.hidden = false;
      const isRight = item.selectedOrigIdx === q.answer;
      const correctDispIdx = item.optionOrder.indexOf(q.answer);
      const fbStatus = $("#feedback-status");
      fbStatus.className = "feedback-status " + (isRight ? "ok" : "err");
      fbStatus.textContent = isRight
        ? "🎉 Chính xác! Bạn làm tốt lắm."
        : `💡 Chưa đúng rồi, mình cùng xem lại nhé. Đáp án đúng: ${LETTERS[correctDispIdx]}.`;

      $("#explanation-card").innerHTML = `<strong>▤ Giải thích chi tiết:</strong>${q.explain}`;
    } else {
      fbStack.hidden = true;
    }

    // Footer nav buttons
    $("#btn-prev").disabled = session.index === 0;
    const nextBtn = $("#btn-next");
    if (session.index === total - 1) {
      nextBtn.textContent = isExam ? "Nộp bài thi" : "Xem kết quả";
    } else {
      nextBtn.textContent = "Câu tiếp theo";
    }

    // Sidebar stats & grid
    updateExamTimerUI();
    const answeredCount = session.items.filter((it) => it.selectedOrigIdx !== null).length;
    const checkedCorrect = session.items.filter((it) => it.checked && it.selectedOrigIdx === it.q.answer).length;
    const flaggedInSession = session.items.filter((it) => progress.flagged.includes(it.q.id)).length;

    $("#stat-answered").textContent = `${answeredCount} / ${total}`;
    $("#stat-correct").textContent = String(checkedCorrect);
    $("#stat-flagged").textContent = String(flaggedInSession);

    const finishBtn = $("#btn-finish-session");
    finishBtn.textContent = isExam ? "Nộp bài thi" : "Kết thúc lượt ôn";

    const gridEl = $("#quiz-numbers");
    gridEl.innerHTML = session.items.map((it, idx) => {
      const cls = ["qnum"];
      if (idx === session.index) cls.push("here");
      if (it.checked) {
        cls.push(it.selectedOrigIdx === it.q.answer ? "correct-checked" : "wrong-checked");
      } else if (it.selectedOrigIdx !== null) {
        cls.push("answered");
      }
      if (progress.flagged.includes(it.q.id)) cls.push("flagged");
      return `<button type="button" class="${cls.join(" ")}" data-jump="${idx}">${idx + 1}</button>`;
    }).join("");

    $$("[data-jump]").forEach((btn) => {
      btn.addEventListener("click", () => {
        session.index = Number(btn.dataset.jump);
        renderQuizView();
      });
    });
  }

  function checkCurrentAnswer() {
    if (!session || session.mode !== "practice") return;
    const item = session.items[session.index];
    if (item.checked || item.selectedOrigIdx === null) return;

    item.checked = true;
    const isRight = item.selectedOrigIdx === item.q.answer;
    progress.results[item.q.id] = isRight ? "correct" : "wrong";
    saveProgress();
    playTone(isRight);
    renderQuizView();
  }

  function finishSession(force) {
    if (!session) return;
    const unanswered = session.items.filter((it) => it.selectedOrigIdx === null).length;

    if (!force && session.mode === "exam" && unanswered > 0) {
      if (!window.confirm(`Bạn còn ${unanswered} câu chưa trả lời. Bạn có chắc muốn nộp bài thi ngay không?`)) {
        return;
      }
    }

    stopTimer();

    let correct = 0;
    let wrong = 0;
    let skip = 0;

    session.items.forEach((it) => {
      if (it.selectedOrigIdx === null) {
        skip++;
      } else if (it.selectedOrigIdx === it.q.answer) {
        correct++;
        progress.results[it.q.id] = "correct";
      } else {
        wrong++;
        progress.results[it.q.id] = "wrong";
      }
    });
    saveProgress();

    const elapsedSec = session.mode === "exam" ? Math.max(0, session.totalSec - session.remainingSec) : 0;
    lastResult = {
      mode: session.mode,
      items: session.items,
      correct: correct,
      wrong: wrong,
      skip: skip,
      total: session.items.length,
      elapsedSec: elapsedSec
    };

    reviewFilter = "all";
    showView("result", true);
    renderResultView();
  }

  // ==================== RESULTS VIEW ====================
  function renderResultView() {
    if (!lastResult) return;
    const isExam = lastResult.mode === "exam";
    $("#res-eyebrow").textContent = isExam ? "KẾT QUẢ THI THỬ" : "KẾT QUẢ LƯỢT ÔN";
    $("#res-score").textContent = `${lastResult.correct} / ${lastResult.total}`;

    const pct = lastResult.total ? Math.round((lastResult.correct / lastResult.total) * 100) : 0;
    const score10 = lastResult.total ? ((lastResult.correct / lastResult.total) * 10).toFixed(2) : "0.00";
    let breakdown = `Đúng: ${lastResult.correct} câu · Sai: ${lastResult.wrong} câu · Chưa trả lời: ${lastResult.skip} câu · Tỷ lệ đúng: ${pct}% · ${score10}/10 điểm.`;
    if (isExam) {
      breakdown += ` Thời gian làm bài: ${formatSec(lastResult.elapsedSec)}.`;
    }
    $("#res-breakdown").textContent = breakdown;

    $$("#res-filters .chip").forEach((chip) => {
      chip.classList.toggle("selected", chip.dataset.rfilter === reviewFilter);
    });

    const listEl = $("#review-list");
    const rows = [];
    lastResult.items.forEach((it, idx) => {
      const status = it.selectedOrigIdx === null
        ? "skip"
        : (it.selectedOrigIdx === it.q.answer ? "correct" : "wrong");

      if (reviewFilter !== "all" && status !== reviewFilter) return;

      const pillCls = status === "correct" ? "ok" : (status === "wrong" ? "err" : "skip");
      const pillTxt = status === "correct" ? "Đúng" : (status === "wrong" ? "Sai" : "Chưa làm");

      const userDisp = it.selectedOrigIdx === null
        ? "Chưa chọn"
        : `${LETTERS[it.optionOrder.indexOf(it.selectedOrigIdx)]}. ${it.q.options[it.selectedOrigIdx]}`;
      const correctDisp = `${LETTERS[it.optionOrder.indexOf(it.q.answer)]}. ${it.q.options[it.q.answer]}`;

      const cloMeta = cloById.get(it.q.level);
      rows.push(`
        <article class="review-item">
          <div class="review-top">
            <span class="review-id">Câu ${idx + 1} · ${it.q.id} · ${cloMeta ? cloMeta.label : it.q.level}</span>
            <span class="status-pill ${pillCls}">${pillTxt}</span>
          </div>
          <p class="review-q">${it.q.question}</p>
          <p class="review-ans"><strong>Đã chọn:</strong> ${userDisp}</p>
          <p class="review-ans"><strong>Đáp án đúng:</strong> ${correctDisp}</p>
          <div class="review-explain"><strong>Giải thích:</strong> ${it.q.explain}</div>
        </article>
      `);
    });

    listEl.innerHTML = rows.length
      ? rows.join("")
      : '<p class="score-breakdown" style="text-align:center;">Không có câu hỏi nào thuộc mục lọc này.</p>';

    $("#btn-retry-mode").textContent = isExam ? "Thi đề mới" : "Luyện tiếp";
    const wrongBtn = $("#btn-retry-wrong");
    wrongBtn.hidden = lastResult.wrong === 0;
  }

  // ==================== EXAM MATRIX & INIT ====================
  function renderExamMatrix() {
    const bodyRows = EXAM_MATRIX.rows.map((r) => {
      const subs = (r.subtopics || []).map((st) => `<span>${st}</span>`).join("");
      return `
        <tr>
          <td>
            <div class="matrix-ch-title">${r.label}</div>
            ${subs ? `<div class="matrix-subtopics">${subs}</div>` : ""}
          </td>
          <td>${r.clo1}</td>
          <td>${r.clo2}</td>
          <td>${r.clo3}</td>
          <td>${r.clo5}</td>
          <td><strong>${r.total}</strong></td>
        </tr>
      `;
    }).join("");
    $("#matrix-body").innerHTML = bodyRows;

    const totals = EXAM_MATRIX.rows.reduce(
      (acc, r) => ({
        clo1: acc.clo1 + r.clo1,
        clo2: acc.clo2 + r.clo2,
        clo3: acc.clo3 + r.clo3,
        clo5: acc.clo5 + r.clo5,
        total: acc.total + r.total
      }),
      { clo1: 0, clo2: 0, clo3: 0, clo5: 0, total: 0 }
    );
    $("#matrix-foot").innerHTML = `
      <tr>
        <td>Tổng cộng</td>
        <td>${totals.clo1} (40%)</td>
        <td>${totals.clo2} (30%)</td>
        <td>${totals.clo3} (20%)</td>
        <td>${totals.clo5} (10%)</td>
        <td>${totals.total}</td>
      </tr>
    `;

    const legendEl = $("#clo-legend");
    if (legendEl) {
      legendEl.innerHTML = `
        <div class="clo-legend-title">Chuẩn đầu ra đánh giá trong đề thi kết thúc học phần (GE4091):</div>
        <ul class="clo-legend-list">
          ${CLOS.map((c) => `<li><strong>${c.label}:</strong> ${c.desc}</li>`).join("")}
        </ul>
        <p class="clo-legend-note">Ghi chú: CLO4 (kỹ năng giao tiếp, làm việc độc lập và làm việc theo nhóm) được đánh giá trong quá trình học, không nằm trong ma trận đề thi trắc nghiệm cuối kỳ.</p>
      `;
    }
  }

  function bindEvents() {
    // Global navigation buttons
    $$("[data-nav]").forEach((btn) => {
      btn.addEventListener("click", () => {
        showView(btn.dataset.nav);
      });
    });

    $("#quiz-crumb-parent").addEventListener("click", () => {
      if (!session) {
        showView("setup");
        return;
      }
      showView(session.mode === "exam" ? "exam" : "setup");
    });

    // Setup controls
    $("#cfg-topic").addEventListener("change", (e) => {
      filters.topic = e.target.value;
      renderSetupSummary();
    });

    $("#chk-shuffle-opt").addEventListener("change", (e) => {
      filters.shuffleOptions = e.target.checked;
    });

    $("#chk-only-unseen").addEventListener("change", (e) => {
      filters.onlyUnseen = e.target.checked;
      renderSetupSummary();
    });

    $("#btn-start-practice").addEventListener("click", () => {
      const matched = getMatchingQuestions();
      const pool = filters.onlyUnseen ? matched.filter((q) => !progress.results[q.id]) : matched;
      const ordered = filters.order === "random" ? shuffle(pool) : pool.slice();
      const limited = filters.count === "all" ? ordered : ordered.slice(0, Number(filters.count));
      startPractice(limited, filters.shuffleOptions);
    });

    $("#btn-review-wrong").addEventListener("click", () => {
      const wrongQs = QUESTIONS.filter((q) => progress.results[q.id] === "wrong");
      if (!wrongQs.length) {
        showToast("Bạn chưa có câu nào làm sai để ôn lại!");
        return;
      }
      startPractice(shuffle(wrongQs), filters.shuffleOptions);
    });

    $("#btn-review-flagged").addEventListener("click", () => {
      const flaggedQs = QUESTIONS.filter((q) => progress.flagged.includes(q.id));
      if (!flaggedQs.length) {
        showToast("Bạn chưa đánh dấu câu hỏi nào!");
        return;
      }
      startPractice(shuffle(flaggedQs), filters.shuffleOptions);
    });

    $("#btn-reset-progress").addEventListener("click", () => {
      if (!window.confirm("Bạn có chắc muốn xóa toàn bộ tiến độ ôn tập và danh sách câu đã đánh dấu trên thiết bị này?")) {
        return;
      }
      progress = { results: {}, flagged: [], soundOn: progress.soundOn };
      saveProgress();
      renderSetup();
      showToast("Đã đặt lại toàn bộ tiến độ ôn tập.");
    });

    // Exam start
    $("#btn-start-exam").addEventListener("click", startExam);

    // Quiz actions
    $("#btn-flag").addEventListener("click", () => {
      if (!session) return;
      const id = session.items[session.index].q.id;
      if (progress.flagged.includes(id)) {
        progress.flagged = progress.flagged.filter((x) => x !== id);
      } else {
        progress.flagged.push(id);
      }
      saveProgress();
      renderQuizView();
    });

    $("#btn-sound").addEventListener("click", () => {
      progress.soundOn = !progress.soundOn;
      saveProgress();
      renderQuizView();
    });

    $("#btn-check").addEventListener("click", checkCurrentAnswer);

    $("#btn-prev").addEventListener("click", () => {
      if (!session || session.index === 0) return;
      session.index--;
      renderQuizView();
    });

    $("#btn-next").addEventListener("click", () => {
      if (!session) return;
      if (session.index === session.items.length - 1) {
        finishSession(false);
      } else {
        session.index++;
        renderQuizView();
      }
    });

    $("#btn-finish-session").addEventListener("click", () => {
      finishSession(false);
    });

    // Results actions
    $$("#res-filters .chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        reviewFilter = chip.dataset.rfilter;
        renderResultView();
      });
    });

    $("#btn-retry-mode").addEventListener("click", () => {
      if (lastResult && lastResult.mode === "exam") {
        startExam();
      } else {
        showView("setup");
      }
    });

    $("#btn-retry-wrong").addEventListener("click", () => {
      if (!lastResult) return;
      const wrongQs = lastResult.items
        .filter((it) => it.selectedOrigIdx !== null && it.selectedOrigIdx !== it.q.answer)
        .map((it) => it.q);
      startPractice(shuffle(wrongQs), filters.shuffleOptions);
    });

    // Keyboard shortcuts during quiz/exam
    document.addEventListener("keydown", (e) => {
      if ($("#v-quiz").hidden || !session) return;
      const tag = document.activeElement ? document.activeElement.tagName : "";
      if (tag === "INPUT" || tag === "SELECT" || tag === "TEXTAREA") return;

      const key = e.key.toUpperCase();
      const item = session.items[session.index];

      let optDispIdx = -1;
      if (["A", "B", "C", "D"].includes(key)) {
        optDispIdx = LETTERS.indexOf(key);
      } else if (["1", "2", "3", "4"].includes(key)) {
        optDispIdx = Number(key) - 1;
      }

      if (optDispIdx >= 0 && !item.checked) {
        item.selectedOrigIdx = item.optionOrder[optDispIdx];
        renderQuizView();
        return;
      }

      if (e.key === "ArrowLeft" && session.index > 0) {
        session.index--;
        renderQuizView();
        return;
      }

      if (e.key === "ArrowRight") {
        if (session.index < session.items.length - 1) {
          session.index++;
          renderQuizView();
        }
        return;
      }

      if (e.key === "Enter") {
        if (session.mode === "practice" && !item.checked && item.selectedOrigIdx !== null) {
          e.preventDefault();
          checkCurrentAnswer();
        } else if (session.index < session.items.length - 1) {
          e.preventDefault();
          session.index++;
          renderQuizView();
        }
      }
    });
  }

  function init() {
    $$("[data-total-q]").forEach((el) => {
      el.textContent = QUESTIONS.length;
    });
    renderExamMatrix();
    renderSetup();
    bindEvents();
  }

  init();
})();
