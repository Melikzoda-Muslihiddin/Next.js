/*
  not-found.tsx — Страница 404 (Server Component).

  Рендерится когда вызывается notFound() из любого компонента в [locale] сегменте,
  или когда URL не совпадает ни с одним маршрутом.
*/

import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-6">
      <div className="text-center max-w-md">

        {/* Декоративный элемент */}
        <div className="flex items-center justify-center gap-3 mb-8">
          <div className="w-12 h-px bg-gold/40" />
          <div className="w-2 h-2 rounded-full border border-gold/40" />
          <div className="w-12 h-px bg-gold/40" />
        </div>

        {/* 404 */}
        <p className="font-serif text-7xl font-light text-cream-border dark:text-night-border mb-4">
          404
        </p>

        <h1 className="font-serif text-2xl font-light text-ink dark:text-night-text mb-4">
          Страница не найдена
        </h1>

        <p className="text-ink-muted dark:text-night-subtle text-sm leading-relaxed mb-8">
          Страница, которую вы ищете, не существует или была перемещена.
        </p>

        <Link
          href="/ru"
          className="
            inline-flex items-center gap-2 px-8 py-3 text-sm tracking-wider uppercase font-medium
            bg-gold text-white hover:bg-gold-hover
            transition-colors duration-300
          "
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M7 16l-4-4m0 0l4-4m-4 4h18" />
          </svg>
          Вернуться на главную
        </Link>
      </div>
    </div>
  );
}
