import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";

/*
  next/font/google загружает шрифты на сервере при билде — нет запросов к Google
  во время рендеринга. Это даёт нулевой layout shift (CLS = 0) и лучший SEO.
  variable: '--font-xxx' → создаёт CSS-переменную, которую мы используем в @theme globals.css
*/
const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin", "cyrillic"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "cyrillic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: { default: "Marosim — Свадебный маркетплейс", template: "%s | Marosim" },
  description: "Премиум товары и услуги для вашей идеальной свадьбы",
};

/*
  ANTI-FOUC скрипт: выполняется синхронно ДО того как React гидратирует страницу.
  Это критически важно — без него при загрузке страницы будет мигание белого фона
  для пользователей с тёмной темой.
  dangerouslySetInnerHTML используется намеренно — это единственный способ
  вставить inline-скрипт в Next.js App Router.
*/
const themeScript = `
  (function() {
    try {
      var t = localStorage.getItem('marosim-theme');
      if (t === 'dark' || (!t && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
        document.documentElement.classList.add('dark');
      }
    } catch(e) {}
  })();
`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    /*
      suppressHydrationWarning: необходим потому что ThemeProvider добавляет
      класс 'dark' к <html> на клиенте — это вызывает несоответствие
      между серверным HTML и клиентским DOM. Атрибут отключает это предупреждение
      только для элемента html, не для его дочерних элементов.
    */
    <html
      lang="ru"
      className={`${cormorant.variable} ${inter.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/* Скрипт предотвращения мигания темы — должен быть в <head>, до <body> */}
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
