import "./certificates.css";
import { useState } from "react";

const FILTERS = [
  { key: "all", label: "All" },
  { key: "ai", label: "AI & Data" },
  { key: "web", label: "Web" },
  { key: "cs", label: "CS & Tools" },
  { key: "work", label: "Ways of working" },
];

const CERTIFICATES = [
  /* ===== AI & Data ===== */
  {
    id: "llm-engineering",
    title: "LLM Engineering in Practice with Streamlit and OpenAI",
    issuer: "365 Data Science",
    topic: "ai",
    date: "Nov 2026",
    skills: ["LLMs", "OpenAI API", "Streamlit"],
    link: "https://learn.365datascience.com/c/3ee18d7235/",
    featured: true,
  },
  {
    id: "evaluating-ai-agents",
    title: "Evaluating AI Agents: From Metrics to Real-World Impact",
    issuer: "365 Data Science",
    topic: "ai",
    date: "Nov 2026",
    skills: ["AI Agents", "Evaluation", "Metrics"],
    link: "https://learn.365datascience.com/c/f3369440b3/",
    featured: true,
  },
  {
    id: "intro-llms",
    title: "Intro to LLMs",
    issuer: "365 Data Science",
    topic: "ai",
    date: "Nov 2026",
    skills: ["LLMs", "NLP"],
    link: "https://learn.365datascience.com/c/e6c3987f52/",
    featured: true,
  },
  {
    id: "power-bi",
    title: "Power BI",
    issuer: "365 Data Science",
    topic: "ai",
    date: "Nov 2026",
    skills: ["Power BI", "Data Visualization"],
    link: "https://learn.365datascience.com/c/56e89bb6c2/",
  },
  {
    id: "jupyter",
    title: "Introduction to Jupyter",
    issuer: "365 Data Science",
    topic: "ai",
    date: "Nov 2026",
    skills: ["Jupyter", "Python"],
    link: "https://learn.365datascience.com/c/1c898f2848/",
  },
  {
    id: "intro-ai",
    title: "Intro to AI",
    issuer: "365 Data Science",
    topic: "ai",
    date: "Nov 2025",
    skills: ["AI Fundamentals"],
    link: "https://learn.365datascience.com/c/74aeae0334/",
  },
  {
    id: "matlab-ml",
    title: "Machine Learning Onramp",
    issuer: "MathWorks",
    topic: "ai",
    date: "Dec 2024",
    skills: ["Machine Learning", "MATLAB"],
    link: "https://matlabacademy.mathworks.com/progress/share/certificate.html?id=25320e10-7ddf-4725-b761-aa99ca73fe28",
  },

  /* ===== Web ===== */
  {
    id: "ultimate-react",
    title: "The Ultimate React Course 2025",
    issuer: "Udemy",
    topic: "web",
    date: "Dec 2025",
    skills: ["React", "Next.js", "Redux"],
    link: "https://www.udemy.com/certificate/UC-5c823e66-5da7-40a1-b7e0-897cd070194b/",
  },
  {
    id: "react-beginners",
    title: "ReactJs: The Complete ReactJs Course for Beginners",
    issuer: "Udemy",
    topic: "web",
    date: "Dec 2025",
    skills: ["React", "Hooks"],
    link: "https://www.udemy.com/certificate/UC-bc335f76-d6dd-4f08-b915-e14767bd35aa/",
  },
  {
    id: "html-css",
    title: "Build Responsive Real-World Websites with HTML and CSS",
    issuer: "Udemy",
    topic: "web",
    date: "Nov 2025",
    skills: ["HTML", "CSS", "Responsive Design"],
    link: "https://www.udemy.com/certificate/UC-6eaf5d66-d21c-4533-bc97-aae5bc42e8aa/",
  },
  {
    id: "js-php",
    title: "JavaScript & PHP Programming Complete Course",
    issuer: "Udemy",
    topic: "web",
    date: "Oct 2025",
    skills: ["JavaScript", "PHP"],
    link: "https://www.udemy.com/certificate/UC-3519165f-b2b9-42d7-acd9-26f8fb7d26f5/",
  },
  {
    id: "js-zero-to-expert",
    title: "The Complete JavaScript Course: From Zero to Expert",
    issuer: "Udemy",
    topic: "web",
    date: "Nov 2024",
    skills: ["JavaScript", "ES6+"],
    link: "https://www.udemy.com/certificate/UC-50e4e904-8e02-4bae-a917-9429b557b0e9/",
  },

  /* ===== CS & Tools ===== */
  {
    id: "git-masterclass",
    title: "Git & GitHub MasterClass",
    issuer: "Udemy",
    topic: "cs",
    date: "Dec 2025",
    skills: ["Git", "GitHub"],
    link: "https://udemy-certificate.s3.amazonaws.com/pdf/UC-cd464241-51e0-4dd0-961c-7732ec23eacb.pdf",
  },
  {
    id: "git-fundamentals",
    title: "Git, GitLab & GitHub Fundamentals",
    issuer: "Udemy",
    topic: "cs",
    date: "Nov 2025",
    skills: ["Git", "Version Control"],
    link: "https://udemy-certificate.s3.amazonaws.com/pdf/UC-1ef1ee9b-692e-47fd-9ca5-2e0f24319d9c.pdf",
  },
  {
    id: "dsa-java",
    title: "Data Structures & Algorithms Using Java",
    issuer: "Udemy",
    topic: "cs",
    date: "Oct 2025",
    skills: ["Algorithms", "Java"],
    link: "https://www.udemy.com/certificate/UC-b2214f37-a514-4612-996a-b1633608d3ec/",
  },
  {
    id: "sql-cognitive-class",
    title: "SQL & Relational Databases 101",
    issuer: "Cognitive Class (IBM)",
    topic: "cs",
    date: "Sep 2024",
    skills: ["SQL", "Databases"],
    link: "https://courses.cognitiveclass.ai/certificates/8332dcabaf54460fb53dd1c49ef5c70c",
  },

  /* ===== Ways of working ===== */
  {
    id: "project-management",
    title: "The Project Management Course: Beginner to PROject Manager",
    issuer: "Udemy",
    topic: "work",
    date: "Nov 2025",
    skills: ["Project Management", "Planning"],
    link: "https://www.udemy.com/certificate/UC-fddb48fd-125e-4341-8a21-9c2fe368c6f9/",
  },
  {
    id: "agile-scrum",
    title: "Master Agile & Scrum Basics",
    issuer: "Udemy",
    topic: "work",
    date: "Oct 2025",
    skills: ["Agile", "Scrum"],
    link: "https://www.udemy.com/certificate/UC-453fde2b-80c1-4567-ada1-1d6e96e86fb2/",
  },
];

