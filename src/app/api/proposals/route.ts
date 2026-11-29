import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";
import { createSuperAdminDeleteHandler } from "@/lib/delete-handler";

export async function POST(req: NextRequest) {
  const session = await getSession();
  if (!session) return NextResponse.json({ message: "Unauthorized" }, { status: 401 });

  const body = await req.json().catch(() => ({}));
  if (!body.title) {
    return NextResponse.json({ message: "Proposal title is required." }, { status: 422 });
  }

  const proposal = await prisma.proposal.create({
    data: {
      title: String(body.title),
      amount: Number(body.amount) || 0,
      status: "draft",
    },
  });

  return NextResponse.json({ success: true, proposal }, { status: 201 });
}

export const DELETE = createSuperAdminDeleteHandler((id) =>
  prisma.proposal.delete({ where: { id } })
);
