/* eslint-disable react-refresh/only-export-components */
import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  useMemo,
} from "react";
import { theme } from "antd";

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const [isDarkMode, setIsDarkMode] = useState(() => {
    if (typeof window === "undefined") return false;
    const stored = localStorage.getItem("isDarkMode");
    if (stored !== null) return stored === "true";
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  });

  const toggleTheme = useCallback(() => {
    const newMode = !isDarkMode;
    localStorage.setItem("isDarkMode", newMode.toString());
    setIsDarkMode(newMode);
  }, [isDarkMode]);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const handleStorageChange = (e) => {
      if (e.key === "isDarkMode" && e.newValue !== null) {
        setIsDarkMode(e.newValue === "true");
      }
    };

    window.addEventListener("storage", handleStorageChange);
    return () => window.removeEventListener("storage", handleStorageChange);
  }, []);

  const algorithm = useMemo(
    () => (isDarkMode ? theme.darkAlgorithm : theme.defaultAlgorithm),
    [isDarkMode],
  );

  return (
    <ThemeContext.Provider value={{ isDarkMode, toggleTheme, algorithm }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) throw new Error("useTheme must be used within ThemeProvider");
  return context;
};
