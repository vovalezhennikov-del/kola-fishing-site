"use client";

import { useState } from "react";
import { createSupabaseBrowserClient } from "@/lib/supabase-browser";

export function AuthPanel() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function emailAuth(mode: "login" | "signup") {
    if (!email || password.length < 8) { setMessage("Введите почту и пароль не короче 8 символов."); return; }
    setLoading(true); setMessage("");
    try {
      const client = createSupabaseBrowserClient();
      if (mode === "signup") { const { error } = await client.auth.signUp({ email, password, options: { emailRedirectTo: `${location.origin}/auth/callback` } }); if (error) throw error; setMessage("Проверьте почту — отправили ссылку для подтверждения регистрации."); }
      else { const { error } = await client.auth.signInWithPassword({ email, password }); if (error) throw error; location.href = "/account"; }
    } catch (error) { setMessage(error instanceof Error ? error.message : "Не удалось выполнить вход"); } finally { setLoading(false); }
  }

  async function google() {
    try { setLoading(true); const client = createSupabaseBrowserClient(); const { error } = await client.auth.signInWithOAuth({ provider: "google", options: { redirectTo: `${location.origin}/auth/callback` } }); if (error) throw error; }
    catch (error) { setMessage(error instanceof Error ? error.message : "Не удалось войти через Google"); setLoading(false); }
  }

  return <div className="w-full max-w-md rounded-[32px] border border-white/10 bg-[#0b1b25]/95 p-6 shadow-2xl sm:p-8">
    <p className="eyebrow">Личный кабинет</p><h1 className="mt-3 text-3xl font-black uppercase">Вход или регистрация</h1><p className="mt-2 text-sm leading-6 text-slate-400">Войдите, чтобы открыть покупки, или создайте новый аккаунт.</p>
    <div className="mt-7 space-y-4"><label className="block text-sm font-bold">Почта<input required type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="name@yandex.ru" className="mt-2 w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3.5 font-normal outline-none focus:border-orange-500"/></label><label className="block text-sm font-bold">Пароль<input required minLength={8} type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="Не менее 8 символов" className="mt-2 w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3.5 font-normal outline-none focus:border-orange-500"/></label><button type="button" className="text-xs font-bold text-orange-400">Забыли пароль?</button></div>
    <div className="mt-5 grid grid-cols-2 gap-3"><button disabled={loading} onClick={()=>emailAuth("login")} className="rounded-full bg-orange-500 px-4 py-3.5 font-black text-[#07131b] disabled:opacity-50">Войти</button><button disabled={loading} onClick={()=>emailAuth("signup")} className="rounded-full border border-orange-500 px-4 py-3.5 font-black text-orange-400 disabled:opacity-50">Зарегистрироваться</button></div>
    <div className="my-7 flex items-center gap-3 text-xs text-slate-500"><span className="h-px flex-1 bg-white/10"/>или войдите через<span className="h-px flex-1 bg-white/10"/></div>
    <div className="grid gap-3 sm:grid-cols-3"><Provider label="Яндекс" onClick={()=>setMessage("Вход через Яндекс ID подключим после получения ключей OAuth-приложения.")}><b className="text-lg text-red-500">Я</b></Provider><Provider label="ВКонтакте" onClick={()=>setMessage("Вход через VK ID подключим после получения ключей приложения.")}><b className="text-xs text-sky-400">VK</b></Provider><Provider label="Google" onClick={google}><GoogleIcon/></Provider></div>
    {loading&&<p className="mt-4 text-center text-xs text-slate-400">Подождите…</p>}{message&&<p className="mt-4 rounded-xl bg-white/5 p-3 text-center text-xs leading-5 text-slate-300">{message}</p>}<p className="mt-6 text-center text-[11px] leading-5 text-slate-500">Продолжая, вы соглашаетесь с условиями использования и политикой конфиденциальности.</p>
  </div>;
}

function Provider({onClick,label,children}:{onClick:()=>void;label:string;children:React.ReactNode}) { return <button type="button" onClick={onClick} className="flex items-center justify-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-2 py-3 text-xs font-bold hover:border-white/30 hover:bg-white/10">{children}{label}</button> }
function GoogleIcon(){return <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden><path fill="#4285F4" d="M21.6 12.23c0-.71-.06-1.4-.18-2.06H12v3.9h5.38a4.6 4.6 0 0 1-2 3.02v2.53h3.24c1.9-1.75 2.98-4.33 2.98-7.39Z"/><path fill="#34A853" d="M12 22c2.7 0 4.97-.9 6.62-2.38l-3.24-2.53c-.9.6-2.05.96-3.38.96-2.6 0-4.8-1.76-5.59-4.12H3.06v2.6A10 10 0 0 0 12 22Z"/><path fill="#FBBC05" d="M6.41 13.93A6 6 0 0 1 6.1 12c0-.67.12-1.32.31-1.93v-2.6H3.06A10 10 0 0 0 2 12c0 1.61.39 3.14 1.06 4.53l3.35-2.6Z"/><path fill="#EA4335" d="M12 5.95c1.47 0 2.79.5 3.82 1.5l2.87-2.87A9.6 9.6 0 0 0 12 2a10 10 0 0 0-8.94 5.47l3.35 2.6C7.2 7.71 9.4 5.95 12 5.95Z"/></svg>}
