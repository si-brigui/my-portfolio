import "./Journey.css";
import { Link } from "react-router-dom";
import { STEPS } from "../data/journey";

/**
 * compact = home page version: the main steps without photos, plus a link to /about.
 */
export default function Journey({ compact = false }) {
  const steps = compact ? STEPS.slice(0, 3) : STEPS;
  const HeadingTag = compact ? "h2" : "h1";
  return (
    <section className="journey" id="journey">
      <div className="journey__heading">
        <HeadingTag>{compact ? "Education & Journey" : "About me"}</HeadingTag>
        <p>
          {compact
            ? "From science camps in Tunisia to research on AI and human-robot interaction."
            : "My path from science camps in Tunisia and an award in Taiwan to AI research in Germany."}
        </p>
      </div>

      <ol className="journey__list">
        {steps.map((s) => (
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
              {!compact && s.image ? (
                <figure className="journey__photo">
                  <img src={s.image.src} alt={s.image.alt} loading="lazy" />
                </figure>
              ) : null}
              {!compact && s.links ? (
                <div className="journey__links">
                  {s.links.map((l) => (
                    <a
                      key={l.href}
                      className="journey__link"
                      href={l.href}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {l.label} ↗
                    </a>
                  ))}
                </div>
              ) : null}
            </div>
          </li>
        ))}
      </ol>

      {compact ? (
        <div className="section-more">
          <Link className="more-btn" to="/about">
            Read my full story →
          </Link>
        </div>
      ) : null}
    </section>
  );
}
