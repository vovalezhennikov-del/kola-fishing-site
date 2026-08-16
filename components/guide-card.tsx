import Image from "next/image";
import Link from "next/link";
import { CalendarDays, Crown, MapPinned, Route, TrendingUp } from "lucide-react";
import type { Guide } from "@/lib/guides";

export function GuideCard({ guide }: { guide: Guide }) {
  return (
    <article className={`group overflow-hidden rounded-[28px] border bg-[#0b1b25] shadow-2xl shadow-black/10 ${guide.vip ? "border-amber-300/50 shadow-amber-500/10" : "border-white/10"}`}>
      <div className="relative aspect-[16/10] overflow-hidden">
        <Image src={guide.image} alt="Северное озеро на маршруте" fill className="object-cover transition duration-700 group-hover:scale-105" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#07131b] via-transparent to-transparent" />
        <span className="absolute left-5 top-5 rounded-full bg-orange-500 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#07131b]">{guide.fish}</span>
        {guide.vip && <span className="absolute right-5 top-5 flex items-center gap-1.5 rounded-full border border-amber-200/50 bg-[#171307]/90 px-3 py-1.5 text-xs font-black uppercase tracking-wider text-amber-300 shadow-lg backdrop-blur"><Crown size={14}/>VIP-гайд</span>}
        <div className="absolute bottom-5 left-5 right-5">
          <h3 className="text-3xl font-black uppercase tracking-tight text-white">{guide.title}</h3>
          <p className="mt-1 text-sm text-slate-300">{guide.subtitle}</p>
        </div>
      </div>
      <div className="p-5">
        <div className="grid grid-cols-2 gap-3 text-sm text-slate-300">
          <span className="flex items-center gap-2"><Route size={16} className="text-orange-500" />{guide.distance} км</span>
          <span className="flex items-center gap-2"><CalendarDays size={16} className="text-orange-500" />{guide.duration}</span>
          <span className="flex items-center gap-2"><TrendingUp size={16} className="text-orange-500" />{guide.difficulty}/10</span>
          <span className="flex items-center gap-2"><MapPinned size={16} className="text-orange-500" />GPX + карта</span>
        </div>
        <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-5">
          <div><span className="text-xs text-slate-500">Полный доступ</span><strong className="block text-xl text-white">{guide.price.toLocaleString("ru-RU")} ₽</strong></div>
          <Link href={`/guides/${guide.slug}`} className="rounded-full border border-orange-500/50 px-5 py-2.5 text-sm font-bold text-orange-400 transition hover:bg-orange-500 hover:text-[#07131b]">Подробнее</Link>
        </div>
      </div>
    </article>
  );
}
