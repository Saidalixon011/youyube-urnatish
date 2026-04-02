import React, { createContext, useState, useEffect } from "react";

export const ThemeContext = createContext();
const ThemeProvider = ({ children }) => {
  const [darkMode, setDarkMode] = useState(false);
  const [lang, setLang] = useState("uz");
  const [profileName, setProfileName] = useState("Ali");
  const [profileColor, setProfileColor] = useState("#3f51b5");

  // bodyga class qo‘yish: dark mode
  useEffect(() => {
    if (darkMode) document.body.classList.add("dark");
    else document.body.classList.remove("dark");
  }, [darkMode]);
  const updateProfileColor = (color) => setProfileColor(color);

  return (
    <ThemeContext.Provider
      value={{
        darkMode,
        setDarkMode,
        lang,
        setLang,
        profileName,
        setProfileName,
        profileColor,
        updateProfileColor,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
};
export default ThemeProvider;