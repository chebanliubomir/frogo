"use client";

import Image from "next/image";
import { AspectRatio } from "../ui/aspect-ratio";
import { ArrowDown, Handbag, Link } from "lucide-react";
import { Button } from "../ui/button";

interface IPost {
  postId: number;
  image: string;
  title: string;
  description: string;
  countDownloads: number;
  countPurchases: number;
  onAddToCart?: (id: number) => void;
}

export default function Post({
  postId,
  image,
  title,
  description,
  countDownloads,
  countPurchases,
  onAddToCart,
}: IPost) {
  return (
    <Link className="w-full" href={`/post/${postId}`} prefetch={false}>
      <article className="flex flex-col justify-between w-full max-w-sm overflow-hidden rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition-all hover:shadow-md dark:border-slate-800 dark:bg-slate-950">

        <div className="relative w-full mb-4 overflow-hidden rounded-lg">
          <AspectRatio ratio={12 / 7}>
            <Image
              src={image}
              alt={title}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              priority={postId < 3}
              className="object-cover bg-amber-950 transition-transform duration-300 hover:scale-105"
            />
          </AspectRatio>
        </div>

        <div className="flex-1 flex flex-col mb-4">
          <h3 className="text-lg font-semibold tracking-tight text-slate-900 dark:text-slate-50 line-clamp-1 mb-1.5">
            {title}
          </h3>
          <p className="text-sm text-slate-500 dark:text-slate-400 line-clamp-2 leading-relaxed">
            {description}
          </p>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between text-sm font-medium text-slate-600 dark:text-slate-400 px-1">
            <div className="flex items-center gap-1.5" title="завантаження">
              <ArrowDown size={16} className="text-slate-400" />
              <span>{countDownloads.toLocaleString()}</span>
            </div>
            <div className="flex items-center gap-1.5" title="купівлі">
              <Handbag size={16} className="text-slate-400" />
              <span>{countPurchases.toLocaleString()}</span>
            </div>
          </div>

          <div className="flex gap-3 w-full">
            <Button
              onClick={() => onAddToCart?.(postId)}
              className="flex-1 font-medium transition-colors"
            >
              Редагувати
            </Button>
            <Button
              onClick={() => onAddToCart?.(postId)}
              className="flex-1 font-medium transition-colors"
            >
              Кошик
            </Button>
          </div>
        </div>

      </article>
    </Link>
  );
}
