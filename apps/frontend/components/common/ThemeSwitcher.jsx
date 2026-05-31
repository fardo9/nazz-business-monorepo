"use client";

import { useTheme } from "@/contexts/ThemeContext";

export default function ThemeSwitcher() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      type="button"
      className="theme-switcher"
      onClick={toggleTheme}
      aria-label={theme === "light" ? "Увімкнути темну тему" : "Увімкнути світлу тему"}
      title={theme === "light" ? "Темна тема" : "Світла тема"}
    >
      <span className="theme-switcher__track" aria-hidden="true">
        <span
          className={`theme-switcher__thumb ${theme === "light" ? "is-light" : "is-dark"}`}
        />
      </span>
      <span className="theme-switcher__label">
        {theme === "light" ? (
          <i className="fa-regular fa-sun" />
        ) : (
          <i className="fa-regular fa-moon" />
        )}
      </span>
    </button>
  );
}
