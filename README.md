# Formation Claude Code — De débutant à expert 🤖

Une formation complète, gratuite et en **français standard**, pour apprendre à utiliser
**Claude Code** (l'assistant de programmation par intelligence artificielle d'Anthropic),
du tout premier lancement jusqu'aux techniques d'expert.

## ✨ Ce que contient la formation

- **8 leçons progressives** : Débutant → Intermédiaire → Avancé → Expert
- **Animations 2D interactives** : un écran (moniteur) sur lequel la formation se déroule, avec les différentes fenêtres de Claude Code qui apparaissent (terminal, chat, commandes, projet, agents, hooks/MCP…)
- **Narration audio** : chaque leçon est racontée à voix haute (français)
- **Quiz** de vérification des connaissances à la fin de chaque leçon
- **Suivi de progression** sauvegardé automatiquement dans le navigateur
- Interface claire, sombre et accessible, fonctionnant sur ordinateur comme sur mobile

## 📚 Plan des leçons

| # | Leçon | Niveau | Durée |
|---|-------|--------|-------|
| 1 | Qu'est-ce que Claude Code ? | Débutant | 8 min |
| 2 | Installation et premier lancement | Débutant | 10 min |
| 3 | Donner vos premières instructions | Débutant | 12 min |
| 4 | Les commandes essentielles (`/`) | Intermédiaire | 12 min |
| 5 | Travailler sur un vrai projet | Intermédiaire | 15 min |
| 6 | Les agents et le travail en parallèle | Avancé | 14 min |
| 7 | Hooks, MCP et automatisation | Expert | 16 min |
| 8 | Bonnes pratiques et workflows d'expert | Expert | 15 min |

## 🚀 Comment ouvrir la formation

Il s'agit d'un site web statique (aucune installation nécessaire pour la théorie).

### Lien de la formation (prévisualisation en direct)

🔗 **https://8000-ii9mz478ji32kqh5lms4d.e2b.app**

### Option 1 — Servir localement (recommandé)

```bash
cd FORMATIONS-EN-LIGNE
python3 -m http.server 8000
# puis ouvrez http://localhost:8000 dans votre navigateur
```

### Option 2 — Ouvrir directement

Double-cliquez sur `index.html`. (La narration audio fonctionne mieux via un
serveur local comme ci-dessus, certains navigateurs limitant l'audio en `file://`.)

## 🗂️ Structure du projet

```
FORMATIONS-EN-LIGNE/
├── index.html              # Page principale
├── css/
│   ├── style.css           # Mise en forme et thème
│   └── animations.css      # Styles des animations 2D (écran, fenêtres)
├── js/
│   ├── lessons-data.js     # Contenu des 8 leçons (texte, quiz)
│   ├── animations.js       # Génération des écrans animés par leçon
│   └── app.js              # Navigation, progression, lecteur audio, quiz
└── assets/
    └── audio/              # Narration vocale (1 fichier par leçon)
```

## ✏️ Personnaliser

- **Modifier le contenu** : éditez `js/lessons-data.js` (chaque leçon est un objet clair).
- **Changer les animations** : éditez `js/animations.js` (scènes de l'écran par leçon) et `css/animations.css`.
- **Changer la narration** : remplacez les fichiers `assets/audio/lesson-N.mp3`.
- **Ajuster le style** : éditez `css/style.css` et `css/animations.css`.

---
Formation pédagogique. Les commandes concernent Claude Code installé sur votre
propre ordinateur ; la théorie est accessible sans installation.
