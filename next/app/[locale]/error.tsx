"use client";

/*
  error.tsx — Клиентский обработчик ошибок (Error Boundary).

  Обязателен "use client" — Next.js требует это для error.tsx.
  
  Почему Error Boundary на уровне [locale]?
  → Перехватывает ошибки из всех дочерних Server И Client компонентов
    в пределах [locale] сегмента. Пользователь видит дружелюбный экран
    вместо белой страницы, может нажать "Попробовать снова" без перезагрузки.

  Props:
  - error: Error объект с сообщением и стеком
  - reset: функция от Next.js для повторного рендеринга без перезагрузки страницы
*/

import { useEffect } from "react";

interface ErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function ErrorPage({ error, reset }: ErrorProps) {
  useEffect(() => {
    // В реальном проекте здесь: Sentry.captureException(error) или аналог
    console.error("[Marosim Error]:", error);
  }, [error]);

  return (
    <div className="min-h-[70vh] flex items-center justify-center px-6">
      <div className="text-center max-w-md">

        {/* Декоративный элемент */}
        <div className="flex items-center justify-center gap-3 mb-8">
          <div className="w-12 h-px bg-gold/40" />
          <div className="w-2 h-2 rounded-full border border-gold/40" />
          <div className="w-12 h-px bg-gold/40" />
        </div>

        {/* Код ошибки */}
        <p className="font-serif text-7xl font-light text-cream-border dark:text-night-border mb-4">
          500
        </p>

        <h1 className="font-serif text-2xl font-light text-ink dark:text-night-text mb-4">
          Что-то пошло не так
        </h1>

        <p className="text-ink-muted dark:text-night-subtle text-sm leading-relaxed mb-8">
          Произошла непредвиденная ошибка. Попробуйте обновить страницу.
          {error.digest && (
            <span className="block mt-2 text-xs font-mono text-ink-muted/60 dark:text-night-subtle/60">
              ID: {error.digest}
            </span>
          )}
        </p>

        <button
          onClick={reset}
          className="
            inline-flex items-center gap-2 px-8 py-3 text-sm tracking-wider uppercase font-medium
            border border-gold text-gold
            hover:bg-gold hover:text-white
            transition-colors duration-300
          "
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
          Попробовать снова
        </button>
      </div>
    </div>
  );
}
