"use client";

/*
  ThemeProvider.tsx — Клиентский провайдер темы.

  Почему "use client"?
  → Нам нужны useState (хранить тему), useEffect (читать localStorage, управлять DOM).
    Эти хуки недоступны в Server Components.

  Паттерн Context + Provider: создаём React Context с темой и функцией переключения,
  оборачиваем им всё приложение → любой дочерний компонент может подписаться.
*/

import { createContext, useContext, useEffect, useState } from "react";

type Theme = "light" | "dark";

interface ThemeContextValue {
  theme: Theme;
  toggleTheme: () => void;
}

/*
  createContext с undefined как начальным значением — стандартная практика.
  Это помогает поймать ошибку если useTheme() вызван вне ThemeProvider.
*/
const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

const STORAGE_KEY = "marosim-theme";

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  /*
    useState без начального значения (undefined) — намеренно.
    Мы НЕ хотим устанавливать тему до чтения localStorage,
    иначе будет несоответствие серверного и клиентского рендера (hydration mismatch).
    Тема определяется только в useEffect (на клиенте).
  */
  const [theme, setTheme] = useState<Theme>("light");

  useEffect(() => {
    /*
      useEffect выполняется только на клиенте (в браузере), после гидратации.
      Здесь безопасно читать localStorage.
      
      Логика определения темы (приоритет):
      1. Сохранённое значение в localStorage
      2. Системные настройки пользователя (prefers-color-scheme)
      3. Дефолт: "light"
    */
    const saved = localStorage.getItem(STORAGE_KEY) as Theme | null;
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const initial: Theme = saved ?? (prefersDark ? "dark" : "light");

    setTheme(initial);
    applyTheme(initial);
  }, []);

  function applyTheme(t: Theme) {
    /*
      Управляем классом .dark на <html> элементе напрямую через DOM.
      Это работает в паре с @custom-variant dark в globals.css:
      все dark:xxx классы Tailwind активируются когда <html> имеет класс "dark".
    */
    const root = document.documentElement;
    if (t === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }

  function toggleTheme() {
    setTheme((prev) => {
      const next: Theme = prev === "light" ? "dark" : "light";
      localStorage.setItem(STORAGE_KEY, next); // Сохраняем выбор пользователя
      applyTheme(next);
      return next;
    });
  }

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

/*
  Кастомный хук — удобный способ потреблять контекст.
  Бросает Error если вызван вне Provider — помогает в отладке.
*/
export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used within ThemeProvider");
  return ctx;
}
