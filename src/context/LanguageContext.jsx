import { createContext, useContext, useEffect, useState } from "react";

const LanguageContext = createContext();

export const LanguageProvider = ({ children }) => {
  const [currentLanguage, setCurrentLanguage] = useState(
    () => {
      try {
        return window.localStorage.getItem("language") === "en" ? "en" : "id";
      } catch {
        return "id";
      }
    }
  );

  const toggleLanguage = () => {
    const newLanguage = currentLanguage === "en" ? "id" : "en";
    setCurrentLanguage(newLanguage);
  };

  useEffect(() => {
    document.documentElement.lang = currentLanguage;
    try {
      window.localStorage.setItem("language", currentLanguage);
    } catch {
      // The selected language still works for this session when storage is unavailable.
    }
  }, [currentLanguage]);

  return (
    <LanguageContext.Provider
      value={{
        currentLanguage,
        toggleLanguage,
        isIndonesian: currentLanguage === "id",
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useLanguage = () => useContext(LanguageContext);
