import { redirect } from "next/navigation";
import { ProfileForm } from "@/components/profile-form";
import { SiteHeader } from "@/components/site-header";
import { createSupabaseServerClient } from "@/lib/supabase-server";

export default async function OnboardingPage() {
  const client = await createSupabaseServerClient();
  const { data: { user } } = await client.auth.getUser();
  if (!user) redirect("/login");
  const { data: profile } = await client.from("profiles").select("onboarding_completed").eq("id", user.id).maybeSingle();
  if (profile?.onboarding_completed) redirect("/account");
  return <main className="min-h-screen"><SiteHeader/><section className="flex min-h-screen items-center justify-center px-5 pb-14 pt-28"><ProfileForm userId={user.id}/></section></main>;
}
