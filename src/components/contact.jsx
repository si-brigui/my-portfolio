import "./contact.css";
import { useState } from "react";
import { useLang } from "../i18n";

const EMAIL = "briguimed.radhi@gmail.com";

function encode(data) {
  return new URLSearchParams(data).toString();
}

export default function Contact() {
  const { t, cvUrl } = useLang();
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error

  const links = [
    { label: t("contact.email"), value: EMAIL, href: `mailto:${EMAIL}` },
    {
      label: "LinkedIn",
      value: "mohamed-radhi-brigui",
      href: "https://www.linkedin.com/in/mohamed-radhi-brigui-169588332",
    },
    { label: "GitHub", value: "si-brigui", href: "https://github.com/si-brigui" },
    { label: t("contact.cv"), value: t("contact.cvValue"), href: cvUrl, download: true },
  ];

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
        <h2>{t("contact.title")}</h2>
        <p>{t("contact.sub")}</p>
      </div>

      <div className="contact__layout">
        <ul className="contact__links">
          {links.map((l) => (
            <li key={l.label}>
              <a
                href={l.href}
                target={l.href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                download={l.download || undefined}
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

          <label className="sr-only" htmlFor="c-name">{t("contact.name")}</label>
          <input id="c-name" type="text" name="name" placeholder={t("contact.name")} required />
          <label className="sr-only" htmlFor="c-email">{t("contact.yourEmail")}</label>
          <input id="c-email" type="email" name="email" placeholder={t("contact.yourEmail")} required />
          <label className="sr-only" htmlFor="c-msg">{t("contact.message")}</label>
          <textarea
            id="c-msg"
            name="message"
            placeholder={t("contact.message")}
            rows="5"
            required
          ></textarea>

          <button type="submit" disabled={status === "sending"}>
            {status === "sending" ? t("contact.sending") : t("contact.send")}
          </button>

          {status === "sent" ? (
            <p className="contact__status is-ok" role="status">
              {t("contact.sent")}
            </p>
          ) : null}
          {status === "error" ? (
            <p className="contact__status is-error" role="alert">
              {t("contact.error", { email: EMAIL })}
            </p>
          ) : null}
        </form>
      </div>
    </section>
  );
}
