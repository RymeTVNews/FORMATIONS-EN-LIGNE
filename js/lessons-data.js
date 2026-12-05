/* ===========================================================
   Données de la formation Claude Code (français, débutant→expert)
   Chaque leçon : titre, niveau, image, audio, sections, quiz.
   =========================================================== */

const LESSONS = [
  /* ----------------------- LEÇON 1 ----------------------- */
  {
    id: 1,
    title: "Qu'est-ce que Claude Code ?",
    level: "Débutant",
    duration: "8 min",
    image: "assets/images/lesson-1.png",
    audio: "assets/audio/lesson-1.mp3",
    sections: [
      { type: "text", html: `<p>Claude Code est un <strong>assistant de programmation par intelligence artificielle</strong> que l'on utilise directement dans le terminal de l'ordinateur. En quelques mots, c'est un collègue virtuel qui lit votre code, comprend votre projet et effectue des tâches réelles : créer ou modifier des fichiers, lancer des commandes, corriger des bugs et expliquer du code existant.</p>` },
      { type: "text", html: `<h2><span class="emoji">🤖</span> Un agent, pas un simple autocomplétion</h2>
        <p>Contrairement à une autocomplétion classique qui devine la fin d'une ligne, Claude Code <strong>agit</strong>. Vous lui décrivez un objectif en langage naturel, et il planifie les étapes, ouvre les bons fichiers et exécute les actions nécessaires. Il peut même lancer vos tests et lire leurs résultats.</p>` },
      { type: "callout", variant: "tip", title: "En résumé", html: `Claude Code travaille <strong>dans</strong> votre projet, avec votre environnement. Il ne génère pas du code dans le vide : il utilise vos vrais fichiers.` },
      { type: "text", html: `<h2><span class="emoji">⚙️</span> Comment cela fonctionne-t-il ?</h2>
        <ul>
          <li>Vous écrivez une instruction (par exemple : « Ajoute une page de contact au site »).</li>
          <li>Claude lit le contexte du projet pour comprendre comment il est construit.</li>
          <li>Il propose et applique des modifications, puis vérifie le résultat.</li>
          <li>Vous gardez le contrôle : il demande votre accord avant d'exécuter des commandes sensibles.</li>
        </ul>` },
      { type: "code", lang: "bash", code: `# Exemple de démarrage dans un dossier de projet
cd mon-projet
claude          # lance l'assistant en mode conversation` },
      { type: "callout", variant: "warn", title: "À retenir", html: `Claude Code est un outil puissant. Donnez-lui des tâches claires, et relisez toujours les modifications qu'il propose avant de les valider.` }
    ],
    quiz: [
      { q: "Qu'est-ce que Claude Code, en une phrase ?", options: ["Un éditeur de texte graphique", "Un assistant IA qui travaille dans votre terminal et modifie vos vrais fichiers", "Un site web pour poser des questions", "Un système d'exploitation"], answer: 1, explanation: "Claude Code est un agent IA en ligne de commande qui lit, comprend et modifie votre code réel." },
      { q: "Que fait Claude Code de différent d'une autocomplétion ?", options: ["Il devine la fin d'une ligne", "Il agit et exécute des tâches dans le projet", "Il écrit seulement des commentaires", "Rien de différent"], answer: 1, explanation: "Il planifie, ouvre des fichiers, lance des commandes et vérifie les résultats, au lieu de se contenter de compléter du texte." },
      { q: "Avant d'exécuter une commande sensible, que fait-il ?", options: ["Il la lance sans prévenir", "Il demande votre accord", "Il l'annule toujours", "Il attend la fin du mois"], answer: 1, explanation: "La sécurité est centrale : il demande votre validation avant les actions potentiellement risquées." }
    ]
  },

  /* ----------------------- LEÇON 2 ----------------------- */
  {
    id: 2,
    title: "Installation et premier lancement",
    level: "Débutant",
    duration: "10 min",
    image: "assets/images/lesson-2.png",
    audio: "assets/audio/lesson-2.mp3",
    sections: [
      { type: "text", html: `<p>Pour utiliser Claude Code, vous avez besoin de deux choses : un <strong>compte Anthropic</strong> (ou un accès via votre entreprise) et <strong>Node.js version 18 ou plus</strong> installé sur votre ordinateur.</p>` },
      { type: "text", html: `<h2><span class="emoji">📦</span> Installer</h2><p>Ouvrez votre terminal et lancez la commande d'installation. Elle ajoute l'outil <code>claude</code> à votre système.</p>` },
      { type: "code", lang: "bash", code: `# Installation globale via npm
npm install -g @anthropic-ai/claude-code

# Vérifier que tout est prêt
claude --version` },
      { type: "text", html: `<h2><span class="emoji">🔑</span> Se connecter</h2><p>Placez-vous dans le dossier de votre projet, puis tapez <code>claude</code>. La première fois, il vous demandera de vous authentifier dans votre navigateur. C'est rapide et sécurisé.</p>` },
      { type: "code", lang: "bash", code: `cd mon-projet
claude          # ouvre la session interactive` },
      { type: "callout", variant: "tip", title: "Astuce", html: `Lancez toujours Claude Code <strong>depuis la racine de votre projet</strong>. Ainsi, il voit immédiatement la structure des fichiers.` },
      { type: "text", html: `<h2><span class="emoji">🖥️</span> L'interface en quelques secondes</h2>
        <ul>
          <li>Une invite (prompt) où vous écrivez vos demandes.</li>
          <li>Des messages qui montrent ce qu'il lit et modifie.</li>
          <li>Des questions de sécurité quand il veut lancer une commande.</li>
        </ul>` },
      { type: "callout", variant: "danger", title: "Sécurité", html: `Ne jamais partager vos clés d'API. Claude Code gère l'authentification pour vous ; vous n'avez pas besoin de copier de clé secrète dans le chat.` }
    ],
    quiz: [
      { q: "Quelle version minimale de Node.js est recommandée ?", options: ["Node.js 10", "Node.js 14", "Node.js 18 ou plus", "Aucune, ce n'est pas nécessaire"], answer: 2, explanation: "Claude Code nécessite Node.js 18 ou une version supérieure." },
      { q: "Où faut-il lancer Claude Code pour qu'il comprenne votre projet ?", options: ["N'importe où", "Dans la corbeille", "À la racine du dossier du projet", "Sur le bureau"], answer: 2, explanation: "Lancer depuis la racine permet à l'outil de voir toute la structure du projet." },
      { q: "Lors de la première connexion, que se passe-t-il ?", options: ["Rien", "Il faut s'authentifier via le navigateur", "Il faut payer immédiatement", "Il crée un compte e-mail"], answer: 1, explanation: "La première utilisation ouvre une page d'authentification sécurisée dans le navigateur." }
    ]
  },

  /* ----------------------- LEÇON 3 ----------------------- */
  {
    id: 3,
    title: "Donner vos premières instructions",
    level: "Débutant",
    duration: "12 min",
    image: "assets/images/lesson-3.png",
    audio: "assets/audio/lesson-3.mp3",
    sections: [
      { type: "text", html: `<p>La qualité de vos résultats dépend surtout de la <strong>clarté de vos instructions</strong> (on dit « prompts »). Plus vous êtes précis et contextuel, meilleur est le résultat.</p>` },
      { type: "text", html: `<h2><span class="emoji">✍️</span> Une bonne instruction est…</h2>
        <ul>
          <li><strong>Claire</strong> : un objectif unique et précis.</li>
          <li><strong>Contextuelle</strong> : indiquez les fichiers ou la fonction concernés.</li>
          <li><strong>Restreinte</strong> : précisez ce qu'il ne doit pas faire.</li>
        </ul>` },
      { type: "callout", variant: "warn", title: "Vague vs précise", html: `❌ « Améliore le site. »<br>✅ « Ajoute un bouton 'S'inscrire' dans la barre de navigation (fichier header.html), qui ouvre le formulaire existant. »` },
      { type: "text", html: `<h2><span class="emoji">🔄</span> Itérez plutôt que de tout demander d'un coup</h2><p>Commencez par une première version, puis affinez : « Très bien, mais mets le bouton en bleu » ou « Supprime la bordure ». Le dialogue progressif donne de meilleurs résultats qu'une demande géante.</p>` },
      { type: "code", lang: "text", code: `Vous : Crée une fonction calculer_total(panier) qui renvoie
       la somme des prix en ignorant les articles hors stock.
Claude : [lit le fichier panier.py, écrit la fonction, lance le test]` },
      { type: "callout", variant: "tip", title: "Donnez le contexte", html: `Collez le message d'erreur, citez le nom du fichier, ou décrivez le comportement attendu. Le contexte remplace des dizaines de mots d'explication.` }
    ],
    quiz: [
      { q: "Lequel est un bon prompt ?", options: ["Améliore le code", "Rends-le mieux", "Ajoute une validation d'e-mail dans signup.js qui affiche un message d'erreur rouge", "Fais quelque chose de propre"], answer: 2, explanation: "Il est précis, cite le fichier et décrit le comportement attendu." },
      { q: "Pourquoi itérer plutôt que de tout demander d'un coup ?", options: ["Parce que c'est plus long", "Parce que le dialogue progressif donne de meilleurs résultats", "Parce que Claude oublie", "Ce n'est pas utile"], answer: 1, explanation: "Affiner petit à petit produit un résultat plus fidèle à vos attentes." },
      { q: "Que doit contenir une bonne instruction ?", options: ["Uniquement un souhait général", "De la clarté, du contexte et des limites", "Un mot-clé unique", "Une blague"], answer: 1, explanation: "Clarté, contexte et limites sont les trois piliers d'un prompt efficace." }
    ]
  },

  /* ----------------------- LEÇON 4 ----------------------- */
  {
    id: 4,
    title: "Les commandes essentielles (/)",
    level: "Intermédiaire",
    duration: "12 min",
    image: "assets/images/lesson-4.png",
    audio: "assets/audio/lesson-4.mp3",
    sections: [
      { type: "text", html: `<p>Claude Code propose des <strong>commandes slash</strong> (précédées de « / ») qui déclenchent des actions précises. Tapez <code>/</code> pour voir la liste complète, puis choisissez.</p>` },
      { type: "text", html: `<h2><span class="emoji">🧭</span> Les plus utiles</h2>
        <ul>
          <li><code>/help</code> — liste et explique les commandes.</li>
          <li><code>/clear</code> — efface l'historique de la conversation.</li>
          <li><code>/status</code> — montre le modèle et la session en cours.</li>
          <li><code>/memory</code> — affiche ce que Claude a mémorisé du projet.</li>
          <li><code>/cost</code> — indique le coût et la consommation du jeton.</li>
          <li><code>/review</code> — fait relire et auditer le code actuel.</li>
          <li><code>/init</code> — crée un fichier mémoire du projet (voir leçon 5).</li>
        </ul>` },
      { type: "code", lang: "bash", code: `/help        # aide et liste des commandes
/clear       # nouvelle conversation propre
/cost        # suivre la consommation` },
      { type: "text", html: `<h2><span class="emoji">🗺️</span> Le mode plan (Plan mode)</h2><p>Appuyez sur <code>Maj + Tab</code> pour basculer en mode plan. Claude réfléchit et propose une stratégie <strong>sans modifier vos fichiers</strong>. Vous validez, puis il exécute. Idéal avant une grosse tâche.</p>` },
      { type: "callout", variant: "tip", title: "Modes de permission", html: `Claude Code connaît plusieurs modes : <strong>default</strong> (demande avant d'agir), <strong>acceptEdits</strong> (accepte les éditions mais demande pour les commandes), et <strong>plan</strong> (lecture seule). Ajustez selon votre besoin de contrôle.` },
      { type: "text", html: `<h2><span class="emoji">🛠️</span> D'autres commandes pratiques</h2>
        <ul>
          <li><code>/config</code> — change le thème, le modèle, les options.</li>
          <li><code>/doctor</code> — vérifie que l'installation est saine.</li>
          <li><code>/permissions</code> — gère ce que Claude a le droit de faire.</li>
          <li><code>/add-dir</code> — ajoute un dossier supplémentaire au contexte.</li>
        </ul>` }
    ],
    quiz: [
      { q: "Que fait la commande /clear ?", options: ["Efface les fichiers du projet", "Efface l'historique de la conversation", "Supprime Claude Code", "Vide la corbeille"], answer: 1, explanation: "/clear démarre une conversation propre en oubliant l'historique." },
      { q: "À quoi sert le mode plan (Maj + Tab) ?", options: ["Lancer des commandes automatiquement", "Proposer une stratégie sans modifier les fichiers", "Changer de langue", "Effacer le projet"], answer: 1, explanation: "Le mode plan réfléchit et présente un plan d'action en lecture seule." },
      { q: "Quelle commande affiche la consommation et le coût ?", options: ["/cost", "/money", "/status", "/bill"], answer: 0, explanation: "/cost donne le suivi du coût et des tokens utilisés." },
      { q: "Quelle commande fait relire et auditer le code ?", options: ["/read", "/review", "/check", "/audit"], answer: 1, explanation: "/review lance une relecture critique du code courant." }
    ]
  },

  /* ----------------------- LEÇON 5 ----------------------- */
  {
    id: 5,
    title: "Travailler sur un vrai projet",
    level: "Intermédiaire",
    duration: "15 min",
    image: "assets/images/lesson-5.png",
    audio: "assets/audio/lesson-5.mp3",
    sections: [
      { type: "text", html: `<p>Sur un vrai projet, la clé est la <strong>mémoire</strong> : un fichier qui explique à Claude comment votre code est organisé, vos conventions et vos habitudes. Ainsi, chaque session repart sur de bonnes bases.</p>` },
      { type: "text", html: `<h2><span class="emoji">📝</span> Le fichier CLAUDE.md</h2><p>Lancez <code>/init</code> à la racine du projet. Claude analyse la structure et crée un fichier <code>CLAUDE.md</code> qu'il relit automatiquement au démarrage. Vous pouvez le compléter à la main.</p>` },
      { type: "code", lang: "markdown", code: `# CLAUDE.md (extrait)
## Conventions
- Langage : JavaScript (ES modules)
- Tests : Vitest, lancer avec 'npm test'
- Style : indentations de 2 espaces, pas de points-virgules
## Structure
- src/ : code source
- tests/ : fichiers de test` },
      { type: "callout", variant: "tip", title: "Personnalisez-le", html: `Ajoutez vos règles métier, vos librairies interdites, et les commandes à toujours utiliser. Plus le fichier est clair, plus Claude est efficace.` },
      { type: "text", html: `<h2><span class="emoji">⚙️</span> Réglages du projet</h2><p>Le fichier <code>.claude/settings.json</code> (à la racine) permet de définir des permissions et des comportements propres à ce projet, partagés avec l'équipe via Git.</p>` },
      { type: "code", lang: "json", code: `{
  "permissions": {
    "allow": ["Read(.)", "Edit(.)", "Bash(npm test:*)"]
  }
}` },
      { type: "callout", variant: "warn", title: "Travaillez avec Git", html: `Lancez Claude Code dans un dépôt Git. Ainsi, vous pouvez toujours voir les différences (<code>git diff</code>) et annuler ses modifications si besoin.` }
    ],
    quiz: [
      { q: "Quel fichier Claude Code relit-il automatiquement au démarrage ?", options: ["README.md", "CLAUDE.md", "package.json", "index.html"], answer: 1, explanation: "CLAUDE.md sert de mémoire projet et est lu à chaque session." },
      { q: "Que permet la commande /init ?", options: ["Installer Claude Code", "Créer un fichier mémoire du projet", "Supprimer le projet", "Changer de modèle"], answer: 1, explanation: "/init analyse le projet et génère un CLAUDE.md de départ." },
      { q: "Où place-t-on les réglages propres à un projet ?", options: [".claude/settings.json", "config.txt", "settings.ini", "~/Documents"], answer: 0, explanation: ".claude/settings.json contient les permissions et comportements du projet." }
    ]
  },

  /* ----------------------- LEÇON 6 ----------------------- */
  {
    id: 6,
    title: "Les agents et le travail en parallèle",
    level: "Avancé",
    duration: "14 min",
    image: "assets/images/lesson-6.png",
    audio: "assets/audio/lesson-6.mp3",
    sections: [
      { type: "text", html: `<p>Claude Code peut déléguer des tâches à des <strong>sous-agents</strong> (agents). Imaginez un chef d'équipe qui confie des missions à plusieurs assistants spécialisés qui travaillent en même temps.</p>` },
      { type: "text", html: `<h2><span class="emoji">🧩</span> Pourquoi utiliser des agents ?</h2>
        <ul>
          <li><strong>Parallélisme</strong> : plusieurs recherches ou tâches en même temps.</li>
          <li><strong>Focus</strong> : chaque agent reçoit un périmètre précis et limité.</li>
          <li><strong>Contexte propre</strong> : l'agent n'encombre pas la conversation principale.</li>
        </ul>` },
      { type: "text", html: `<h2><span class="emoji">📂</span> Exemple concret</h2><p>« Explore le dossier <code>src/</code> et liste les fonctions jamais utilisées » : Claude peut lancer un agent dédié à cette recherche pendant qu'il continue autre chose.</p>` },
      { type: "callout", variant: "tip", title: "Quand déléguer ?", html: `Déléguez les tâches longues, répétitives ou isolées (recherche, refactoring d'un module, génération de tests) plutôt que de tout faire dans le fil principal.` },
      { type: "code", lang: "text", code: `Vous : Crée des agents pour (1) corriger les fautes
       d'orthographe dans la doc et (2) ajouter des tests
       au module auth, en parallèle.
Claude : [agent A] doc  ✔   [agent B] tests ✔` },
      { type: "callout", variant: "warn", title: "Gardez le cap", html: `Donnez à chaque agent une mission <strong>claire et bornée</strong>. Un agent sans limite risque de toucher à tout le projet.` }
    ],
    quiz: [
      { q: "Que sont les sous-agents dans Claude Code ?", options: ["Des robots physiques", "Des tâches déléguées qui peuvent tourner en parallèle", "Des utilisateurs réels", "Des publicités"], answer: 1, explanation: "Ce sont des unités de travail isolées que Claude peut lancer en parallèle." },
      { q: "Quel est l'avantage principal des agents ?", options: ["Ils coûtent plus cher", "Ils permettent le travail en parallèle et un contexte propre", "Ils remplacent l'humain", "Ils parlent une autre langue"], answer: 1, explanation: "Les agents isolent les tâches et permettent un traitement simultané." },
      { q: "Comment définir une bonne mission pour un agent ?", options: ["Vague et large", "Claire et bornée", "Secrète", "Impossible"], answer: 1, explanation: "Une mission claire et limitée évite qu'un agent ne touche à tout le projet." }
    ]
  },

  /* ----------------------- LEÇON 7 ----------------------- */
  {
    id: 7,
    title: "Hooks, MCP et automatisation",
    level: "Expert",
    duration: "16 min",
    image: "assets/images/lesson-7.png",
    audio: "assets/audio/lesson-7.mp3",
    sections: [
      { type: "text", html: `<p>Au niveau expert, vous connectez Claude Code à votre environnement : <strong>hooks</strong> (automatismes) et <strong>MCP</strong> (connexion à d'autres outils). C'est là que l'outil devient un véritable membre de votre chaîne de travail.</p>` },
      { type: "text", html: `<h2><span class="emoji">🪝</span> Les hooks</h2><p>Un hook exécute un script à un moment précis (avant ou après une action). Par exemple : vérifier le style à chaque édition de fichier, ou envoyer une notification quand une tâche longue se termine.</p>` },
      { type: "code", lang: "json", code: `{
  "hooks": {
    "PostToolUse": [
      {
        "matcher": "Edit|Write",
        "hooks": [{ "type": "command", "command": "npm run lint --silent" }]
      }
    ]
  }
}` },
      { type: "callout", variant: "tip", title: "Moments possibles", html: `Parmi les plus utiles : <strong>PreToolUse</strong> (avant une action), <strong>PostToolUse</strong> (après), <strong>PreCompact</strong> (avant de résumer) et <strong>SessionStart</strong> (au démarrage).` },
      { type: "text", html: `<h2><span class="emoji">🔌</span> Le protocole MCP</h2><p>Le <strong>Model Context Protocol</strong> permet de brancher des serveurs qui offrent à Claude de nouvelles capacités : bases de données, tickets, documentation interne, outils cloud… Le fichier <code>.mcp.json</code> déclare ces connexions.</p>` },
      { type: "code", lang: "json", code: `{
  "mcpServers": {
    "docs": {
      "command": "npx",
      "args": ["-y", "@mon-org/mcp-docs"]
    }
  }
}` },
      { type: "callout", variant: "danger", title: "Prudence", html: `Un serveur MCP a accès à ce que vous lui donnez. N'installez que des serveurs de confiance et vérifiez les permissions demandées.` }
    ],
    quiz: [
      { q: "Qu'est-ce qu'un hook ?", options: ["Une image", "Un script automatique déclenché à un moment précis", "Un mot de passe", "Une fenêtre"], answer: 1, explanation: "Un hook lance une commande avant ou après un événement défini." },
      { q: "À quoi sert le protocole MCP ?", options: ["Changer le thème", "Connecter Claude Code à d'autres outils et données", "Supprimer des fichiers", "Traduire le code"], answer: 1, explanation: "MCP branche des serveurs qui étendent les capacités de Claude." },
      { q: "Quel fichier déclare les serveurs MCP ?", options: [".mcp.json", "hooks.txt", "mcp.config", "server.js"], answer: 0, explanation: ".mcp.json liste les serveurs MCP disponibles pour le projet." },
      { q: "Pourquoi vérifier la confiance d'un serveur MCP ?", options: ["Parce qu'il est lent", "Parce qu'il peut accéder aux données que vous lui confiez", "Parce qu'il change de langue", "Ce n'est pas nécessaire"], answer: 1, explanation: "Un serveur MCP reçoit des accès ; seuls ceux de confiance doivent être employés." }
    ]
  },

  /* ----------------------- LEÇON 8 ----------------------- */
  {
    id: 8,
    title: "Bonnes pratiques et workflows d'expert",
    level: "Expert",
    duration: "15 min",
    image: "assets/images/lesson-8.png",
    audio: "assets/audio/lesson-8.mp3",
    sections: [
      { type: "text", html: `<p>Arrivé à ce niveau, l'efficacité vient des <strong>habitudes</strong>. Voici les règles que les utilisateurs experts appliquent chaque jour.</p>` },
      { type: "text", html: `<h2><span class="emoji">✅</span> Les bonnes pratiques</h2>
        <ul>
          <li><strong>Tâches petites et claires</strong> plutôt qu'une demande géante.</li>
          <li><strong>Un bon CLAUDE.md</strong> tenu à jour.</li>
          <li><strong>Le mode plan</strong> avant toute modification importante.</li>
          <li><strong>Relire avec /review</strong> et tester avant de valider.</li>
          <li><strong>Git partout</strong> pour pouvoir annuler.</li>
        </ul>` },
      { type: "callout", variant: "tip", title: "Workflow TDD", html: `Demandez d'abord les tests, puis le code qui les fait passer. Claude excelle dans ce cycle « test → code → vérification ».` },
      { type: "text", html: `<h2><span class="emoji">🐞</span> Débogage efficace</h2><p>Collez le message d'erreur complet et dites ce que vous attendiez. Laissez-le lancer les tests et lire la sortie. Ne lui demandez pas de deviner : donnez les faits.</p>` },
      { type: "text", html: `<h2><span class="emoji">💡</span> Refonte et migration</h2><p>Pour une grosse refonte, procédez par étapes validées : (1) plan, (2) une première partie, (3) tests, (4) suite. Chaque étape garde le projet fonctionnel.</p>` },
      { type: "callout", variant: "warn", title: "Maîtrisez le coût", html: `Utilisez <code>/cost</code>, restez dans des périmètres précis et préférez des agents ciblés pour les tâches lourdes. La précision réduit le gaspillage de tokens.` },
      { type: "text", html: `<h2><span class="emoji">🏁</span> Et après ?</h2><p>Vous connaissez maintenant Claude Code du premier lancement aux automatismes experts. La meilleure école reste la <strong>pratique</strong> : lancez-le sur un petit projet et expérimentez. Bon codage ! 🚀</p>` }
    ],
    quiz: [
      { q: "Quelle est la bonne taille d'une tâche pour Claude Code ?", options: ["La plus grande possible", "Petite, claire et validée par étapes", "Illimitée", "Une seule phrase vague"], answer: 1, explanation: "Des tâches ciblées et validées progressivement donnent les meilleurs résultats." },
      { q: "Quel cycle recommande-t-on pour le développement ?", options: ["Écrire d'abord tout le code", "Tests puis code qui les fait passer (TDD)", "Ne jamais tester", "Tout faire en une fois"], answer: 1, explanation: "Le cycle test → code → vérification est très efficace avec Claude Code." },
      { q: "Pourquoi utiliser Git avec Claude Code ?", options: ["Pour changer de langue", "Pour pouvoir voir les différences et annuler les modifications", "Pour accélérer l'ordinateur", "Ce n'est pas utile"], answer: 1, explanation: "Git permet de suivre et d'annuler les changements proposés par l'outil." },
      { q: "Comment maîtriser le coût d'utilisation ?", options: ["Laisser faire sans suivi", "Utiliser /cost, rester précis et déléguer aux agents ciblés", "Désactiver la mémoire", "Tout mettre en parallèle"], answer: 1, explanation: "Le suivi (/cost), la précision et des agents ciblés limitent le gaspillage de tokens." }
    ]
  }
];

if (typeof window !== "undefined") {
  window.LESSONS = LESSONS;
}
