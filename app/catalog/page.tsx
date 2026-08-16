import type { Metadata } from "next";
import { CatalogFilters } from "@/components/catalog-filters";
import { SiteHeader } from "@/components/site-header";
import { VipGuideCard } from "@/components/vip-guide-card";
import { guides } from "@/lib/guides";

export const metadata: Metadata = { title: "Каталог маршрутов" };

export default function CatalogPage() {
  const vipGuide=guides.find(guide=>guide.vip);
  return <main className="min-h-screen"><SiteHeader/><section className="mx-auto max-w-7xl px-5 pb-24 pt-36 lg:px-8"><p className="eyebrow">Каталог</p><h1 className="section-title">Выберите свой маршрут</h1><p className="mt-5 max-w-2xl text-lg leading-8 text-slate-400">Фильтруйте по рыбе, сложности, длительности и сезону. Точные координаты и карта открываются после покупки.</p>{vipGuide&&<section className="mt-14"><div className="flex items-center gap-3"><span className="grid size-11 place-items-center rounded-full bg-amber-300 text-[#171307]"><span className="text-2xl">♛</span></span><div><p className="text-xs font-black uppercase tracking-[.22em] text-amber-300">Особая коллекция</p><h2 className="text-3xl font-black uppercase text-white">VIP-гайды</h2></div></div><VipGuideCard guide={vipGuide}/></section>}<section className="mt-20"><p className="eyebrow">Все направления</p><h2 className="mt-3 text-3xl font-black uppercase text-white">Обычные гайды</h2><CatalogFilters/></section></section></main>;
}
