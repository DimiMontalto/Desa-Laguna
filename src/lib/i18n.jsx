import { createContext, useContext } from "react";
import { useNavigate, useRouterState } from "@tanstack/react-router";

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const location = useRouterState({ select: (state) => state.location });
  const navigate = useNavigate();
  const lang = location.search.lang === "fr" ? "fr" : "en";

  function setLang(next) {
    navigate({
      to: location.pathname,
      search: (previous) => ({ ...previous, lang: next === "fr" ? "fr" : undefined }),
      hash: location.hash,
      replace: true,
      resetScroll: false,
    });
  }

  return (
    <LanguageContext.Provider value={{ lang, setLang }}>{children}</LanguageContext.Provider>
  );
}

export function useLang() {
  const context = useContext(LanguageContext);
  const lang = context?.lang ?? "en";

  return {
    lang,
    setLang: context?.setLang ?? (() => {}),
    isEn: lang === "en",
    t: (fr, en) => (lang === "en" ? en : fr),
  };
}
