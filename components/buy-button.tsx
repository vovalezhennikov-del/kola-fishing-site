"use client";
import { useState } from "react";
import { LoaderCircle } from "lucide-react";

export function BuyButton({ guideId }: { guideId: string }) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  async function buy() {
    setLoading(true); setError("");
    try {
      const response = await fetch("/api/payments/yookassa/create", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ guideId }) });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Не удалось создать платёж");
      window.location.href = data.confirmationUrl;
    } catch (e) { setError(e instanceof Error ? e.message : "Ошибка оплаты"); setLoading(false); }
  }
  return <div><button onClick={buy} disabled={loading} className="flex w-full items-center justify-center gap-2 rounded-full bg-orange-500 px-7 py-4 font-black text-[#07131b] transition hover:bg-orange-400 disabled:opacity-60">{loading && <LoaderCircle className="animate-spin" size={18}/>}Купить через ЮKassa</button>{error && <p className="mt-3 text-center text-xs text-red-400">{error}</p>}</div>;
}
