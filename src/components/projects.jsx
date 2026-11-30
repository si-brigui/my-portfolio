import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import "./projects.css";
import { THESIS, PROJECTS, FEATURED_PROJECT_IDS } from "../data/projects";
import { useLang } from "../i18n";

const TABS = ["all", "research", "university", "web", "course"];

function ThesisCard() {
  const { t, p } = useLang();
  return (
    <article className="thesis">
      <figure className="thesis__art">
        <img src={THESIS.photo} alt={t("thesis.photoAlt")} loading="lazy" />
        <figcaption>{t("thesis.caption")}</figcaption>
      </figure>

      <div className="thesis__body">
        <div className="thesis__labels">
          <span className="thesis__featured">{t("thesis.featured")}</span>
          <span className="project-card__badge">{p(THESIS.badge)}</span>
        </div>
        <h3 className="thesis__title">{p(THESIS.title)}</h3>
        <p className="thesis__place">{p(THESIS.place)}</p>
        <p className="thesis__desc">{p(THESIS.description)}</p>

        <div className="thesis__group">
          <span className="thesis__groupLabel">{t("thesis.tech")}</span>
          <div className="project-card__tech">
            {THESIS.tech.map((x) => (
              <span key={p(x)} className="project-card__chip">
                {p(x)}
              </span>
            ))}
          </div>
        </div>
        <div className="thesis__group">
          <span className="thesis__groupLabel">{t("thesis.areas")}</span>
          <div className="project-card__tech">
            {THESIS.areas.map((x) => (
              <span key={p(x)} className="project-card__chip is-accent">
                {p(x)}
              </span>
            ))}
          </div>
        </div>

        <div className="thesis__footer">
          <p className="thesis__note">{p(THESIS.note)}</p>
          <Link className="more-link" to="/research">
            {t("thesis.more")}
          </Link>
        </div>
      </div>
    </article>
  );
}

function ProjectCard({ item }) {
  const { p } = useLang();
  const title = p(item.title);
  return (
    <article className="project-card">
      <div className="project-card__imageWrap">
        {item.image ? (
          <img
            className="project-card__img"
            src={item.image}
            alt={title}
            loading="lazy"
          />
        ) : (
          <div
            className={`project-card__cover tone-${item.cover.tone}`}
            aria-hidden="true"
          >
            <span>{item.cover.label}</span>
          </div>
        )}
      </div>

      <div className="project-card__body">
        <div className="project-card__top">
          <h3 className="project-card__title">{title}</h3>
          <span className="project-card__badge">{p(item.badge)}</span>
        </div>

        <p className="project-card__desc">{p(item.description)}</p>

        <div className="project-card__tech">
          {item.tech.map((tag) => (
            <span key={p(tag)} className="project-card__chip">
              {p(tag)}
            </span>
          ))}
        </div>

        {item.links ? (
          <div className="project-card__links">
            {item.links.map((l) => (
              <a key={l.href} href={l.href} target="_blank" rel="noreferrer">
                {p(l.label)} ↗
              </a>
            ))}
          </div>
        ) : null}
      </div>
    </article>
  );
}

/**
 * featured = short version for the home page (thesis + 3 projects + link).
 * Otherwise the full list with filter tabs.
 */
export default function Projects({ featured = false }) {
  const { t } = useLang();
  const [activeTab, setActiveTab] = useState("all");

  const filtered = useMemo(() => {
    if (featured) {
      return FEATURED_PROJECT_IDS.map((id) =>
        PROJECTS.find((x) => x.id === id)
      ).filter(Boolean);
    }
    if (activeTab === "all") return PROJECTS;
    return PROJECTS.filter((x) => x.category === activeTab);
  }, [activeTab, featured]);

  const showThesis =
    featured || activeTab === "all" || activeTab === "research";

  const HeadingTag = featured ? "h2" : "h1";

  return (
    <section className="projects" id="projects">
      <div className="projects__heading">
        <HeadingTag>
          {featured ? t("projects.featuredTitle") : t("projects.allTitle")}
        </HeadingTag>
        <p>{featured ? t("projects.featuredSub") : t("projects.allSub")}</p>
      </div>

      {!featured ? (
        <div
          className="projects__tabs"
          role="tablist"
          aria-label={t("projects.tabs")}
        >
          {TABS.map((key) => (
            <button
              key={key}
              className={`projects__tab ${activeTab === key ? "is-active" : ""}`}
              onClick={() => setActiveTab(key)}
              type="button"
              role="tab"
              aria-selected={activeTab === key}
            >
              {t(`projects.tab.${key}`)}
            </button>
          ))}
        </div>
      ) : null}

      {showThesis ? <ThesisCard /> : null}

      {filtered.length > 0 ? (
        <div className="projects__grid">
          {filtered.map((item) => (
            <ProjectCard key={item.id} item={item} />
          ))}
        </div>
      ) : null}

      {featured ? (
        <div className="section-more">
          <Link className="more-btn" to="/projects">
            {t("projects.seeAll", { n: PROJECTS.length + 1 })}
          </Link>
        </div>
      ) : null}
    </section>
  );
}
