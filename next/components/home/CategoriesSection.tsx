/*
  CategoriesSection.tsx — Server Component.
  Получает данные и рендерит категории полностью на сервере.
  Изображения — next/image с оптимизацией (WebP + lazy load).
*/

import Image from "next/image";
import Link from "next/link";
import { CATEGORIES } from "@/lib/mock-data";
import type { Dictionary, Locale } from "@/lib/i18n";

interface CategoriesSectionProps {
  dict: Dictionary;
  locale: Locale;
}

export function CategoriesSection({ dict, locale }: CategoriesSectionProps) {
  return (
    <section id="categories" className="py-24 bg-cream-muted dark:bg-night-muted">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        {/* Заголовок секции */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-8 h-px bg-gold" />
            <span className="text-xs tracking-[0.3em] uppercase text-gold font-medium">
              {dict.hero.tagline}
            </span>
            <div className="w-8 h-px bg-gold" />
          </div>
          <h2 className="font-serif text-4xl font-light text-ink dark:text-night-text mb-4">
            {dict.categories.title}
          </h2>
          <p className="text-ink-muted dark:text-night-subtle text-base max-w-md mx-auto">
            {dict.categories.subtitle}
          </p>
        </div>

        {/* Сетка категорий */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 lg:gap-6">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.id}
              href={`/${locale}/catalog?category=${cat.id}`}
              className="group relative overflow-hidden aspect-[4/3] bg-cream-card dark:bg-night-card"
            >
              {/* Изображение категории */}
              <Image
                src={cat.image}
                alt={dict.categories[cat.id]}
                fill
                sizes="(max-width: 768px) 50vw, 33vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />

              {/* Тёмный оверлей */}
              <div className="absolute inset-0 bg-ink/40 group-hover:bg-ink/50 transition-colors duration-300" />

              {/* Лейбл */}
              <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center">
                <span className="text-2xl mb-2">{cat.icon}</span>
                <span className="font-serif text-white text-lg font-light tracking-wide">
                  {dict.categories[cat.id]}
                </span>
                {/* Подчёркивание при hover */}
                <div className="w-0 group-hover:w-8 h-px bg-gold mt-2 transition-all duration-300" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
