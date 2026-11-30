import "./footer.css";
import { useLang } from "../i18n";

export default function Footer() {
  const { t } = useLang();
  return (
    <footer className="footer">
      <div className="footer__inner">
        <p className="footer__copy">
          © {new Date().getFullYear()} Mohamed Radhi Brigui · {t("footer.text")}
        </p>
      </div>
    </footer>
  );
}
