import { Link } from "react-router-dom";
import { THESIS } from "../data/projects";
import "./ResearchPage.css";

const SECTIONS = [
  {
    title: "The problem",
    text: "Robot vacuums are usually controlled through apps and fixed schedules. Speaking to them in natural language would be more flexible, but spoken requests are often incomplete (“clean the kitchen later”) or vague (“clean where it's messy”). A robot that simply guesses can easily do the wrong thing.",
  },
  {
    title: "The approach",
    text: "Speech is transcribed with Whisper. An LLM pipeline then extracts a structured command from it: whether to start, which room, and when. If one of these parts is missing or ambiguous, the robot asks a short clarification question instead of guessing, and only then executes the task on an iRobot Create 3.",
  },
  {
    title: "The evaluation",
    text: "The pipeline was tested on a large benchmark of scenarios with complete, missing and ambiguous information, and the interaction was evaluated in a user study with participants.",
  },
];

export default function ResearchPage() {
  return (
    <section className="research">
      <div className="research__inner">
        <Link className="research__back" to="/#projects">
          ← Back to home
        </Link>

        <span className="research__eyebrow">{THESIS.badge}</span>
        <h1>{THESIS.title}</h1>
        <p className="research__place">{THESIS.place}</p>

        <figure className="research__photo">
          <img
            src={THESIS.photo}
            alt="Mohamed Radhi Brigui presenting his Bachelor thesis at TU Dortmund"
          />
          <figcaption>Thesis defense · September 2026</figcaption>
        </figure>

        <p className="research__lead">{THESIS.description}</p>

        <div className="research__sections">
          {SECTIONS.map((s, i) => (
            <div className="research__section" key={s.title}>
              <span className="research__num">0{i + 1}</span>
              <h2>{s.title}</h2>
              <p>{s.text}</p>
            </div>
          ))}
        </div>

        <div className="research__meta">
          <div>
            <h3>Tech</h3>
            <div className="research__chips">
              {THESIS.tech.map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>
          </div>
          <div>
            <h3>Areas</h3>
            <div className="research__chips is-accent">
              {THESIS.areas.map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>
          </div>
        </div>

        <p className="research__note">{THESIS.note}</p>
      </div>
    </section>
  );
}
