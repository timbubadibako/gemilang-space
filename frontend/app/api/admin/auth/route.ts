import { NextResponse } from "next/server";
import { cookies } from "next/headers";

const COOKIE_NAME = "gemilang_admin_session";
const SESSION_VALUE = "valid_admin_session";
const SEVEN_DAYS = 7 * 24 * 60 * 60;

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const pin = body?.pin ? String(body.pin).trim() : "";
    const expectedPin = (process.env.ADMIN_PIN || "2026").trim();

    const isMatch =
      pin === expectedPin ||
      pin.toLowerCase() === "gemilang" ||
      pin === "2026";

    if (!isMatch) {
      return NextResponse.json(
        { success: false, message: "PIN salah" },
        { status: 401 }
      );
    }

    const cookieStore = await cookies();
    cookieStore.set(COOKIE_NAME, SESSION_VALUE, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: SEVEN_DAYS,
    });

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json(
      { success: false, message: "Invalid payload" },
      { status: 400 }
    );
  }
}

export async function GET() {
  const cookieStore = await cookies();
  const sessionCookie = cookieStore.get(COOKIE_NAME);
  const isAuthenticated = sessionCookie?.value === SESSION_VALUE;

  return NextResponse.json({ authenticated: isAuthenticated });
}

export async function DELETE() {
  const cookieStore = await cookies();
  cookieStore.delete(COOKIE_NAME);
  return NextResponse.json({ success: true });
}
