// Корневой layout — обязателен для Next.js App Router.
// Содержит только <html> и <body>, всё остальное (шрифты, стили) вынесено
// в app/[locale]/layout.tsx, чтобы можно было работать с параметром locale.
//
// Важно: атрибут lang="..." нельзя задать динамически прямо здесь, потому что
// root layout не имеет доступа к параметрам URL ([locale]).
// Для полноценного решения: proxy.ts сохраняет locale в cookie →
// root layout читает его через cookies() из 'next/headers'.
// Для учебного примера мы ставим lang на обёртке в [locale]/layout.tsx.
import "./globals.css";
import StoreProvider from "../components/StoreProvider";
import Navbar from "../components/Navbar";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    // suppressHydrationWarning нужен, потому что браузерные расширения
    // (переводчики, тёмная тема) могут изменять атрибуты <html> на клиенте,
    // что вызывает предупреждения гидратации React. Это флаг подавляет их.
    <html lang="en" suppressHydrationWarning>
      <body className="bg-gray-50 dark:bg-zinc-900 min-h-screen">
        <StoreProvider>
          <Navbar />
          {children}
        </StoreProvider>
      </body>
    </html>
  );
}
