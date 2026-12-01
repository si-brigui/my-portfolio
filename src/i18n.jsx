import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { UI } from "./data/ui";

const LANGS = ["en", "de"];
const STORAGE_KEY = "lang";

function readSavedLang() {
  try {
    return localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

function saveLang(lang) {
  try {
    localStorage.setItem(STORAGE_KEY, lang);
    return true;
  } catch {
    return false;
  }
}

function initialLang() {
  const saved = readSavedLang();
  if (LANGS.includes(saved)) return saved;
  const nav = (navigator.language || "en").toLowerCase();
  return nav.startsWith("de") ? "de" : "en";
}

export function pick(value, lang) {
  if (value && typeof value === "object" && !Array.isArray(value) && "en" in value) {
    return value[lang] ?? value.en;
  }
  return value;
}

const LangContext = createContext(null);

export function LangProvider({ children }) {
  const [lang, setLangState] = useState(initialLang);

  useEffect(() => {
    document.documentElement.lang = lang;
    saveLang(lang);
  }, [lang]);

  const value = useMemo(
    () => ({
      lang,
      setLang: (l) => LANGS.includes(l) && setLangState(l),
      t: (key, vars) => {
        let s = pick(UI[key], lang) ?? key;
        if (vars) {
          for (const [k, v] of Object.entries(vars)) s = s.replace(`{${k}}`, v);
        }
        return s;
      },
      p: (v) => pick(v, lang),
      month: (ym) => {
        const [y, m] = ym.split("-").map(Number);
        if (lang === "de") return `${String(m).padStart(2, "0")}/${y}`;
        return new Date(y, m - 1).toLocaleString("en", { month: "short" }) + ` ${y}`;
      },
      cvUrl: `/cv/CV_Mohamed_Radhi_Brigui_${lang.toUpperCase()}.pdf`,
    }),
    [lang]
  );

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export function useLang() {
  return useContext(LangContext);
}
