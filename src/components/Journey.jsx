import "./Journey.css";
import { STEPS } from "../data/journey";
import { useLang } from "../i18n";

export default function Journey() {
  const { t, p } = useLang();

  return (
    <section className="journey" id="journey">
      <div className="journey__heading">
        <h2>{t("journey.title")}</h2>
        <p>{t("journey.sub")}</p>
      </div>

      <ol className="journey__list">
        {STEPS.map((s) => (
          <li
            key={p(s.title)}
            className={`journey__item ${s.current ? "is-current" : ""}`}
          >
            <span className="journey__marker" aria-hidden="true" />
            <div className={`journey__card ${s.thumb ? "has-thumb" : ""}`}>
              <div className="journey__main">
                <div className="journey__meta">
                  <span className="journey__period">{p(s.period)}</span>
                  {s.current ? (
                    <span className="journey__now">{t("journey.current")}</span>
                  ) : null}
                </div>
                <h3>{p(s.title)}</h3>
                <p className="journey__place">{p(s.place)}</p>
                <p className="journey__text">{p(s.text)}</p>
                <div className="journey__tags">
                  {s.tags.map((tag) => (
                    <span key={p(tag)}>{p(tag)}</span>
                  ))}
                </div>
                {s.links ? (
                  <div className="journey__links">
                    {s.links.map((l) => (
                      <a
                        key={l.href}
                        className="journey__link"
                        href={l.href}
                        target="_blank"
                        rel="noreferrer"
                      >
                        {p(l.label)} ↗
                      </a>
                    ))}
                  </div>
                ) : null}
              </div>
              {s.thumb ? (
                <a
                  className="journey__thumb"
                  href={s.thumb.src}
                  target="_blank"
                  rel="noreferrer"
                >
                  <img src={s.thumb.src} alt={p(s.thumb.alt)} loading="lazy" />
                </a>
              ) : null}
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
