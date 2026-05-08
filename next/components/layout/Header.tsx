"use client";

/*
  Header.tsx — Клиентский компонент шапки.
  
  Почему "use client"?
  → Содержит ThemeSwitcher и LanguageSwitcher (оба клиентские),
    а также нужен usePathname для подсветки активной ссылки и
    useState для мобильного меню.
    
  Получает словарь (dict) и locale через props от Server Component [locale]/layout.tsx.
  Это правильный паттерн: Server → Client через props. НЕ наоборот.
*/

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ThemeSwitcher } from "@/components/ui/ThemeSwitcher";
import { LanguageSwitcher } from "@/components/ui/LanguageSwitcher";
import type { Dictionary, Locale } from "@/lib/i18n";

interface HeaderProps {
  dict: Dictionary;
  locale: Locale;
}

export function Header({ dict, locale }: HeaderProps) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { href: `/${locale}`, label: dict.nav.home },
    { href: `/${locale}/catalog`, label: dict.nav.catalog },
  ];

  function isActive(href: string) {
    // Точное совпадение для главной, startsWith для остальных страниц
    if (href === `/${locale}`) return pathname === `/${locale}`;
    return pathname.startsWith(href);
  }

  return (
    <header className="
      sticky top-0 z-50
      bg-cream-card/90 dark:bg-night-card/90
      backdrop-blur-md
      border-b border-cream-border dark:border-night-border
    ">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">

          {/* Логотип */}
          <Link href={`/${locale}`} className="flex items-center gap-2">
            <span className="font-serif text-xl font-semibold tracking-widest text-ink dark:text-night-text">
              MAROSIM
            </span>
            <span className="hidden sm:block w-px h-4 bg-cream-border dark:bg-night-border" />
            <span className="hidden sm:block text-xs text-ink-muted dark:text-night-subtle tracking-wider uppercase">
              {dict.hero.tagline}
            </span>
          </Link>

          {/* Навигация — десктоп */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`
                  text-sm tracking-wide transition-colors duration-200
                  ${isActive(link.href)
                    ? "text-gold font-medium"
                    : "text-ink-muted dark:text-night-subtle hover:text-ink dark:hover:text-night-text"
                  }
                `}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Правая часть: переключатели */}
          <div className="flex items-center gap-3">
            <ThemeSwitcher />
            <LanguageSwitcher currentLocale={locale} />

            {/* Бургер — мобильный */}
            <button
              className="md:hidden p-2 text-ink-muted dark:text-night-subtle"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label="Toggle menu"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                {menuOpen
                  ? <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  : <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                }
              </svg>
            </button>
          </div>
        </div>

        {/* Мобильное меню */}
        {menuOpen && (
          <nav className="md:hidden py-4 border-t border-cream-border dark:border-night-border">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className={`
                  block py-3 text-sm tracking-wide
                  ${isActive(link.href)
                    ? "text-gold font-medium"
                    : "text-ink-muted dark:text-night-subtle"
                  }
                `}
              >
                {link.label}
              </Link>
            ))}
          </nav>
        )}
      </div>
    </header>
  );
}
