import { useEffect } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Outlet,
  useLocation,
} from "react-router-dom";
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
function PageEffects({ title }) {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    document.title = title ? `${title} · ${NAME}` : `${NAME} · AI & Human-AI Interaction`;
  }, [title]);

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
      <Journey compact />
      <Projects featured />
      <Skills />
      <Certificates featured />
      <Contact />
    </>
  );
}

function Page({ title, children }) {
  return (
    <>
      <PageEffects title={title} />
      <div className="subpage">{children}</div>
    </>
  );
}

function NotFound() {
  return (
    <Page title="Not found">
      <section className="notfound">
        <h1>Page not found</h1>
        <p>This page doesn’t exist (anymore).</p>
        <a className="more-btn" href="/">
          Go to the home page →
        </a>
      </section>
    </Page>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route
            path="projects"
            element={
              <Page title="Projects">
                <Projects />
              </Page>
            }
          />
          <Route
            path="research"
            element={
              <Page title="Bachelor Thesis">
                <ResearchPage />
              </Page>
            }
          />
          <Route
            path="certificates"
            element={
              <Page title="Certificates">
                <Certificates />
              </Page>
            }
          />
          <Route
            path="about"
            element={
              <Page title="About">
                <Journey />
              </Page>
            }
          />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
