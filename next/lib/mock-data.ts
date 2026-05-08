/*
  lib/mock-data.ts — все данные приложения.
  В реальном проекте это заменяется вызовами к API/БД в Server Components.
  Функции getData* — async, чтобы имитировать реальные асинхронные запросы.
*/

export type ProductType = "rent" | "buy" | "service";
export type Category =
  | "dresses"
  | "photographers"
  | "decor"
  | "florists"
  | "catering"
  | "transport";

export interface Product {
  id: string;
  category: Category;
  type: ProductType;
  nameRu: string;
  nameEn: string;
  nameTj: string;
  nameUz: string;
  descriptionRu: string;
  descriptionEn: string;
  price: number;
  priceUnit: string; // "сом/день", "сом", "сом/час"
  images: string[];
  rating: number;
  reviewCount: number;
  featured: boolean;
  includes?: string[];
  location: string;
}

export const PRODUCTS: Product[] = [
  {
    id: "dress-illusion",
    category: "dresses",
    type: "rent",
    nameRu: 'Платье "Иллюзия"',
    nameEn: '"Illusion" Gown',
    nameTj: 'Либоси "Хаёл"',
    nameUz: '"Illyuziya" Ko\'ylagi',
    descriptionRu:
      "Роскошное свадебное платье из французского кружева с длинным шлейфом. Корсет ручной работы украшен кристаллами Swarovski. Идеально для торжественной церемонии в европейском стиле.",
    descriptionEn:
      "A luxurious wedding gown crafted from French lace with a long train. The handmade corset is adorned with Swarovski crystals. Perfect for a formal European-style ceremony.",
    price: 2500,
    priceUnit: "сом/день",
    images: [
      "https://images.unsplash.com/photo-1594463750939-ebb28c3f7f75?w=800&q=80",
      "https://images.unsplash.com/photo-1519657337289-077653f724ed?w=800&q=80",
      "https://images.unsplash.com/photo-1546804515-0e8e3c1b8e3a?w=800&q=80",
    ],
    rating: 4.9,
    reviewCount: 47,
    featured: true,
    includes: ["Примерка", "Химчистка", "Доставка", "Аксессуары"],
    location: "Душанбе",
  },
  {
    id: "dress-swan",
    category: "dresses",
    type: "buy",
    nameRu: 'Платье "Лебедь"',
    nameEn: '"Swan" Gown',
    nameTj: 'Либоси "Оққуш"',
    nameUz: '"Oqqush" Ko\'ylagi',
    descriptionRu:
      "Минималистичное свадебное платье из итальянского атласа. Чистые линии, благородный крой — олицетворение современной роскоши. Шлейф 2.5 метра. Размеры 40–52.",
    descriptionEn:
      "A minimalist wedding gown in Italian satin. Clean lines, noble cut — the embodiment of modern luxury. 2.5-meter train. Sizes 40–52.",
    price: 18000,
    priceUnit: "сом",
    images: [
      "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?w=800&q=80",
      "https://images.unsplash.com/photo-1520854221256-17451cc331bf?w=800&q=80",
    ],
    rating: 4.8,
    reviewCount: 23,
    featured: true,
    includes: ["Индивидуальная подгонка", "Упаковка", "Гарантия 1 год"],
    location: "Душанбе",
  },
  {
    id: "photo-alisher",
    category: "photographers",
    type: "service",
    nameRu: "Фотограф Алишер Рахимов",
    nameEn: "Photographer Alisher Rakhimov",
    nameTj: "Суратгир Алишер Раҳимов",
    nameUz: "Fotograf Alisher Rahimov",
    descriptionRu:
      "Свадебный фотограф с 10-летним опытом. Репортажный стиль — живые эмоции и настоящие моменты. Работал на 300+ свадьбах по всей Центральной Азии. Галерея доступна на сайте.",
    descriptionEn:
      "Wedding photographer with 10 years of experience. Reportage style — real emotions and authentic moments. Shot 300+ weddings across Central Asia.",
    price: 3500,
    priceUnit: "сом/час",
    images: [
      "https://images.unsplash.com/photo-1606216794074-735e91aa2c92?w=800&q=80",
      "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=800&q=80",
      "https://images.unsplash.com/photo-1583939411023-14783179e581?w=800&q=80",
    ],
    rating: 5.0,
    reviewCount: 89,
    featured: true,
    includes: ["8 часов съёмки", "500+ обработанных фото", "Онлайн-галерея", "USB с архивом"],
    location: "Душанбе",
  },
  {
    id: "photo-malika",
    category: "photographers",
    type: "service",
    nameRu: "Фотограф Малика Юсупова",
    nameEn: "Photographer Malika Yusupova",
    nameTj: "Суратгир Малика Юсупова",
    nameUz: "Fotograf Malika Yusupova",
    descriptionRu:
      "Специализируется на файн-арт и плёночной фотографии. Уникальный, нежный стиль с мягким светом. Ограниченное количество заказов в год — бронируйте заранее.",
    descriptionEn:
      "Specializes in fine-art and film photography. Unique, tender style with soft light. Limited bookings per year — book in advance.",
    price: 4800,
    priceUnit: "сом/час",
    images: [
      "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=800&q=80",
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80",
    ],
    rating: 4.9,
    reviewCount: 61,
    featured: false,
    includes: ["6 часов съёмки", "Плёночные фото в подарок", "Печатная книга"],
    location: "Худжанд",
  },
  {
    id: "decor-white-garden",
    category: "decor",
    type: "service",
    nameRu: 'Студия декора "Белый сад"',
    nameEn: '"White Garden" Decor Studio',
    nameTj: 'Студияи ороиш "Боғи сафед"',
    nameUz: '"Oq Bog\'" Bezatish Studiyasi',
    descriptionRu:
      "Полное оформление свадебного зала: арки, цветочные инсталляции, световые конструкции, текстиль. Работаем в европейском, восточном и минималистичном стилях.",
    descriptionEn:
      "Full wedding hall decoration: arches, floral installations, lighting structures, textiles. We work in European, Eastern, and minimalist styles.",
    price: 12000,
    priceUnit: "сом",
    images: [
      "https://images.unsplash.com/photo-1519741497674-611481863552?w=800&q=80",
      "https://images.unsplash.com/photo-1478146059778-26028b07395a?w=800&q=80",
      "https://images.unsplash.com/photo-1487530811015-780dee51d39c?w=800&q=80",
    ],
    rating: 4.7,
    reviewCount: 134,
    featured: true,
    includes: ["Дизайн-проект", "Монтаж/демонтаж", "Аренда реквизита", "Менеджер на месте"],
    location: "Душанбе",
  },
  {
    id: "florist-nargiza",
    category: "florists",
    type: "service",
    nameRu: "Флорист Наргиза — студия цветов",
    nameEn: "Nargiza — Floral Studio",
    nameTj: "Гулфурӯш Наргиза",
    nameUz: "Florist Nargiza",
    descriptionRu:
      "Авторские свадебные букеты, бутоньерки, цветочные арки и декор стола. Работаем только со свежесрезанными цветами. Индивидуальный подход к каждой паре.",
    descriptionEn:
      "Bespoke bridal bouquets, boutonnieres, floral arches and table decor. We work only with fresh-cut flowers. Individual approach for every couple.",
    price: 1800,
    priceUnit: "сом",
    images: [
      "https://images.unsplash.com/photo-1487530811015-780dee51d39c?w=800&q=80",
      "https://images.unsplash.com/photo-1519741497674-611481863552?w=800&q=80",
    ],
    rating: 4.8,
    reviewCount: 95,
    featured: false,
    includes: ["Консультация", "Доставка в день свадьбы", "Букет невесты"],
    location: "Душанбе",
  },
  {
    id: "catering-versailles",
    category: "catering",
    type: "service",
    nameRu: 'Кейтеринг "Версаль"',
    nameEn: '"Versailles" Catering',
    nameTj: 'Кейтеринги "Версал"',
    nameUz: '"Versal" Keytering',
    descriptionRu:
      "Европейская и азиатская кухня высшего класса. Минимальный заказ от 50 гостей. Полный сервис: повара, официанты, посуда, сервировка. Дегустация меню бесплатно.",
    descriptionEn:
      "Top-class European and Asian cuisine. Minimum order from 50 guests. Full service: chefs, waiters, tableware, table setting. Menu tasting is complimentary.",
    price: 850,
    priceUnit: "сом/чел",
    images: [
      "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80",
      "https://images.unsplash.com/photo-1555244162-803834f70033?w=800&q=80",
    ],
    rating: 4.6,
    reviewCount: 72,
    featured: false,
    includes: ["Меню на выбор", "Обслуживающий персонал", "Посуда и декор стола", "Торт"],
    location: "Душанбе",
  },
  {
    id: "transport-dream",
    category: "transport",
    type: "rent",
    nameRu: 'Прокат авто "Мечта"',
    nameEn: '"Dream" Car Rental',
    nameTj: 'Иҷораи мошин "Орзу"',
    nameUz: '"Orzu" Avtomobil Ijarasi',
    descriptionRu:
      "Прокат премиальных автомобилей для свадьбы: Mercedes S-Class, Rolls-Royce Ghost, BMW 7 Series. Автомобили украшаются цветами. Профессиональный водитель включён.",
    descriptionEn:
      "Premium wedding car rental: Mercedes S-Class, Rolls-Royce Ghost, BMW 7 Series. Cars decorated with flowers. Professional driver included.",
    price: 3000,
    priceUnit: "сом/час",
    images: [
      "https://images.unsplash.com/photo-1553440569-bcc63803a83d?w=800&q=80",
      "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=800&q=80",
    ],
    rating: 4.9,
    reviewCount: 38,
    featured: true,
    includes: ["Водитель", "Украшение цветами", "Шампанское", "Минимум 4 часа"],
    location: "Душанбе",
  },
  {
    id: "dress-aria",
    category: "dresses",
    type: "rent",
    nameRu: 'Платье "Ария"',
    nameEn: '"Aria" Gown',
    nameTj: 'Либоси "Ария"',
    nameUz: '"Ariya" Ko\'ylagi',
    descriptionRu:
      "Воздушное платье из шёлкового шифона с объёмной юбкой. Съёмный шлейф позволяет трансформировать образ на банкете. Доступны размеры 40–48.",
    descriptionEn:
      "Airy gown of silk chiffon with a voluminous skirt. Detachable train lets you transform the look for the banquet. Available in sizes 40–48.",
    price: 1800,
    priceUnit: "сом/день",
    images: [
      "https://images.unsplash.com/photo-1594463750939-ebb28c3f7f75?w=800&q=80",
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80",
    ],
    rating: 4.7,
    reviewCount: 31,
    featured: false,
    includes: ["Примерка", "Химчистка"],
    location: "Худжанд",
  },
];

