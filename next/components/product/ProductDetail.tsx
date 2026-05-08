"use client";

/*
  ProductDetail.tsx — Клиентский компонент детальной страницы товара.

  Почему "use client"?
  → Управляет состоянием галереи (открыт/закрыт модал, текущее фото).
    Серверная часть (получение данных) вынесена в page.tsx.

  Паттерн: Server fetches data → passes to Client for interactivity.
  GalleryModal загружается через next/dynamic (lazy):
  → JS модала не включается в initial bundle страницы.
  → Загружается только когда пользователь кликает "Галерея".
*/

import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { Product } from "@/lib/mock-data";
import type { Dictionary, Locale } from "@/lib/i18n";

/*
  next/dynamic с ssr: false:
  → ssr: false означает "не рендерить этот компонент на сервере".
    Это разумно для модальных окон — они никогда не нужны в первом HTML.
  → loading: () => null — пока JS грузится, ничего не показываем.
    Можно заменить на спиннер если нужно.
*/
const GalleryModal = dynamic(() => import("./GalleryModal"), {
  ssr: false,
  loading: () => null,
});

interface ProductDetailProps {
  product: Product;
  dict: Dictionary;
  locale: Locale;
}

function getLocaleName(product: Product, locale: Locale): string {
  const map: Record<Locale, string> = {
    ru: product.nameRu,
    en: product.nameEn,
    tj: product.nameTj,
    uz: product.nameUz,
  };
  return map[locale];
}

function getDescription(product: Product, locale: Locale): string {
  return locale === "en" ? product.descriptionEn : product.descriptionRu;
}

