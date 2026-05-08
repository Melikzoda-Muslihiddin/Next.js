"use client";

/*
  LanguageSwitcher.tsx — Клиентский компонент переключения языка.

  Почему "use client"?
  → Нам нужен useState для управления открытым/закрытым дропдауном,
    а также useRouter/usePathname для навигации.

  Механизм переключения языка:
  1. Получаем текущий pathname через usePathname() → "/ru/catalog/some-id"
  2. Разбиваем pathname: первый сегмент = текущая локаль, остальное = путь
  3. Формируем новый URL: "/" + newLocale + "/" + restOfPath
  4. Навигируемся через router.push() → middleware не вмешивается (URL уже с локалью)
*/

import { useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { locales, type Locale } from "@/lib/i18n";

const LOCALE_LABELS: Record<Locale, string> = {
  ru: "Рус",
  en: "Eng",
  tj: "Тоҷ",
  uz: "O'zb",
};

const LOCALE_FLAGS: Record<Locale, string> = {
  ru: "🇷🇺",
  en: "🇬🇧",
  tj: "🇹🇯",
  uz: "🇺🇿",
};

interface LanguageSwitcherProps {
  currentLocale: Locale;
}

export function LanguageSwitcher({ currentLocale }: LanguageSwitcherProps) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  function switchLocale(newLocale: Locale) {
    /*
      pathname = "/ru/catalog/dress-illusion"
      segments = ["", "ru", "catalog", "dress-illusion"]
      segments.slice(2) = ["catalog", "dress-illusion"]
      newPath = "/en/catalog/dress-illusion"

      Это сохраняет текущий путь при переключении языка —
      пользователь остаётся на той же странице, только язык меняется.
    */
    const segments = pathname.split("/");
    const rest = segments.slice(2).join("/");
    const newPath = `/${newLocale}${rest ? `/${rest}` : ""}`;

    router.push(newPath);
    setOpen(false);
  }

  return (
    <div className="relative">
      <button
        onClick={() => setOpen((v) => !v)}
        className="
          flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm
          border border-cream-border dark:border-night-border
          text-ink dark:text-night-text
          hover:border-gold dark:hover:border-gold
          transition-colors duration-200
        "
      >
        <span>{LOCALE_FLAGS[currentLocale]}</span>
        <span className="font-medium">{LOCALE_LABELS[currentLocale]}</span>
        <svg className={`w-3 h-3 transition-transform ${open ? "rotate-180" : ""}`} viewBox="0 0 12 12" fill="currentColor">
          <path d="M6 8L1 3h10L6 8z" />
        </svg>
      </button>

      {open && (
        <>
          {/* Overlay для закрытия дропдауна при клике вне него */}
          <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} />
          <div className="
            absolute right-0 top-full mt-2 z-50
            min-w-[120px] py-1 rounded-lg
            bg-cream-card dark:bg-night-card
            border border-cream-border dark:border-night-border
            shadow-lg
          ">
            {locales.map((locale) => (
              <button
                key={locale}
                onClick={() => switchLocale(locale)}
                className={`
                  w-full flex items-center gap-2 px-3 py-2 text-sm
                  hover:bg-cream-muted dark:hover:bg-night-muted
                  transition-colors text-left
                  ${locale === currentLocale
                    ? "text-gold font-medium"
                    : "text-ink dark:text-night-text"
                  }
                `}
              >
                <span>{LOCALE_FLAGS[locale]}</span>
                <span>{LOCALE_LABELS[locale]}</span>
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
