import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";
import { Download, Map, Pencil, Smartphone, UserRound } from "lucide-react";
import { LogoutButton } from "@/components/logout-button";
import { SiteHeader } from "@/components/site-header";
import { createSupabaseServerClient } from "@/lib/supabase-server";

export default async function AccountContent() {
  const client = await createSupabaseServerClient();
  const { data: { user } } = await client.auth.getUser();
  if (!user) redirect("/login");
  const { data: profile } = await client.from("profiles").select("first_name,last_name,phone,city,age,avatar_path,onboarding_completed").eq("id", user.id).maybeSingle();
  if (!profile?.onboarding_completed) redirect("/onboarding");
  let avatarUrl = "";
  if (profile.avatar_path) { const { data } = await client.storage.from("avatars").createSignedUrl(profile.avatar_path, 3600); avatarUrl = data?.signedUrl || ""; }
  const fullName = `${profile.first_name || ""} ${profile.last_name || ""}`.trim() || "Пользователь";
  return <main className="min-h-screen"><SiteHeader/><section className="mx-auto max-w-7xl px-5 pb-24 pt-32 lg:px-8">
    <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center"><div className="flex items-center gap-5"><div className="relative grid size-20 shrink-0 place-items-center overflow-hidden rounded-full border border-white/15 bg-white/5 text-slate-500">{avatarUrl ? <Image src={avatarUrl} alt={fullName} fill unoptimized className="object-cover"/> : <UserRound size={34}/>}</div><div><p className="eyebrow">Личный кабинет</p><h1 className="mt-2 text-3xl font-black sm:text-4xl">{fullName}</h1><p className="mt-1 text-sm text-slate-400">{user.email}</p></div></div><div className="flex flex-wrap gap-3"><Link href="/onboarding?edit=1" className="flex items-center gap-2 rounded-full border border-white/15 px-5 py-3 text-sm font-bold"><Pencil size={16}/>Изменить профиль</Link><LogoutButton/></div></div>
    <div className="mt-8 grid gap-4 sm:grid-cols-3"><Info label="Телефон" value={profile.phone}/><Info label="Город" value={profile.city}/><Info label="Возраст" value={profile.age ? `${profile.age} лет` : null}/></div>
    <div className="mt-14"><p className="eyebrow">Мои покупки</p><h2 className="mt-3 text-3xl font-black uppercase">Купленные маршруты</h2><div className="mt-7 grid gap-5 lg:grid-cols-[1fr_320px]"><div className="rounded-3xl border border-white/10 bg-[#0b1b25] p-7"><div className="flex flex-col justify-between gap-6 sm:flex-row"><div><span className="text-xs font-bold uppercase text-orange-500">Пока нет покупок</span><h3 className="mt-2 text-2xl font-black">Первый маршрут ждёт вас</h3><p className="mt-2 text-slate-400">После оплаты здесь появятся онлайн-гайд и персональные файлы.</p></div><Link href="/catalog" className="h-fit rounded-full bg-orange-500 px-5 py-3 text-center text-sm font-black text-[#07131b]">Открыть каталог</Link></div><div className="mt-7 grid gap-3 sm:grid-cols-3">{[[Smartphone,"Режим в дороге"],[Download,"PDF с ID"],[Map,"Скачать GPX"]].map(([Icon,t])=>{const I=Icon as typeof Map; return <div key={String(t)} className="flex items-center gap-3 rounded-2xl bg-white/5 p-4 text-sm font-bold text-slate-500"><I size={19}/>{String(t)}</div>})}</div></div><aside className="rounded-3xl border border-white/10 p-6"><h3 className="font-bold">Аккаунт сохранён</h3><p className="mt-3 text-sm leading-6 text-slate-400">Сессия обновляется автоматически. Повторный вход потребуется только после выхода или завершения длительной сессии.</p></aside></div></div>
  </section></main>;
}

function Info({label,value}:{label:string;value:string|null|undefined}) { return <div className="rounded-2xl border border-white/10 bg-white/[.035] p-5"><span className="text-xs uppercase tracking-wider text-slate-500">{label}</span><strong className="mt-2 block text-lg">{value || "Не указано"}</strong></div> }
