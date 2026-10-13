"use client";

import Image from "next/image";
import { AspectRatio } from "../ui/aspect-ratio";
import { ArrowDown, Handbag, Pencil } from "lucide-react";
import { Button } from "../ui/button";
import IPost from "@/interfaces/post-interface";
import Link from "next/link";

export default function Post({
  postId,
  image,
  title,
  description,
  countDownloads,
  countPurchases,
  onAddToCart,
}: IPost) {
  
  const handleAction = (e: React.MouseEvent, action?: () => void) => {
    e.preventDefault();
    action?.();
  };

  return (
    /* pt-7 освобождает место для выступающих глазок */
    <Link className="w-full block group pt-7 relative mx-auto max-w-sm sm:max-w-none" href={`/post/${postId}`}>
      
      {/* Плавная синусоидальная анимация покачивания всего тела жабки */}
      <style>{`
        @keyframes smooth-frog-wobble {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          25% { transform: translateY(-4px) rotate(0.4deg); }
          75% { transform: translateY(-4px) rotate(-0.4deg); }
        }
        .group:hover .animate-smooth-frog {
          animation: smooth-frog-wobble 2.5s cubic-bezier(0.45, 0, 0.55, 1) infinite;
        }
      `}</style>

      {/* Основной контейнер с эффектом мультяшного подъёма */}
      <div className="animate-smooth-frog transition-all duration-500 ease-out transform group-hover:-translate-y-1">
        
        {/* --- МУЛЬТЯШНЫЕ ЧЁТКИЕ ГЛАЗКА ЖАБЫ --- */}
        {/* Левый глаз — выразительный тёмный контур border-[#3B592D] */}
        <div className="absolute top-1.5 left-7 w-11 h-11 rounded-full bg-[#E2F0D9] border-[3px] border-[#3B592D] flex items-center justify-center transition-transform duration-500 ease-out group-hover:-translate-y-2 z-0 shadow-[0_4px_0_rgba(59,89,45,0.2)]">
          <div className="w-6 h-6 rounded-full bg-white flex items-center justify-center border-2 border-[#3B592D]">
            <div className="w-3.5 h-3.5 rounded-full bg-[#2D2D2D] relative">
              {/* Большой мультяшный блик */}
              <div className="w-2 h-2 rounded-full bg-white absolute top-0 left-0" />
              {/* Маленький дополнительный блик */}
              <div className="w-0.5 h-0.5 rounded-full bg-white absolute bottom-0.5 right-0.5" />
            </div>
          </div>
        </div>
        
        {/* Правый глаз */}
        <div className="absolute top-1.5 left-18 w-11 h-11 rounded-full bg-[#E2F0D9] border-[3px] border-[#3B592D] flex items-center justify-center transition-transform duration-500 ease-out group-hover:-translate-y-2.5 z-0 shadow-[0_4px_0_rgba(59,89,45,0.2)]">
          <div className="w-6 h-6 rounded-full bg-white flex items-center justify-center border-2 border-[#3B592D]">
            <div className="w-3.5 h-3.5 rounded-full bg-[#2D2D2D] relative">
              <div className="w-2 h-2 rounded-full bg-white absolute top-0 left-0" />
              <div className="w-0.5 h-0.5 rounded-full bg-white absolute bottom-0.5 right-0.5" />
            </div>
          </div>
        </div>

        {/* --- ОБЪЁМНЫЕ ЛАПКИ (С ЧЁТКИМ КОНТУРОМ) --- */}
        {/* Левая лапка */}
        <div className="absolute -left-2.5 top-28 w-4.5 h-10 rounded-l-xl bg-[#E2F0D9] border-[3px] border-r-0 border-[#3B592D] z-20 transition-transform duration-500 ease-out group-hover:-translate-x-1 origin-right flex flex-col justify-between py-1 px-0.5 shadow-[-2px_3px_0_rgba(59,89,45,0.15)]">
          <div className="w-1.5 h-1.5 rounded-full bg-[#3B592D]/40" />
          <div className="w-1.5 h-1.5 rounded-full bg-[#3B592D]/40" />
        </div>

        {/* Правая лапка */}
        <div className="absolute -right-2.5 top-28 w-4.5 h-10 rounded-r-xl bg-[#E2F0D9] border-[3px] border-l-0 border-[#3B592D] z-20 transition-transform duration-500 ease-out group-hover:translate-x-1 origin-left flex flex-col justify-between py-1 px-0.5 shadow-[2px_3px_0_rgba(59,89,45,0.15)]">
          <div className="w-1.5 h-1.5 rounded-full bg-[#3B592D]/40" />
          <div className="w-1.5 h-1.5 rounded-full bg-[#3B592D]/40" />
        </div>

        {/* --- ТЕЛО ЖАБКИ / КАРТОЧКА --- */}
        {/* Адаптивный внутренний отступ p-3 (мобильные) -> sm:p-4 (планшеты/ПК) */}
        <article className="flex flex-col justify-between w-full md:max-w-sm overflow-hidden rounded-2xl border-[3px] border-[#3B592D] bg-white p-3 sm:p-4 shadow-[0_5px_0_#3B592D] transition-all duration-500 ease-out group-hover:shadow-[0_8px_0_#3B592D] group-hover:bg-[#F2FBEB] select-none relative z-10">
          
          {/* Внутренний глянцевый блик по верху карточки (стиль стикера) */}
          <div className="absolute top-1 left-4 right-4 h-1 bg-white/60 rounded-full z-20 pointer-events-none" />

          {/* Контейнер изображения с чёткой внутренней обводкой */}
          <div className="relative w-full mb-3 sm:mb-4 overflow-hidden rounded-xl bg-[#FF5A00]/5 border-2 border-[#3B592D]/30 shadow-inner">
            <AspectRatio ratio={12 / 7}>
              <Image
                src={image}
                alt={title}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                priority={postId < 3}
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </AspectRatio>
          </div>

          {/* Текстовый блок + Румяные щёчки */}
          <div className="flex-1 flex flex-col mb-3 sm:mb-4 relative">
            {/* Левая щека */}
            <div className="absolute -left-1 top-1 w-3.5 h-2.5 rounded-full bg-[#FFB6C1] opacity-0 transition-opacity duration-500 ease-out group-hover:opacity-100" />
            {/* Правая щека */}
            <div className="absolute -right-1 top-1 w-3.5 h-2.5 rounded-full bg-[#FFB6C1] opacity-0 transition-opacity duration-500 ease-out group-hover:opacity-100" />

            {/* Адаптивный шрифт заголовка: text-base -> sm:text-lg */}
            <h3 className="text-base sm:text-lg font-extrabold tracking-tight text-[#2D2D2D] line-clamp-1 mb-1 transition-colors duration-500 group-hover:text-[#FF5A00] px-1">
              {title}
            </h3>
            <div className="px-1">
              {/* Адаптивный шрифт описания: text-xs -> sm:text-sm */}
              <p className="text-xs sm:text-sm font-medium text-[#555555] line-clamp-2 leading-relaxed">
                {description}
              </p>
            </div>
          </div>

          {/* Статистика и кнопки */}
          <div className="space-y-3 sm:space-y-3.5">
            {/* Контрастная мультяшная плашка статистики (текст сжимается до xs/2xs на мобильных) */}
            <div className="flex items-center justify-between text-[10px] sm:text-xs font-bold text-[#3B592D] px-1 bg-[#80B456]/15 py-1.5 rounded-lg border-2 border-[#3B592D]/20">
              <div className="flex items-center gap-1 sm:gap-1.5 ml-1 sm:ml-2" title="завантаження">
                <ArrowDown size={14} strokeWidth={2.5} className="text-[#FF5A00] shrink-0" />
                <span className="line-clamp-1">{countDownloads.toLocaleString()} завантажень</span>
              </div>
              <div className="flex items-center gap-1 sm:gap-1.5 mr-1 sm:mr-2" title="купівлі">
                <Handbag size={14} strokeWidth={2.5} className="text-[#FF5A00] shrink-0" />
                <span className="line-clamp-1">{countPurchases.toLocaleString()} придбано</span>
              </div>
            </div>

            {/* Фирменные кнопки Frogo, идеально встающие в ряд даже на маленьких экранах */}
            <div className="flex gap-2 w-full">
              <Button
                variant="outline"
                size="sm"
                onClick={(e) => handleAction(e, () => console.log('Редагувати', postId))}
                className="flex-1 font-bold text-[11px] sm:text-xs border-2 border-[#FF5A00] text-[#FF5A00] hover:bg-[#FF5A00]/5 hover:text-[#FF5A00] rounded-xl transition-all duration-300 active:scale-[0.95] h-8 sm:h-9 bg-white shadow-[0_2px_0_#FF5A00] px-2"
              >
                <Pencil className="mr-1 h-3 w-3 sm:h-3.5 sm:w-3.5 shrink-0" strokeWidth={2.5} />
                Редагувати
              </Button>
              
              <Button
                size="sm"
                onClick={(e) => handleAction(e, () => onAddToCart?.(postId))}
                className="flex-1 font-bold text-[11px] sm:text-xs bg-[#FF5A00] hover:bg-[#e04f00] text-white rounded-xl transition-all active:scale-[0.95] h-8 sm:h-9 border-2 border-[#3B592D]/10 shadow-[0_2px_0_#b33f00] px-2"
              >
                <Handbag className="mr-1 h-3 w-3 sm:h-3.5 sm:w-3.5 shrink-0" strokeWidth={2.5} />
                Кошик
              </Button>
            </div>
          </div>

        </article>
      </div>
    </Link>
  );
}
