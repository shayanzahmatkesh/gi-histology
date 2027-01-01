# Gastrointestinal Histology | بافت‌شناسی گوارش

**Live site:** https://shayanzahmatkesh.github.io/gi-histology

A bilingual (Persian / English) interactive study portal for gastrointestinal histology, Department of Histology, Semnan University of Medical Sciences. The content follows the class slides and lecture transcript only, with no reference-book material added.

**Instructor:** Dr. Sameni (دکتر ثامنی)

**Authors:** Abolfazl Jafari, Shayan Zahmatkesh, Amirreza Abdolmohammadi, Zahra Hasani, Hengameh Khademi, Setayesh Ghazi, Zahra Kamizi
(ابوالفضل جعفری، شایان زحمت‌کش، امیررضا عبدالمحمدی، زهرا حسنی، هنگامه خادمی، ستایش غازی، زهرا کمیزی)

## Contents

Four class sessions, 34 sections, 111 figures taken from the class slides, and 233 basic-sciences multiple-choice questions (سؤالات علوم پایه; 79/45/53/56 per session) with descriptive answer keys for all 233 questions (correct option justified and every wrong option individually rejected). The basic-sciences questions are in their original Persian; in English mode they are shown in Persian rather than machine-translated:

1. **Session 1 — Oral Cavity, Tongue and Teeth:** oral mucosa, lips, palate, tongue papillae, taste buds, enamel, dentin, cementum, periodontium, gingiva and dental pulp.
2. **Session 2 — Tooth Development, Pharynx, Esophagus and Stomach:** bud, cap and bell stages, root formation, general tract structure, reflux, gastric glands and acid secretion.
3. **Session 3 — Small and Large Intestine and Salivary Glands:** villi and crypts, epithelial and enteroendocrine cells, segment comparison, colon, appendix, rectum, anal canal, salivary glands and saliva.
4. **Session 4 — Pancreas, Liver and Gallbladder:** exocrine and endocrine pancreas, islets of Langerhans, liver lobules and blood flow, functional units and zones, space of Disse, biliary system, jaundice, cirrhosis, hepatitis and gallstones.

## Features

- Persian, English and side-by-side bilingual reading modes; light and dark themes; full-text search.
- Exam-eve summaries, an interactive mindmap, SM-2 flashcards (233 basic-sciences questions + 52 one-point summary/cloze cards = 285), and a games room (chess, backgammon, ludo, snakes and ladders) that works offline.
- Annotation tool, site-wide font scaling (A−/A+) with the choice saved in the browser, and the self-hosted Vazirmatn font in `assets/fonts/`.
- Print-ready A4 Persian PDFs in `exports/`: the complete handout (`gi-histology-handout-fa.pdf`), the two-column basic-sciences question bank (`gi-histology-question-bank-fa.pdf`, 233 questions with answers; the handout and chapter PDFs contain no questions) and one handout per session (`gi-histology-ch01.pdf` to `gi-histology-ch04.pdf`), each with a designed cover, session covers, clickable contents and bookmarks. Every session card on the home page carries its own print/PDF button.
- Offline use: unzip the archive and open `index.html` — no server or build step needed.

## Repository layout

```
index.html      Portal home and session reader (hash routing, #mod1 to #mod4)
flashcards.html Flashcard studio
mindmap.html    Interactive mindmap
games.html      Games room (games/ holds the four games)
css/            Styles, font scaling, snow, annotation
js/app.js       Reader engine: routing, search, quiz, lightbox
js/modules/     Session data (mod01.js to mod04.js) and catalog
figures/        Figures extracted from the class slides
exports/        Printable PDFs: complete handout, question bank, ch01 to ch04
```
