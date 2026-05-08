/*
  app/[locale]/page.tsx — Главная страница.

  Стратегия рендеринга: SSR (Server-Side Rendering).
  Почему SSR а не SSG?
  → Главная страница может содержать персонализированный контент (акции, рекомендации).
    Даже с mock-данными мы демонстрируем правильный паттерн.
    SSR = каждый запрос генерирует свежий HTML на сервере.

  Это Server Component → может быть async, может await данные напрямую.
*/

import type { Metadata } from "next";
import { getDictionary, isValidLocale, type Locale } from "@/lib/i18n";
import { getFeaturedProducts } from "@/lib/mock-data";
import { HeroSection } from "@/components/home/HeroSection";
import { CategoriesSection } from "@/components/home/CategoriesSection";
import { ProductCard } from "@/components/catalog/ProductCard";
import { notFound } from "next/navigation";

interface HomePageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: HomePageProps): Promise<Metadata> {
  const { locale } = await params;
  const validLocale = isValidLocale(locale) ? locale : "ru";
  const dict = await getDictionary(validLocale);

  return {
    title: `Marosim — ${dict.hero.title}`,
    description: dict.hero.subtitle,
    openGraph: {
      title: `Marosim — ${dict.hero.title}`,
      description: dict.hero.subtitle,
      type: "website",
      images: [
        {
          url: "https://images.unsplash.com/photo-1519741497674-611481863552?w=1200&q=80",
          width: 1200,
          height: 630,
          alt: "Marosim Wedding Marketplace",
        },
      ],
    },
  };
}

export default async function HomePage({ params }: HomePageProps) {
  const { locale } = await params;

  if (!isValidLocale(locale)) notFound();

  /*
    Параллельная загрузка данных через Promise.all.
    Оба запроса выполняются одновременно, не последовательно.
    Это сокращает время ожидания вдвое (если бы запросы были реальными).
  */
  const [dict, featured] = await Promise.all([
    getDictionary(locale as Locale),
    getFeaturedProducts(),
  ]);

  return (
    <>
      <HeroSection dict={dict} locale={locale as Locale} />
      <CategoriesSection dict={dict} locale={locale as Locale} />

      {/* Секция "Избранное" */}
      <section className="py-24 bg-cream dark:bg-night">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">

          <div className="flex items-end justify-between mb-12">
            <div>
              <div className="flex items-center gap-3 mb-3">
                <div className="w-8 h-px bg-gold" />
                <span className="text-xs tracking-[0.3em] uppercase text-gold font-medium">
                  Featured
                </span>
              </div>
              <h2 className="font-serif text-4xl font-light text-ink dark:text-night-text">
                {dict.catalog.title}
              </h2>
            </div>
            <a
              href={`/${locale}/catalog`}
              className="hidden md:inline-flex items-center gap-2 text-sm text-ink-muted dark:text-night-subtle hover:text-gold transition-colors"
            >
              {dict.catalog.view}
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
          </div>

          {/* Сетка featured товаров */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {featured.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                dict={dict}
                locale={locale as Locale}
              />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
