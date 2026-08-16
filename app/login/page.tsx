import Image from "next/image";
import { redirect } from "next/navigation";
import { AuthFishingPanel } from "@/components/auth-fishing-panel";
import { SiteHeader } from "@/components/site-header";
import { createSupabaseServerClient } from "@/lib/supabase-server";

export const dynamic = "force-dynamic";

export default async function LoginPage(){const client=await createSupabaseServerClient();const {data:{user}}=await client.auth.getUser();if(user)redirect("/account");return <main className="relative min-h-screen"><SiteHeader/><Image src="/kola-hero.png" alt="Кольский полуостров" fill priority sizes="100vw" className="object-cover"/><div className="absolute inset-0 bg-[#07131b]/80 backdrop-blur-[2px]"/><section className="relative flex min-h-screen items-center justify-center px-5 pb-12 pt-28"><AuthFishingPanel/></section></main>}
