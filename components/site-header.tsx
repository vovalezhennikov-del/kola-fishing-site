import Link from "next/link";
import { Compass, Menu, UserRound } from "lucide-react";

const nav = [["Каталог", "/catalog"], ["О проекте", "/about"], ["Как это работает", "/#how"], ["Безопасность", "/#safety"], ["Карта", "/map"], ["Фотоальбом", "/album"], ["Контакты", "/about#contacts"]];

export function SiteHeader() {
  return <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#07131b]/85 backdrop-blur-xl"><div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-5 lg:px-8">
    <Link href="/" className="flex items-center gap-3" aria-label="На главную"><span className="grid size-10 place-items-center rounded-full border border-orange-500/45 bg-orange-500/10 text-orange-500"><Compass size={21}/></span><span><strong className="block text-sm font-extrabold uppercase tracking-[.16em] text-white">Рыбалка</strong><span className="block text-[10px] uppercase tracking-[.28em] text-slate-400">на Кольском</span></span></Link>
    <nav className="hidden items-center gap-8 lg:flex" aria-label="Основная навигация">{nav.map(([label,href])=><Link key={href} href={href} className="text-sm text-slate-300 transition hover:text-white">{label}</Link>)}</nav>
    <div className="flex items-center gap-2"><Link href="/account" className="flex items-center gap-2 rounded-full border border-white/15 px-3 py-2 text-sm text-white transition hover:border-orange-500/60 sm:px-4"><UserRound size={16}/><span className="hidden sm:inline">Кабинет</span></Link><Link href="/catalog" className="hidden rounded-full bg-orange-500 px-4 py-2 text-sm font-bold text-[#07131b] transition hover:bg-orange-400 sm:block">Выбрать маршрут</Link><button className="grid size-10 place-items-center text-white lg:hidden" aria-label="Открыть меню"><Menu/></button></div>
  </div></header>;
}
