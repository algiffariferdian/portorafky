import { createContext, useContext, useEffect, useState } from "react";

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
    const [theme, setTheme] = useState(() => {
        try {
            return window.localStorage.getItem("theme") === "dark" ? "dark" : "light";
        } catch {
            return "light";
        }
    });

    useEffect(() => {
        const root = window.document.documentElement;
        root.classList.toggle("dark", theme === "dark");
        root.style.colorScheme = theme;
        try {
            window.localStorage.setItem("theme", theme);
        } catch {
            // The selected theme still works for this session when storage is unavailable.
        }
    }, [theme]);
    
    return (
        <ThemeContext.Provider
            value={{ isDarkMode: theme === "dark", setTheme }}
        >
            {children}  
        </ThemeContext.Provider>
    )
}

// eslint-disable-next-line react-refresh/only-export-components
export const useTheme = () => useContext (ThemeContext)
