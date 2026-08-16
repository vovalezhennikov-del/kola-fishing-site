"use client";

import { useState } from "react";
import Link from "next/link";
import { LockKeyhole, MapPin } from "lucide-react";

const regions = [
  { id:"paliya", name:"Палия · четыре озера", fish:"Палия", x:238, y:414, href:"/guides/paliya", note:"Юго-запад Кольского" },
  { id:"kumzha", name:"Кумжа · тундровые озёра", fish:"Кумжа", x:425, y:315, href:"/catalog", note:"Центральная часть" },
  { id:"harius", name:"Хариус · северные реки", fish:"Хариус", x:310, y:190, href:"/catalog", note:"Северо-западное направление" },
];

export function RouteMap() {
  const [selected,setSelected]=useState(regions[0]);
  return <div className="grid overflow-hidden rounded-[32px] border border-white/10 bg-[#091923] lg:grid-cols-[1fr_330px]">
    <div className="relative min-h-[520px] overflow-hidden bg-[radial-gradient(circle_at_60%_35%,#173848,#081720_62%)] p-3 sm:p-8">
      <div className="absolute left-5 top-5 z-10 rounded-full border border-white/10 bg-[#07131b]/80 px-4 py-2 text-xs font-bold backdrop-blur">Ориентировочные районы · радиус 100 км</div>
      <svg viewBox="0 0 700 560" className="h-full min-h-[500px] w-full" aria-label="Схематичная карта Кольского полуострова">
        <defs><filter id="glow"><feGaussianBlur stdDeviation="8"/></filter><pattern id="grid" width="35" height="35" patternUnits="userSpaceOnUse"><path d="M35 0H0V35" fill="none" stroke="#93b4c1" strokeOpacity=".06"/></pattern></defs>
        <rect width="700" height="560" fill="url(#grid)"/>
        <path d="M98 465 C120 430 139 385 142 341 C147 285 176 233 218 198 C264 159 327 129 402 113 C492 94 570 119 620 167 C660 206 666 260 641 306 C617 350 579 374 544 414 C508 455 478 502 426 518 C371 535 323 506 274 491 C224 476 175 493 131 486 Z" fill="#c7dfb1" stroke="#83a777" strokeWidth="4"/>
        <path d="M91 470 C129 447 163 455 198 477" fill="none" stroke="#65b8d6" strokeWidth="14" strokeLinecap="round"/><path d="M160 478 C198 438 224 408 243 367 C260 329 282 294 320 267" fill="none" stroke="#65b8d6" strokeOpacity=".72" strokeWidth="5"/>
        <path d="M466 124 C491 156 498 186 486 217 C475 244 449 257 424 275" fill="none" stroke="#65b8d6" strokeWidth="5"/><path d="M580 170 C560 207 559 240 575 275" fill="none" stroke="#65b8d6" strokeWidth="4"/>
        {regions.map(r => <g key={r.id} onClick={()=>setSelected(r)} className="cursor-pointer">
          <circle cx={r.x} cy={r.y} r="112" fill="#f97316" opacity={selected.id===r.id?".18":".09"} filter="url(#glow)"/>
          <circle cx={r.x} cy={r.y} r="112" fill="none" stroke="#f97316" strokeOpacity={selected.id===r.id?".8":".36"} strokeWidth={selected.id===r.id?4:2} strokeDasharray="9 8"/>
          <circle cx={r.x} cy={r.y} r="12" fill="#f97316"/><circle cx={r.x} cy={r.y} r="23" fill="none" stroke="#f97316" strokeOpacity=".5"/>
        </g>)}
        <g fill="#dce7eb" fontSize="14" fontWeight="700"><text x="190" y="461">Кандалакша</text><text x="145" y="391">Зареченск</text><text x="270" y="155">Мурманск</text><text x="445" y="290">Ловозеро</text></g>
        <g fill="#9ab2bd" fontSize="12"><text x="84" y="520">Белое море</text><text x="520" y="105">Баренцево море</text></g>
      </svg>
    </div>
    <aside className="flex flex-col justify-between border-t border-white/10 p-7 lg:border-l lg:border-t-0"><div><p className="eyebrow">Выбранный район</p><h2 className="mt-3 text-2xl font-black">{selected.name}</h2><div className="mt-5 flex items-start gap-3 rounded-2xl bg-white/5 p-4"><MapPin className="mt-0.5 shrink-0 text-orange-500" size={19}/><div><strong className="text-sm">{selected.note}</strong><p className="mt-1 text-xs leading-5 text-slate-400">Круг показывает направление, но его центр намеренно не совпадает с точной точкой маршрута.</p></div></div><div className="mt-4 flex items-start gap-3 rounded-2xl bg-orange-500/5 p-4"><LockKeyhole className="mt-0.5 shrink-0 text-orange-500" size={18}/><p className="text-xs leading-5 text-slate-400">Точные координаты, подъезд, трек и точки ловли открываются только после покупки.</p></div></div><Link href={selected.href} className="mt-8 rounded-full bg-orange-500 px-5 py-4 text-center font-black text-[#07131b]">Подробнее о маршруте</Link></aside>
  </div>;
}
