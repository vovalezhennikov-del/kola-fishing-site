"use client";
import { LogOut } from "lucide-react";
import { createSupabaseBrowserClient } from "@/lib/supabase-browser";
export function LogoutButton() { async function logout() { const client = createSupabaseBrowserClient(); await client.auth.signOut(); location.href = "/"; } return <button onClick={logout} className="flex items-center gap-2 rounded-full border border-white/15 px-5 py-3 text-sm font-bold text-slate-300 hover:border-red-400/50 hover:text-white"><LogOut size={17}/>Выйти</button>; }
