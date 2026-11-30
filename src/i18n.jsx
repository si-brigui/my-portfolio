/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { UI } from "./data/ui";

const LANGS = ["en", "de"];
const STORAGE_KEY = "lang";

function initialLang() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (LANGS.includes(saved)) return saved;
  } catch {
    /* storage can be unavailable */
  }
  const nav = (navigator.language || "en").toLowerCase();
  return nav.startsWith("de") ? "de" : "en";
}

/** Picks the right language from a {en, de} value; plain values pass through. */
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
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      /* ignore */
    }
  }, [lang]);

  const value = useMemo(
    () => ({
      lang,
      setLang: (l) => LANGS.includes(l) && setLangState(l),
      /** UI string by key, with {name} placeholders. */
      t: (key, vars) => {
        let s = pick(UI[key], lang) ?? key;
        if (vars) {
          for (const [k, v] of Object.entries(vars)) s = s.replace(`{${k}}`, v);
        }
        return s;
      },
      /** Any {en, de} value from the data files. */
      p: (v) => pick(v, lang),
      /** "2026-11" -> "Nov 2026" / "11/2026" */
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
