import "./skills.css";

const GROUPS = [
  {
    title: "AI & LLMs",
    accent: true,
    items: [
      "LLM pipelines",
      "Prompt engineering",
      "OpenAI API",
      "Whisper (speech-to-text)",
      "Streamlit",
      "Evaluating AI agents",
      "Machine learning fundamentals",
    ],
  },
  {
    title: "Research & HCI",
    accent: true,
    items: [
      "User studies",
      "Human-robot interaction",
      "Experimental evaluation",
      "Scientific writing (LaTeX)",
    ],
  },
  {
    title: "Languages",
    items: ["Python", "Java", "Kotlin", "C++", "JavaScript", "PHP", "SQL"],
  },
  {
    title: "Web",
    items: ["React", "Vite", "Tailwind CSS", "HTML & CSS", "REST APIs"],
  },
  {
    title: "Data & Tools",
    items: [
      "Git & GitHub",
      "Jupyter",
      "Power BI",
      "MySQL / PostgreSQL",
      "VS Code",
      "IntelliJ IDEA",
    ],
  },
  {
    title: "Ways of working",
    items: ["Agile & Scrum", "Code reviews", "Teamwork", "Problem solving"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="skills">
      <div className="skills__heading">
        <h2>Skills</h2>
        <p>
          From LLM pipelines and user studies to Kotlin, Java and React.
        </p>
      </div>

      <div className="skills__grid">
        {GROUPS.map((g) => (
          <div
            key={g.title}
            className={`skills__group ${g.accent ? "is-accent" : ""}`}
          >
            <h3>{g.title}</h3>
            <ul>
              {g.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
