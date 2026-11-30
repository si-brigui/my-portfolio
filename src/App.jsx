import { useEffect } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Outlet,
  Navigate,
  useLocation,
} from "react-router-dom";
import { LangProvider, useLang } from "./i18n";
import Navbar from "./components/Navbar";
import Footer from "./components/footer";
import Hero from "./components/Hero";
import Journey from "./components/Journey";
import Projects from "./components/projects";
import Skills from "./components/skills";
import Certificates from "./components/certificates";
import Contact from "./components/contact";
import ResearchPage from "./pages/ResearchPage";

const NAME = "Mohamed Radhi Brigui";

/* Scrolls to #hash targets (also across pages) or to the top on page change,
   and sets the browser tab title. */
function PageEffects({ titleKey }) {
  const { pathname, hash } = useLocation();
  const { t } = useLang();
  const title = titleKey ? t(titleKey) : "";

  useEffect(() => {
    document.title = titleKey ? `${title} · ${NAME}` : `${NAME} · ${t("title.home")}`;
  }, [title, titleKey, t]);

  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1));
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
        return;
      }
    }
    window.scrollTo({ top: 0 });
  }, [pathname, hash]);

  return null;
}

function Layout() {
  return (
    <div className="page">
      <Navbar />
      <main>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

function Home() {
  return (
    <>
      <PageEffects />
      <Hero />
      <Journey />
      <Projects featured />
      <Skills />
      <Certificates featured />
      <Contact />
    </>
  );
}

function Page({ titleKey, children }) {
  return (
    <>
      <PageEffects titleKey={titleKey} />
      <div className="subpage">{children}</div>
    </>
  );
}

function NotFound() {
  const { t } = useLang();
  return (
    <Page titleKey="title.notFound">
      <section className="notfound">
        <h1>{t("nf.title")}</h1>
        <p>{t("nf.text")}</p>
        <a className="more-btn" href="/">
          {t("nf.home")}
        </a>
      </section>
    </Page>
  );
}

export default function App() {
  return (
    <LangProvider>
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route
            path="projects"
            element={
              <Page titleKey="title.projects">
                <Projects />
              </Page>
            }
          />
          <Route
            path="research"
            element={
              <Page titleKey="title.research">
                <ResearchPage />
              </Page>
            }
          />
          <Route
            path="certificates"
            element={
              <Page titleKey="title.certificates">
                <Certificates />
              </Page>
            }
          />
          <Route path="about" element={<Navigate to="/#journey" replace />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
    </LangProvider>
  );
}
