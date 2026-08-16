import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Backpack, Fish, Mail, MapPinned, Route, Search, Send, TentTree } from "lucide-react";
import { SiteHeader } from "@/components/site-header";

export const metadata: Metadata = { title: "О проекте", description: "Путеводитель по рыболовному миру Кольского полуострова, созданный из любви к рыбалке и Северу." };

const steps = [
  { icon: Fish, number: "01", title: "Выберите рыбу", text: "Определите, за каким северным трофеем хотите отправиться." },
  { icon: Search, number: "02", title: "Найдите маршрут", text: "Отфильтруйте гайды по сезону, длительности и бюджету." },
  { icon: Backpack, number: "03", title: "Подготовьтесь", text: "Изучите дорогу, снасти, жильё, лагеря и условия поездки." },
  { icon: MapPinned, number: "04", title: "Отправляйтесь", text: "Возьмите готовый маршрут и поезжайте на Север за трофеем." },
];

export default function AboutPage() {
  return <main className="min-h-screen overflow-hidden"><SiteHeader/>
    <section className="relative mx-auto max-w-7xl px-5 pb-20 pt-36 lg:px-8 lg:pb-28 lg:pt-44"><NorthernGraphic/>
      <div className="relative z-10 grid gap-14 lg:grid-cols-[1.08fr_.92fr] lg:items-start">
        <div><p className="eyebrow">О проекте</p><h1 className="section-title max-w-4xl">Путеводитель, созданный из любви к рыбалке и Северу</h1>
          <div className="mt-10 max-w-3xl space-y-6 text-base leading-8 text-slate-300 sm:text-lg">
            <p>Этот путеводитель по рыболовному миру Кольского полуострова создавался прежде всего <strong className="font-extrabold text-white">из любви к рыбалке и нашему Северу</strong>.</p>
            <p>Здесь я постарался собрать всё, что нужно для хорошей рыболовной поездки. Чтобы вам оставалось только взять снасти, приехать на Север — и отправиться за своей рыбой.</p>
            <p>Вам не придётся часами изучать форумы и карты, искать гидов, выяснять состояние дорог, подбирать жильё, лагеря и турбазы, разбираться в сезонах ловли и искать подходящие места. <strong className="font-extrabold text-white">Я постарался собрать всё это за вас в одном месте.</strong></p>
            <p>Выберите, какую рыбу хотите поймать, отфильтруйте подходящие маршруты, изучите условия и выберите свой гайд.</p>
            <p className="border-l-2 border-orange-500 pl-5 text-xl font-bold leading-8 text-white">А дальше всё просто — <strong className="text-orange-400">собирайте снасти и отправляйтесь на Север за своим трофеем.</strong></p>
          </div>
        </div>
        <aside className="relative rounded-[36px] border border-white/10 bg-[radial-gradient(circle_at_top_right,rgba(249,115,22,.18),transparent_38%),#0b1b25] p-6 shadow-2xl shadow-black/20 sm:p-8 lg:sticky lg:top-32">
          <div className="flex items-center justify-between border-b border-white/10 pb-6"><div><p className="text-xs font-black uppercase tracking-[.22em] text-orange-400">Ваш путь</p><h2 className="mt-2 text-2xl font-black uppercase text-white">От мечты до маршрута</h2></div><span className="grid size-12 place-items-center rounded-full bg-orange-500 text-[#07131b]"><Route size={24}/></span></div>
          <div className="relative mt-7 space-y-3 before:absolute before:bottom-8 before:left-[27px] before:top-8 before:w-px before:bg-gradient-to-b before:from-orange-500 before:to-orange-500/5">{steps.map(({icon:Icon,number,title,text})=><div key={number} className="relative flex gap-4 rounded-2xl border border-white/[.07] bg-white/[.035] p-4 transition hover:border-orange-500/30 hover:bg-white/[.055]"><span className="relative z-10 grid size-14 shrink-0 place-items-center rounded-2xl border border-orange-500/25 bg-[#0b1b25] text-orange-400"><Icon size={22}/></span><div><span className="text-[10px] font-black tracking-[.2em] text-orange-500/70">ШАГ {number}</span><h3 className="mt-1 font-black text-white">{title}</h3><p className="mt-1 text-sm leading-6 text-slate-400">{text}</p></div></div>)}</div>
        </aside>
      </div>
    </section>
    <section className="border-y border-white/10 bg-[#091923]"><div className="mx-auto grid max-w-7xl gap-6 px-5 py-16 lg:grid-cols-[1fr_auto] lg:items-center lg:px-8"><div className="flex items-start gap-5"><span className="hidden size-16 shrink-0 place-items-center rounded-2xl border border-orange-500/25 bg-orange-500/10 text-orange-400 sm:grid"><TentTree size={30}/></span><div><p className="eyebrow">Пора на Север</p><h2 className="mt-3 text-3xl font-black uppercase text-white sm:text-4xl">Найдите маршрут для своей рыбалки</h2><p className="mt-3 max-w-2xl text-slate-400">Все важные сведения собраны в одном гайде — от дороги до перспективных точек.</p></div></div><Link href="/catalog" className="inline-flex items-center justify-center gap-3 rounded-full bg-orange-500 px-7 py-4 font-black text-[#07131b] transition hover:bg-orange-400">Перейти в каталог <ArrowRight size={19}/></Link></div></section>
    <section id="contacts" className="scroll-mt-28"><div className="mx-auto grid max-w-7xl gap-8 px-5 py-16 lg:grid-cols-[1fr_1.05fr] lg:items-center lg:px-8"><div><p className="eyebrow">Контакты</p><h2 className="mt-3 text-3xl font-black uppercase text-white">Остались вопросы?</h2><p className="mt-3 max-w-2xl text-slate-400">По вопросам маршрутов, покупки и доступа к материалам свяжитесь с нами удобным способом.</p></div><div className="grid gap-3 sm:grid-cols-2"><a href="https://t.me/kola_fishing51_support" target="_blank" rel="noreferrer" className="group flex items-center gap-4 rounded-2xl border border-sky-400/25 bg-sky-400/[.07] p-5 transition hover:border-sky-400/60 hover:bg-sky-400/10"><span className="grid size-11 shrink-0 place-items-center rounded-xl bg-sky-400 text-[#07131b]"><Send size={21}/></span><span><small className="block text-xs font-bold uppercase tracking-wider text-slate-500">Telegram</small><strong className="mt-1 block text-sm text-white group-hover:text-sky-300">@kola_fishing51_support</strong></span></a><div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[.035] p-5"><span className="grid size-11 shrink-0 place-items-center rounded-xl bg-white/10 text-slate-400"><Mail size={21}/></span><span><small className="block text-xs font-bold uppercase tracking-wider text-slate-500">Яндекс Почта</small><strong className="mt-1 block text-sm text-slate-400">Адрес скоро появится</strong></span></div></div></div></section>
  </main>;
}

function NorthernGraphic(){return <div className="pointer-events-none absolute -right-48 top-20 size-[680px] opacity-20" aria-hidden="true"><svg viewBox="0 0 600 600" className="size-full fill-none stroke-slate-400"><path d="M71 320c23-98 116-185 210-201 82-14 124 31 197 29 38-1 72-18 95-39"/><path d="M38 358c27-121 132-223 248-244 91-16 139 36 217 31 40-2 73-20 97-42"/><path d="M14 403c30-145 148-266 282-290 101-18 153 40 240 34 39-3 70-18 94-39"/><path d="M2 455c32-169 164-308 311-334 111-20 168 43 260 37"/><path d="M29 505c41-175 174-307 318-328 97-14 153 24 230 29"/><path d="M93 548c55-161 178-271 307-286 69-8 119 8 171 20"/></svg></div>}
