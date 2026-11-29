import "./Hero.css";
import { Link } from "react-router-dom";
import portrait from "../assets/photos/graduation.jpg";

const FOCUS = ["LLMs", "Human-AI Interaction", "Human-Robot Interaction"];

export default function Hero() {
  return (
    <section id="home" className="hero">
      {/* background layers */}
      <div className="hero__stars" aria-hidden="true" />
      <div className="hero__glow hero__glow--left" aria-hidden="true" />
      <div className="hero__glow hero__glow--right" aria-hidden="true" />

      <div className="hero__inner">
        {/* LEFT */}
        <div className="hero__content">
          <span className="hero__badge">
            <span className="hero__dot" aria-hidden="true" />
            M.Sc. Computer Science · TU Braunschweig
          </span>

          <h1 className="hero__title">
            Hi! I&apos;m <span className="hero__name">Mohamed Radhi Brigui</span>
          </h1>

          <p className="hero__text">
            I&apos;m a Master&apos;s student in Computer Science at TU
            Braunschweig, focusing on Artificial Intelligence and Human-AI
            Interaction. For my Bachelor&apos;s thesis at TU Dortmund, I built a
            voice interface that lets people control a cleaning robot in natural
            language, using LLMs and speech recognition.
          </p>
          <p className="hero__text">
            I like building AI systems that people understand and trust, and I
            still enjoy shipping clean web apps with React.
          </p>

          <ul className="hero__focus" aria-label="Focus areas">
            {FOCUS.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>

          <div className="hero__actions">
            <Link className="hero__btn hero__btn--primary" to="/projects">
              View my work
            </Link>
            <a className="hero__link" href="#contact">
              <span>Let&apos;s Connect</span>
              <span className="hero__arrow">→</span>
            </a>
          </div>
        </div>

        {/* RIGHT */}
        <div className="hero__art">
          <div className="hero__planetGlow" aria-hidden="true" />
          <figure className="hero__photo">
            <img
              src={portrait}
              alt="Mohamed Radhi Brigui at his TU Dortmund graduation, Class of 2026"
            />
            <figcaption>
              <span className="hero__dot" aria-hidden="true" />
              B.Sc. Computer Science · TU Dortmund, Class of 2026
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
