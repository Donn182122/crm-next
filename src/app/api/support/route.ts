import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";
import { createSuperAdminDeleteHandler } from "@/lib/delete-handler";

export async function POST(req: NextRequest) {
  const session = await getSession();
  if (!session) return NextResponse.json({ message: "Unauthorized" }, { status: 401 });

  const body = await req.json().catch(() => ({}));
  if (!body.subject) {
    return NextResponse.json({ message: "Subject is required." }, { status: 422 });
  }

  const ticket = await prisma.ticket.create({
    data: {
      subject: String(body.subject),
      message: body.message ? String(body.message) : null,
      priority: body.priority ? String(body.priority) : "medium",
      status: "open",
    },
  });

  return NextResponse.json({ success: true, ticket }, { status: 201 });
}

export const DELETE = createSuperAdminDeleteHandler((id) =>
  prisma.ticket.delete({ where: { id } })
);
