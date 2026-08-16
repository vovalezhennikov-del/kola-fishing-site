import Link from "next/link";
import { Download, Map, Smartphone } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
export { default } from "@/components/account-content";
export const dynamic = "force-dynamic";

function LegacyAccountPage() {
  return <main className="min-h-screen"><SiteHeader/><section className="mx-auto max-w-7xl px-5 pb-24 pt-36 lg:px-8"><p className="eyebrow">Личный кабинет</p><h1 className="section-title">Ваши маршруты</h1><div className="mt-10 grid gap-5 lg:grid-cols-[1fr_320px]"><div className="rounded-3xl border border-white/10 bg-[#0b1b25] p-7"><div className="flex flex-col justify-between gap-6 sm:flex-row"><div><span className="text-xs font-bold uppercase text-orange-500">Демо доступа</span><h2 className="mt-2 text-3xl font-black">Палия · четыре озера</h2><p className="mt-2 text-slate-400">После оплаты здесь откроются онлайн-гайд и персональные файлы.</p></div><Link href="/guides/paliya" className="h-fit rounded-full border border-white/15 px-5 py-3 text-center text-sm font-bold">Открыть гайд</Link></div><div className="mt-7 grid gap-3 sm:grid-cols-3">{[[Smartphone,"Режим в дороге"],[Download,"PDF с ID"],[Map,"Скачать GPX"]].map(([Icon,t])=>{const I=Icon as typeof Map; return <button disabled key={String(t)} className="flex items-center gap-3 rounded-2xl bg-white/5 p-4 text-left text-sm font-bold text-slate-500"><I size={19}/>{String(t)}</button>})}</div></div><aside className="rounded-3xl border border-white/10 p-6"><h2 className="font-bold">Профиль покупателя</h2><p className="mt-3 text-sm leading-6 text-slate-400">Вход, история покупок, чеки, избранное и настройки устройств появятся после подключения Supabase.</p></aside></div></section></main>;
}
