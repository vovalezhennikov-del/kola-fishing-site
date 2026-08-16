"use client";

import Image from "next/image";
import { Camera, LoaderCircle, UserRound } from "lucide-react";
import { useRef, useState } from "react";
import { createSupabaseBrowserClient } from "@/lib/supabase-browser";

export function ProfileForm({ userId }: { userId: string }) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [photo, setPhoto] = useState<File | null>(null);
  const [preview, setPreview] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  function selectPhoto(file?: File) {
    if (!file) return;
    if (!file.type.startsWith("image/") || file.size > 5 * 1024 * 1024) { setError("Выберите JPG, PNG или WebP размером до 5 МБ."); return; }
    setPhoto(file); setPreview(URL.createObjectURL(file)); setError("");
  }

  async function save(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault(); setLoading(true); setError("");
    try {
      const data = new FormData(event.currentTarget);
      const client = createSupabaseBrowserClient();
      const { data: { user } } = await client.auth.getUser();
      if (!user || user.id !== userId) throw new Error("Сессия истекла. Войдите заново.");
      let avatarPath: string | null = null;
      if (photo) {
        const extension = photo.name.split(".").pop()?.toLowerCase() || "jpg";
        avatarPath = `${user.id}/avatar.${extension}`;
        const { error: uploadError } = await client.storage.from("avatars").upload(avatarPath, photo, { upsert: true, contentType: photo.type });
        if (uploadError) throw uploadError;
      }
      const profile = { id: user.id, first_name: String(data.get("firstName") || "").trim(), last_name: String(data.get("lastName") || "").trim(), phone: String(data.get("phone") || "").trim(), city: String(data.get("city") || "").trim(), age: Number(data.get("age")), onboarding_completed: true, updated_at: new Date().toISOString(), ...(avatarPath ? { avatar_path: avatarPath } : {}) };
      const { error: profileError } = await client.from("profiles").upsert(profile);
      if (profileError) throw profileError;
      location.href = "/account";
    } catch (e) { setError(e instanceof Error ? e.message : "Не удалось сохранить профиль"); setLoading(false); }
  }

  return <form onSubmit={save} className="w-full max-w-xl rounded-[32px] border border-white/10 bg-[#0b1b25] p-6 shadow-2xl sm:p-9">
    <p className="eyebrow">Последний шаг</p><h1 className="mt-3 text-3xl font-black uppercase sm:text-4xl">Расскажите о себе</h1><p className="mt-3 text-sm leading-6 text-slate-400">Эти данные нужны для личного кабинета и связи по вопросам приобретённых маршрутов.</p>
    <div className="mt-8 flex justify-center"><button type="button" onClick={()=>inputRef.current?.click()} className="group relative grid size-32 place-items-center overflow-hidden rounded-full border-2 border-dashed border-white/20 bg-white/5 text-slate-500 transition hover:border-orange-500" aria-label="Добавить фотографию">{preview ? <Image src={preview} alt="Выбранная фотография" fill unoptimized className="object-cover"/> : <UserRound size={48}/>}<span className="absolute bottom-0 grid h-10 w-full place-items-center bg-orange-500 text-[#07131b]"><Camera size={18}/></span></button><input ref={inputRef} hidden type="file" accept="image/jpeg,image/png,image/webp" onChange={e=>selectPhoto(e.target.files?.[0])}/></div><p className="mt-3 text-center text-xs text-slate-500">Добавить фото · до 5 МБ</p>
    <div className="mt-8 grid gap-4 sm:grid-cols-2"><Field name="firstName" label="Имя" placeholder="Александр"/><Field name="lastName" label="Фамилия" placeholder="Иванов"/><Field name="phone" label="Телефон" placeholder="+7 999 000-00-00" type="tel"/><Field name="city" label="Город" placeholder="Мурманск"/><Field name="age" label="Возраст" placeholder="35" type="number" min="14" max="100"/></div>
    {error && <p className="mt-5 rounded-xl bg-red-500/10 p-3 text-sm text-red-300">{error}</p>}<button disabled={loading} className="mt-7 flex w-full items-center justify-center gap-2 rounded-full bg-orange-500 px-5 py-4 font-black text-[#07131b] disabled:opacity-60">{loading && <LoaderCircle size={18} className="animate-spin"/>}Сохранить и перейти в кабинет</button><p className="mt-4 text-center text-[11px] leading-5 text-slate-500">Фотография хранится приватно и доступна только в вашем аккаунте.</p>
  </form>;
}

function Field({name,label,placeholder,type="text",min,max}:{name:string;label:string;placeholder:string;type?:string;min?:string;max?:string}) { return <label className="text-sm font-bold">{label}<input required name={name} type={type} min={min} max={max} placeholder={placeholder} className="mt-2 w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3.5 font-normal outline-none focus:border-orange-500"/></label> }
