"use client";

import { useMemo, useState } from "react";
import { Check, Search, SlidersHorizontal, X } from "lucide-react";
import { GuideCard } from "@/components/guide-card";
import { guides } from "@/lib/guides";

const freshwaterFish = [
  "Палия", "Сёмга", "Кумжа", "Форель", "Горбуша", "Сиг", "Ряпушка",
  "Хариус", "Корюшка", "Щука", "Окунь", "Налим", "Плотва", "Язь", "Гольян",
];
const seaFish = [
  "Треска", "Пикша", "Сайда", "Зубатка", "Палтус", "Камбала",
  "Морской окунь", "Сельдь", "Мойва",
];
const months = [
  "Январь", "Февраль", "Март", "Апрель", "Май", "Июнь",
  "Июль", "Август", "Сентябрь", "Октябрь", "Ноябрь", "Декабрь",
];
const durations = ["Любая", "1 день", "1–2 дня", "2–3 дня", "3–4 дня", "Неделя"];
const allFish = [...freshwaterFish, ...seaFish];
const MIN_BUDGET = 5000;
const MAX_BUDGET = 200000;

export function CatalogFilters() {
  const [selectedFish, setSelectedFish] = useState<string[]>([]);
  const [fishSearch, setFishSearch] = useState("");
  const [duration, setDuration] = useState("Любая");
  const [season, setSeason] = useState("Любой месяц");
  const [budgetMin, setBudgetMin] = useState(MIN_BUDGET);
  const [budgetMax, setBudgetMax] = useState(MAX_BUDGET);
  const [filtersOpen, setFiltersOpen] = useState(false);

  const filtered = useMemo(() => guides.filter((guide) => !guide.vip || selectedFish.length > 0).filter((guide) => {
    const fishMatch = selectedFish.length === 0 || selectedFish.some(fish => normalizeFish(guide.fish) === normalizeFish(fish));
    const durationMatch = duration === "Любая" || guide.duration === duration;
    const seasonMatch = season === "Любой месяц" || guideSeasonIncludesMonth(guide.season, season);
    const budgetMatch = guide.budgetMin <= budgetMax && guide.budgetMax >= budgetMin;
    return fishMatch && durationMatch && seasonMatch && budgetMatch;
  }), [selectedFish, duration, season, budgetMin, budgetMax]);

  const visibleFish = allFish.filter(fish => normalizeFish(fish).includes(normalizeFish(fishSearch)));
  const toggleFish = (fish: string) => setSelectedFish(current => current.includes(fish) ? current.filter(item => item !== fish) : [...current, fish]);
  const reset = () => { setSelectedFish([]); setFishSearch(""); setDuration("Любая"); setSeason("Любой месяц"); setBudgetMin(MIN_BUDGET); setBudgetMax(MAX_BUDGET); };

  return (
    <div className="mt-10 grid gap-8 lg:grid-cols-[280px_1fr]">
      <button onClick={() => setFiltersOpen(!filtersOpen)} className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-5 py-4 font-bold lg:hidden">
        <span className="flex items-center gap-2"><SlidersHorizontal size={18}/> Фильтры</span><span>{filtered.length}</span>
      </button>
      <aside className={`${filtersOpen ? "block" : "hidden"} h-fit rounded-3xl border border-white/10 bg-[#0b1b25] p-6 lg:block lg:sticky lg:top-28`}>
        <div className="flex items-center justify-between"><h2 className="text-xl font-black">Фильтры</h2><button onClick={reset} className="text-xs font-bold text-orange-400">Сбросить</button></div>
        <Filter title={`Рыба${selectedFish.length ? ` · выбрано ${selectedFish.length}` : ""}`}><div className="w-full rounded-2xl border border-white/10 bg-[#102530] p-2"><label className="flex items-center gap-2 rounded-xl border border-white/10 bg-[#091a23] px-3"><Search size={15} className="text-slate-500"/><input value={fishSearch} onChange={e => setFishSearch(e.target.value)} placeholder="Найти рыбу" className="min-w-0 flex-1 bg-transparent py-3 text-sm text-white outline-none placeholder:text-slate-600"/></label>{selectedFish.length > 0 && <div className="flex flex-wrap gap-1.5 px-1 pt-2">{selectedFish.map(fish => <button key={fish} onClick={() => toggleFish(fish)} className="flex items-center gap-1 rounded-full bg-orange-500 px-2.5 py-1 text-[11px] font-black text-[#07131b]">{fish}<X size={11}/></button>)}</div>}<div className="mt-2 max-h-48 overflow-y-auto pr-1">{visibleFish.map(fish => { const active = selectedFish.includes(fish); return <button key={fish} onClick={() => toggleFish(fish)} className={`mb-1 flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-xs font-bold transition ${active ? "bg-orange-500/15 text-orange-300" : "text-slate-300 hover:bg-white/5"}`}><span>{fish}</span><span className={`grid size-5 place-items-center rounded border ${active ? "border-orange-500 bg-orange-500 text-[#07131b]" : "border-white/15"}`}>{active && <Check size={13}/>}</span></button>})}{visibleFish.length === 0 && <p className="p-3 text-center text-xs text-slate-500">Ничего не найдено</p>}</div></div></Filter>
        <Filter title="Длительность"><select aria-label="Длительность маршрута" value={duration} onChange={e => setDuration(e.target.value)} className="w-full rounded-xl border border-white/10 bg-[#102530] px-3 py-3 text-sm font-bold text-slate-200 outline-none focus:border-orange-500">{durations.map(x => <option key={x}>{x}</option>)}</select></Filter>
        <Filter title="Сезон"><select aria-label="Месяц рыбалки" value={season} onChange={e => setSeason(e.target.value)} className="w-full rounded-xl border border-white/10 bg-[#102530] px-3 py-3 text-sm font-bold text-slate-200 outline-none focus:border-orange-500"><option>Любой месяц</option>{months.map(x => <option key={x}>{x}</option>)}</select></Filter>
        <Filter title="Бюджет рыбалки"><div className="w-full"><div className="mb-3 flex items-center justify-between gap-2 text-sm font-black text-white"><span>{formatMoney(budgetMin)}</span><span className="text-slate-600">—</span><span>{formatMoney(budgetMax)}</span></div><label className="mb-3 block text-[11px] font-bold text-slate-500">Минимальный бюджет<input aria-label="Минимальный бюджет" type="range" min={MIN_BUDGET} max={MAX_BUDGET} step="5000" value={budgetMin} onChange={e => setBudgetMin(Math.min(Number(e.target.value), budgetMax))} className="mt-2 block w-full accent-orange-500"/></label><label className="block text-[11px] font-bold text-slate-500">Максимальный бюджет<input aria-label="Максимальный бюджет" type="range" min={MIN_BUDGET} max={MAX_BUDGET} step="5000" value={budgetMax} onChange={e => setBudgetMax(Math.max(Number(e.target.value), budgetMin))} className="mt-2 block w-full accent-orange-500"/></label></div></Filter>
        <div className="mt-7 border-t border-white/10 pt-5 text-xs leading-5 text-slate-500">Основные пресноводные, проходные и морские виды рыболовных маршрутов Мурманской области.</div>
      </aside>
      <div>
        <div className="mb-5 flex items-center justify-between text-sm text-slate-400"><span>Найдено маршрутов: {filtered.length}</span><button onClick={reset} className="flex items-center gap-1 lg:hidden"><X size={15}/> Очистить</button></div>
        {filtered.length ? <div className="grid gap-6 xl:grid-cols-2">{filtered.map(guide => <GuideCard key={guide.slug} guide={guide}/>)}</div> : <div className="rounded-3xl border border-dashed border-white/15 p-12 text-center text-slate-400">По этим условиям маршрутов пока нет.</div>}
      </div>
    </div>
  );
}

