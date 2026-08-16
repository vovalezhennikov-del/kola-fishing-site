import type { Metadata } from "next";
import Link from "next/link";
import { Camera, LockKeyhole } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { PhotoUpload } from "@/components/photo-upload";
import { createSupabaseServerClient } from "@/lib/supabase-server";

export const metadata:Metadata={title:"Фотоальбом",description:"Фотографии пользователей с рыболовных маршрутов Кольского полуострова."};

export default async function AlbumPage(){
  const client=await createSupabaseServerClient();
  const {data:{user}}=await client.auth.getUser();
  const {data:photos}=await client.from("album_photos").select("id,guide_slug,caption,storage_path,created_at").eq("status","approved").order("created_at",{ascending:false});
  const gallery=await Promise.all((photos??[]).map(async photo=>{const {data}=await client.storage.from("fishing-album").createSignedUrl(photo.storage_path,3600);return {...photo,signedUrl:data?.signedUrl??""}}));
  let purchases:{guide_slug:string}[]=[];
  if(user){const {data}=await client.from("purchases").select("guide_slug").eq("status","paid");purchases=data??[];}
  return <main className="min-h-screen"><SiteHeader/><section className="mx-auto max-w-7xl px-5 pb-24 pt-36 lg:px-8"><p className="eyebrow">Фотоальбом</p><h1 className="section-title">Ваши истории с Севера</h1><p className="mt-5 max-w-3xl text-lg leading-8 text-slate-400">Настоящие фотографии участников с маршрутов. Каждый снимок проходит проверку перед публикацией.</p>
    <div className="mt-10">{user&&purchases.length?<PhotoUpload purchases={purchases}/>:<div className="flex flex-col justify-between gap-5 rounded-3xl border border-white/10 bg-white/[.035] p-6 sm:flex-row sm:items-center"><div className="flex gap-4"><span className="grid size-11 shrink-0 place-items-center rounded-xl bg-white/10 text-slate-400"><LockKeyhole size={20}/></span><div><h2 className="font-black text-white">Загрузка доступна покупателям</h2><p className="mt-1 text-sm text-slate-400">Войдите в аккаунт с оплаченным гайдом, чтобы поделиться фотографией.</p></div></div><Link href={user?"/catalog":"/login"} className="rounded-full border border-orange-500/50 px-5 py-3 text-center text-sm font-black text-orange-400">{user?"Выбрать гайд":"Войти"}</Link></div>}</div>
    <div className="mt-16 flex items-center gap-3"><Camera className="text-orange-500"/><h2 className="text-3xl font-black uppercase">Опубликованные фотографии</h2></div>
    {gallery.length?<div className="mt-7 columns-1 gap-5 sm:columns-2 lg:columns-3">{gallery.filter(photo=>photo.signedUrl).map(photo=><figure key={photo.id} className="mb-5 break-inside-avoid overflow-hidden rounded-3xl border border-white/10 bg-[#0b1b25]"><img src={photo.signedUrl} alt={photo.caption||"Рыбалка на Кольском полуострове"} className="w-full object-cover"/><figcaption className="p-5"><span className="text-xs font-black uppercase tracking-wider text-orange-400">{photo.guide_slug}</span>{photo.caption&&<p className="mt-2 text-sm leading-6 text-slate-300">{photo.caption}</p>}</figcaption></figure>)}</div>:<div className="mt-7 rounded-3xl border border-dashed border-white/15 p-14 text-center"><Camera className="mx-auto text-slate-600" size={36}/><p className="mt-4 font-bold text-slate-400">Первую историю ещё предстоит опубликовать.</p></div>}
  </section></main>;
}
