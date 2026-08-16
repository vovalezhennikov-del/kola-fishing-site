"use client";

import { useState } from "react";
import Image from "next/image";
import { createSupabaseBrowserClient } from "@/lib/supabase-browser";

export function AuthFishingPanel() {
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [bite, setBite] = useState(false);

  const animateBite = () => new Promise<void>((resolve) => { setBite(false); requestAnimationFrame(() => { setBite(true); setTimeout(resolve, 950); }); });

  async function enterOrRegister() {
    if (!email || password.length < 8) { setMessage("Введите почту и пароль не короче 8 символов."); return; }
    setLoading(true); setMessage("Проверяем данные…"); await animateBite();
    try {
      const client = createSupabaseBrowserClient();
      if (mode === "login") {
        const { error } = await client.auth.signInWithPassword({ email, password });
        if (error) throw error;
        location.assign("/account");
        return;
      }
      const { error } = await client.auth.signUp({ email, password, options: { emailRedirectTo: `${location.origin}/auth/callback` } });
      if (error) throw error;
      setMessage("Аккаунт создан. Проверьте почту — там ссылка подтверждения.");
    } catch (error) { const text=error instanceof Error?error.message:""; setMessage(text.toLowerCase().includes("invalid login credentials") ? "Неверная почта или пароль. Проверьте данные или восстановите пароль." : text || "Не удалось выполнить вход"); }
    finally { setLoading(false); setTimeout(()=>setBite(false), 900); }
  }

  async function google() {
    setLoading(true); setMessage(""); await animateBite();
    try { const client = createSupabaseBrowserClient(); const { error } = await client.auth.signInWithOAuth({ provider: "google", options: { redirectTo: `${location.origin}/auth/callback` } }); if (error) throw error; }
    catch (error) { setMessage(error instanceof Error ? error.message : "Не удалось войти через Google"); setLoading(false); }
  }

  async function resetPassword() {
    if (!email) { setMessage("Сначала укажите почту, на которую зарегистрирован аккаунт."); return; }
    setLoading(true); setMessage("");
    try { const client = createSupabaseBrowserClient(); const { error } = await client.auth.resetPasswordForEmail(email, { redirectTo: `${location.origin}/auth/callback?next=/reset-password` }); if (error) throw error; setMessage("Ссылка для смены пароля отправлена на почту."); }
    catch (error) { setMessage(error instanceof Error ? error.message : "Не удалось отправить письмо"); }
    finally { setLoading(false); }
  }

  return <div className={`auth-lake relative w-full max-w-md overflow-hidden rounded-[32px] border border-white/10 bg-[#07141d]/96 p-6 shadow-2xl sm:p-8 ${bite ? "is-biting" : ""}`}>
    <FishingScene/>
    <div className="pointer-events-none absolute -left-10 top-0 z-[1] h-[310px] w-[330px]"><Image src="/fisherman-reference-v2.png" alt="Рыбак с удочкой" fill priority unoptimized sizes="330px" className="fisherman-art object-contain object-left-top opacity-[.18]"/></div>
    <div className="relative z-10">
      <div className="h-12"><p className="eyebrow pt-4">Личный кабинет</p></div>
      <p className="mt-3 max-w-[310px] text-sm leading-6 text-slate-400">Войдите, чтобы открыть покупки, или создайте новый аккаунт.</p>
      <div className="mt-5 grid grid-cols-2 rounded-full border border-white/10 bg-black/20 p-1"><button type="button" onClick={()=>{setMode("login");setMessage("");}} className={`rounded-full px-3 py-2.5 text-sm font-bold transition ${mode==="login"?"bg-white text-[#07131b]":"text-slate-400"}`}>Вход</button><button type="button" onClick={()=>{setMode("signup");setMessage("");}} className={`rounded-full px-3 py-2.5 text-sm font-bold transition ${mode==="signup"?"bg-white text-[#07131b]":"text-slate-400"}`}>Регистрация</button></div>
      <form onSubmit={(event)=>{event.preventDefault();void enterOrRegister();}}>
      <div className="mt-6 space-y-5"><label className="block text-sm font-bold">Почта<input required autoComplete="email" type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="name@yandex.ru" className="mt-2 w-full rounded-2xl border border-white/10 bg-black/15 px-4 py-3.5 font-normal outline-none transition focus:border-orange-500"/></label><label className="block text-sm font-bold">Пароль<input required autoComplete={mode==="login"?"current-password":"new-password"} minLength={8} type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="Не менее 8 символов" className="mt-2 w-full rounded-2xl border border-white/10 bg-black/15 px-4 py-3.5 font-normal outline-none transition focus:border-orange-500"/></label>{mode==="login"&&<button type="button" onClick={resetPassword} disabled={loading} className="text-xs font-bold text-orange-400 disabled:opacity-50">Забыли пароль?</button>}</div>
      <button type="submit" disabled={loading} className="bite-button relative z-20 mt-6 w-full cursor-pointer overflow-hidden rounded-full bg-orange-500 px-5 py-4 font-black text-[#07131b] transition hover:bg-orange-400 disabled:cursor-wait disabled:opacity-80"><span className="relative z-10">{loading ? "Проверяем данные…" : mode==="login" ? "Войти в кабинет" : "Зарегистрироваться"}</span><span className="button-ripple"/></button>
      </form>
      <div className="my-7 flex items-center gap-3 text-xs text-slate-500"><span className="h-px flex-1 bg-white/10"/>или войдите через<span className="h-px flex-1 bg-white/10"/></div>
      <div className="grid gap-3 sm:grid-cols-3"><Provider label="Яндекс" onClick={()=>setMessage("Вход через Яндекс ID подключим после получения OAuth-ключей.")}><b className="text-lg text-red-500">Я</b></Provider><Provider label="ВКонтакте" onClick={()=>setMessage("Вход через VK ID подключим после получения ключей приложения.")}><b className="text-xs text-sky-400">VK</b></Provider><Provider label="Google" onClick={google}><GoogleIcon/></Provider></div>
      {message&&<p className="mt-4 rounded-xl bg-white/5 p-3 text-center text-xs leading-5 text-slate-300">{message}</p>}<p className="mt-6 text-center text-[11px] leading-5 text-slate-500">Продолжая, вы соглашаетесь с условиями использования и политикой конфиденциальности.</p>
    </div>
  </div>;
}

