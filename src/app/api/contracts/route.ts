import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";
import { createSuperAdminDeleteHandler } from "@/lib/delete-handler";

export async function POST(req: NextRequest) {
  const session = await getSession();
  if (!session) return NextResponse.json({ message: "Unauthorized" }, { status: 401 });

  const body = await req.json().catch(() => ({}));
  if (!body.title) {
    return NextResponse.json({ message: "Contract title is required." }, { status: 422 });
  }

  const contract = await prisma.contract.create({
    data: {
      title: String(body.title),
      value: Number(body.value) || 0,
      status: "draft",
    },
  });

  return NextResponse.json({ success: true, contract }, { status: 201 });
}

export const DELETE = createSuperAdminDeleteHandler((id) =>
  prisma.contract.delete({ where: { id } })
);
