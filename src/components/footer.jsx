import "./footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <p className="footer__copy">
          © {new Date().getFullYear()} Mohamed Radhi Brigui · M.Sc. Computer
          Science student · AI &amp; Human-AI Interaction
        </p>
      </div>
    </footer>
  );
}
