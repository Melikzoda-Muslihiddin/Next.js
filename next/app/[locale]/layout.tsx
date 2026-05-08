/*
  app/[locale]/layout.tsx — Главный layout для всех локализованных страниц.

  Это Server Component (нет "use client").

  Почему [locale] — динамический сегмент?
  → Весь контент сайта находится под /{locale}/...
    middleware.ts гарантирует что пользователь всегда попадает в этот сегмент.
    Next.js передаёт { locale } в params.

  Структура рендеринга:
  Root layout (app/layout.tsx) → [locale]/layout.tsx → page.tsx
  ↑ только <html><body>         ↑ ThemeProvider + Header + Footer
*/

import type { Metadata } from "next";
import { ThemeProvider } from "@/components/ui/ThemeProvider";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { getDictionary, isValidLocale, type Locale } from "@/lib/i18n";
import { notFound } from "next/navigation";

/*
  В Next.js 15+ params — это Promise, который нужно await'ить.
  Это изменение связано с тем что Next.js стал обрабатывать params асинхронно
  для поддержки streaming и concurrent rendering.
*/
interface LocaleLayoutProps {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}

/*
  generateMetadata — серверная функция для динамических мета-тегов.
  Вызывается Next.js ДО рендеринга компонента.
  Результат кешируется на время жизни запроса (request memoization).
*/
export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const validLocale = isValidLocale(locale) ? locale : "ru";
  const dict = await getDictionary(validLocale);

  return {
    title: {
      default: `Marosim — ${dict.hero.tagline}`,
      template: `%s | Marosim`,
    },
    description: dict.hero.subtitle,
    openGraph: {
      type: "website",
      locale: validLocale,
      siteName: "Marosim",
      title: `Marosim — ${dict.hero.tagline}`,
      description: dict.hero.subtitle,
    },
    /*
      alternates.languages — генерирует hreflang теги для SEO.
      Сообщает поисковикам о существовании других языковых версий страницы.
      Это помогает Google показывать правильную версию в зависимости от языка пользователя.
    */
    alternates: {
      languages: {
        ru: `/ru`,
        en: `/en`,
        tj: `/tj`,
        uz: `/uz`,
      },
    },
  };
}

export default async function LocaleLayout({ children, params }: LocaleLayoutProps) {
  /*
    Получаем locale из params. Это async операция в Next.js 15+.
  */
  const { locale } = await params;

  /*
    Валидация локали: если в URL пришла невалидная строка (например /xx/...),
    вызываем notFound() — Next.js отрендерит not-found.tsx.
    Это защищает от невалидных URL.
  */
  if (!isValidLocale(locale)) {
    notFound();
  }

  /*
    Загружаем словарь для данной локали на сервере.
    getDictionary кеширует результат → повторные вызовы мгновенные.
    Словарь передаётся в Header и Footer через props (Server → Client props pattern).
  */
  const dict = await getDictionary(locale as Locale);

  return (
    /*
      ThemeProvider оборачивает весь контент страницы.
      Это Client Component — создаёт "Client boundary".
      Всё что находится внутри ThemeProvider может быть как Server, так и Client.
      Server Components внутри Client Component передаются через children prop —
      они всё равно рендерятся на сервере.
    */
    <ThemeProvider>
      <div className="flex flex-col min-h-screen">
        <Header dict={dict} locale={locale as Locale} />
        <main className="flex-1">
          {children}
        </main>
        <Footer dict={dict} locale={locale as Locale} />
      </div>
    </ThemeProvider>
  );
}
