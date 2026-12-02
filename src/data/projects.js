import coffeeParadiseImg from "../assets/projects/coffee-paradise.jpeg";
import omnifoodImg from "../assets/projects/omnifood.jpeg";
import textSummarizerImg from "../assets/projects/text-summarizer.jpeg";
import tripChecklistImg from "../assets/projects/trip-checklist.jpeg";
import guessMyNumberImg from "../assets/projects/guess-my-number.jpeg";
import dailyPlannerImg from "../assets/projects/daily-planner.jpeg";
import classyWeatherImg from "../assets/projects/classy-weather.jpeg";
import expenseTrackerImg from "../assets/projects/expense-tracker.jpeg";
import eatNSplitImg from "../assets/projects/eat-n-split.jpeg";
import imageSearchImg from "../assets/projects/image-search.jpeg";
import reactQuizImg from "../assets/projects/react-quiz.jpeg";
import phpLoginImg from "../assets/projects/php-login.jpeg";
import pathPlannerImg from "../assets/projects/path-planner.jpg";
import particleFilterImg from "../assets/projects/particle-filter.jpg";
import askYourDocsImg from "../assets/projects/ask-your-docs.jpg";
import jobCvMatcherImg from "../assets/projects/job-cv-matcher.jpg";
import defensePhoto from "../assets/photos/defense-front.jpg";
import defenseSide from "../assets/photos/defense-side.jpg";

export const THESIS = {
  photo: defensePhoto,
  photoSide: defenseSide,
  title: {
    en: "Conversational Control for a Domestic Cleaning Robot",
    de: "Sprachsteuerung für einen Haushalts-Reinigungsroboter",
  },
  badge: { en: "Bachelor Thesis · 2026", de: "Bachelorarbeit · 2026" },
  place: {
    en: "Chair of Human-AI Interaction, TU Dortmund · Supervised by Prof. Dr. Sven Mayer",
    de: "Lehrstuhl für Human-AI Interaction, TU Dortmund · Betreut von Prof. Dr. Sven Mayer",
  },
  description: {
    en: "A voice-based interaction system that lets people control a cleaning robot in natural language. An LLM pipeline extracts the task (what, where, when) from speech. When information is missing or ambiguous, the robot asks back instead of guessing. Evaluated through a large-scale scenario benchmark and a user study.",
    de: "Ein sprachbasiertes Interaktionssystem, mit dem Menschen einen Reinigungsroboter in natürlicher Sprache steuern. Eine LLM-Pipeline extrahiert die Aufgabe (was, wo, wann) aus der Sprache. Fehlen Angaben oder sind sie mehrdeutig, fragt der Roboter nach, statt zu raten. Evaluiert mit einem großen Szenario-Benchmark und einer Nutzerstudie.",
  },
  tech: [
    "LLMs",
    { en: "Whisper (speech-to-text)", de: "Whisper (Spracherkennung)" },
    "Prompt engineering",
    "iRobot Create 3",
    "Python",
  ],
  areas: [
    { en: "Human-Robot Interaction", de: "Mensch-Roboter-Interaktion" },
    "NLP",
    "Human-in-the-Loop AI",
  ],
  note: {
    en: "Code and detailed results are not public yet.",
    de: "Code und detaillierte Ergebnisse sind noch nicht öffentlich.",
  },
};

const STUDENT = { en: "Student Project", de: "Eigenes Projekt" };
const COURSE = { en: "Course Project", de: "Kursprojekt" };

