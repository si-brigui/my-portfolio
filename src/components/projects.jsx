import { useMemo, useState } from "react";
import defensePhoto from "../assets/photos/defense-front.jpg";
import "./projects.css";

// Images (adjust names if yours differ)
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

const TABS = [
  { key: "all", label: "All" },
  { key: "research", label: "AI & Research" },
  { key: "university", label: "University" },
  { key: "web", label: "Web" },
  { key: "course", label: "Course" },
];

const THESIS = {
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

export default function Projects() {
  const [activeTab, setActiveTab] = useState("all");

  const projects = useMemo(
    () => [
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
    ],
    []
  );

  const filtered = useMemo(() => {
    if (activeTab === "all") return projects;
    return projects.filter((p) => p.category === activeTab);
  }, [activeTab, projects]);

  const showThesis = activeTab === "all" || activeTab === "research";

  return (
    <section className="projects" id="projects">
      <div className="projects__heading">
        <h2>Projects</h2>
        <p>
          Research on conversational AI, university software projects, and web
          apps I built along the way.
        </p>
      </div>

      <div className="projects__tabs" role="tablist" aria-label="Project tabs">
        {TABS.map((t) => (
          <button
            key={t.key}
            className={`projects__tab ${
              activeTab === t.key ? "is-active" : ""
            }`}
            onClick={() => setActiveTab(t.key)}
            type="button"
            role="tab"
            aria-selected={activeTab === t.key}
          >
            {t.label}
          </button>
        ))}
      </div>

      {showThesis ? (
        <article className="thesis">
          <figure className="thesis__art">
            <img
              src={defensePhoto}
              alt="Mohamed Radhi Brigui presenting his Bachelor thesis at TU Dortmund"
              loading="lazy"
            />
            <figcaption>Thesis defense · September 2026</figcaption>
          </figure>

          <div className="thesis__body">
            <div className="thesis__labels">
              <span className="thesis__featured">Featured research</span>
              <span className="project-card__badge">{THESIS.badge}</span>
            </div>
            <h3 className="thesis__title">{THESIS.title}</h3>
            <p className="thesis__place">{THESIS.place}</p>
            <p className="thesis__desc">{THESIS.description}</p>

            <div className="thesis__group">
              <span className="thesis__groupLabel">Tech</span>
              <div className="project-card__tech">
                {THESIS.tech.map((t) => (
                  <span key={t} className="project-card__chip">
                    {t}
                  </span>
                ))}
              </div>
            </div>
            <div className="thesis__group">
              <span className="thesis__groupLabel">Areas</span>
              <div className="project-card__tech">
                {THESIS.areas.map((t) => (
                  <span key={t} className="project-card__chip is-accent">
                    {t}
                  </span>
                ))}
              </div>
            </div>
            <p className="thesis__note">{THESIS.note}</p>
          </div>
        </article>
      ) : null}

      {filtered.length > 0 ? (
        <div className="projects__grid">
          {filtered.map((p) => (
            <article key={p.id} className="project-card">
              <div className="project-card__imageWrap">
                {p.image ? (
                  <img
                    className="project-card__img"
                    src={p.image}
                    alt={p.title}
                    loading="lazy"
                  />
                ) : (
                  <div
                    className={`project-card__cover tone-${p.cover.tone}`}
                    aria-hidden="true"
                  >
                    <span>{p.cover.label}</span>
                  </div>
                )}
              </div>

              <div className="project-card__body">
                <div className="project-card__top">
                  <h3 className="project-card__title">{p.title}</h3>
                  <span className="project-card__badge">{p.badge}</span>
                </div>

                <p className="project-card__desc">{p.description}</p>

                <div className="project-card__tech">
                  {p.tech.map((tag) => (
                    <span key={tag} className="project-card__chip">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      ) : null}
    </section>
  );
}
