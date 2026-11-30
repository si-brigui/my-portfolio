import { Link } from "react-router-dom";
import { THESIS } from "../data/projects";
import { useLang } from "../i18n";
import "./ResearchPage.css";

const SECTIONS = [
  {
    title: { en: "The problem", de: "Das Problem" },
    text: {
      en: "Robot vacuums are usually controlled through apps and fixed schedules. Speaking to them in natural language would be more flexible, but spoken requests are often incomplete (“clean the kitchen later”) or vague (“clean where it's messy”). A robot that simply guesses can easily do the wrong thing.",
      de: "Saugroboter werden meist über Apps und feste Zeitpläne gesteuert. Natürliche Sprache wäre flexibler, aber gesprochene Aufträge sind oft unvollständig („mach die Küche später sauber“) oder vage („mach da sauber, wo es dreckig ist“). Ein Roboter, der einfach rät, macht schnell das Falsche.",
    },
  },
  {
    title: { en: "The approach", de: "Der Ansatz" },
    text: {
      en: "Speech is transcribed with Whisper. An LLM pipeline then extracts a structured command from it: whether to start, which room, and when. If one of these parts is missing or ambiguous, the robot asks a short clarification question instead of guessing, and only then executes the task on an iRobot Create 3.",
      de: "Die Sprache wird mit Whisper transkribiert. Eine LLM-Pipeline extrahiert daraus einen strukturierten Befehl: ob gestartet wird, welcher Raum und wann. Fehlt eine dieser Angaben oder ist sie mehrdeutig, stellt der Roboter eine kurze Rückfrage, statt zu raten, und führt die Aufgabe erst dann auf einem iRobot Create 3 aus.",
    },
  },
  {
    title: { en: "The evaluation", de: "Die Evaluation" },
    text: {
      en: "The pipeline was tested on a large benchmark of scenarios with complete, missing and ambiguous information, and the interaction was evaluated in a user study with participants.",
      de: "Die Pipeline wurde mit einem großen Benchmark aus Szenarien mit vollständigen, fehlenden und unklaren Angaben getestet, und die Interaktion wurde in einer Nutzerstudie evaluiert.",
    },
  },
];

export default function ResearchPage() {
  const { t, p } = useLang();
  return (
    <section className="research">
      <div className="research__inner">
        <Link className="research__back" to="/#projects">
          {t("research.back")}
        </Link>

        <span className="research__eyebrow">{p(THESIS.badge)}</span>
        <h1>{p(THESIS.title)}</h1>
        <p className="research__place">{p(THESIS.place)}</p>

        <figure className="research__photo">
          <img src={THESIS.photo} alt={t("thesis.photoAlt")} />
          <figcaption>{t("thesis.caption")}</figcaption>
        </figure>

        <p className="research__lead">{p(THESIS.description)}</p>

        <div className="research__sections">
          {SECTIONS.map((s, i) => (
            <div className="research__section" key={s.title.en}>
              <span className="research__num">0{i + 1}</span>
              <h2>{p(s.title)}</h2>
              <p>{p(s.text)}</p>
            </div>
          ))}
        </div>

        <div className="research__meta">
          <div>
            <h3>{t("thesis.tech")}</h3>
            <div className="research__chips">
              {THESIS.tech.map((x) => (
                <span key={p(x)}>{p(x)}</span>
              ))}
            </div>
          </div>
          <div>
            <h3>{t("thesis.areas")}</h3>
            <div className="research__chips is-accent">
              {THESIS.areas.map((x) => (
                <span key={p(x)}>{p(x)}</span>
              ))}
            </div>
          </div>
        </div>

        <p className="research__note">{p(THESIS.note)}</p>
      </div>
    </section>
  );
}
