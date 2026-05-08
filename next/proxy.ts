import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

/*
  proxy.ts — в Next.js 16 файл middleware.ts переименован в proxy.ts,
  а экспортируемая функция middleware → proxy.
  Выполняется на Edge Runtime перед каждым запросом.
  Это НЕ Node.js — здесь нет доступа к fs, process.env полностью, etc.
  Главная задача: обеспечить, чтобы URL всегда содержал префикс локали.
*/

// Все поддерживаемые локали нашего приложения
export const locales = ["ru", "en", "tj", "uz"] as const;
export type Locale = (typeof locales)[number];

// Дефолтный язык — используется когда язык браузера не поддерживается
const defaultLocale: Locale = "ru";

// В Next.js 16: функция должна называться "proxy" (не "middleware")
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  /*
    Проверяем, есть ли локаль в начале пути.
    pathname.startsWith('/ru') → true для /ru, /ru/catalog, etc.
    pathname === '/ru' → обрабатывает случай корневого пути без слеша в конце.
    Важно: проверяем именно "/${locale}/" (со слешем), чтобы не поймать
    пути вроде /russian-page, которые начинаются с /ru, но не являются локалью.
  */
  const pathnameHasLocale = locales.some(
    (locale) =>
      pathname.startsWith(`/${locale}/`) || pathname === `/${locale}`
  );

  // Если локаль уже есть в URL — просто пропускаем запрос дальше
  if (pathnameHasLocale) return NextResponse.next();

  /*
    Определяем предпочтительный язык пользователя из заголовка Accept-Language.
    Формат: "ru-RU,ru;q=0.9,en-US;q=0.8,en;q=0.7"
    split(',')[0] → "ru-RU"
    split('-')[0] → "ru"
    Если язык не поддерживается — используем defaultLocale.
  */
  const acceptLang = request.headers.get("accept-language") ?? "";
  const browserLang = acceptLang.split(",")[0]?.split("-")[0] as Locale;
  const locale = locales.includes(browserLang) ? browserLang : defaultLocale;

  /*
    Клонируем URL и добавляем локаль в начало пути.
    Используем redirect (307 Temporary) а не rewrite, чтобы:
    1. URL в браузере обновился и пользователь видел /ru/...
    2. Поисковики понимали правильный канонический URL
  */
  request.nextUrl.pathname = `/${locale}${pathname}`;
  return NextResponse.redirect(request.nextUrl);
}

export const config = {
  /*
    matcher определяет, к каким путям применяется middleware.
    Регулярное выражение исключает:
    - _next/* — внутренние файлы Next.js (JS chunks, CSS, etc.)
    - api/*   — API роуты
    - .*\..*  — файлы с расширением (favicon.ico, images, etc.)
    Без этого исключения middleware бы перехватывал все статические ресурсы.
  */
  matcher: ["/((?!_next|api|.*\\..*).*)"],
};
