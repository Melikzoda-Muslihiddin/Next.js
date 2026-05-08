/*
  ProductCard.tsx — Server Component.
  Карточка товара, используется на главной и в каталоге.
  Нет интерактивности → рендерится на сервере.
*/

import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/lib/mock-data";
import type { Dictionary, Locale } from "@/lib/i18n";

interface ProductCardProps {
  product: Product;
  dict: Dictionary;
  locale: Locale;
}

// Вспомогательная функция: возвращает локализованное имя товара
function getLocaleName(product: Product, locale: Locale): string {
  const map: Record<Locale, string> = {
    ru: product.nameRu,
    en: product.nameEn,
    tj: product.nameTj,
    uz: product.nameUz,
  };
  return map[locale];
}

// Возвращает локализованный лейбл типа (аренда / покупка / услуга)
function getTypeLabel(product: Product, dict: Dictionary): string {
  const labels = {
    rent: dict.product.type_rent,
    buy: dict.product.type_buy,
    service: dict.product.type_service,
  };
  return labels[product.type];
}

// Форматирует цену с единицей (сом/день, сом/час, и т.д.)
function formatPrice(product: Product, dict: Dictionary): string {
  const unitMap: Record<string, string> = {
    "сом/день": dict.catalog.per_day,
    "сом/час": dict.catalog.per_hour,
    "сом/чел": dict.catalog.per_person,
    "сом": "",
  };
  const unit = unitMap[product.priceUnit] ?? "";
  return `${product.price.toLocaleString()} сом${unit}`;
}

export function ProductCard({ product, dict, locale }: ProductCardProps) {
  const name = getLocaleName(product, locale);
  const typeLabel = getTypeLabel(product, dict);

  return (
    <Link
      href={`/${locale}/catalog/${product.id}`}
      className="group block bg-cream-card dark:bg-night-card border border-cream-border dark:border-night-border hover:border-gold dark:hover:border-gold transition-colors duration-300"
    >
      {/* Изображение */}
      <div className="relative aspect-[3/4] overflow-hidden">
        <Image
          src={product.images[0]}
          alt={name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />

        {/* Бейдж типа */}
        <div className="absolute top-3 left-3">
          <span className="
            inline-block px-2 py-1 text-xs tracking-wider uppercase font-medium
            bg-cream-card/90 dark:bg-night-card/90 backdrop-blur-sm
            text-ink dark:text-night-text border border-cream-border dark:border-night-border
          ">
            {typeLabel}
          </span>
        </div>

        {/* Рейтинг */}
        <div className="absolute top-3 right-3">
          <span className="
            inline-flex items-center gap-1 px-2 py-1 text-xs font-medium
            bg-ink/70 dark:bg-night/70 backdrop-blur-sm text-white
          ">
            ★ {product.rating}
          </span>
        </div>
      </div>

      {/* Контент */}
      <div className="p-4">
        {/* Категория */}
        <p className="text-xs tracking-widest uppercase text-ink-muted dark:text-night-subtle mb-1">
          {dict.categories[product.category]}
        </p>

        {/* Название */}
        <h3 className="font-serif text-lg font-light text-ink dark:text-night-text group-hover:text-gold transition-colors duration-200 leading-snug mb-3">
          {name}
        </h3>

        {/* Разделитель */}
        <div className="w-8 h-px bg-cream-border dark:bg-night-border group-hover:bg-gold transition-colors duration-300 mb-3" />

        {/* Цена + местоположение */}
        <div className="flex items-end justify-between">
          <div>
            <p className="text-xs text-ink-muted dark:text-night-subtle mb-0.5">{dict.catalog.from}</p>
            <p className="text-sm font-medium text-ink dark:text-night-text">
              {formatPrice(product, dict)}
            </p>
          </div>
          <p className="text-xs text-ink-muted dark:text-night-subtle">
            {product.location}
          </p>
        </div>
      </div>
    </Link>
  );
}
