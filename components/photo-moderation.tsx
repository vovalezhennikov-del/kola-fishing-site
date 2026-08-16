"use client";

import { useState } from "react";
import { Check, X } from "lucide-react";
import { createSupabaseBrowserClient } from "@/lib/supabase-browser";

export type ModerationPhoto = { id:string; guide_slug:string; caption:string|null; signedUrl:string };

export function PhotoModeration({ initialPhotos, adminId }:{ initialPhotos:ModerationPhoto[]; adminId:string }){
  const [photos,setPhotos]=useState(initialPhotos);
  async function decide(id:string,status:"approved"|"rejected"){
    const client=createSupabaseBrowserClient();
    const {error}=await client.from("album_photos").update({status,reviewed_at:new Date().toISOString(),reviewed_by:adminId}).eq("id",id);
    if(!error)setPhotos(current=>current.filter(photo=>photo.id!==id));
  }
  if(!photos.length)return <div className="rounded-3xl border border-dashed border-white/15 p-12 text-center text-slate-400">Новых фотографий на проверку нет.</div>;
  return <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">{photos.map(photo=><article key={photo.id} className="overflow-hidden rounded-3xl border border-white/10 bg-[#0b1b25]"><img src={photo.signedUrl} alt="Фотография пользователя на модерации" className="aspect-[4/3] w-full object-cover"/><div className="p-5"><p className="text-xs font-black uppercase tracking-wider text-orange-400">{photo.guide_slug}</p><p className="mt-2 min-h-12 text-sm text-slate-300">{photo.caption||"Без подписи"}</p><div className="mt-5 grid grid-cols-2 gap-2"><button onClick={()=>decide(photo.id,"approved")} className="flex items-center justify-center gap-2 rounded-full bg-emerald-500 px-3 py-2 text-sm font-black text-[#07131b]"><Check size={16}/>Принять</button><button onClick={()=>decide(photo.id,"rejected")} className="flex items-center justify-center gap-2 rounded-full border border-red-400/40 px-3 py-2 text-sm font-black text-red-300"><X size={16}/>Отклонить</button></div></div></article>)}</div>;
}
