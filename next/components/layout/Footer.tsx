/*
  Footer.tsx — Server Component (нет "use client").
  Не требует интерактивности → рендерится на сервере, HTML отправляется клиенту.
  Это ускоряет первичную загрузку страницы.
*/

import Link from "next/link";
import type { Dictionary, Locale } from "@/lib/i18n";

interface FooterProps {
  dict: Dictionary;
  locale: Locale;
}

export function Footer({ dict, locale }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="
      mt-24 border-t border-cream-border dark:border-night-border
      bg-cream-card dark:bg-night-card
    ">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">

          {/* Бренд */}
          <div>
            <p className="font-serif text-2xl font-semibold tracking-widest text-ink dark:text-night-text mb-3">
              MAROSIM
            </p>
            <p className="text-sm text-ink-muted dark:text-night-subtle leading-relaxed">
              {dict.footer.tagline}
            </p>
          </div>

          {/* Навигация */}
          <div>
            <p className="text-xs font-semibold tracking-widest uppercase text-ink-muted dark:text-night-subtle mb-4">
              {dict.nav.catalog}
            </p>
            <ul className="space-y-2">
              {(["dresses", "photographers", "decor", "florists"] as const).map((cat) => (
                <li key={cat}>
                  <Link
                    href={`/${locale}/catalog?category=${cat}`}
                    className="text-sm text-ink-muted dark:text-night-subtle hover:text-gold transition-colors"
                  >
                    {dict.categories[cat]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Декоративный акцент */}
          <div className="flex flex-col justify-between">
            <div className="w-12 h-px bg-gold mb-4" />
            <p className="text-xs text-ink-muted dark:text-night-subtle tracking-widest uppercase">
              {dict.footer.brand} © {year}
            </p>
            <p className="text-xs text-ink-muted dark:text-night-subtle mt-1">
              {dict.footer.rights}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
