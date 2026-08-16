"use client";

import { useState } from "react";
import { Apple, Mail } from "lucide-react";
import { createSupabaseBrowserClient } from "@/lib/supabase-browser";

type Mode = "login" | "signup";

export function AuthForm() {
  const [mode, setMode] = useState<Mode>("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function oauth(provider: "google" | "apple") {
    try { setLoading(true); const client = createSupabaseBrowserClient(); const { error } = await client.auth.signInWithOAuth({ provider, options: { redirectTo: `${location.origin}/auth/callback` } }); if (error) throw error; }
    catch (error) { setMessage(error instanceof Error ? error.message : "Ошибка входа"); setLoading(false); }
  }

  async function emailAuth(event: React.FormEvent) {
    event.preventDefault(); setLoading(true); setMessage("");
    try {
      const client = createSupabaseBrowserClient();
      if (mode === "signup") { const { error } = await client.auth.signUp({ email, password, options: { emailRedirectTo: `${location.origin}/auth/callback` } }); if (error) throw error; setMessage("Проверьте почту — мы отправили ссылку подтверждения."); }
      else { const { error } = await client.auth.signInWithPassword({ email, password }); if (error) throw error; location.href = "/onboarding"; }
    } catch (error) { setMessage(error instanceof Error ? error.message : "Не удалось войти"); } finally { setLoading(false); }
  }

  return <div className="w-full max-w-md rounded-[32px] border border-white/10 bg-[#0b1b25]/95 p-6 shadow-2xl sm:p-8">
    <div className="grid grid-cols-2 rounded-full bg-white/5 p-1"><Tab active={mode==="login"} onClick={()=>setMode("login")}>Войти</Tab><Tab active={mode==="signup"} onClick={()=>setMode("signup")}>Регистрация</Tab></div>
    <h1 className="mt-8 text-3xl font-black uppercase">{mode === "login" ? "С возвращением" : "Создать кабинет"}</h1><p className="mt-2 text-sm leading-6 text-slate-400">{mode === "login" ? "Войдите, чтобы открыть купленные маршруты." : "Покупки и доступ к файлам будут привязаны к аккаунту."}</p>
    <div className="mt-7 grid grid-cols-2 gap-3"><Provider onClick={()=>oauth("google")} label="Google"><GoogleIcon/></Provider><Provider onClick={()=>oauth("apple")} label="Apple ID"><Apple size={19}/></Provider><Provider onClick={()=>setMessage("Для входа через Яндекс подготовьте OAuth-приложение и добавьте его ключи.")} label="Яндекс"><b className="text-lg text-red-500">Я</b></Provider><Provider onClick={()=>setMessage("Для входа через VK подготовьте приложение VK ID и добавьте его ключи.")} label="VK ID"><b className="text-sm text-sky-400">VK</b></Provider></div>
    <div className="my-6 flex items-center gap-3 text-xs text-slate-500"><span className="h-px flex-1 bg-white/10"/>или через почту<span className="h-px flex-1 bg-white/10"/></div>
    <form onSubmit={emailAuth} className="space-y-4"><label className="block text-sm font-bold">Email <span className="font-normal text-slate-500">(включая Яндекс.Почту)</span><input required type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="name@yandex.ru" className="mt-2 w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3.5 font-normal outline-none focus:border-orange-500"/></label><label className="block text-sm font-bold">Пароль<input required minLength={8} type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="Не менее 8 символов" className="mt-2 w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3.5 font-normal outline-none focus:border-orange-500"/></label>{mode==="login"&&<button type="button" className="text-xs font-bold text-orange-400">Забыли пароль?</button>}<button disabled={loading} className="w-full rounded-full bg-orange-500 px-5 py-4 font-black text-[#07131b] disabled:opacity-50">{loading ? "Подождите…" : mode === "login" ? "Войти в кабинет" : "Зарегистрироваться"}</button></form>
    {message&&<p className="mt-4 rounded-xl bg-white/5 p-3 text-center text-xs leading-5 text-slate-300">{message}</p>}<p className="mt-6 text-center text-[11px] leading-5 text-slate-500">Продолжая, вы соглашаетесь с условиями использования и политикой конфиденциальности.</p>
  </div>;
}

function Tab({active,onClick,children}:{active:boolean;onClick:()=>void;children:React.ReactNode}) { return <button onClick={onClick} className={`rounded-full px-3 py-2.5 text-sm font-bold transition ${active?"bg-white text-[#07131b]":"text-slate-400"}`}>{children}</button> }
function Provider({onClick,label,children}:{onClick:()=>void;label:string;children:React.ReactNode}) { return <button type="button" onClick={onClick} className="flex items-center justify-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-3 py-3 text-sm font-bold transition hover:border-white/30 hover:bg-white/10">{children}{label}</button> }
function GoogleIcon(){return <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden><path fill="#4285F4" d="M21.6 12.23c0-.71-.06-1.4-.18-2.06H12v3.9h5.38a4.6 4.6 0 0 1-2 3.02v2.53h3.24c1.9-1.75 2.98-4.33 2.98-7.39Z"/><path fill="#34A853" d="M12 22c2.7 0 4.97-.9 6.62-2.38l-3.24-2.53c-.9.6-2.05.96-3.38.96-2.6 0-4.8-1.76-5.59-4.12H3.06v2.6A10 10 0 0 0 12 22Z"/><path fill="#FBBC05" d="M6.41 13.93A6 6 0 0 1 6.1 12c0-.67.12-1.32.31-1.93v-2.6H3.06A10 10 0 0 0 2 12c0 1.61.39 3.14 1.06 4.53l3.35-2.6Z"/><path fill="#EA4335" d="M12 5.95c1.47 0 2.79.5 3.82 1.5l2.87-2.87A9.6 9.6 0 0 0 12 2a10 10 0 0 0-8.94 5.47l3.35 2.6C7.2 7.71 9.4 5.95 12 5.95Z"/></svg>}
