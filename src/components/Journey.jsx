import "./Journey.css";
import tisfPhoto from "../assets/journey/tisf-2019.jpg";
import defenseSide from "../assets/photos/defense-side.jpg";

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
    image: {
      src: defenseSide,
      alt: "Presenting the Bachelor thesis at the Chair of Human-AI Interaction",
    },
  },
  {
    period: "2019",
    title: "4th Award · Taiwan International Science Fair (TISF)",
    place: "National Taiwan Science Education Center (NTSEC) · representing ATAST, Tunisia",
    text: "With my teammate Yassine Ben Said, I presented “Turn-On: Free Food and Renewable Energy” in the Environmental Engineering category. The idea: a device turns the rotation of wheels (bicycles, motorbikes, cars) into stored electricity, and a smart distribution machine gives out free food or transport tickets in return for the energy produced. We built a working prototype, a SolidWorks 3D model and ran a user survey. The project won the Fourth Award.",
    tags: ["Environmental Engineering", "Prototyping", "Renewable Energy", "Teamwork"],
    image: {
      src: tisfPhoto,
      alt: "TISF 2019 award ceremony on stage in Taiwan",
    },
    links: [
      {
        href: "https://www.ntsec.edu.tw/science/detail.aspx?a=21&cat=15653&sid=15732",
        label: "Official project page (NTSEC)",
      },
      { href: "/certificates/tisf-2019-award.jpg", label: "View award certificate" },
      { href: "/certificates/tisf-2019-project.pdf", label: "Read project abstract" },
    ],
  },
  {
    period: "2016 – 2018",
    title: "Science & Technology Camps · ATAST",
    place: "Tunisian Association for the Future of Science and Technology",
    text: "Took part in the National Science and Technology Camps (STC 2017 and STC 2018) and the ATAST summer program 2018, working on hands-on science and technology projects. Through ATAST, our team went on to represent Tunisia at TISF 2019.",
    tags: ["STEM", "Science Camps", "Tunisia"],
  },
];

export default function Journey() {
  return (
    <section className="journey" id="journey">
      <div className="journey__heading">
        <h2>Education & Journey</h2>
        <p>From science camps in Tunisia to research on AI and human-robot interaction.</p>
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
              {s.image ? (
                <figure className="journey__photo">
                  <img src={s.image.src} alt={s.image.alt} loading="lazy" />
                </figure>
              ) : null}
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
                      {l.label} ↗
                    </a>
                  ))}
                </div>
              ) : null}
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
