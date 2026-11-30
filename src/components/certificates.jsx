import "./certificates.css";
import { useState } from "react";
import { Link } from "react-router-dom";
import { CERT_FILTERS, CERTIFICATES } from "../data/certificates";
import { useLang } from "../i18n";

function CertCard({ c }) {
  const { t, month } = useLang();
  return (
    <article className={`cert-card ${c.featured ? "is-featured" : ""}`}>
      <div className="cert-card__top">
        <span className="cert-card__issuer">{c.issuer}</span>
        {c.featured ? <span className="cert-card__new">{t("certs.new")}</span> : null}
      </div>

      <h3>{c.title}</h3>

      <div className="cert-card__chips">
        {c.skills.map((skill) => (
          <span key={skill} className="chip">
            {skill}
          </span>
        ))}
      </div>

      <div className="cert-card__footer">
        <span className="cert-card__date">{month(c.month)}</span>
        <a
          className="cert-card__link"
          href={c.link}
          target="_blank"
          rel="noreferrer"
        >
          {t("certs.verify")}
        </a>
      </div>
    </article>
  );
}

/**
 * featured = the newest AI certificates for the home page.
 * Otherwise every certificate with topic filters.
 */
export default function Certificates({ featured = false }) {
  const { t, p } = useLang();
  const [filter, setFilter] = useState("all");

  const visible = featured
    ? CERTIFICATES.filter((c) => c.featured)
    : filter === "all"
    ? CERTIFICATES
    : CERTIFICATES.filter((c) => c.topic === filter);

  const HeadingTag = featured ? "h2" : "h1";

  return (
    <section className="certificates" id="certificates">
      <div className="certificates__heading">
        <HeadingTag>
          {featured ? t("certs.featuredTitle") : t("certs.allTitle")}
        </HeadingTag>
        <p>{featured ? t("certs.featuredSub") : t("certs.allSub")}</p>
      </div>

      {!featured ? (
        <div className="certificates__filters">
          {CERT_FILTERS.map((f) => (
            <button
              key={f.key}
              className={filter === f.key ? "active" : ""}
              onClick={() => setFilter(f.key)}
              type="button"
            >
              {p(f.label)}
            </button>
          ))}
        </div>
      ) : null}

      <div className="certificates__grid">
        {visible.map((c) => (
          <CertCard key={c.id} c={c} />
        ))}
      </div>

      {featured ? (
        <div className="section-more">
          <Link className="more-btn" to="/certificates">
            {t("certs.seeAll", { n: CERTIFICATES.length })}
          </Link>
        </div>
      ) : null}
    </section>
  );
}
