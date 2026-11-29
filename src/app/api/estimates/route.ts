import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";

export async function POST(req: NextRequest) {
  const session = await getSession();
  if (!session) return NextResponse.json({ message: "Unauthorized" }, { status: 401 });

  const body = await req.json().catch(() => ({}));
  if (!body.number || !body.title) {
    return NextResponse.json({ message: "Number and title are required." }, { status: 422 });
  }

  const estimate = await prisma.estimate.create({
    data: {
      number: String(body.number),
      title: String(body.title),
      amount: Number(body.amount) || 0,
      status: "draft",
    },
  });

  return NextResponse.json({ success: true, estimate }, { status: 201 });
}
