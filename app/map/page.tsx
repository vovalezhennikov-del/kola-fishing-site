import type { Metadata } from "next";
import { RouteMap } from "@/components/route-map";
import { SiteHeader } from "@/components/site-header";

export const metadata:Metadata={title:"Карта Севера"};
export default function MapPage(){return <main className="min-h-screen"><SiteHeader/><section className="mx-auto max-w-7xl px-5 pb-24 pt-36 lg:px-8"><p className="eyebrow">Карта Кольского</p><h1 className="section-title">Куда ведут маршруты</h1><p className="mt-5 max-w-3xl text-lg leading-8 text-slate-400">Показываем общее направление без раскрытия секретных мест. Каждая зона имеет радиус около 100 км, а её центр специально смещён относительно настоящей локации.</p><div className="mt-10"><RouteMap/></div></section></main>}