function Filter({ title, children }: { title: string; children: React.ReactNode }) { return <div className="mt-7"><h3 className="mb-3 text-xs font-black uppercase tracking-widest text-slate-400">{title}</h3><div className="flex flex-wrap gap-2">{children}</div></div> }

function normalizeFish(value: string) {
  return value
    .toLocaleLowerCase("ru-RU")
    .replace(/\s*\([^)]*\)/g, "")
    .replace(/семга|лосось/g, "сёмга")
    .trim();
}

function formatMoney(value: number) {
  return `${value.toLocaleString("ru-RU")} ₽`;
}

function guideSeasonIncludesMonth(guideSeason: string, selectedMonth: string) {
  const normalized = guideSeason.toLocaleLowerCase("ru-RU");
  const selectedIndex = months.indexOf(selectedMonth);
  if (selectedIndex < 0) return true;
  if (normalized.includes(selectedMonth.toLocaleLowerCase("ru-RU"))) return true;
  const found = months.map((month, index) => ({ month: month.toLocaleLowerCase("ru-RU"), index })).filter(({ month }) => normalized.includes(month));
  if (found.length < 2) return false;
  const start = found[0].index;
  const end = found[found.length - 1].index;
  return start <= end ? selectedIndex >= start && selectedIndex <= end : selectedIndex >= start || selectedIndex <= end;
}
