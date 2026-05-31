"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

const STORAGE_KEY = "nazz-theme";

const ThemeContext = createContext(null);

function applyThemeToDom(theme) {
  const isLight = theme === "light";
  document.documentElement.setAttribute("data-theme", theme);
  document.documentElement.classList.toggle("tmp-white-version", isLight);

  const modalsWrapper = document.querySelector(".modals-wrapper");
  if (modalsWrapper) {
    modalsWrapper.classList.toggle("tmp-white-version", isLight);
  }
}

export function ThemeProvider({ children }) {
  const [theme, setThemeState] = useState("dark");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    const initial = stored === "light" ? "light" : "dark";
    setThemeState(initial);
    applyThemeToDom(initial);
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    applyThemeToDom(theme);
    localStorage.setItem(STORAGE_KEY, theme);
  }, [theme, ready]);

  const setTheme = useCallback((next) => {
    setThemeState(next === "light" ? "light" : "dark");
  }, []);

  const toggleTheme = useCallback(() => {
    setThemeState((prev) => (prev === "light" ? "dark" : "light"));
  }, []);

  const value = useMemo(
    () => ({
      theme,
      isLight: theme === "light",
      setTheme,
      toggleTheme,
    }),
    [theme, setTheme, toggleTheme],
  );

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error("useTheme must be used within ThemeProvider");
  }
  return ctx;
}
