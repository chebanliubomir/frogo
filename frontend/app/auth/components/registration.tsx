"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface IRegistration {
  login: boolean;
  setLogin: (e: boolean) => void;
}

export default function Registration({ login, setLogin }: IRegistration) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] p-4">
      <div className="w-full max-w-md bg-white border border-slate-100 rounded-2xl p-6 md:p-8 shadow-sm">

        <div className="text-center mb-6">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">Реєстрація акаунту</h2>
          <p className="text-sm text-slate-500 mt-1">Створіть новий профіль для початку</p>
        </div>

        <form className="flex flex-col gap-4" onSubmit={(e) => e.preventDefault()}>
          <div className="space-y-1.5">
            <label className="text-sm font-medium text-slate-700">Ім'я</label>
            <Input
              type="Ім'я"
              placeholder="Вася Пупкін"
              className="w-full focus-visible:ring-amber-500"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-sm font-medium text-slate-700">Email</label>
            <Input
              type="email"
              placeholder="your@email.com"
              className="w-full focus-visible:ring-amber-500"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-sm font-medium text-slate-700">Пароль</label>
            <Input
              type="password"
              placeholder="••••••••"
              className="w-full focus-visible:ring-amber-500"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-sm font-medium text-slate-700">Підтвердіть пароль</label>
            <Input
              type="password"
              placeholder="••••••••"
              className="w-full focus-visible:ring-amber-500"
            />
          </div>

          <Button
            type="submit"
            className="w-full mt-2 font-medium bg-[#ff5722] hover:bg-[#e64a19] text-white transition-colors"
          >
            Зареєструватися
          </Button>
        </form>

        <div className="flex items-center justify-center gap-1.5 mt-4 text-sm">
          <p className="text-slate-500">Вже є акаунт?</p>
          <button
            type="button"
            onClick={() => setLogin(!login)}
            className="font-medium text-[#ff5722] hover:underline cursor-pointer transition-all"
          >
            Увійти
          </button>
        </div>

      </div>
    </div>
  );
}
