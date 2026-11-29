import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";
import { createSuperAdminDeleteHandler } from "@/lib/delete-handler";

export async function POST(req: NextRequest) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 });
  }

  const { name } = await req.json().catch(() => ({}));
  const key = "crm_" + crypto.randomBytes(24).toString("hex");

  const record = await prisma.apiKey.create({
    data: {
      name: (name || "Website Integration").toString().slice(0, 80),
      key,
      active: true,
    },
  });

  return NextResponse.json({ success: true, apiKey: record }, { status: 201 });
}

export const DELETE = createSuperAdminDeleteHandler((id) =>
  prisma.apiKey.delete({ where: { id } })
);
