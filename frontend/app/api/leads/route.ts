import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import {
  createBusinessLeadInDB,
  deleteBusinessLeadInDB,
  getBusinessLeadsFromDB,
  LeadSource,
  LeadStatus,
  updateBusinessLeadInDB,
} from "@/lib/supabase";

const COOKIE_NAME = "gemilang_admin_session";
const SESSION_VALUE = "valid_admin_session";

const VALID_SOURCES: LeadSource[] = ["contact_form", "estimator_drawer", "manual"];
const VALID_STATUSES: LeadStatus[] = ["new", "contacted", "proposal", "won", "lost"];

async function isAdminSession(): Promise<boolean> {
  const cookieStore = await cookies();
  return cookieStore.get(COOKIE_NAME)?.value === SESSION_VALUE;
}

function sanitizeText(val: unknown, maxLen = 500): string | null {
  if (typeof val !== "string") return null;
  const trimmed = val.trim();
  if (!trimmed) return null;
  return trimmed.slice(0, maxLen);
}

/**
 * GET /api/leads — Admin only
 */
export async function GET() {
  if (!(await isAdminSession())) {
    return NextResponse.json(
      { success: false, data: null, error: { code: "UNAUTHORIZED", message: "Sesi admin tidak valid." } },
      { status: 401 }
    );
  }

  const { data, error } = await getBusinessLeadsFromDB();
  if (error) {
    return NextResponse.json(
      { success: false, data: null, error: { code: "SERVER_ERROR", message: "Gagal mengambil data leads." } },
      { status: 500 }
    );
  }

  return NextResponse.json({ success: true, data, error: null });
}

/**
 * POST /api/leads — Public (contact form / estimator drawer) or Admin (manual)
 */
export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Record<string, unknown>;
    const name = sanitizeText(body.name, 120);
    if (!name) {
      return NextResponse.json(
        { success: false, data: null, error: { code: "BAD_REQUEST", message: "Nama wajib diisi." } },
        { status: 400 }
      );
    }

    const email = sanitizeText(body.email, 160);
    const whatsapp = sanitizeText(body.whatsapp, 40);
    if (!email && !whatsapp) {
      return NextResponse.json(
        {
          success: false,
          data: null,
          error: { code: "BAD_REQUEST", message: "Minimal isi Email atau Nomor WhatsApp." },
        },
        { status: 400 }
      );
    }

    const rawSource = typeof body.source === "string" ? body.source : "contact_form";
    const source: LeadSource = VALID_SOURCES.includes(rawSource as LeadSource)
      ? (rawSource as LeadSource)
      : "contact_form";

    const { data, error } = await createBusinessLeadInDB({
      source,
      name,
      email,
      whatsapp,
      company: sanitizeText(body.company, 120),
      service_interest: sanitizeText(body.service_interest, 160),
      budget_estimate: sanitizeText(body.budget_estimate, 120),
      message: sanitizeText(body.message, 2000),
      notes: null,
    });

    if (error) {
      return NextResponse.json(
        { success: false, data: null, error: { code: "SERVER_ERROR", message: "Gagal menyimpan lead." } },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true, data, error: null }, { status: 201 });
  } catch {
    return NextResponse.json(
      { success: false, data: null, error: { code: "BAD_REQUEST", message: "Format payload tidak valid." } },
      { status: 400 }
    );
  }
}

/**
 * PATCH /api/leads — Admin only
 */
export async function PATCH(request: Request) {
  if (!(await isAdminSession())) {
    return NextResponse.json(
      { success: false, data: null, error: { code: "UNAUTHORIZED", message: "Sesi admin tidak valid." } },
      { status: 401 }
    );
  }

  try {
    const body = (await request.json()) as Record<string, unknown>;
    const id = sanitizeText(body.id, 64);
    if (!id) {
      return NextResponse.json(
        { success: false, data: null, error: { code: "BAD_REQUEST", message: "ID lead wajib diisi." } },
        { status: 400 }
      );
    }

    const updates: {
      status?: LeadStatus;
      notes?: string | null;
      budget_estimate?: string | null;
      service_interest?: string | null;
    } = {};

    if (typeof body.status === "string" && VALID_STATUSES.includes(body.status as LeadStatus)) {
      updates.status = body.status as LeadStatus;
    }
    if ("notes" in body) {
      updates.notes = sanitizeText(body.notes, 2000);
    }
    if ("budget_estimate" in body) {
      updates.budget_estimate = sanitizeText(body.budget_estimate, 120);
    }
    if ("service_interest" in body) {
      updates.service_interest = sanitizeText(body.service_interest, 160);
    }

    const { data, error } = await updateBusinessLeadInDB(id, updates);
    if (error) {
      return NextResponse.json(
        { success: false, data: null, error: { code: "SERVER_ERROR", message: "Gagal memperbarui lead." } },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true, data, error: null });
  } catch {
    return NextResponse.json(
      { success: false, data: null, error: { code: "BAD_REQUEST", message: "Payload tidak valid." } },
      { status: 400 }
    );
  }
}

/**
 * DELETE /api/leads?id=... — Admin only
 */
export async function DELETE(request: Request) {
  if (!(await isAdminSession())) {
    return NextResponse.json(
      { success: false, data: null, error: { code: "UNAUTHORIZED", message: "Sesi admin tidak valid." } },
      { status: 401 }
    );
  }

  const { searchParams } = new URL(request.url);
  const id = sanitizeText(searchParams.get("id"), 64);
  if (!id) {
    return NextResponse.json(
      { success: false, data: null, error: { code: "BAD_REQUEST", message: "ID lead wajib diisi." } },
      { status: 400 }
    );
  }

  const { success, error } = await deleteBusinessLeadInDB(id);
  if (!success || error) {
    return NextResponse.json(
      { success: false, data: null, error: { code: "SERVER_ERROR", message: "Gagal menghapus lead." } },
      { status: 500 }
    );
  }

  return NextResponse.json({ success: true, data: { deleted: id }, error: null });
}
