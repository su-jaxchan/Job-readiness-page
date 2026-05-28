import React, { createContext, useContext, useState, useEffect } from "react";

const LanguageContext = createContext({ lang: "en", t: (k) => k });

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState("en");

  useEffect(() => {
    const browserLang = navigator.language || navigator.languages?.[0] || "en";
    if (browserLang.startsWith("th")) setLang("th");
    else setLang("en");
  }, []);

  return (
    <LanguageContext.Provider value={{ lang, setLang }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLang() {
  return useContext(LanguageContext);
}