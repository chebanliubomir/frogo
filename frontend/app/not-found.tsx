'use client';

import { ArrowLeft, Home } from 'lucide-react'
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function NotFound() {
  return (
    /* Убрали огромный min-h и заменили py-12 на компактный py-4 */
    <div className="flex flex-col items-center justify-center mt-16 w-full px-4 md:px-8 text-center select-none py-4 my-auto">
      
      {/* Кастомная анимация покачивания стрелки компаса */}
      <style>{`
        @keyframes glitch-compass {
          0%, 100% { transform: rotate(0deg); }
          12% { transform: rotate(45deg); }
          24% { transform: rotate(-30deg); }
          36% { transform: rotate(85deg); }
          48% { transform: rotate(35deg); }
          60% { transform: rotate(120deg); }
          72% { transform: rotate(70deg); }
          84% { transform: rotate(-15deg); }
          92% { transform: rotate(20deg); }
        }
        .animate-glitch-compass {
          animation: glitch-compass 5s ease-in-out infinite;
        }
      `}</style>

      {/* Уменьшили нижний отступ с mb-6/mb-8 до mb-4 */}
      <div className="relative mb-4 flex items-center justify-center w-20 h-20 sm:w-24 sm:h-24 md:w-26 md:h-26 rounded-full border-2 border-[#FF5A00]/40 bg-[#FF5A00]/5 transition-all">
        <svg 
          viewBox="0 0 100 100" 
          className="w-12 h-12 sm:w-14 sm:h-14 md:w-15 md:h-15 text-[#FF5A00] transition-all"
          fill="none" 
          stroke="currentColor" 
          strokeLinecap="round"
        >
          <circle cx="50" cy="50" r="45" strokeWidth="2" className="opacity-20" />
          <line x1="50" y1="5" x2="50" y2="10" strokeWidth="2" />
          <line x1="50" y1="90" x2="50" y2="95" strokeWidth="2" className="opacity-40" />

          <g className="animate-glitch-compass" style={{ transformOrigin: '50px 50px' }}>
            <path d="M50 15 L54 50 L46 50 Z" fill="currentColor" />
            <path d="M50 85 L54 50 L46 50 Z" fill="currentColor" className="opacity-30" />
            <circle cx="50" cy="50" r="2" fill="#FFFDF6" />
          </g>
        </svg>
      </div>

      {/* Отрезали лишние отступы у заголовков */}
      <h1 className="text-6xl sm:text-7xl md:text-8xl font-black text-[#FF5A00] tracking-tight mb-1 selection:bg-[#FF5A00]/20 transition-all leading-none">
        404
      </h1>

      <h2 className="text-xl font-semibold tracking-tight text-[#2D2D2D] sm:text-2xl mb-2 transition-all leading-tight">
        Сторінку не знайдено
      </h2>

      {/* Снизили нижний отступ с mb-8 до mb-5 */}
      <p className="text-muted-foreground text-xs sm:text-sm md:text-base max-w-[280px] sm:max-w-md mb-5 leading-relaxed text-[#666666] transition-all">
        Вибачте, але сторінка, яку ви шукаєте, не існує або була переміщена.
        Перевірте правильність введеної адреси.
      </p>

      <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto max-w-[280px] sm:max-w-none justify-center">
        <Link href="/home" className="w-full sm:w-auto">
          <Button
            size="lg"
            className="w-full sm:w-44 flex bg-[#FF5A00] hover:bg-[#e04f00] text-white font-medium rounded-xl shadow-md shadow-[#FF5A00]/10 transition-all active:scale-[0.98] text-sm sm:text-base"
          >
            <Home className="mr-2 h-4 w-4 shrink-0" />
            На головну
          </Button>
        </Link>

        <Button
          variant="outline"
          size="lg"
          onClick={() => window.history.back()}
          className="w-full sm:w-44 border-2 border-[#FF5A00] text-[#FF5A00] hover:bg-[#FF5A00]/5 hover:text-[#FF5A00] font-medium rounded-xl transition-all active:scale-[0.98] text-sm sm:text-base"
        >
          <ArrowLeft className="mr-2 h-4 w-4 shrink-0" />
          Назад
        </Button>
      </div>
    </div>
  )
}
