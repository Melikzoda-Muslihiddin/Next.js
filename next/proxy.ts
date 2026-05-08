// =============================================================================
// proxy.ts — файл для перехвата запросов (аналог middleware в Next.js < 16)
//
// КАК ЭТО РАБОТАЕТ:
// Каждый HTTP-запрос к нашему приложению сначала проходит через proxy()
// ДО того, как Next.js начнёт рендерить страницу.
// Мы смотрим на URL: если там нет /ru или /en — делаем редирект на нужный язык.
//
// ВАЖНО ДЛЯ Next.js 16+:
// В v16 файл middleware.ts переименован в proxy.ts, а функция middleware → proxy.
// Логика и API остались теми же (NextRequest, NextResponse, config.matcher).
// =============================================================================

import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

// Список всех поддерживаемых локалей нашего приложения.
// as const говорит TypeScript: это не просто массив строк, а кортеж конкретных значений.
// Это позволяет вывести из него точный тип 'ru' | 'en'.
const locales = ['ru', 'en'] as const

// Тип, автоматически выведенный из массива locales.
// typeof locales → readonly ['ru', 'en']
// typeof locales[number] → 'ru' | 'en'
// Благодаря этому TypeScript не даст нам случайно написать 'fr' или 'de'.
type SupportedLocale = typeof locales[number]

// Локаль по умолчанию — используется, если ни один язык браузера не подошёл.
const defaultLocale: SupportedLocale = 'ru'

// =============================================================================
// getLocale — определяет предпочтительный язык пользователя
// =============================================================================
//
// Браузер автоматически отправляет заголовок Accept-Language с каждым запросом.
// Он содержит список языков в порядке предпочтения пользователя.
// Пример: "ru-RU,ru;q=0.9,en-US;q=0.8,en;q=0.7"
//   - ru-RU — первый приоритет (q=1.0 по умолчанию)
//   - ru — второй приоритет (q=0.9)
//   - en-US — третий (q=0.8)
//   - en — четвёртый (q=0.7)
//
// Мы идём по этому списку и ищем первое совпадение с нашими locales.
function getLocale(request: NextRequest): SupportedLocale {
  // Читаем заголовок. Если он отсутствует (например, curl без заголовков) — берём пустую строку.
  const acceptLanguage = request.headers.get('accept-language') ?? ''

  // Разбиваем строку на части по запятой, затем для каждой части:
  // - trim() убирает пробелы по краям
  // - split(';')[0] берёт только код языка, отбрасывая ;q=0.9
  // - toLowerCase() нормализует регистр (браузеры пишут по-разному: ru-RU, ru-ru, RU)
  const preferredLanguages = acceptLanguage
    .split(',')
    .map((lang) => lang.trim().split(';')[0].trim().toLowerCase())

  // Перебираем предпочтения в порядке приоритета (браузер уже отсортировал по q-значению)
  for (const lang of preferredLanguages) {
    // Шаг 1: Проверяем полное совпадение кода языка
    // Например, если lang = 'ru' и 'ru' есть в locales → возвращаем 'ru'
    if (locales.includes(lang as SupportedLocale)) {
      return lang as SupportedLocale
    }

    // Шаг 2: Проверяем только базовый код языка (до дефиса)
    // Например, lang = 'ru-ru' → базовый код = 'ru'
    // Это нужно потому что пользователь может иметь 'ru-RU', а у нас только 'ru'
    const baseLanguageCode = lang.split('-')[0]
    if (locales.includes(baseLanguageCode as SupportedLocale)) {
      return baseLanguageCode as SupportedLocale
    }
  }

  // Если ни один язык из браузера не совпал с нашими — возвращаем дефолтный
  return defaultLocale
}

// =============================================================================
// proxy — главная функция, которую вызывает Next.js для каждого запроса
// =============================================================================
//
// В Next.js 16+ функция должна называться именно proxy (не middleware).
// Она экспортируется как именованный экспорт.
//
// request: NextRequest — объект входящего HTTP-запроса с дополнительными
// методами Next.js (request.nextUrl, request.cookies, request.headers и т.д.)
export function proxy(request: NextRequest) {
  // Достаём путь из URL запроса
  // nextUrl — это объект URL, адаптированный для работы с Next.js роутингом
  // pathname содержит только путь без домена и query string
  // Пример: https://example.com/about?foo=bar → pathname = '/about'
  const { pathname } = request.nextUrl

  // Проверяем, есть ли уже поддерживаемая локаль в начале пути.
  //
  // locales.some() вернёт true, если ХОТЯ БЫ ОДНА локаль соответствует условию:
  //   pathname.startsWith(`/${locale}/`) — ловит '/ru/about', '/en/products/1'
  //   pathname === `/${locale}`          — ловит точно '/ru' или '/en' (без trailing slash)
  //
  // Зачем два условия? Без второго условия '/ru' не попало бы под .startsWith('/ru/'),
  // потому что после 'ru' нет слеша — только конец строки.
  const pathnameHasLocale = locales.some(
    (locale) =>
      pathname.startsWith(`/${locale}/`) || pathname === `/${locale}`
  )

  // Если локаль уже есть в URL — всё хорошо, пропускаем запрос без изменений.
  // NextResponse.next() означает "передать запрос дальше по цепочке обработки Next.js".
  if (pathnameHasLocale) {
    return NextResponse.next()
  }

  // Определяем нужную локаль из заголовков браузера
  const locale = getLocale(request)

  // Создаём новый URL для редиректа.
  // Клонируем request.nextUrl (это важно — мы не изменяем объект оригинального запроса),
  // затем добавляем локаль в начало пути.
  // Примеры:
  //   '/'        → '/ru' или '/en'
  //   '/about'   → '/ru/about' или '/en/about'
  //   '/blog/1'  → '/ru/blog/1' или '/en/blog/1'
  const redirectUrl = request.nextUrl.clone()
  redirectUrl.pathname = `/${locale}${pathname}`

  // Отправляем браузер на новый URL с помощью HTTP-редиректа.
  // NextResponse.redirect() → браузер получает статус 307 (Temporary Redirect)
  // и автоматически переходит на новый URL, который ВИДНО в адресной строке.
  //
  // Альтернатива: NextResponse.rewrite() — URL в браузере НЕ меняется, но
  // сервер отдаёт содержимое другой страницы. Для i18n предпочтителен redirect,
  // чтобы пользователь и поисковики видели правильный URL с локалью.
  return NextResponse.redirect(redirectUrl)
}

// =============================================================================
// config.matcher — фильтр: для каких URL запускать proxy
// =============================================================================
//
// Зачем нужен matcher?
// Без него proxy запускался бы для КАЖДОГО запроса, включая статические файлы.
// Это замедлило бы загрузку стилей, скриптов и изображений без какой-либо пользы.
//
// Синтаксис — регулярное выражение в формате path-to-regexp.
// (?!...) — отрицательный lookahead (исключает совпадения).
//
// Мы запускаем proxy для ВСЕХ путей, КРОМЕ:
//   _next/static  — скомпилированные JS/CSS файлы сборки Next.js
//   _next/image   — API оптимизации изображений Next.js
//   favicon.ico   — иконка сайта
//   .*\\..*$      — любые файлы с расширением (robots.txt, sitemap.xml, .png и т.д.)
export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico|.*\\..*$).*)'],
}
