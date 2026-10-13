'use client';

import { ArrowLeft, Home, Compass } from 'lucide-react'
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-100px)] px-4 text-center select-none">
      <div className="relative mb-6 flex items-center justify-center w-24 h-24 rounded-full bg-[#FF5A00]/10 text-[#FF5A00] animate-pulse">
        <Compass className="w-12 h-12 stroke-[1.5]" />
      </div>

      <h1 className="text-8xl font-black text-[#FF5A00] tracking-tight mb-2 selection:bg-[#FF5A00]/20">
        404
      </h1>

      <h2 className="text-2xl font-semibold tracking-tight text-[#2D2D2D] sm:text-3xl mb-3">
        Сторінку не знайдено
      </h2>

      <p className="text-muted-foreground text-sm sm:text-base max-w-md mb-8 leading-relaxed text-[#666666]">
        Вибачте, але сторінка, яку ви шукаєте, не існує або була переміщена.
        Перевірте правильність введеної адреси.
      </p>

      <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto justify-center">
        <Link href="/home" className="w-full sm:w-auto">
          <Button
            size="lg"
            className="w-full flex bg-[#FF5A00] hover:bg-[#e04f00] text-white font-medium rounded-xl shadow-md shadow-[#FF5A00]/10 transition-all active:scale-[0.98]"
          >
            <Home className="mr-2 h-4 w-4" />
            На головну
          </Button>
        </Link>


        <Button
          variant="outline"
          size="lg"
          onClick={() => window.history.back()}
          className="border-2 border-[#FF5A00] text-[#FF5A00] hover:bg-[#FF5A00]/5 hover:text-[#FF5A00] font-medium rounded-xl transition-all active:scale-[0.98]"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Назад
        </Button>
      </div>
    </div>
  )
}
