import "./skills.css";
import { useLang } from "../i18n";

const GROUPS = [
  {
    title: { en: "AI & LLMs", de: "KI & LLMs" },
    accent: true,
    items: [
      { en: "LLM pipelines", de: "LLM-Pipelines" },
      "Prompt engineering",
      "OpenAI API",
      { en: "Whisper (speech-to-text)", de: "Whisper (Spracherkennung)" },
      "Streamlit",
      { en: "Evaluating AI agents", de: "Evaluation von KI-Agenten" },
      { en: "Machine learning fundamentals", de: "Machine-Learning-Grundlagen" },
    ],
  },
  {
    title: { en: "Research & HCI", de: "Forschung & HCI" },
    accent: true,
    items: [
      { en: "User studies", de: "Nutzerstudien" },
      { en: "Human-robot interaction", de: "Mensch-Roboter-Interaktion" },
      { en: "Experimental evaluation", de: "Experimentelle Evaluation" },
      { en: "Scientific writing (LaTeX)", de: "Wissenschaftliches Schreiben (LaTeX)" },
    ],
  },
  {
    title: { en: "Languages", de: "Programmiersprachen" },
    items: ["Python", "Java", "Kotlin", "C++", "JavaScript", "PHP", "SQL"],
  },
  {
    title: { en: "Web", de: "Web" },
    items: ["React", "Vite", "Tailwind CSS", "HTML & CSS", "REST APIs"],
  },
  {
    title: { en: "Data & Tools", de: "Daten & Tools" },
    items: [
      "Git & GitHub",
      "Docker",
      "Jupyter",
      "Power BI",
      "MySQL / PostgreSQL",
      "VS Code",
      "IntelliJ IDEA",
    ],
  },
  {
    title: { en: "Ways of working", de: "Arbeitsweise" },
    items: [
      { en: "Agile & Scrum", de: "Agil & Scrum" },
      "Code reviews",
      { en: "Teamwork", de: "Teamarbeit" },
      { en: "Problem solving", de: "Problemlösung" },
    ],
  },
];

export default function Skills() {
  const { t, p } = useLang();
  return (
    <section id="skills" className="skills">
      <div className="skills__heading">
        <h2>{t("skills.title")}</h2>
        <p>{t("skills.sub")}</p>
      </div>

      <div className="skills__grid">
        {GROUPS.map((g) => (
          <div
            key={g.title.en}
            className={`skills__group ${g.accent ? "is-accent" : ""}`}
          >
            <h3>{p(g.title)}</h3>
            <ul>
              {g.items.map((item) => (
                <li key={p(item)}>{p(item)}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
