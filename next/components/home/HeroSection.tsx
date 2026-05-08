/*
  HeroSection.tsx — Server Component (нет "use client").
  Рендерится на сервере — HTML приходит готовым, LCP (Largest Contentful Paint) минимален.
*/

import Link from "next/link";
import type { Dictionary, Locale } from "@/lib/i18n";

interface HeroSectionProps {
  dict: Dictionary;
  locale: Locale;
}

export function HeroSection({ dict, locale }: HeroSectionProps) {
  return (
    <section className="relative overflow-hidden bg-cream dark:bg-night min-h-[90vh] flex items-center">

      {/* Декоративный фон: тонкая сетка + градиентный оверлей */}
      <div
        className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(0,0,0,1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0,0,0,1) 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
        }}
      />

      {/* Декоративные золотые кольца */}
      <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full border border-gold/10 dark:border-gold/15" />
      <div className="absolute -top-24 -right-24 w-80 h-80 rounded-full border border-gold/10 dark:border-gold/15" />
      <div className="absolute -bottom-20 -left-20 w-64 h-64 rounded-full border border-gold/10 dark:border-gold/15" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8 py-24 w-full">
        <div className="max-w-3xl">

          {/* Тэглайн */}
          <div className="flex items-center gap-3 mb-8">
            <div className="w-8 h-px bg-gold" />
            <span className="text-xs tracking-[0.3em] uppercase text-gold font-medium">
              {dict.hero.tagline}
            </span>
          </div>

          {/* Главный заголовок — serif шрифт, крупный */}
          <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl font-light leading-[1.1] text-ink dark:text-night-text mb-6">
            {dict.hero.title}
          </h1>

          {/* Горизонтальный разделитель с золотым акцентом */}
          <div className="flex items-center gap-4 mb-8">
            <div className="w-16 h-px bg-gold" />
            <div className="w-2 h-2 rounded-full bg-gold" />
            <div className="flex-1 h-px bg-cream-border dark:bg-night-border" />
          </div>

          {/* Подзаголовок */}
          <p className="text-lg text-ink-muted dark:text-night-subtle leading-relaxed mb-12 max-w-xl">
            {dict.hero.subtitle}
          </p>

          {/* CTA кнопки */}
          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              href={`/${locale}/catalog`}
              className="
                inline-flex items-center justify-center gap-2
                px-8 py-4 text-sm tracking-wider uppercase font-medium
                bg-gold text-white
                hover:bg-gold-hover
                transition-colors duration-300
              "
            >
              {dict.hero.cta_primary}
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>

            <a
              href="#categories"
              className="
                inline-flex items-center justify-center gap-2
                px-8 py-4 text-sm tracking-wider uppercase font-medium
                border border-cream-border dark:border-night-border
                text-ink dark:text-night-text
                hover:border-gold dark:hover:border-gold hover:text-gold
                transition-colors duration-300
              "
            >
              {dict.hero.cta_secondary}
            </a>
          </div>

          {/* Статистика */}
          <div className="mt-16 grid grid-cols-3 gap-8 max-w-sm">
            {[
              { value: "500+", label: "Клиентов" },
              { value: "9", label: "Категорий" },
              { value: "5★", label: "Рейтинг" },
            ].map(({ value, label }) => (
              <div key={label} className="text-center">
                <p className="font-serif text-2xl font-semibold text-ink dark:text-night-text">{value}</p>
                <p className="text-xs text-ink-muted dark:text-night-subtle mt-1 tracking-wider">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
