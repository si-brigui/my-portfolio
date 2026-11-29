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
import defensePhoto from "../assets/photos/defense-front.jpg";
import defenseSide from "../assets/photos/defense-side.jpg";

export const THESIS = {
  photo: defensePhoto,
  photoSide: defenseSide,
  title: "Conversational Control for a Domestic Cleaning Robot",
  badge: "Bachelor Thesis · 2026",
  place: "Chair of Human-AI Interaction, TU Dortmund · Supervised by Prof. Dr. Sven Mayer",
  description:
    "A voice-based interaction system that lets people control a cleaning robot in natural language. An LLM pipeline extracts the task (what, where, when) from speech. When information is missing or ambiguous, the robot asks back instead of guessing. Evaluated through a large-scale scenario benchmark and a user study.",
  tech: [
    "LLMs",
    "Whisper (speech-to-text)",
    "Prompt engineering",
    "iRobot Create 3",
    "Python",
  ],
  areas: ["Human-Robot Interaction", "NLP", "Human-in-the-Loop AI"],
  note: "Code and detailed results are not public yet.",
};

export const PROJECTS = [
  /* ===== University ===== */
  {
    id: "blokus",
    title: "Blokus",
    badge: "SoPra · Team",
    category: "university",
    cover: { label: "Blokus", tone: "violet" },
    description:
      "Strategy board game built in a team with agile methods: full game rules, AI opponents and multiplayer mode. Git workflow with regular code reviews.",
    tech: ["Kotlin", "Game AI", "Multiplayer", "Scrum"],
  },
  {
    id: "schiebepoker",
    title: "Schiebepoker",
    badge: "SoPra · Solo",
    category: "university",
    cover: { label: "Schiebepoker", tone: "blue" },
    description:
      "Complete card game built on my own as a solo project: game logic, user interface and state management.",
    tech: ["Kotlin", "OOP", "Game Logic", "UI"],
  },
  {
    id: "scientific-computing",
    title: "B-Tree Performance Optimization",
    badge: "Fachprojekt",
    category: "university",
    cover: { label: "SIMD · B-Tree", tone: "teal" },
    description:
      "Analyzed and optimized B-tree performance using parallelization, SIMD, prefetching and branch prediction. Built microbenchmarks and presented the results with visualized performance metrics.",
    tech: ["SIMD", "Parallelization", "Benchmarking", "Performance"],
  },
  {
    id: "hapra",
    title: "Hardware Lab (HaPra)",
    badge: "Lab Course",
    category: "university",
    cover: { label: "VHDL · FPGA", tone: "amber" },
    description:
      "Designed and simulated VHDL circuits, developed embedded systems and optimized FPGA hardware.",
    tech: ["VHDL", "FPGA", "Embedded Systems"],
  },

  {
    id: "coffee-paradise",
    title: "Coffee Paradise Website",
    badge: "Student Project",
    category: "web",
    image: coffeeParadiseImg,
    description:
      "Responsive coffee shop website with sections for menu, testimonials, gallery, and a contact form.",
    tech: ["HTML", "CSS", "JavaScript"],
  },
  {
    id: "omnifood",
    title: "Omnifood Website",
    badge: "Course Project",
    category: "course",
    image: omnifoodImg,
    description:
      "Responsive marketing website for an AI food subscription service with JavaScript interactivity (Jonas Schmedtmann course).",
    tech: ["HTML", "CSS", "JavaScript"],
  },
  {
    id: "classy-weather",
    title: "Classy Weather",
    badge: "Course Project",
    category: "course",
    image: classyWeatherImg,
    description:
      "Class-based React weather app using Open-Meteo API. Search any city and view a clean 7-day forecast.",
    tech: ["React (Class)", "CSS", "API"],
  },
  {
    id: "text-summarizer",
    title: "Text Summarizer",
    badge: "Student Project",
    category: "web",
    image: textSummarizerImg,
    description:
      "Web app that summarizes text into concise output. Supports direct input, uploading text files, and downloading/sharing the summary.",
    tech: ["HTML", "CSS", "JavaScript"],
  },
  {
    id: "trip-checklist",
    title: "Trip Checklist App",
    badge: "Course Project",
    category: "course",
    image: tripChecklistImg,
    description:
      "React checklist app for packing items, tracking progress, and staying organized (course-based learning project).",
    tech: ["React", "CSS"],
  },
  {
    id: "image-search",
    title: "Image Search Engine",
    badge: "Student Project",
    category: "web",
    image: imageSearchImg,
    description:
      "Image search engine powered by the Unsplash API with a responsive masonry-style layout.",
    tech: ["HTML", "CSS", "JavaScript", "API"],
  },
  {
    id: "react-quiz",
    title: "React Quiz",
    badge: "Course Project",
    category: "course",
    image: reactQuizImg,
    description:
      "Quiz app with timer, progress bar, score tracking, and saved high score.",
    tech: ["React", "JavaScript"],
  },
  {
    id: "daily-planner",
    title: "Daily Planner",
    badge: "Student Project",
    category: "web",
    image: dailyPlannerImg,
    description:
      "Minimal daily task planner with CRUD, filters (all/open/done), and LocalStorage persistence.",
    tech: ["React", "Vite", "Tailwind"],
  },

  {
    id: "eat-n-split",
    title: "Split Bill App (Eat-N-Split)",
    badge: "Course Project",
    category: "course",
    image: eatNSplitImg,
    description:
      "React app to split bills with friends and track balances (who owes whom). Built to practice core React fundamentals.",
    tech: ["React", "CSS"],
  },

  {
    id: "guess-my-number",
    title: "Guess My Number!",
    badge: "Course Project",
    category: "course",
    image: guessMyNumberImg,
    description:
      "Tiny browser game: guess a secret number (1–20), get feedback (too high/low), score tracking, and session high score.",
    tech: ["HTML", "CSS", "JavaScript"],
  },
  {
    id: "expense-tracker",
    title: "Expense Tracker",
    badge: "Student Project",
    category: "web",
    image: expenseTrackerImg,
    description:
      "Set a monthly budget, add/edit/delete expenses, track totals, toggle light/dark mode, and persist data in LocalStorage.",
    tech: ["HTML", "CSS", "JavaScript", "LocalStorage"],
  },
  {
    id: "php-login-register",
    title: "PHP Login & Register (User/Admin)",
    badge: "Student Project",
    category: "web",
    image: phpLoginImg,
    description:
      "Minimal PHP authentication starter with user/admin roles, secure password hashing, sessions, and clean redirects.",
    tech: ["PHP", "MySQL", "MySQLi", "Auth", "Sessions"],
  },
];

export const FEATURED_PROJECT_IDS = ["blokus", "scientific-computing", "schiebepoker"];
