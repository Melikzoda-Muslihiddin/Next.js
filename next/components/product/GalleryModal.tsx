"use client";

/*
  GalleryModal.tsx — Клиентский компонент модального просмотра галереи.

  Почему lazy-загрузка через next/dynamic?
  → Этот компонент содержит сложную логику (клавиатурная навигация, touch-события,
    управление фокусом). Его бандл не нужен при первой загрузке страницы.
    next/dynamic загрузит JS только когда пользователь нажмёт кнопку "Открыть галерею".
    Это сокращает TTI (Time to Interactive) страницы продукта.

  Используем в ProductDetail.tsx:
    const GalleryModal = dynamic(() => import('./GalleryModal'), { ssr: false })
    ssr: false → не рендерим на сервере (модал не нужен при первом рендере)
*/

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";

interface GalleryModalProps {
  images: string[];
  productName: string;
  onClose: () => void;
  initialIndex?: number;
}

export default function GalleryModal({ images, productName, onClose, initialIndex = 0 }: GalleryModalProps) {
  const [current, setCurrent] = useState(initialIndex);

  const goNext = useCallback(() => {
    setCurrent((i) => (i + 1) % images.length);
  }, [images.length]);

  const goPrev = useCallback(() => {
    setCurrent((i) => (i - 1 + images.length) % images.length);
  }, [images.length]);

  /*
    Клавиатурная навигация: ArrowLeft/ArrowRight/Escape
    useEffect с addEventListener — стандартный паттерн для глобальных событий.
    Возвращаем cleanup функцию для удаления слушателя при размонтировании.
  */
  useEffect(() => {
    function handleKey(e: KeyboardEvent) {
      if (e.key === "ArrowRight") goNext();
      if (e.key === "ArrowLeft") goPrev();
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [goNext, goPrev, onClose]);

  // Блокируем скролл body пока открыт модал
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, []);

  return (
    /* Бэкдроп */
    <div
      className="fixed inset-0 z-[100] bg-ink/95 dark:bg-night/98 flex items-center justify-center"
      onClick={onClose}
    >
      {/* Контент модала — stopPropagation предотвращает закрытие при клике внутри */}
      <div
        className="relative w-full max-w-5xl mx-4 max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Заголовок */}
        <div className="flex items-center justify-between mb-4">
          <p className="font-serif text-white/80 text-lg">{productName}</p>
          <div className="flex items-center gap-4">
            <span className="text-white/50 text-sm">
              {current + 1} / {images.length}
            </span>
            <button
              onClick={onClose}
              className="text-white/70 hover:text-white transition-colors p-2"
              aria-label="Close gallery"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        {/* Главное изображение */}
        <div className="relative flex-1 min-h-0 aspect-[16/10]">
          <Image
            src={images[current]}
            alt={`${productName} — фото ${current + 1}`}
            fill
            className="object-contain"
            sizes="(max-width: 1280px) 100vw, 1024px"
            priority
          />

          {/* Стрелка влево */}
          <button
            onClick={goPrev}
            className="
              absolute left-4 top-1/2 -translate-y-1/2
              w-10 h-10 flex items-center justify-center
              bg-white/10 hover:bg-white/20 transition-colors
              text-white
            "
            aria-label="Previous image"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          {/* Стрелка вправо */}
          <button
            onClick={goNext}
            className="
              absolute right-4 top-1/2 -translate-y-1/2
              w-10 h-10 flex items-center justify-center
              bg-white/10 hover:bg-white/20 transition-colors
              text-white
            "
            aria-label="Next image"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>

        {/* Thumbnail навигация */}
        <div className="flex gap-2 mt-4 overflow-x-auto pb-1">
          {images.map((img, idx) => (
            <button
              key={idx}
              onClick={() => setCurrent(idx)}
              className={`
                flex-shrink-0 relative w-16 h-12 overflow-hidden
                transition-opacity duration-200
                ${idx === current ? "opacity-100 ring-1 ring-gold" : "opacity-50 hover:opacity-75"}
              `}
            >
              <Image src={img} alt="" fill className="object-cover" sizes="64px" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
