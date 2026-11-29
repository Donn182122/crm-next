import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";
import { createSuperAdminDeleteHandler } from "@/lib/delete-handler";

export async function POST(req: NextRequest) {
  const session = await getSession();
  if (!session) return NextResponse.json({ message: "Unauthorized" }, { status: 401 });

  const body = await req.json().catch(() => ({}));
  if (!body.title) {
    return NextResponse.json({ message: "Expense title is required." }, { status: 422 });
  }

  const expense = await prisma.expense.create({
    data: {
      title: String(body.title),
      category: body.category ? String(body.category) : "general",
      amount: Number(body.amount) || 0,
    },
  });

  return NextResponse.json({ success: true, expense }, { status: 201 });
}

export const DELETE = createSuperAdminDeleteHandler((id) =>
  prisma.expense.delete({ where: { id } })
);
