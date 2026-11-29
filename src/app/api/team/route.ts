import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";
import { createSuperAdminDeleteHandler } from "@/lib/delete-handler";

export async function POST(req: NextRequest) {
  const session = await getSession();
  if (!session) return NextResponse.json({ message: "Unauthorized" }, { status: 401 });

  const body = await req.json().catch(() => ({}));
  if (!body.name || !body.email || !body.password) {
    return NextResponse.json(
      { message: "Name, email, and password are required." },
      { status: 422 }
    );
  }

  const passwordHash = crypto.createHash("sha256").update(String(body.password)).digest("hex");

  const user = await prisma.user.create({
    data: {
      name: String(body.name),
      email: String(body.email).toLowerCase(),
      passwordHash,
      role: body.role ? String(body.role).toUpperCase() : "STAFF",
    },
  });

  return NextResponse.json(
    { success: true, user: { id: user.id, name: user.name, email: user.email, role: user.role } },
    { status: 201 }
  );
}

export const DELETE = createSuperAdminDeleteHandler((id) =>
  prisma.user.deleteMany({
    where: {
      id,
      role: { not: "SUPERADMIN" },
      email: { not: "drey@phcoderz.com" },
    },
  })
);
