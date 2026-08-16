import { NextResponse } from "next/server";
import { z } from "zod";
import { createAdminClient } from "@/lib/supabase-admin";

const metadataSchema = z.object({ user_id: z.string().uuid(), guide_id: z.string().min(1) });

export async function POST(request: Request) {
  const event = await request.json();
  if (!event?.object?.id) return NextResponse.json({ error: "Некорректное уведомление" }, { status: 400 });
  const shopId = process.env.YOOKASSA_SHOP_ID;
  const secret = process.env.YOOKASSA_SECRET_KEY;
  if (!shopId || !secret) return NextResponse.json({ error: "Платежи не настроены" }, { status: 503 });
  const verified = await fetch(`https://api.yookassa.ru/v3/payments/${event.object.id}`, { headers: { Authorization: `Basic ${Buffer.from(`${shopId}:${secret}`).toString("base64")}` }, cache: "no-store" });
  if (!verified.ok) return NextResponse.json({ error: "Платёж не подтверждён" }, { status: 400 });
  const payment = await verified.json();
  if (payment.status !== "succeeded") return NextResponse.json({ accepted: false });
  const metadata = metadataSchema.safeParse(payment.metadata);
  if (!metadata.success) return NextResponse.json({ error: "В платеже отсутствуют данные покупателя" }, { status: 400 });
  const client = createAdminClient();
  const amount = Math.round(Number(payment.amount?.value ?? 0));
  const { error } = await client.from("purchases").upsert({ user_id: metadata.data.user_id, guide_slug: metadata.data.guide_id, payment_id: payment.id, amount, status: "paid", paid_at: payment.captured_at ?? new Date().toISOString() }, { onConflict: "user_id,guide_slug" });
  if (error) return NextResponse.json({ error: "Не удалось выдать доступ" }, { status: 500 });
  return NextResponse.json({ accepted: true });
}
