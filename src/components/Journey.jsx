import "./Journey.css";

const STEPS = [
  {
    period: "2026 – present",
    title: "M.Sc. Computer Science (Informatik)",
    place: "TU Braunschweig · TU9 University",
    current: true,
    text: "Specializing in Artificial Intelligence and Human-AI Interaction, with the goal of doing research on AI-supported human-robot interaction.",
    tags: ["Artificial Intelligence", "Human-AI Interaction", "Machine Learning"],
  },
  {
    period: "2023 – 2026",
    title: "B.Sc. Computer Science (Informatik)",
    place: "TU Dortmund University",
    text: "Thesis: “Conversational Human-in-the-Loop Control for a Domestic Cleaning Robot”. AI-focused electives in Probabilistic Reasoning & Machine Learning, Knowledge Representation, and Efficient Algorithms.",
    tags: ["Bachelor Thesis", "Software Lab (SoPra)", "Scientific Computing"],
  },
  {
    period: "2019",
    title: "4th Place · Taiwan International Science Fair (TISF)",
    place: "International science competition",
    text: "Team project “Turn-On: Free Food and Renewable Energy”, which turned food waste into renewable energy.",
    tags: ["Research", "Teamwork", "Sustainability"],
  },
];

export default function Journey() {
  return (
    <section className="journey" id="journey">
      <div className="journey__heading">
        <h2>Education & Journey</h2>
        <p>From competitions to research on AI and human-robot interaction.</p>
      </div>

      <ol className="journey__list">
        {STEPS.map((s) => (
          <li
            key={s.title}
            className={`journey__item ${s.current ? "is-current" : ""}`}
          >
            <span className="journey__marker" aria-hidden="true" />
            <div className="journey__card">
              <div className="journey__meta">
                <span className="journey__period">{s.period}</span>
                {s.current ? (
                  <span className="journey__now">Current</span>
                ) : null}
              </div>
              <h3>{s.title}</h3>
              <p className="journey__place">{s.place}</p>
              <p className="journey__text">{s.text}</p>
              <div className="journey__tags">
                {s.tags.map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
