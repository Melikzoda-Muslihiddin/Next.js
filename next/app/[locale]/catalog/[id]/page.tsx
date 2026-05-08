/*
  app/[locale]/catalog/[id]/page.tsx — Детальная страница товара.

  Стратегия: SSG + generateStaticParams.
  Next.js на этапе билда вызовет generateStaticParams и пре-рендерит
  HTML для каждой комбинации locale × product.id.
  Результат: 4 локали × 9 товаров = 36 статических HTML файлов.
  → Максимальная скорость, отличный SEO (полный HTML в ответе).

  Данные получаются на сервере → передаются в клиентский ProductDetail через props.
*/

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDictionary, isValidLocale, locales, type Locale } from "@/lib/i18n";
import { getProductById, PRODUCTS } from "@/lib/mock-data";
import { ProductDetail } from "@/components/product/ProductDetail";

interface ProductPageProps {
  params: Promise<{ locale: string; id: string }>;
}

/*
  generateStaticParams — генерирует все возможные комбинации [locale]/[id].
  Вызывается один раз при билде. Next.js пре-рендерит каждую комбинацию.

  Важно: возвращаем СТРОКИ, а не числа.
  Next.js использует их для создания директорий: /ru/catalog/dress-illusion, etc.
*/
export async function generateStaticParams() {
  // Создаём все комбинации locale × product.id
  return locales.flatMap((locale) =>
    PRODUCTS.map((product) => ({
      locale,
      id: product.id,
    }))
  );
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { locale, id } = await params;
  const validLocale = isValidLocale(locale) ? locale : "ru";

  try {
    const [dict, product] = await Promise.all([
      getDictionary(validLocale),
      getProductById(id),
    ]);

    const name = validLocale === "en" ? product.nameEn : product.nameRu;

    return {
      title: name,
      description: validLocale === "en" ? product.descriptionEn : product.descriptionRu,
      openGraph: {
        title: `${name} | Marosim`,
        description: validLocale === "en" ? product.descriptionEn : product.descriptionRu,
        images: [{ url: product.images[0], width: 800, height: 1067 }],
        type: "website",
      },
    };
  } catch {
    return { title: "Not found" };
  }
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { locale, id } = await params;

  // Валидация локали
  if (!isValidLocale(locale)) notFound();

  /*
    getProductById бросает Error если id не найден.
    Next.js App Router перехватывает Error в error.tsx,
    но для 404 лучше использовать notFound().
    Поэтому оборачиваем в try/catch.
  */
  let product;
  try {
    product = await getProductById(id);
  } catch {
    notFound();
  }

  const dict = await getDictionary(locale as Locale);

  /*
    ProductDetail — клиентский компонент.
    Передаём все данные через props: product, dict, locale.
    Сервер подготовил данные → клиент получает их готовыми (без дополнительных запросов).
  */
  return (
    <ProductDetail
      product={product}
      dict={dict}
      locale={locale as Locale}
    />
  );
}
