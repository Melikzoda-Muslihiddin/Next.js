# Marosim — Документация проекта

## Обзор

**Marosim** — MVP премиум-маркетплейса для аренды и покупки свадебных товаров и услуг. Построен на Next.js 16 (App Router) с Tailwind CSS v4.

---

## 1. Архитектура роутинга

### Структура маршрутов

```
/                    → redirect → /ru/          (middleware)
/ru/                 → Главная страница         [SSR]
/ru/catalog          → Каталог товаров          [SSG]
/ru/catalog/[id]     → Детальная страница       [SSG]
/en/...  /tj/...  /uz/...  — аналогично
```

### Роль middleware.ts

`middleware.ts` — Edge-функция, выполняемая ДО рендеринга страницы на каждый запрос:

1. Проверяет наличие поддерживаемого locale-префикса в URL (`/ru/`, `/en/`, `/tj/`, `/uz/`)
2. Если префикс отсутствует → `307 redirect` на `/{detectBrowserLocale}/...`
3. Пропускает статические файлы (`_next/*`, `*.ico`, `*.png`, etc.)

```
Запрос: GET /catalog
         ↓ middleware
         → redirect → /ru/catalog (если браузер RU)
         ↓
         [locale]/catalog/page.tsx рендерится
```

### Динамический сегмент [locale]

Папка `app/[locale]/` — это динамический сегмент Next.js App Router. Все маршруты внутри автоматически получают `{ locale }` в `params`. Это позволяет:

- Читать словарь в layout: `getDictionary(locale)`
- Строить локализованные ссылки: `/${locale}/catalog`
- Генерировать hreflang в metadata

---

## 2. Стратегии рендеринга: SSR vs SSG vs CSR

| Маршрут | Стратегия | Причина |
|---|---|---|
| `[locale]/` | **SSR** | Главная может содержать персонализированный контент (акции, рекомендации). Свежий HTML на каждый запрос |
| `[locale]/catalog` | **SSG** | Каталог стабилен. Генерируется на билде, раздаётся с CDN — максимальная скорость |
| `[locale]/catalog/[id]` | **SSG** | SEO-критично (полный HTML для поисковиков) + скорость. `generateStaticParams` создаёт 36 HTML файлов |
| `ThemeProvider`, `Header`, `LanguageSwitcher` | **CSR** | Требуют интерактивности: useState, useEffect, события браузера |
| `GalleryModal` | **CSR + Lazy** | Тяжёлый компонент. `next/dynamic` с `ssr:false` — загружается только по запросу пользователя |

### Почему Server Components по умолчанию?

В Next.js App Router все компоненты **Server Components по умолчанию**. Это означает:
- Нулевой JS в бандле клиента для серверных компонентов
- Прямой доступ к async/await без `useEffect`
- Быстрый First Contentful Paint (FCP)

Директива `"use client"` добавляется **только** когда нужны: `useState`, `useEffect`, браузерные API, обработчики событий.

---

## 3. Механизм i18n

### Принцип работы

```
1. Пользователь → GET /
2. middleware.ts → redirect → /ru/
3. [locale]/layout.tsx → getDictionary('ru') → dict объект
4. dict передаётся через props в Header, Footer, page.tsx
5. page.tsx → getDictionary('ru') → использует dict для рендера
```

### getDictionary — под капотом

```typescript
// lib/i18n.ts
export async function getDictionary(locale: Locale): Promise<Dictionary> {
  if (cache[locale]) return cache[locale]!; // кеш в памяти процесса
  const dict = (await import(`../locales/${locale}.json`)).default;
  cache[locale] = dict;
  return dict;
}
```

**Почему dynamic import вместо fs.readFile?**
- Next.js автоматически включает JSON-файлы в бандл и code-splits их по локалям
- `en.json` не попадёт в JS-бандл для `/ru/` страниц
- TypeScript выводит тип из `ru.json` → полное автодополнение

### Переключение языка (LanguageSwitcher)

```typescript
// Текущий путь: /ru/catalog/dress-illusion
// Переключаем на en:
const segments = pathname.split('/');   // ['', 'ru', 'catalog', 'dress-illusion']
const rest = segments.slice(2).join('/'); // 'catalog/dress-illusion'
router.push(`/en/${rest}`);             // → /en/catalog/dress-illusion
```

Пользователь остаётся на той же странице, только язык меняется.

---

## 4. Механизм переключения тем

### Anti-FOUC скрипт (app/layout.tsx)

```html
<script>
  // Выполняется синхронно ДО React гидратации
  // Предотвращает мигание белого фона для тёмной темы
  var t = localStorage.getItem('marosim-theme');
  if (t === 'dark') document.documentElement.classList.add('dark');
</script>
```

### ThemeProvider (компонент)

1. `useState<Theme>('light')` — начальное состояние
2. `useEffect` → читает `localStorage` → применяет тему
3. `toggleTheme()` → меняет state + localStorage + `document.documentElement.classList`

### Tailwind v4 dark mode

В Tailwind v4 нет `tailwind.config.js`. Dark mode настраивается в CSS:

```css
/* globals.css */
@custom-variant dark (&:where(.dark, .dark *));
```

Это регистрирует вариант `dark:` — работает когда любой предок имеет класс `.dark`.
Теперь `dark:bg-night` применится когда `<html class="dark">`.

---

## 5. Code Splitting

### GalleryModal (next/dynamic)

```typescript
const GalleryModal = dynamic(() => import('./GalleryModal'), {
  ssr: false,    // не включать в серверный рендер
  loading: () => null, // пока JS грузится — ничего не показываем
});
```

**Эффект:** Код галереи (~15KB) не входит в начальный JS-бандл страницы товара.
Загружается только когда пользователь нажимает "Открыть галерею".

---

## 6. SEO

Каждая страница экспортирует `generateMetadata`:

```typescript
export async function generateMetadata({ params }) {
  return {
    title: "...",
    description: "...",
    openGraph: { title, description, images, type: "website" },
    alternates: { languages: { ru: '/ru', en: '/en', ... } }
  };
}
```

- `alternates.languages` → генерирует `<link rel="alternate" hreflang="ru" href="/ru">` теги
- OpenGraph → корректный предпросмотр в соцсетях
- `generateStaticParams` → полный HTML для поисковиков без JavaScript

---

## 7. Структура файлов

```
next/
├── middleware.ts                    Edge: i18n redirect
├── lib/
│   ├── i18n.ts                      getDictionary, isValidLocale
│   └── mock-data.ts                 PRODUCTS, CATEGORIES, async getters
├── locales/
│   ├── ru.json  en.json  tj.json  uz.json
├── app/
│   ├── layout.tsx                   Root: шрифты + anti-FOUC script
│   ├── globals.css                  Tailwind v4 + design tokens
│   └── [locale]/
│       ├── layout.tsx               ThemeProvider + Header + Footer
│       ├── page.tsx                 Главная (SSR)
│       ├── error.tsx                Error Boundary (Client)
│       ├── not-found.tsx            404 (Server)
│       └── catalog/
│           ├── page.tsx             Каталог (SSG)
│           └── [id]/
│               └── page.tsx         Товар (SSG + generateStaticParams)
└── components/
    ├── ui/       ThemeProvider, ThemeSwitcher, LanguageSwitcher
    ├── layout/   Header, Footer
    ├── home/     HeroSection, CategoriesSection
    ├── catalog/  ProductCard
    └── product/  ProductDetail, GalleryModal (lazy)
```