export function ProductDetail({ product, dict, locale }: ProductDetailProps) {
  const [modalOpen, setModalOpen] = useState(false);
  const [activeImg, setActiveImg] = useState(0);

  const name = getLocaleName(product, locale);
  const description = getDescription(product, locale);

  const typeLabel = {
    rent: dict.product.type_rent,
    buy: dict.product.type_buy,
    service: dict.product.type_service,
  }[product.type];

  return (
    <div className="min-h-screen bg-cream dark:bg-night">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12">

        {/* Хлебные крошки */}
        <nav className="flex items-center gap-2 text-sm text-ink-muted dark:text-night-subtle mb-10">
          <Link href={`/${locale}`} className="hover:text-gold transition-colors">
            {dict.nav.home}
          </Link>
          <span>/</span>
          <Link href={`/${locale}/catalog`} className="hover:text-gold transition-colors">
            {dict.nav.catalog}
          </Link>
          <span>/</span>
          <span className="text-ink dark:text-night-text truncate max-w-[200px]">{name}</span>
        </nav>

        {/* Основная сетка */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 xl:gap-20">

          {/* ── Левая колонка: Галерея ── */}
          <div>
            {/* Главное фото */}
            <div
              className="relative aspect-[3/4] overflow-hidden cursor-pointer group"
              onClick={() => { setActiveImg(0); setModalOpen(true); }}
            >
              <Image
                src={product.images[activeImg]}
                alt={name}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-500 group-hover:scale-103"
              />
              {/* Кнопка открытия галереи */}
              <div className="
                absolute bottom-4 right-4
                flex items-center gap-2 px-3 py-2 text-xs tracking-wider uppercase
                bg-cream-card/90 dark:bg-night-card/90 backdrop-blur-sm
                text-ink dark:text-night-text
                opacity-0 group-hover:opacity-100 transition-opacity duration-300
              ">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
                </svg>
                {dict.product.gallery}
              </div>
            </div>

            {/* Thumbnails */}
            {product.images.length > 1 && (
              <div className="flex gap-2 mt-3">
                {product.images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImg(i)}
                    className={`
                      relative flex-1 aspect-square overflow-hidden transition-opacity duration-200
                      ${i === activeImg ? "opacity-100 ring-1 ring-gold" : "opacity-60 hover:opacity-90"}
                    `}
                  >
                    <Image src={img} alt="" fill className="object-cover" sizes="120px" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* ── Правая колонка: Информация ── */}
          <div className="flex flex-col">
            {/* Бейдж типа + категория */}
            <div className="flex items-center gap-3 mb-4">
              <span className="px-2 py-1 text-xs tracking-wider uppercase border border-gold text-gold">
                {typeLabel}
              </span>
              <span className="text-xs text-ink-muted dark:text-night-subtle tracking-wider uppercase">
                {dict.categories[product.category]}
              </span>
            </div>

            {/* Название */}
            <h1 className="font-serif text-4xl xl:text-5xl font-light text-ink dark:text-night-text mb-4 leading-tight">
              {name}
            </h1>

            {/* Рейтинг */}
            <div className="flex items-center gap-3 mb-6">
              <div className="flex">
                {Array.from({ length: 5 }).map((_, i) => (
                  <svg
                    key={i}
                    className={`w-4 h-4 ${i < Math.floor(product.rating) ? "text-gold" : "text-cream-border dark:text-night-border"}`}
                    fill="currentColor" viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <span className="text-sm text-ink dark:text-night-text font-medium">{product.rating}</span>
              <span className="text-sm text-ink-muted dark:text-night-subtle">
                ({product.reviewCount} {dict.product.reviews})
              </span>
            </div>

            {/* Разделитель */}
            <div className="h-px bg-cream-border dark:bg-night-border mb-6" />

            {/* Цена */}
            <div className="mb-6">
              <p className="text-xs text-ink-muted dark:text-night-subtle tracking-wider uppercase mb-1">
                {dict.catalog.from}
              </p>
              <p className="font-serif text-3xl text-ink dark:text-night-text">
                {product.price.toLocaleString()} <span className="text-xl text-ink-muted dark:text-night-subtle">сом</span>
                {product.priceUnit !== "сом" && (
                  <span className="text-lg text-ink-muted dark:text-night-subtle"> / {product.priceUnit.replace("сом/", "")}</span>
                )}
              </p>
            </div>

            {/* Описание */}
            <p className="text-ink-muted dark:text-night-subtle leading-relaxed mb-8">
              {description}
            </p>

            {/* Что включено */}
            {product.includes && (
              <div className="mb-8">
                <p className="text-xs font-semibold tracking-[0.2em] uppercase text-ink dark:text-night-text mb-3">
                  {dict.product.includes}
                </p>
                <ul className="space-y-2">
                  {product.includes.map((item) => (
                    <li key={item} className="flex items-center gap-2 text-sm text-ink-muted dark:text-night-subtle">
                      <div className="w-1.5 h-1.5 rounded-full bg-gold flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Местоположение */}
            <div className="flex items-center gap-2 mb-8 text-sm text-ink-muted dark:text-night-subtle">
              <svg className="w-4 h-4 text-gold" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <span>{dict.product.location}: {product.location}</span>
            </div>

            {/* CTA кнопки */}
            <div className="flex gap-3 mt-auto">
              <button className="
                flex-1 py-4 text-sm tracking-wider uppercase font-medium
                bg-gold text-white hover:bg-gold-hover transition-colors duration-300
              ">
                {dict.product.book}
              </button>
              <button
                onClick={() => setModalOpen(true)}
                className="
                  px-6 py-4 text-sm tracking-wider uppercase font-medium
                  border border-cream-border dark:border-night-border
                  text-ink dark:text-night-text
                  hover:border-gold hover:text-gold transition-colors duration-300
                "
              >
                {dict.product.gallery}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/*
        GalleryModal рендерится только когда modalOpen === true.
        А благодаря dynamic() его JS-бандл загружается только при первом открытии.
        Это code splitting в действии.
      */}
      {modalOpen && (
        <GalleryModal
          images={product.images}
          productName={name}
          initialIndex={activeImg}
          onClose={() => setModalOpen(false)}
        />
      )}
    </div>
  );
}
