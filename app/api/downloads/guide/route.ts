import { PDFDocument, StandardFonts, rgb } from "pdf-lib";
import { NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase-admin";
import { createSupabaseServerClient } from "@/lib/supabase-server";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const guideId = searchParams.get("guideId");
  const type = searchParams.get("type");
  if (!guideId || !["pdf", "gpx"].includes(type || "")) return NextResponse.json({ error: "Некорректный файл" }, { status: 400 });
  try {
    const sessionClient = await createSupabaseServerClient();
    const { data: { user } } = await sessionClient.auth.getUser();
    if (!user) return NextResponse.json({ error: "Требуется вход" }, { status: 401 });
    const admin = createAdminClient();
    const { data: access } = await admin.from("guide_access").select("id").eq("guide_id", guideId).eq("user_id", user.id).is("revoked_at", null).maybeSingle();
    if (!access) return NextResponse.json({ error: "Нет доступа к гайду" }, { status: 403 });
    const kind = type === "pdf" ? "pdf_source" : "gpx";
    const { data: file } = await admin.from("guide_files").select("storage_path").eq("guide_id", guideId).eq("kind", kind).order("version", { ascending: false }).limit(1).single();
    if (!file) return NextResponse.json({ error: "Файл не найден" }, { status: 404 });
    if (type === "gpx") { const { data } = await admin.storage.from("guide-private").createSignedUrl(file.storage_path, 60); return NextResponse.redirect(data!.signedUrl); }
    const { data: source } = await admin.storage.from("guide-private").download(file.storage_path);
    if (!source) return NextResponse.json({ error: "PDF не найден" }, { status: 404 });
    const pdf = await PDFDocument.load(await source.arrayBuffer());
    const font = await pdf.embedFont(StandardFonts.Helvetica);
    for (const page of pdf.getPages()) page.drawText(`Buyer ID: ${user.id}`, { x: 24, y: 18, size: 8, font, color: rgb(.45,.45,.45), opacity: .75 });
    return new NextResponse(Buffer.from(await pdf.save()), { headers: { "Content-Type": "application/pdf", "Content-Disposition": `attachment; filename=guide-${guideId}-${user.id.slice(0,8)}.pdf`, "Cache-Control": "private, no-store" } });
  } catch (error) { return NextResponse.json({ error: error instanceof Error ? error.message : "Ошибка формирования файла" }, { status: 500 }); }
}
