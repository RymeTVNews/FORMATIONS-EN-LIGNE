/* ===========================================================
   Animations 2D de la formation Claude Code
   Chaque leçon = un écran (moniteur) sur lequel apparaissent
   les fenêtres de Claude Code (terminal, chat, commandes…).
   =========================================================== */

(function () {
  "use strict";

  function win(title, body, d, cls) {
    return (
      '<div class="win ' + (cls || "") + '" style="--d:' + d + 's">' +
        '<div class="win-bar"><span class="wdot"></span><span class="wtitle">' + title + "</span></div>" +
        '<div class="win-body">' + body + "</div>" +
      "</div>"
    );
  }

  function stage(inner, cls) {
    return (
      '<div class="anim-stage ' + (cls || "") + '">' +
        '<div class="monitor">' +
          '<div class="screen">' + inner + "</div>" +
          '<div class="monitor-bar">' +
            '<span class="dot r"></span><span class="dot y"></span><span class="dot g"></span>' +
            '<span class="bar-title">Claude Code</span>' +
          "</div>" +
        "</div>" +
        '<div class="stand"></div>' +
        '<div class="base"></div>' +
      "</div>"
    );
  }

  function term(text, d) {
    return (
      '<span class="prompt">$</span> ' +
      '<span class="typed" data-text="' + text + '"></span>' +
      '<span class="cursor"></span>'
    );
  }

  /* ---------- Scènes par leçon ---------- */
  const SCENES = {
    1: function () {
      return (
        '<div class="bubble prof" style="--d:.2s">👨‍🏫 « Aujourd’hui, je vous présente Claude Code. »</div>' +
        win("Terminal", term("claude", 0), .6) +
        '<div class="bubble claude" style="--d:1.6s">🤖 Je lis votre projet et j’agis dans vos fichiers.</div>'
      );
    },
    2: function () {
      return (
        '<div class="bubble prof" style="--d:.2s">👨‍🏫 « Installons Claude Code ensemble. »</div>' +
        win(
          "Terminal",
          term("npm install -g @anthropic-ai/claude-code", 0) +
            '<div class="progress"><div class="progress-fill" style="--d:.8s"></div></div>' +
            '<div class="ok" style="--d:2.4s">✔ Installé avec succès</div>',
          .6
        ) +
        '<div class="bubble claude" style="--d:2.7s">🤖 Connexion prête. Lançons la formation !</div>'
      );
    },
    3: function () {
      return (
        '<div class="bubble prof" style="--d:.2s">👨‍🏫 « Donnez une instruction claire et précise. »</div>' +
        win(
          "Claude Code",
          '<div class="msg user">Ajoute un bouton S’inscrire dans header.html</div>' +
          '<div class="msg claude"><span class="typed" data-text="Je crée le bouton et je l’ajoute à la navigation."></span><span class="cursor"></span></div>',
          .6
        )
      );
    },
    4: function () {
      return (
        '<div class="bubble prof" style="--d:.2s">👨‍🏫 « Les commandes slash ouvrent des outils rapides. »</div>' +
        win(
          "Commandes",
          '<div class="cmd-item" style="--d:.5s">/help — aide et liste</div>' +
          '<div class="cmd-item hl" style="--d:.8s">/clear — nouvelle conversation</div>' +
          '<div class="cmd-item" style="--d:1.1s">/status — modèle et session</div>' +
          '<div class="cmd-item" style="--d:1.4s">/review — relire le code</div>' +
          '<div class="cmd-item" style="--d:1.7s">/init — mémoire du projet</div>',
          .4
        ) +
        '<div class="badge-plan" style="--d:2s">⌨️ Mode plan : Maj + Tab</div>'
      );
    },
    5: function () {
      return (
        '<div class="bubble prof" style="--d:.2s">👨‍🏫 « Un fichier mémoire aide Claude à comprendre le projet. »</div>' +
        win("Projet", '<div class="tree">📁 src<br>📁 tests<br>📄 CLAUDE.md <span class="ok2">✔</span></div>', .5) +
        win("CLAUDE.md", term("# Conventions du projet", 0), 1.1)
      );
    },
    6: function () {
      return (
        '<div class="bubble prof" style="--d:.2s">👨‍🏫 « Je délègue plusieurs tâches à des agents. »</div>' +
        '<div class="agents">' +
          win("Agent 1", "🔍 Recherche…", .5, "win-agent") +
          win("Agent 2", "🧪 Tests…", .8, "win-agent") +
          win("Agent 3", "♻️ Refactor…", 1.1, "win-agent") +
        "</div>" +
        '<div class="bubble claude" style="--d:1.8s">🤖 Les trois agents travaillent en parallèle.</div>'
      );
    },
    7: function () {
      return (
        '<div class="bubble prof" style="--d:.2s">👨‍🏫 « Connectons Claude à vos outils via hooks et MCP. »</div>' +
        '<div class="mcp">' +
          '<div class="node center" style="--d:.5s">Claude Code</div>' +
          '<div class="node" style="--d:1s">⚙️ Hooks</div>' +
          '<div class="node" style="--d:1.4s">🔌 MCP</div>' +
          '<div class="node" style="--d:1.8s">🗄️ Base de données</div>' +
        "</div>"
      );
    },
    8: function () {
      return (
        '<div class="bubble prof" style="--d:.2s">👨‍🏫 « Récapitulons les bonnes pratiques. »</div>' +
        '<div class="checklist">' +
          '<div class="check done" style="--d:.5s">✔ Tâches claires et validées</div>' +
          '<div class="check done" style="--d:.9s">✔ CLAUDE.md à jour</div>' +
          '<div class="check done" style="--d:1.3s">✔ Mode plan avant les changements</div>' +
          '<div class="check done" style="--d:1.7s">✔ Tests & review</div>' +
          '<div class="trophy" style="--d:2.2s">🏆</div>' +
        "</div>"
      );
    }
  };

  function heroScene() {
    return (
      '<div class="bubble prof" style="--d:.2s">👨‍🏫 Bonjour ! Je suis votre professeur de programmation.</div>' +
      win("Terminal", term("claude", 0), .6) +
      '<div class="bubble claude" style="--d:1.6s">🤖 Une formation claire, de débutant à expert.</div>'
    );
  }

  /* ---------- Effet machine à écrire ---------- */
  function typeText(el, text, delay) {
    el.textContent = "";
    var i = 0;
    setTimeout(function step() {
      el.textContent = text.slice(0, i);
      i++;
      if (i <= text.length) setTimeout(step, 32);
    }, delay);
  }

  function startLessonAnimation(stageEl) {
    if (!stageEl) return;
    stageEl.classList.remove("run");
    /* force reflow pour relancer les animations */
    void stageEl.offsetWidth;
    stageEl.classList.add("run");
    var items = stageEl.querySelectorAll(".typed");
    items.forEach(function (el, idx) {
      var text = el.getAttribute("data-text") || "";
      typeText(el, text, 700 + idx * 1400);
    });
  }

  /* ---------- API publique ---------- */
  window.buildLessonAnimation = function (id) {
    var scene = (SCENES[id] && SCENES[id]()) || "";
    return stage(scene, "");
  };
  window.buildHeroAnimation = function () {
    return stage(heroScene(), "hero");
  };
  window.startLessonAnimation = startLessonAnimation;
})();
