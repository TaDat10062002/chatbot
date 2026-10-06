"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

export type Theme = "light" | "dark";

interface ThemeContextValue {
  theme: Theme;
  setTheme: (theme: Theme) => void;
}

const THEME_COOKIE_NAME = "chatbot-theme";
const LEGACY_THEME_STORAGE_KEY = "chatbot-theme";
const ThemeContext = createContext<ThemeContextValue | null>(null);

function saveTheme(theme: Theme): void {
  document.cookie = `${THEME_COOKIE_NAME}=${theme}; Path=/; Max-Age=31536000; SameSite=Lax`;
}

export default function ThemeProvider({
  children,
  initialTheme,
  hasSavedTheme,
}: {
  children: ReactNode;
  initialTheme: Theme;
  hasSavedTheme: boolean;
}): ReactNode {
  const [theme, setTheme] = useState<Theme>(initialTheme);

  useEffect(() => {
    if (hasSavedTheme) {
      return;
    }

    const legacyTheme = window.localStorage.getItem(LEGACY_THEME_STORAGE_KEY);
    window.localStorage.removeItem(LEGACY_THEME_STORAGE_KEY);

    if (legacyTheme !== "light" && legacyTheme !== "dark") {
      return;
    }

    const frame = window.requestAnimationFrame(() => {
      setTheme(legacyTheme);
    });

    return () => window.cancelAnimationFrame(frame);
  }, [hasSavedTheme]);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    document.documentElement.style.colorScheme = theme;
    saveTheme(theme);
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme(): ThemeContextValue {
  const themeContext = useContext(ThemeContext);

  if (themeContext === null) {
    throw new Error("useTheme must be used within ThemeProvider");
  }

  return themeContext;
}
