import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";
import { createSuperAdminDeleteHandler } from "@/lib/delete-handler";

export async function POST(req: NextRequest) {
  const session = await getSession();
  if (!session) return NextResponse.json({ message: "Unauthorized" }, { status: 401 });

  const body = await req.json().catch(() => ({}));
  if (!body.reference) {
    return NextResponse.json({ message: "Payment reference is required." }, { status: 422 });
  }

  const payment = await prisma.payment.create({
    data: {
      reference: String(body.reference),
      amount: Number(body.amount) || 0,
      method: body.method ? String(body.method) : "bank_transfer",
    },
  });

  return NextResponse.json({ success: true, payment }, { status: 201 });
}

export const DELETE = createSuperAdminDeleteHandler((id) =>
  prisma.payment.delete({ where: { id } })
);
