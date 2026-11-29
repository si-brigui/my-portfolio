import "./contact.css";
import { useState } from "react";

const EMAIL = "briguimed.radhi@gmail.com";

const LINKS = [
  { label: "Email", value: EMAIL, href: `mailto:${EMAIL}` },
  {
    label: "LinkedIn",
    value: "mohamed-radhi-brigui",
    href: "https://www.linkedin.com/in/mohamed-radhi-brigui-169588332",
  },
  {
    label: "GitHub",
    value: "si-brigui",
    href: "https://github.com/si-brigui",
  },
];

function encode(data) {
  return new URLSearchParams(data).toString();
}

export default function Contact() {
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error

  async function handleSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    setStatus("sending");
    try {
      // Netlify Forms: the static copy of this form lives in index.html
      const res = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: encode({ "form-name": "contact", ...data }),
      });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  return (
    <section className="contact" id="contact">
      <div className="contact__heading">
        <h2>Let’s Connect</h2>
        <p>
          Open to research assistant (HiWi) roles, working student positions and
          collaborations in AI and human-AI interaction.
        </p>
      </div>

      <div className="contact__layout">
        <ul className="contact__links">
          {LINKS.map((l) => (
            <li key={l.label}>
              <a
                href={l.href}
                target={l.href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
              >
                <span className="contact__label">{l.label}</span>
                <span className="contact__value">{l.value}</span>
              </a>
            </li>
          ))}
        </ul>

        <form
          className="contact__form"
          name="contact"
          method="POST"
          data-netlify="true"
          netlify-honeypot="bot-field"
          onSubmit={handleSubmit}
        >
          <input type="hidden" name="form-name" value="contact" />
          <p hidden>
            <label>
              Don’t fill this out: <input name="bot-field" />
            </label>
          </p>

          <input type="text" name="name" placeholder="Your Name" required />
          <input type="email" name="email" placeholder="Your Email" required />
          <textarea
            name="message"
            placeholder="Your Message"
            rows="5"
            required
          ></textarea>

          <button type="submit" disabled={status === "sending"}>
            {status === "sending" ? "Sending…" : "Send Message"}
          </button>

          {status === "sent" ? (
            <p className="contact__status is-ok" role="status">
              Thanks! Your message was sent.
            </p>
          ) : null}
          {status === "error" ? (
            <p className="contact__status is-error" role="alert">
              Something went wrong. Please email me directly at {EMAIL}.
            </p>
          ) : null}
        </form>
      </div>
    </section>
  );
}