export const PROJECTS = [
  {
    id: "ask-your-docs",
    title: "Ask your docs",
    badge: { en: "AI · RAG · Open Source", de: "KI · RAG · Open Source" },
    category: "research",
    image: askYourDocsImg,
    description: {
      en: "Chat with your own PDFs. Retrieval-augmented generation with page citations: PDF parsing, header removal, chunking and BM25 ranking written from scratch in the browser, and an LLM that answers only from the retrieved passages. Every claim links to the page it comes from.",
      de: "Fragen an eigene PDFs stellen. Retrieval-Augmented Generation mit Seitenzitaten: PDF-Parsing, Entfernen von Kopfzeilen, Chunking und BM25-Ranking selbst implementiert im Browser, dazu ein LLM, das nur aus den gefundenen Passagen antwortet. Jede Aussage verweist auf ihre Seite.",
    },
    tech: ["RAG", "LLMs", "BM25", "React", "Serverless", "Vitest"],
    links: [
      { href: "https://askyourdocs2026.netlify.app/", label: "Live Demo" },
      { href: "https://github.com/si-brigui/ask-your-docs", label: "GitHub" },
    ],
  },
  {
    id: "job-cv-matcher",
    title: "Job ↔ CV Matcher",
    badge: { en: "AI · NLP · Open Source", de: "KI · NLP · Open Source" },
    category: "research",
    image: jobCvMatcherImg,
    description: {
      en: "Explainable matching between a job ad and a CV in English or German. Extracts skills, separates must-haves from nice-to-haves, shows for every requirement the line in the ad and the proof in the CV, and suggests improvements. An optional LLM writes tailored CV bullet points without inventing experience.",
      de: "Nachvollziehbarer Abgleich zwischen Stellenanzeige und Lebenslauf auf Deutsch oder Englisch. Erkennt Skills, trennt Muss- von Kann-Anforderungen, zeigt für jede Anforderung die Zeile in der Anzeige und den Nachweis im Lebenslauf und schlägt Verbesserungen vor. Ein optionales LLM formuliert passende Lebenslauf-Punkte, ohne Erfahrung zu erfinden.",
    },
    tech: ["NLP", "LLMs", { en: "Skill extraction", de: "Skill-Extraktion" }, "React", "Vitest"],
    links: [
      { href: "https://cvjobmatcher.netlify.app/", label: "Live Demo" },
      { href: "https://github.com/si-brigui/job-cv-matcher", label: "GitHub" },
    ],
  },
  {
    id: "path-planner",
    title: "Path Planning Visualizer",
    badge: { en: "Robotics · Open Source", de: "Robotik · Open Source" },
    category: "research",
    image: pathPlannerImg,
    description: {
      en: "Interactive robot path planning: draw walls and mud, move start and goal, and watch A*, Dijkstra, BFS and greedy search plan a route. Planners written from scratch and unit-tested, with live re-planning and a side-by-side comparison.",
      de: "Interaktive Pfadplanung für Roboter: Wände und Schlamm zeichnen, Start und Ziel verschieben und zusehen, wie A*, Dijkstra, BFS und Greedy-Suche eine Route planen. Planer selbst implementiert und getestet, mit Live-Neuplanung und direktem Vergleich.",
    },
    tech: ["React", "Canvas", "A*", "Dijkstra", "Vitest"],
    links: [
      { href: "https://visualizer-4.netlify.app/", label: "Live Demo" },
      { href: "https://github.com/si-brigui/path-planning-visualizer", label: "GitHub" },
    ],
  },

  {
    id: "particle-filter",
    title: "Particle Filter Localization",
    badge: { en: "Robotics · Open Source", de: "Robotik · Open Source" },
    category: "research",
    image: particleFilterImg,
    description: {
      en: "A robot with a map but no idea where it is finds itself from noisy distance sensors. Monte Carlo localization from scratch: motion model, ray-cast sensors, systematic resampling and Augmented MCL recovery after a kidnapping.",
      de: "Ein Roboter mit Karte, aber ohne Wissen über seine Position, findet sich anhand verrauschter Abstandssensoren. Monte-Carlo-Lokalisierung von Grund auf: Bewegungsmodell, Ray-Casting-Sensoren, systematisches Resampling und Augmented-MCL-Recovery nach einer Entführung.",
    },
    tech: ["Particle Filter", "Probabilistic Robotics", "React", "Canvas", "Vitest"],
    links: [
      { href: "https://localisation-4.netlify.app/", label: "Live Demo" },
      { href: "https://github.com/si-brigui/particle-filter-localization", label: "GitHub" },
    ],
  },
  {
    id: "blokus",
    title: "Blokus",
    badge: "SoPra · Team",
    category: "university",
    cover: { label: "Blokus", tone: "violet" },
    description: {
      en: "Strategy board game built in a team with agile methods: full game rules, AI opponents and multiplayer mode. Git workflow with regular code reviews.",
      de: "Strategiespiel im Team mit agilen Methoden: vollständige Spielregeln, KI-Gegner und Mehrspielermodus. Git-Workflow mit regelmäßigen Code-Reviews.",
    },
    tech: ["Kotlin", { en: "Game AI", de: "Spiel-KI" }, "Multiplayer", "Scrum"],
  },
  {
    id: "schiebepoker",
    title: "Schiebepoker",
    badge: { en: "SoPra · Solo", de: "SoPra · Einzeln" },
    category: "university",
    cover: { label: "Schiebepoker", tone: "blue" },
    description: {
      en: "Complete card game built on my own as a solo project: game logic, user interface and state management.",
      de: "Vollständiges Kartenspiel als Einzelprojekt: Spiellogik, Benutzeroberfläche und Zustandsverwaltung.",
    },
    tech: ["Kotlin", "OOP", { en: "Game Logic", de: "Spiellogik" }, "UI"],
  },
  {
    id: "scientific-computing",
    title: { en: "B-Tree Performance Optimization", de: "B-Baum-Performance-Optimierung" },
    badge: "Fachprojekt",
    category: "university",
    cover: { label: "SIMD · B-Tree", tone: "teal" },
    description: {
      en: "Analyzed and optimized B-tree performance using parallelization, SIMD, prefetching and branch prediction. Built microbenchmarks and presented the results with visualized performance metrics.",
      de: "B-Baum-Performance mit Parallelisierung, SIMD, Prefetching und Branch Prediction analysiert und optimiert. Microbenchmarks entwickelt und die Ergebnisse mit visualisierten Metriken präsentiert.",
    },
    tech: ["SIMD", { en: "Parallelization", de: "Parallelisierung" }, "Benchmarking", "Performance"],
  },
  {
    id: "hapra",
    title: { en: "Hardware Lab (HaPra)", de: "Hardware-Praktikum (HaPra)" },
    badge: { en: "Lab Course", de: "Praktikum" },
    category: "university",
    cover: { label: "VHDL · FPGA", tone: "amber" },
    description: {
      en: "Designed and simulated VHDL circuits, developed embedded systems and optimized FPGA hardware.",
      de: "VHDL-Schaltungen entworfen und simuliert, eingebettete Systeme entwickelt und FPGA-Hardware optimiert.",
    },
    tech: ["VHDL", "FPGA", { en: "Embedded Systems", de: "Eingebettete Systeme" }],
  },

  {
    id: "coffee-paradise",
    title: "Coffee Paradise Website",
    badge: STUDENT,
    category: "web",
    image: coffeeParadiseImg,
    description: {
      en: "Responsive coffee shop website with sections for menu, testimonials, gallery, and a contact form.",
      de: "Responsive Website für ein Café mit Speisekarte, Kundenstimmen, Galerie und Kontaktformular.",
    },
    tech: ["HTML", "CSS", "JavaScript"],
  },
  {
    id: "omnifood",
    title: "Omnifood Website",
    badge: COURSE,
    category: "course",
    image: omnifoodImg,
    description: {
      en: "Responsive marketing website for an AI food subscription service with JavaScript interactivity (Jonas Schmedtmann course).",
      de: "Responsive Marketing-Website für einen KI-Essensabo-Dienst mit JavaScript-Interaktivität (Kurs von Jonas Schmedtmann).",
    },
    tech: ["HTML", "CSS", "JavaScript"],
  },
  {
    id: "classy-weather",
    title: "Classy Weather",
    badge: COURSE,
    category: "course",
    image: classyWeatherImg,
    description: {
      en: "Class-based React weather app using Open-Meteo API. Search any city and view a clean 7-day forecast.",
      de: "Wetter-App mit React-Klassenkomponenten und der Open-Meteo-API. Beliebige Stadt suchen und eine 7-Tage-Vorhersage sehen.",
    },
    tech: ["React (Class)", "CSS", "API"],
  },
  {
    id: "text-summarizer",
    title: "Text Summarizer",
    badge: STUDENT,
    category: "web",
    image: textSummarizerImg,
    description: {
      en: "Web app that summarizes text into concise output. Supports direct input, uploading text files, and downloading/sharing the summary.",
      de: "Web-App, die Texte kurz zusammenfasst. Mit direkter Eingabe, Upload von Textdateien sowie Download und Teilen der Zusammenfassung.",
    },
    tech: ["HTML", "CSS", "JavaScript"],
  },
  {
    id: "trip-checklist",
    title: { en: "Trip Checklist App", de: "Reise-Checkliste" },
    badge: COURSE,
    category: "course",
    image: tripChecklistImg,
    description: {
      en: "React checklist app for packing items, tracking progress, and staying organized (course-based learning project).",
      de: "React-Checkliste zum Packen: Gegenstände abhaken, Fortschritt verfolgen und organisiert bleiben (Lernprojekt aus einem Kurs).",
    },
    tech: ["React", "CSS"],
  },
  {
    id: "image-search",
    title: { en: "Image Search Engine", de: "Bildersuche" },
    badge: STUDENT,
    category: "web",
    image: imageSearchImg,
    description: {
      en: "Image search engine powered by the Unsplash API with a responsive masonry-style layout.",
      de: "Bildersuche mit der Unsplash-API und responsivem Masonry-Layout.",
    },
    tech: ["HTML", "CSS", "JavaScript", "API"],
  },
  {
    id: "react-quiz",
    title: "React Quiz",
    badge: COURSE,
    category: "course",
    image: reactQuizImg,
    description: {
      en: "Quiz app with timer, progress bar, score tracking, and saved high score.",
      de: "Quiz-App mit Timer, Fortschrittsbalken, Punktestand und gespeichertem Highscore.",
    },
    tech: ["React", "JavaScript"],
  },
  {
    id: "daily-planner",
    title: { en: "Daily Planner", de: "Tagesplaner" },
    badge: STUDENT,
    category: "web",
    image: dailyPlannerImg,
    description: {
      en: "Minimal daily task planner with CRUD, filters (all/open/done), and LocalStorage persistence.",
      de: "Schlanker Tagesplaner mit CRUD, Filtern (alle/offen/erledigt) und Speicherung im LocalStorage.",
    },
    tech: ["React", "Vite", "Tailwind"],
  },
  {
    id: "eat-n-split",
    title: "Split Bill App (Eat-N-Split)",
    badge: COURSE,
    category: "course",
    image: eatNSplitImg,
    description: {
      en: "React app to split bills with friends and track balances (who owes whom). Built to practice core React fundamentals.",
      de: "React-App zum Aufteilen von Rechnungen mit Freunden und zum Verfolgen der Salden (wer schuldet wem). Zum Üben der React-Grundlagen.",
    },
    tech: ["React", "CSS"],
  },
  {
    id: "guess-my-number",
    title: "Guess My Number!",
    badge: COURSE,
    category: "course",
    image: guessMyNumberImg,
    description: {
      en: "Tiny browser game: guess a secret number (1–20), get feedback (too high/low), score tracking, and session high score.",
      de: "Kleines Browserspiel: geheime Zahl (1–20) erraten, Hinweise (zu hoch/zu niedrig), Punktestand und Highscore.",
    },
    tech: ["HTML", "CSS", "JavaScript"],
  },
  {
    id: "expense-tracker",
    title: { en: "Expense Tracker", de: "Ausgaben-Tracker" },
    badge: STUDENT,
    category: "web",
    image: expenseTrackerImg,
    description: {
      en: "Set a monthly budget, add/edit/delete expenses, track totals, toggle light/dark mode, and persist data in LocalStorage.",
      de: "Monatsbudget festlegen, Ausgaben anlegen, bearbeiten und löschen, Summen verfolgen, Hell-/Dunkelmodus und Speicherung im LocalStorage.",
    },
    tech: ["HTML", "CSS", "JavaScript", "LocalStorage"],
  },
  {
    id: "php-login-register",
    title: { en: "PHP Login & Register (User/Admin)", de: "PHP-Login & Registrierung (User/Admin)" },
    badge: STUDENT,
    category: "web",
    image: phpLoginImg,
    description: {
      en: "Minimal PHP authentication starter with user/admin roles, secure password hashing, sessions, and clean redirects.",
      de: "Schlankes PHP-Authentifizierungsgerüst mit User-/Admin-Rollen, sicherem Passwort-Hashing, Sessions und sauberen Weiterleitungen.",
    },
    tech: ["PHP", "MySQL", "MySQLi", "Auth", "Sessions"],
  },
];

export const FEATURED_PROJECT_IDS = ["ask-your-docs", "job-cv-matcher", "particle-filter"];
