/*
  app/[locale]/catalog/page.tsx — Страница каталога.

  Стратегия: SSG (Static Site Generation) с revalidate.
  Почему SSG?
  → Каталог товаров — стабильный контент. Нет смысла генерировать HTML
    при каждом запросе (SSR). SSG генерирует HTML один раз на билде,
    затем раздаёт статику с CDN — максимальная скорость.

  generateStaticParams → Next.js пре-рендерит страницы для всех 4 локалей.
*/

import type { Metadata } from "next";
import { getDictionary, isValidLocale, type Locale } from "@/lib/i18n";
import { getAllProducts, type Category } from "@/lib/mock-data";
import { ProductCard } from "@/components/catalog/ProductCard";
import { notFound } from "next/navigation";
import { locales } from "@/lib/i18n";

interface CatalogPageProps {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ category?: string }>;
}

/*
  generateStaticParams — говорит Next.js: "сгенерируй страницы для этих параметров".
  Результат: /ru/catalog, /en/catalog, /tj/catalog, /uz/catalog — все статические HTML.
*/
export async function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: CatalogPageProps): Promise<Metadata> {
  const { locale } = await params;
  const validLocale = isValidLocale(locale) ? locale : "ru";
  const dict = await getDictionary(validLocale);

  return {
    title: dict.catalog.title,
    description: dict.catalog.subtitle,
    openGraph: {
      title: `${dict.catalog.title} | Marosim`,
      description: dict.catalog.subtitle,
      type: "website",
    },
  };
}

export default async function CatalogPage({ params, searchParams }: CatalogPageProps) {
  const { locale } = await params;
  const { category } = await searchParams;

  if (!isValidLocale(locale)) notFound();

  const [dict, allProducts] = await Promise.all([
    getDictionary(locale as Locale),
    getAllProducts(),
  ]);

  // Фильтрация по категории (из query string)
  const filtered = category
    ? allProducts.filter((p) => p.category === category)
    : allProducts;

  // Список всех уникальных категорий для фильтра
  const categories = Array.from(new Set(allProducts.map((p) => p.category))) as Category[];

  return (
    <div className="min-h-screen bg-cream dark:bg-night">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">

        {/* Заголовок страницы */}
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-px bg-gold" />
            <span className="text-xs tracking-[0.3em] uppercase text-gold font-medium">
              Marosim
            </span>
          </div>
          <h1 className="font-serif text-5xl font-light text-ink dark:text-night-text mb-3">
            {dict.catalog.title}
          </h1>
          <p className="text-ink-muted dark:text-night-subtle">
            {filtered.length} {dict.catalog.title.toLowerCase()}
          </p>
        </div>

        {/* Фильтры по категории */}
        <div className="flex flex-wrap gap-2 mb-10">
          {/* Кнопка "Все" */}
          <a
            href={`/${locale}/catalog`}
            className={`
              px-4 py-2 text-xs tracking-wider uppercase border transition-colors duration-200
              ${!category
                ? "bg-gold text-white border-gold"
                : "border-cream-border dark:border-night-border text-ink-muted dark:text-night-subtle hover:border-gold hover:text-gold"
              }
            `}
          >
            {dict.catalog.all}
          </a>

          {/* Кнопки категорий */}
          {categories.map((cat) => (
            <a
              key={cat}
              href={`/${locale}/catalog?category=${cat}`}
              className={`
                px-4 py-2 text-xs tracking-wider uppercase border transition-colors duration-200
                ${category === cat
                  ? "bg-gold text-white border-gold"
                  : "border-cream-border dark:border-night-border text-ink-muted dark:text-night-subtle hover:border-gold hover:text-gold"
                }
              `}
            >
              {dict.categories[cat]}
            </a>
          ))}
        </div>

        {/* Разделитель */}
        <div className="h-px bg-cream-border dark:bg-night-border mb-10" />

        {/* Сетка товаров */}
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filtered.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                dict={dict}
                locale={locale as Locale}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-24">
            <p className="font-serif text-2xl text-ink-muted dark:text-night-subtle">
              Ничего не найдено
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
