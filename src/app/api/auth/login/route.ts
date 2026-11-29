import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import { prisma } from "@/lib/prisma";
import { createSessionCookie } from "@/lib/auth";

export async function POST(req: NextRequest) {
  const { email, password } = await req.json().catch(() => ({}));
  if (!email || !password) {
    return NextResponse.json(
      { success: false, message: "Email and password are required." },
      { status: 400 }
    );
  }

  let user = null;
  try {
    user = await prisma.user.findUnique({ where: { email } });
  } catch {
    // Fallback for local preview before PostgreSQL is connected
    if (email === "drey@phcoderz.com" && password === "!@#$Welcome100") {
      await createSessionCookie({
        id: "dev-superadmin",
        email: "drey@phcoderz.com",
        name: "Drey (Superadmin)",
        role: "ADMIN",
      });
      return NextResponse.json({ success: true });
    }
  }

  const hash = crypto.createHash("sha256").update(password).digest("hex");

  if (!user || user.passwordHash !== hash) {
    return NextResponse.json(
      { success: false, message: "Invalid credentials." },
      { status: 401 }
    );
  }

  await createSessionCookie({
    id: user.id,
    email: user.email,
    name: user.name,
    role: user.role,
  });

  return NextResponse.json({ success: true });
}
