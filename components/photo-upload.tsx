"use client";

import { useState } from "react";
import { ImagePlus, LoaderCircle, Send } from "lucide-react";
import { createSupabaseBrowserClient } from "@/lib/supabase-browser";

type Purchase = { guide_slug: string };

export function PhotoUpload({ purchases }: { purchases: Purchase[] }) {
  const [file, setFile] = useState<File | null>(null);
  const [guide, setGuide] = useState(purchases[0]?.guide_slug ?? "");
  const [caption, setCaption] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    if (!file || !guide) return setMessage("Выберите фотографию и оплаченный гайд.");
    if (file.size > 8 * 1024 * 1024) return setMessage("Размер фотографии не должен превышать 8 МБ.");
    if (!["image/jpeg", "image/png", "image/webp", "image/avif"].includes(file.type)) return setMessage("Поддерживаются JPG, PNG, WebP и AVIF.");
    setBusy(true); setMessage("");
    const client = createSupabaseBrowserClient();
    const { data: { user } } = await client.auth.getUser();
    if (!user) { location.href = "/login"; return; }
    const extension = file.name.split(".").pop()?.toLowerCase().replace(/[^a-z0-9]/g, "") || "jpg";
    const storagePath = `${user.id}/${crypto.randomUUID()}.${extension}`;
    const { error: uploadError } = await client.storage.from("fishing-album").upload(storagePath, file, { cacheControl: "3600", upsert: false });
    if (uploadError) { setMessage(uploadError.message); setBusy(false); return; }
    const { error } = await client.from("album_photos").insert({ user_id: user.id, guide_slug: guide, storage_path: storagePath, caption: caption.trim() || null });
    if (error) { setMessage("Не удалось отправить фотографию на проверку."); setBusy(false); return; }
    setFile(null); setCaption(""); setMessage("Фотография отправлена администратору на проверку."); setBusy(false);
  }

  return <form onSubmit={submit} className="rounded-[30px] border border-orange-500/20 bg-[radial-gradient(circle_at_top_right,rgba(249,115,22,.13),transparent_38%),#0b1b25] p-6 sm:p-8">
    <div className="flex items-start gap-4"><span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-orange-500 text-[#07131b]"><ImagePlus/></span><div><p className="text-xs font-black uppercase tracking-[.18em] text-orange-400">Для покупателей</p><h2 className="mt-1 text-2xl font-black uppercase">Поделиться уловом</h2><p className="mt-2 text-sm leading-6 text-slate-400">Фото появится в альбоме после проверки администратором.</p></div></div>
    <div className="mt-6 grid gap-4 sm:grid-cols-2"><label className="text-xs font-bold uppercase tracking-wider text-slate-500">Оплаченный гайд<select value={guide} onChange={e=>setGuide(e.target.value)} className="mt-2 w-full rounded-xl border border-white/10 bg-[#102530] px-3 py-3 text-sm font-bold text-white outline-none">{purchases.map(item=><option key={item.guide_slug} value={item.guide_slug}>{guideTitle(item.guide_slug)}</option>)}</select></label><label className="text-xs font-bold uppercase tracking-wider text-slate-500">Фотография<input type="file" accept="image/jpeg,image/png,image/webp,image/avif" onChange={e=>setFile(e.target.files?.[0] ?? null)} className="mt-2 block w-full text-sm normal-case tracking-normal text-slate-300 file:mr-3 file:rounded-full file:border-0 file:bg-white/10 file:px-4 file:py-3 file:font-bold file:text-white"/></label></div>
    <label className="mt-4 block text-xs font-bold uppercase tracking-wider text-slate-500">Подпись<textarea value={caption} onChange={e=>setCaption(e.target.value)} maxLength={500} placeholder="Расскажите, где и на какой гайд ездили — без раскрытия точных координат" className="mt-2 min-h-24 w-full resize-none rounded-xl border border-white/10 bg-[#102530] p-3 text-sm font-normal normal-case tracking-normal text-white outline-none focus:border-orange-500"/></label>
    <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"><p className="text-sm text-slate-400">{message}</p><button disabled={busy} className="inline-flex items-center justify-center gap-2 rounded-full bg-orange-500 px-6 py-3 font-black text-[#07131b] disabled:opacity-50">{busy?<LoaderCircle className="animate-spin" size={18}/>:<Send size={18}/>}Отправить на проверку</button></div>
  </form>;
}

function guideTitle(slug:string){return slug === "paliya" ? "Палия" : slug}
