import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, Download, Map, ShieldCheck, Smartphone, Star } from "lucide-react";
import { GuideCard } from "@/components/guide-card";
import { SiteHeader } from "@/components/site-header";
import { guides } from "@/lib/guides";

export default function Home() {
  return (
    <main>
      <SiteHeader />
      <section className="relative flex min-h-[820px] items-end overflow-hidden pt-24 lg:min-h-screen lg:items-center">
        <Image src="/kola-hero.png" alt="Рыбак на берегу тундрового озера" fill priority className="object-cover" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(4,14,20,.98)_0%,rgba(4,14,20,.82)_36%,rgba(4,14,20,.22)_72%),linear-gradient(0deg,#07131b_0%,transparent_38%)]" />
        <div className="relative mx-auto w-full max-w-7xl px-5 pb-20 lg:px-8 lg:pb-0">
          <div className="max-w-3xl">
            <p className="mb-5 flex items-center gap-3 text-xs font-bold uppercase tracking-[.28em] text-orange-500"><span className="h-px w-10 bg-orange-500" />Проверено личным опытом</p>
            <h1 className="text-4xl font-black uppercase leading-[.95] tracking-[-.04em] text-white sm:text-6xl lg:text-[72px]">
              Кольский п-ов.<br /><span className="text-orange-500">Все маршруты и гид</span><br />в вашем кармане.
            </h1>
            <p className="mt-7 max-w-2xl text-base leading-7 text-slate-300 sm:text-lg sm:leading-8">Все секретные локации, тропы и дороги проверены личным опытом. Точные координаты, GPX-треки, фотографии, советы по снастям и перспективные точки. Здесь собрано 25 лет колоссального опыта рыбалки по Мурманской области.</p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link href="/catalog" className="inline-flex items-center justify-center gap-3 rounded-full bg-orange-500 px-7 py-4 font-extrabold text-[#07131b] transition hover:bg-orange-400">Выбрать маршрут <ArrowRight size={19} /></Link>
              <Link href="/guides/paliya" className="inline-flex items-center justify-center rounded-full border border-white/25 bg-white/5 px-7 py-4 font-bold text-white backdrop-blur transition hover:bg-white/10">Посмотреть пример</Link>
            </div>
            <div className="mt-12 grid max-w-2xl grid-cols-3 divide-x divide-white/15 border-y border-white/15 py-5">
              {[['13,56 км','проверенный трек'],['2–3 дня','формат похода'],['6/10','сложность']].map(([value,label]) => <div key={label} className="px-4 first:pl-0"><strong className="block text-xl text-white sm:text-2xl">{value}</strong><span className="text-[11px] uppercase tracking-wider text-slate-400">{label}</span></div>)}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-24 lg:px-8" id="about">
        <div className="grid gap-14 lg:grid-cols-[.8fr_1.2fr] lg:items-end">
          <div><p className="eyebrow">Не статья, а цифровой проводник</p><h2 className="section-title">Ты знаешь,<br />как добраться</h2></div>
          <p className="max-w-2xl text-lg leading-8 text-slate-400">Мы уже разведали дорогу и собрали то, что обычно приходится искать по форумам: подъезд, парковку, пешую часть, ориентиры, точки ловли, связь, риски и варианты возвращения.</p>
        </div>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            [Map,"Карта и координаты","Открываются только после покупки."],
            [Download,"GPX и PDF","Файлы доступны в личном кабинете."],
            [Smartphone,"Мобильный режим","Крупные элементы и быстрый доступ в дороге."],
            [ShieldCheck,"Честные условия","Шанс на рыбалку без обещаний улова."],
          ].map(([Icon,title,text]) => { const I = Icon as typeof Map; return <div key={String(title)} className="rounded-3xl border border-white/10 bg-white/[.035] p-6"><I className="text-orange-500" /><h3 className="mt-7 text-lg font-bold text-white">{String(title)}</h3><p className="mt-2 text-sm leading-6 text-slate-400">{String(text)}</p></div> })}
        </div>
      </section>

      <section className="border-y border-white/10 bg-[#091923] py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="flex items-end justify-between gap-6"><div><p className="eyebrow">Каталог</p><h2 className="section-title">Маршруты Кольского</h2></div><Link href="/catalog" className="hidden items-center gap-2 font-bold text-orange-400 sm:flex">Все маршруты <ArrowRight size={18}/></Link></div>
          <div className="mt-10 grid gap-6 lg:grid-cols-3">{guides.map((guide) => <GuideCard guide={guide} key={guide.slug} />)}</div>
        </div>
      </section>

      <section id="how" className="mx-auto max-w-7xl px-5 py-24 lg:px-8">
        <p className="eyebrow">Как это работает</p><h2 className="section-title">От выбора до первой точки</h2>
        <div className="mt-12 grid gap-8 lg:grid-cols-3">{[
          ["01","Выбираешь маршрут","Сравниваешь рыбу, сезон, сложность, километраж и формат."],
          ["02","Покупаешь через ЮKassa","Доступ закрепляется за твоим аккаунтом после подтверждения оплаты."],
          ["03","Открываешь проводник","Онлайн-гайд, персональный PDF и GPX появляются в кабинете."],
        ].map(([n,t,d]) => <div key={n} className="border-t border-white/15 pt-6"><span className="text-sm font-black text-orange-500">{n}</span><h3 className="mt-8 text-2xl font-bold text-white">{t}</h3><p className="mt-3 leading-7 text-slate-400">{d}</p></div>)}</div>
      </section>

      <section id="safety" className="mx-auto mb-24 max-w-7xl px-5 lg:px-8"><div className="overflow-hidden rounded-[36px] border border-orange-500/20 bg-[radial-gradient(circle_at_top_right,rgba(249,115,22,.2),transparent_36%),#0b1b25] p-8 sm:p-12"><div className="grid gap-10 lg:grid-cols-[1fr_.8fr]"><div><p className="eyebrow">Перед выходом</p><h2 className="section-title">Север не прощает беспечности</h2><p className="mt-5 max-w-2xl text-slate-300">Гайд помогает подготовиться, но не заменяет личную оценку погоды, состояния дороги и своих возможностей.</p></div><ul className="space-y-4">{["Офлайн-карта и заряженный телефон","Запасной способ навигации","Одежда под резкую смену погоды","Сообщить близким план возвращения"].map(x => <li key={x} className="flex gap-3 text-slate-200"><Check className="shrink-0 text-orange-500" size={20}/>{x}</li>)}</ul></div></div></section>

      <section className="mx-auto mb-24 max-w-7xl px-5 lg:px-8"><div className="flex flex-col items-start justify-between gap-8 rounded-[36px] border border-white/10 bg-[radial-gradient(circle_at_left,rgba(56,137,168,.22),transparent_42%),#0b1b25] p-8 sm:p-12 lg:flex-row lg:items-center"><div><p className="eyebrow">Ориентиры без раскрытия секретов</p><h2 className="mt-3 text-4xl font-black uppercase tracking-tight sm:text-5xl">Карта Севера</h2><p className="mt-4 max-w-2xl leading-7 text-slate-400">Посмотрите, в какой части Кольского находится маршрут. Вместо точек показываем безопасные зоны радиусом 100 км.</p></div><Link href="/map" className="shrink-0 rounded-full bg-orange-500 px-7 py-4 font-black text-[#07131b]">Открыть карту Севера →</Link></div></section>

      <footer className="border-t border-white/10 px-5 py-10 text-sm text-slate-500"><div className="mx-auto flex max-w-7xl flex-col justify-between gap-5 sm:flex-row"><span>© 2026 Рыбалка на Кольском</span><span>Маршруты дают шанс на хорошую рыбалку, но не гарантируют улов.</span></div></footer>
    </main>
  );
}