function FishingScene() { return <svg className="fishing-scene pointer-events-none absolute inset-0 z-[2] h-full w-full" viewBox="0 0 440 680" preserveAspectRatio="none" aria-label="Белая леска с поплавком и крючком">
    <path className="cast-line" d="M285 25 C 350 38, 401 86, 385 174 C 376 224, 375 269, 381 320 C 386 365, 393 398, 393 432"/>
    <path className="hook" d="M393 431 c 0 19 -18 19 -18 5 c 0 -7 6 -10 11 -10"/>
    <g className="bobber"><path d="M0 -18 L0 3" stroke="#fff" strokeWidth="2"/><ellipse cx="0" cy="10" rx="7" ry="15" fill="#f97316"/><path d="M-7 10 h14 v8 a7 7 0 0 1-14 0z" fill="#fff"/><path className="water-ring" d="M-22 28 Q0 20 22 28" fill="none" stroke="#6aa6bc" strokeWidth="2"/></g>
  </svg> }
function Provider({onClick,label,children}:{onClick:()=>void;label:string;children:React.ReactNode}) { return <button type="button" onClick={onClick} className="flex items-center justify-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-2 py-3 text-xs font-bold hover:border-white/30 hover:bg-white/10">{children}{label}</button> }
function GoogleIcon(){return <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden><path fill="#4285F4" d="M21.6 12.23c0-.71-.06-1.4-.18-2.06H12v3.9h5.38a4.6 4.6 0 0 1-2 3.02v2.53h3.24c1.9-1.75 2.98-4.33 2.98-7.39Z"/><path fill="#34A853" d="M12 22c2.7 0 4.97-.9 6.62-2.38l-3.24-2.53c-.9.6-2.05.96-3.38.96-2.6 0-4.8-1.76-5.59-4.12H3.06v2.6A10 10 0 0 0 12 22Z"/><path fill="#FBBC05" d="M6.41 13.93A6 6 0 0 1 6.1 12c0-.67.12-1.32.31-1.93v-2.6H3.06A10 10 0 0 0 2 12c0 1.61.39 3.14 1.06 4.53l3.35-2.6Z"/><path fill="#EA4335" d="M12 5.95c1.47 0 2.79.5 3.82 1.5l2.87-2.87A9.6 9.6 0 0 0 12 2a10 10 0 0 0-8.94 5.47l3.35 2.6C7.2 7.71 9.4 5.95 12 5.95Z"/></svg>}