export default function Certificates() {
  const [filter, setFilter] = useState("all");

  const visible =
    filter === "all"
      ? CERTIFICATES
      : CERTIFICATES.filter((c) => c.topic === filter);

  return (
    <section className="certificates" id="certificates">
      <div className="certificates__heading">
        <h2>Certificates</h2>
        <p>
          Courses I completed alongside my studies, most recently on LLMs and
          evaluating AI agents.
        </p>
      </div>

      <div className="certificates__filters">
        {FILTERS.map((f) => (
          <button
            key={f.key}
            className={filter === f.key ? "active" : ""}
            onClick={() => setFilter(f.key)}
            type="button"
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className="certificates__grid">
        {visible.map((c) => (
          <article
            className={`cert-card ${c.featured ? "is-featured" : ""}`}
            key={c.id}
          >
            <div className="cert-card__top">
              <span className="cert-card__issuer">{c.issuer}</span>
              {c.featured ? <span className="cert-card__new">New</span> : null}
            </div>

            <h3>{c.title}</h3>

            <div className="cert-card__chips">
              {c.skills.map((skill) => (
                <span key={skill} className="chip">
                  {skill}
                </span>
              ))}
            </div>

            <div className="cert-card__footer">
              <span className="cert-card__date">{c.date}</span>
              <a
                className="cert-card__link"
                href={c.link}
                target="_blank"
                rel="noreferrer"
              >
                Verify ↗
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
