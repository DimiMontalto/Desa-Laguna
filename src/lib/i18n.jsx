import { createContext, useContext, useEffect, useState } from "react";

const STORAGE_KEY = "desa-laguna-lang";
const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState("fr");

  useEffect(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === "fr" || stored === "en") setLang(stored);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    window.localStorage.setItem(STORAGE_KEY, lang);
  }, [lang]);

  return (
    <LanguageContext.Provider value={{ lang, setLang }}>{children}</LanguageContext.Provider>
  );
}

export function useLang() {
  const context = useContext(LanguageContext);
  const lang = context?.lang ?? "fr";
  const setLang = context?.setLang ?? (() => {});

  return {
    lang,
    setLang,
    isEn: lang === "en",
    // t("texte français", "english text")
    t: (fr, en) => (lang === "en" ? en : fr),
  };
}