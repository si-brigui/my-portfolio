import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import "./projects.css";
import { THESIS, PROJECTS, FEATURED_PROJECT_IDS } from "../data/projects";

const TABS = [
  { key: "all", label: "All" },
  { key: "research", label: "AI & Research" },
  { key: "university", label: "University" },
  { key: "web", label: "Web" },
  { key: "course", label: "Course" },
];

function ThesisCard() {
  return (
    <article className="thesis">
      <figure className="thesis__art">
        <img
          src={THESIS.photo}
          alt="Mohamed Radhi Brigui presenting his Bachelor thesis at TU Dortmund"
          loading="lazy"
        />
        <figcaption>Thesis defense · September 2026</figcaption>
      </figure>

      <div className="thesis__body">
        <div className="thesis__labels">
          <span className="thesis__featured">Featured research</span>
          <span className="project-card__badge">{THESIS.badge}</span>
        </div>
        <h3 className="thesis__title">{THESIS.title}</h3>
        <p className="thesis__place">{THESIS.place}</p>
        <p className="thesis__desc">{THESIS.description}</p>

        <div className="thesis__group">
          <span className="thesis__groupLabel">Tech</span>
          <div className="project-card__tech">
            {THESIS.tech.map((t) => (
              <span key={t} className="project-card__chip">
                {t}
              </span>
            ))}
          </div>
        </div>
        <div className="thesis__group">
          <span className="thesis__groupLabel">Areas</span>
          <div className="project-card__tech">
            {THESIS.areas.map((t) => (
              <span key={t} className="project-card__chip is-accent">
                {t}
              </span>
            ))}
          </div>
        </div>

        <div className="thesis__footer">
          <p className="thesis__note">{THESIS.note}</p>
          <Link className="more-link" to="/research">
            Read more about the thesis →
          </Link>
        </div>
      </div>
    </article>
  );
}

function ProjectCard({ p }) {
  return (
    <article className="project-card">
      <div className="project-card__imageWrap">
        {p.image ? (
          <img
            className="project-card__img"
            src={p.image}
            alt={p.title}
            loading="lazy"
          />
        ) : (
          <div
            className={`project-card__cover tone-${p.cover.tone}`}
            aria-hidden="true"
          >
            <span>{p.cover.label}</span>
          </div>
        )}
      </div>

      <div className="project-card__body">
        <div className="project-card__top">
          <h3 className="project-card__title">{p.title}</h3>
          <span className="project-card__badge">{p.badge}</span>
        </div>

        <p className="project-card__desc">{p.description}</p>

        <div className="project-card__tech">
          {p.tech.map((tag) => (
            <span key={tag} className="project-card__chip">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}

/**
 * featured = short version for the home page (thesis + 3 projects + link).
 * Otherwise the full list with filter tabs.
 */
export default function Projects({ featured = false }) {
  const [activeTab, setActiveTab] = useState("all");

  const filtered = useMemo(() => {
    if (featured) {
      return FEATURED_PROJECT_IDS.map((id) =>
        PROJECTS.find((p) => p.id === id)
      ).filter(Boolean);
    }
    if (activeTab === "all") return PROJECTS;
    return PROJECTS.filter((p) => p.category === activeTab);
  }, [activeTab, featured]);

  const showThesis =
    featured || activeTab === "all" || activeTab === "research";

  const HeadingTag = featured ? "h2" : "h1";

  return (
    <section className="projects" id="projects">
      <div className="projects__heading">
        <HeadingTag>{featured ? "Featured Projects" : "All Projects"}</HeadingTag>
        <p>
          {featured
            ? "My thesis on conversational AI and a few university projects I'm proud of."
            : "Research on conversational AI, university software projects, and web apps I built along the way."}
        </p>
      </div>

      {!featured ? (
        <div
          className="projects__tabs"
          role="tablist"
          aria-label="Project tabs"
        >
          {TABS.map((t) => (
            <button
              key={t.key}
              className={`projects__tab ${
                activeTab === t.key ? "is-active" : ""
              }`}
              onClick={() => setActiveTab(t.key)}
              type="button"
              role="tab"
              aria-selected={activeTab === t.key}
            >
              {t.label}
            </button>
          ))}
        </div>
      ) : null}

      {showThesis ? <ThesisCard /> : null}

      {filtered.length > 0 ? (
        <div className="projects__grid">
          {filtered.map((p) => (
            <ProjectCard key={p.id} p={p} />
          ))}
        </div>
      ) : null}

      {featured ? (
        <div className="section-more">
          <Link className="more-btn" to="/projects">
            See all {PROJECTS.length + 1} projects →
          </Link>
        </div>
      ) : null}
    </section>
  );
}
