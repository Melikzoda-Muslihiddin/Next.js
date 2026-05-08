/*
  lib/i18n.ts — утилиты для интернационализации.

  Подход: "Dictionary Pattern" — каждый язык хранится в отдельном JSON-файле.
  Серверные компоненты вызывают getDictionary(locale) и получают типизированный объект.
  Клиентские компоненты получают словарь через props от родительского Server Component.

  Почему не react-i18next или next-intl?
  → Нулевые зависимости, полный контроль, нативный Next.js App Router паттерн.
*/

// Массив локалей как const — TypeScript выведет тип "ru" | "en" | "tj" | "uz"
export const locales = ["ru", "en", "tj", "uz"] as const;
export type Locale = (typeof locales)[number];

/*
  Тип словаря выводится автоматически из ru.json (master-словарь).
  typeof import(...) — TypeScript статически анализирует форму JSON.
  Это даёт автодополнение при использовании dict.nav.home и т.д.
*/
export type Dictionary = typeof import("../locales/ru.json");

/*
  Кеш словарей в памяти процесса.
  В Next.js каждый Edge/Node worker держит свой кеш,
  поэтому JSON читается максимум 1 раз за жизнь процесса на язык.
*/
const cache: Partial<Record<Locale, Dictionary>> = {};

/*
  getDictionary — главная функция получения переводов.

  Почему async + dynamic import вместо require()?
  1. Next.js автоматически code-splits JSON по локалям — ru.json не попадёт
     в бандл для en-пользователей.
  2. import() возвращает Promise — можно использовать в async Server Components.
  3. Статически анализируемый путь '../locales/${locale}.json' позволяет
     Next.js знать все возможные файлы на этапе билда.
*/
export async function getDictionary(locale: Locale): Promise<Dictionary> {
  // Возвращаем из кеша если уже загружен
  if (cache[locale]) return cache[locale]!;

  // Динамический import: Next.js бандлит каждый JSON отдельно
  const dict = (await import(`../locales/${locale}.json`)).default as Dictionary;

  cache[locale] = dict;
  return dict;
}

/*
  isValidLocale — type guard для проверки входящей строки.
  Используется в layout.tsx чтобы безопасно привести params.locale к типу Locale.
  Без этого TypeScript не позволит передать string туда, где ожидается Locale.
*/
export function isValidLocale(locale: string): locale is Locale {
  return (locales as readonly string[]).includes(locale);
}
