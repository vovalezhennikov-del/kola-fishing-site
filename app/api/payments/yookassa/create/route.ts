import { randomUUID } from "crypto";
import { NextResponse } from "next/server";
import { z } from "zod";
import { guides } from "@/lib/guides";
import { createSupabaseServerClient } from "@/lib/supabase-server";

const bodySchema = z.object({ guideId: z.string().min(1) });

export async function POST(request: Request) {
  try {
    const { guideId } = bodySchema.parse(await request.json());
    const client = await createSupabaseServerClient();
    const { data: { user } } = await client.auth.getUser();
    if (!user) return NextResponse.json({ error: "Войдите в аккаунт перед покупкой" }, { status: 401 });
    const guide = guides.find(item => item.slug === guideId);
    if (!guide) return NextResponse.json({ error: "Гайд не найден" }, { status: 404 });
    const shopId = process.env.YOOKASSA_SHOP_ID;
    const secret = process.env.YOOKASSA_SECRET_KEY;
    if (!shopId || !secret) return NextResponse.json({ error: "ЮKassa ещё не подключена: добавьте ключи в .env.local" }, { status: 503 });
    const response = await fetch("https://api.yookassa.ru/v3/payments", {
      method: "POST",
      headers: { "Content-Type": "application/json", "Idempotence-Key": randomUUID(), Authorization: `Basic ${Buffer.from(`${shopId}:${secret}`).toString("base64")}` },
      body: JSON.stringify({ amount: { value: guide.price.toFixed(2), currency: "RUB" }, capture: true, confirmation: { type: "redirect", return_url: process.env.YOOKASSA_RETURN_URL || `${process.env.NEXT_PUBLIC_SITE_URL}/account?payment=success` }, description: `Гайд «${guide.title}»`, metadata: { guide_id: guide.slug, user_id: user.id } }),
    });
    const payment = await response.json();
    if (!response.ok) return NextResponse.json({ error: "ЮKassa отклонила создание платежа", details: payment }, { status: 502 });
    return NextResponse.json({ paymentId: payment.id, confirmationUrl: payment.confirmation?.confirmation_url });
  } catch (error) { return NextResponse.json({ error: error instanceof Error ? error.message : "Некорректный запрос" }, { status: 400 }); }
}
