/* ===========================================================
   Logique de la formation Claude Code
   - Navigation entre leçons
   - Progression sauvegardée (localStorage)
   - Lecteur audio flottant
   - Quiz interactifs
   - Lightbox des images
   =========================================================== */

(function () {
  "use strict";

  const LESSONS = window.LESSONS || [];
  const STORAGE_KEY = "claudeCodeFormationProgress_v1";

  /* ---------- État ---------- */
  let currentId = LESSONS.length ? LESSONS[0].id : 1;
  let completed = loadProgress();
  const audio = new Audio();
  let audioReady = false;

  /* ---------- Éléments ---------- */
  const $ = (sel) => document.querySelector(sel);
  const welcome = $("#welcome");
  const app = $("#app");
  const lessonEl = $("#lesson");
  const navEl = $("#lessonNav");
  const topbarTitle = $("#topbarTitle");
  const prevBtn = $("#prevBtn");
  const nextBtn = $("#nextBtn");
  const menuBtn = $("#menuBtn");
  const sidebar = $(".sidebar");
  const resetBtn = $("#resetBtn");

  const audioBar = $("#audioBar");
  const audioToggle = $("#audioToggle");
  const audioTitle = $("#audioTitle");
  const audioProgress = $("#audioProgress");
  const audioTime = $("#audioTime");

  const lightbox = $("#lightbox");
  const lightboxImg = $("#lightboxImg");
  const lightboxClose = $("#lightboxClose");

  /* ---------- Progression ---------- */
  function loadProgress() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch (e) {
      return [];
    }
  }
  function saveProgress() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(completed));
    } catch (e) {}
  }
  function isDone(id) {
    return completed.indexOf(id) !== -1;
  }
  function markDone(id) {
    if (!isDone(id)) {
      completed.push(id);
      saveProgress();
      updateProgressUI();
    }
  }

  /* ---------- UI progression ---------- */
  function updateProgressUI() {
    const total = LESSONS.length;
    const done = LESSONS.filter((l) => isDone(l.id)).length;
    const pct = total ? Math.round((done / total) * 100) : 0;
    const ring = $("#progressRing");
    ring.style.setProperty("--p", pct);
    $("#progressPct").textContent = pct + "%";
    $("#progressDone").textContent = done;
    $("#progressTotal").textContent = total;

    // états nav
    document.querySelectorAll(".nav-item").forEach((item) => {
      const id = Number(item.dataset.id);
      item.classList.toggle("done", isDone(id));
      item.classList.toggle("active", id === currentId);
    });

    // bouton suivant / précédent
    const idx = LESSONS.findIndex((l) => l.id === currentId);
    prevBtn.style.visibility = idx > 0 ? "visible" : "hidden";
    nextBtn.style.visibility = idx < LESSONS.length - 1 ? "visible" : "hidden";
  }

  /* ---------- Navigation latérale ---------- */
  function buildNav() {
    navEl.innerHTML = "";
    LESSONS.forEach((lesson) => {
      const btn = document.createElement("button");
      btn.className = "nav-item";
      btn.dataset.id = lesson.id;
      btn.innerHTML = `
        <span class="nav-num">${lesson.id}</span>
        <span class="nav-info">
          <span class="nav-title">${escapeHtml(lesson.title)}</span>
          <span class="nav-level lvl-${lesson.level}">${lesson.level}</span>
        </span>`;
      btn.addEventListener("click", () => {
        goTo(lesson.id);
        sidebar.classList.remove("open");
      });
      navEl.appendChild(btn);
    });
  }

  /* ---------- Rendu d'une leçon ---------- */
  function renderLesson(lesson) {
    const parts = [];

    parts.push(`
      <div class="lesson-header">
        <div class="lesson-animation" id="lessonAnim">${buildLessonAnimation(lesson.id)}</div>
        <p class="anim-hint">▶ Cliquez sur l'écran pour rejouer l'animation</p>
        <div class="lesson-kicker">Leçon ${lesson.id} / ${LESSONS.length} · expliquée par votre professeur</div>
        <h1 class="lesson-title">${escapeHtml(lesson.title)}</h1>
        <div class="badges">
          <span class="badge level lvl-${lesson.level}">${lesson.level}</span>
          <span class="badge">⏱️ ${lesson.duration}</span>
        </div>
        <button class="listen-btn" data-listen="${lesson.id}">🔊 Écouter cette leçon</button>
      </div>
    `);

    lesson.sections.forEach((sec) => {
      if (sec.type === "text") {
        parts.push(`<div class="section">${sec.html}</div>`);
      } else if (sec.type === "callout") {
        const variant = sec.variant || "tip";
        parts.push(`
          <div class="callout ${variant}">
            ${sec.title ? `<span class="callout-title">${escapeHtml(sec.title)}</span>` : ""}
            ${sec.html}
          </div>`);
      } else if (sec.type === "code") {
        parts.push(`
          <div class="code-block">
            <span class="lang-tag">${escapeHtml(sec.lang || "code")}</span>
            <button class="copy-btn" data-copy> Copier</button>
            <pre><code>${highlight(sec.code)}</code></pre>
          </div>`);
      }
    });

    // Quiz
    if (lesson.quiz && lesson.quiz.length) {
      parts.push(buildQuiz(lesson));
    }

    // Actions
    parts.push(`
      <div class="lesson-actions">
        <button class="btn-ghost" id="completeBtn">✅ Marquer comme terminé</button>
        <button class="btn-primary complete-btn" id="gotoNextBtn">Aller à la suite →</button>
      </div>
    `);

    lessonEl.innerHTML = parts.join("");

    // Évènements internes
    bindLessonEvents(lesson);
    topbarTitle.textContent = `Leçon ${lesson.id} · ${lesson.title}`;
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function buildQuiz(lesson) {
    const items = lesson.quiz
      .map((q, qi) => {
        const opts = q.options
          .map(
            (o, oi) =>
              `<button class="quiz-opt" data-q="${qi}" data-o="${oi}">${escapeHtml(o)}</button>`
          )
          .join("");
        return `
        <div class="quiz-q" data-qindex="${qi}">
          <div class="q-text">${qi + 1}. ${escapeHtml(q.q)}</div>
          <div class="quiz-options">${opts}</div>
          <div class="quiz-explain" data-explain="${qi}" style="display:none"></div>
        </div>`;
      })
      .join("");
    return `
      <div class="quiz" data-quiz="${lesson.id}">
        <h3>🧠 Vérifions vos connaissances</h3>
        ${items}
        <div class="quiz-score" data-score style="display:none"></div>
      </div>`;
  }

  function bindLessonEvents(lesson) {
    // audio
    const listenBtn = lessonEl.querySelector("[data-listen]");
    if (listenBtn) {
      listenBtn.addEventListener("click", () => playAudio(lesson));
    }

    // animation de la leçon (écran 2D)
    const anim = lessonEl.querySelector("#lessonAnim .anim-stage");
    if (anim) {
      startLessonAnimation(anim);
      anim.addEventListener("click", () => startLessonAnimation(anim));
    }

    // copier
    lessonEl.querySelectorAll("[data-copy]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const code = btn.parentElement.querySelector("code").innerText;
        navigator.clipboard.writeText(code).then(() => {
          const old = btn.textContent;
          btn.textContent = " ✓ Copié";
          setTimeout(() => (btn.textContent = old), 1500);
        });
      });
    });

    // quiz
    lessonEl.querySelectorAll(".quiz-opt").forEach((opt) => {
      opt.addEventListener("click", () => answerQuiz(opt, lesson));
    });

    // marquer terminé
    const completeBtn = lessonEl.querySelector("#completeBtn");
    if (completeBtn) {
      if (isDone(lesson.id)) completeBtn.textContent = "✅ Terminé";
      completeBtn.addEventListener("click", () => {
        markDone(lesson.id);
        completeBtn.textContent = "✅ Terminé";
      });
    }

    // aller à la suite
    const gotoNext = lessonEl.querySelector("#gotoNextBtn");
    if (gotoNext) {
      const idx = LESSONS.findIndex((l) => l.id === lesson.id);
      if (idx < LESSONS.length - 1) {
        gotoNext.addEventListener("click", () => goTo(LESSONS[idx + 1].id));
      } else {
        gotoNext.textContent = "🎉 Terminer la formation";
        gotoNext.addEventListener("click", () => {
          alert(
            "Bravo ! Vous avez terminé la formation Claude Code. Pratiquez sur vos propres projets pour progresser encore."
          );
        });
      }
    }
  }

  function answerQuiz(opt, lesson) {
    const qi = Number(opt.dataset.q);
    const q = lesson.quiz[qi];
    const block = opt.closest(".quiz-q");
    if (block.dataset.answered) return;
    block.dataset.answered = "1";

    const chosen = Number(opt.dataset.o);
    const explain = block.querySelector(`[data-explain="${qi}"]`);
    explain.style.display = "block";

    if (chosen === q.answer) {
      opt.classList.add("correct");
      explain.innerHTML = "✅ <strong>Bonne réponse !</strong> " + escapeHtml(q.explanation);
    } else {
      opt.classList.add("wrong");
      const correctOpt = block.querySelector(`[data-o="${q.answer}"]`);
      if (correctOpt) correctOpt.classList.add("correct");
      explain.innerHTML = "❌ <strong>Pas tout à fait.</strong> " + escapeHtml(q.explanation);
    }

    // désactiver les options de cette question
    block.querySelectorAll(".quiz-opt").forEach((o) => (o.disabled = true));

    // score global
    const quizEl = opt.closest(".quiz");
    const total = lesson.quiz.length;
    const answered = quizEl.querySelectorAll(".quiz-q[data-answered]").length;
    if (answered === total) {
      const correctCount = quizEl.querySelectorAll(".quiz-opt.correct").length;
      const scoreEl = quizEl.querySelector("[data-score]");
      scoreEl.style.display = "block";
      scoreEl.textContent = `Score : ${correctCount} / ${total} ${correctCount === total ? "— parfait ! 🏆" : "— relisez la leçon pour progresser."}`;
    }
  }

  /* ---------- Navigation ---------- */
  function goTo(id) {
    const lesson = LESSONS.find((l) => l.id === id);
    if (!lesson) return;
    currentId = id;
    stopAudio();
    renderLesson(lesson);
    updateProgressUI();
  }

  /* ---------- Audio ---------- */
  function playAudio(lesson) {
    audio.src = lesson.audio;
    audioReady = true;
    audioTitle.textContent = "Leçon " + lesson.id + " · " + lesson.title;
    audioBar.classList.remove("hidden");
    audio
      .play()
      .then(() => {
        audioBar.classList.add("playing");
        audioToggle.textContent = "⏸";
      })
      .catch(() => {
        // certains navigateurs bloquent la lecture auto : on laisse l'utilisateur cliquer
        audioToggle.textContent = "▶";
      });
  }
  function stopAudio() {
    if (!audio.paused) audio.pause();
    audio.currentTime = 0;
    audioBar.classList.remove("playing");
    audioToggle.textContent = "▶";
  }
  audio.addEventListener("timeupdate", () => {
    if (!audio.duration) return;
    const pct = (audio.currentTime / audio.duration) * 100;
    audioProgress.style.width = pct + "%";
    audioTime.textContent = fmtTime(audio.currentTime);
  });
  audio.addEventListener("ended", () => {
    audioBar.classList.remove("playing");
    audioToggle.textContent = "▶";
    audioProgress.style.width = "0%";
  });
  audioToggle.addEventListener("click", () => {
    if (!audioReady) return;
    if (audio.paused) {
      audio.play().then(() => {
        audioBar.classList.add("playing");
        audioToggle.textContent = "⏸";
      });
    } else {
      audio.pause();
      audioBar.classList.remove("playing");
      audioToggle.textContent = "▶";
    }
  });

  /* ---------- Lightbox ---------- */
  function openLightbox(src) {
    lightboxImg.src = src;
    lightbox.classList.remove("hidden");
  }
  lightboxClose.addEventListener("click", () => lightbox.classList.add("hidden"));
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) lightbox.classList.add("hidden");
  });

  /* ---------- Divers ---------- */
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }
  function highlight(code) {
    let out = escapeHtml(code);
    // commentaires # ou //
    out = out.replace(/(#.*$)/gm, '<span class="code-comment">$1</span>');
    out = out.replace(/(\/\/.*$)/gm, '<span class="code-comment">$1</span>');
    // commandes au début de ligne (claude, npm, cd, npx…)
    out = out.replace(/^(\s*)(claude|npm|npx|cd|git|node|cat|ls)(?=\s|$)/gm, '$1<span class="code-cmd">$2</span>');
    return out;
  }
  function fmtTime(s) {
    const m = Math.floor(s / 60);
    const sec = Math.floor(s % 60);
    return m + ":" + (sec < 10 ? "0" + sec : sec);
  }

  /* ---------- Boutons globaux ---------- */
  $("#startBtn").addEventListener("click", () => {
    welcome.classList.add("hidden");
    app.classList.remove("hidden");
    goTo(currentId);
  });
  prevBtn.addEventListener("click", () => {
    const idx = LESSONS.findIndex((l) => l.id === currentId);
    if (idx > 0) goTo(LESSONS[idx - 1].id);
  });
  nextBtn.addEventListener("click", () => {
    const idx = LESSONS.findIndex((l) => l.id === currentId);
    if (idx < LESSONS.length - 1) goTo(LESSONS[idx + 1].id);
  });
  menuBtn.addEventListener("click", () => sidebar.classList.toggle("open"));
  resetBtn.addEventListener("click", () => {
    if (confirm("Réinitialiser la progression de la formation ?")) {
      completed = [];
      saveProgress();
      updateProgressUI();
      goTo(LESSONS[0].id);
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") lightbox.classList.add("hidden");
  });

  /* ---------- Init ---------- */
  buildNav();
  updateProgressUI();

  // Animation d'accueil (écran 2D)
  const wAnim = document.getElementById("welcomeAnim");
  if (wAnim) {
    wAnim.innerHTML = buildHeroAnimation();
    startLessonAnimation(wAnim.querySelector(".anim-stage"));
  }
})();
