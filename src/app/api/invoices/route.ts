import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";

export async function POST(req: NextRequest) {
  const session = await getSession();
  if (!session) return NextResponse.json({ message: "Unauthorized" }, { status: 401 });

  const body = await req.json().catch(() => ({}));
  if (!body.number) {
    return NextResponse.json({ message: "Invoice number is required." }, { status: 422 });
  }

  const invoice = await prisma.invoice.create({
    data: {
      number: String(body.number),
      amount: Number(body.amount) || 0,
      status: "unpaid",
    },
  });

  return NextResponse.json({ success: true, invoice }, { status: 201 });
}