// ── Категории для главной страницы ──────────────────────────────────
export const CATEGORIES = [
  { id: "dresses",       icon: "👗", image: "https://images.unsplash.com/photo-1594463750939-ebb28c3f7f75?w=600&q=80" },
  { id: "photographers", icon: "📸", image: "https://images.unsplash.com/photo-1606216794074-735e91aa2c92?w=600&q=80" },
  { id: "decor",         icon: "🕯️", image: "https://images.unsplash.com/photo-1519741497674-611481863552?w=600&q=80" },
  { id: "florists",      icon: "🌸", image: "https://images.unsplash.com/photo-1487530811015-780dee51d39c?w=600&q=80" },
  { id: "catering",      icon: "🍽️", image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&q=80" },
  { id: "transport",     icon: "🚗", image: "https://images.unsplash.com/photo-1553440569-bcc63803a83d?w=600&q=80" },
] as const;

// ── Асинхронные функции-заглушки (имитируют DB запросы) ─────────────

/** Возвращает все товары. В реальном проекте: fetch('/api/products') */
export async function getAllProducts(): Promise<Product[]> {
  // Имитируем задержку сети
  await new Promise((r) => setTimeout(r, 0));
  return PRODUCTS;
}

/** Возвращает Featured товары для главной страницы */
export async function getFeaturedProducts(): Promise<Product[]> {
  await new Promise((r) => setTimeout(r, 0));
  return PRODUCTS.filter((p) => p.featured);
}

/** Возвращает товары по категории */
export async function getProductsByCategory(category: Category): Promise<Product[]> {
  await new Promise((r) => setTimeout(r, 0));
  return PRODUCTS.filter((p) => p.category === category);
}

/** Возвращает один товар по ID. Бросает Error если не найден — для error.tsx */
export async function getProductById(id: string): Promise<Product> {
  await new Promise((r) => setTimeout(r, 0));
  const product = PRODUCTS.find((p) => p.id === id);
  if (!product) throw new Error(`Product with id "${id}" not found`);
  return product;
}
