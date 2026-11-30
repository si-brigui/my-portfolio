import "./Hero.css";
import { Link } from "react-router-dom";
import portrait from "../assets/photos/graduation.jpg";
import { useLang } from "../i18n";

export default function Hero() {
  const { t, cvUrl } = useLang();
  const focus = [t("hero.focus1"), t("hero.focus2"), t("hero.focus3")];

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
            {t("hero.badge")}
          </span>

          <h1 className="hero__title">
            {t("hero.hi")} <span className="hero__name">Mohamed Radhi Brigui</span>
          </h1>

          <p className="hero__text">{t("hero.p1")}</p>
          <p className="hero__text">{t("hero.p2")}</p>

          <ul className="hero__focus" aria-label={t("hero.focus")}>
            {focus.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>

          <div className="hero__actions">
            <Link className="hero__btn hero__btn--primary" to="/projects">
              {t("hero.work")}
            </Link>
            <a className="hero__btn hero__btn--ghost" href={cvUrl} download>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 3v12m0 0l-5-5m5 5l5-5M5 21h14" />
              </svg>
              {t("hero.cv")}
            </a>
          </div>
        </div>

        {/* RIGHT */}
        <div className="hero__art">
          <div className="hero__planetGlow" aria-hidden="true" />
          <figure className="hero__photo">
            <img src={portrait} alt={t("hero.photoAlt")} />
            <figcaption>
              <span className="hero__dot" aria-hidden="true" />
              {t("hero.caption")}
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
