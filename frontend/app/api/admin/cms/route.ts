import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { revalidatePath, revalidateTag } from "next/cache";
import {
  CMS_CACHE_TAG,
  getAllCMSContentFromDB,
  upsertCMSContentToDB,
} from "@/lib/supabase";

const COOKIE_NAME = "gemilang_admin_session";
const SESSION_VALUE = "valid_admin_session";

function triggerPublicRevalidation() {
  revalidateTag(CMS_CACHE_TAG, "max");
  revalidatePath("/", "layout");
  revalidatePath("/");
  revalidatePath("/works");
  revalidatePath("/services");
  revalidatePath("/blog");
  revalidatePath("/faq");
}

/**
 * GET: Ambil seluruh data CMS dari Supabase PostgreSQL
 */
export async function GET() {
  try {
    const data = await getAllCMSContentFromDB();
    return NextResponse.json({ success: true, data });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : String(err);
    return NextResponse.json(
      { success: false, error: message },
      { status: 500 }
    );
  }
}

/**
 * POST: Simpan data CMS ke Supabase PostgreSQL (Hanya Operator Sah)
 */
export async function POST(request: Request) {
  try {
    const cookieStore = await cookies();
    const sessionCookie = cookieStore.get(COOKIE_NAME);
    const isAuthenticated = sessionCookie?.value === SESSION_VALUE;

    if (!isAuthenticated) {
      return NextResponse.json(
        { success: false, message: "Akses ditolak: sesi login tidak valid" },
        { status: 401 }
      );
    }

    const body = await request.json();

    // Skenario 0: Manual Revalidate Trigger saja (tanpa menulis ulang DB)
    if (body?.action === "revalidate") {
      triggerPublicRevalidation();
      return NextResponse.json({
        success: true,
        data: { revalidated: true, timestamp: new Date().toISOString() },
        error: null,
      });
    }

    // Skenario 1: Simpan seluruh state CMS (master backup)
    if (body?.fullState) {
      const res = await upsertCMSContentToDB("master_cms_state", body.fullState);
      if (!res.success) {
        return NextResponse.json({ success: false, error: res.error }, { status: 500 });
      }
      triggerPublicRevalidation();
      return NextResponse.json({ success: true, revalidated: true });
    }

    // Skenario 2: Simpan per-key spesifik (contoh: bentoStats, worksSlider, dll)
    if (body?.key && body?.content) {
      const res = await upsertCMSContentToDB(body.key, body.content);
      if (!res.success) {
        return NextResponse.json({ success: false, error: res.error }, { status: 500 });
      }
      triggerPublicRevalidation();
      return NextResponse.json({ success: true, revalidated: true });
    }

    return NextResponse.json(
      { success: false, message: "Payload tidak valid (harus key & content atau fullState)" },
      { status: 400 }
    );
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : String(err);
    return NextResponse.json(
      { success: false, error: message },
      { status: 500 }
    );
  }
}
