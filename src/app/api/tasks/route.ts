import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";
import { createSuperAdminDeleteHandler } from "@/lib/delete-handler";

export async function POST(req: NextRequest) {
  const session = await getSession();
  if (!session) return NextResponse.json({ message: "Unauthorized" }, { status: 401 });

  const body = await req.json().catch(() => ({}));
  if (!body.title) {
    return NextResponse.json({ message: "Task title is required." }, { status: 422 });
  }

  const task = await prisma.task.create({
    data: {
      title: String(body.title),
      priority: body.priority ? String(body.priority) : "medium",
      status: "todo",
    },
  });

  return NextResponse.json({ success: true, task }, { status: 201 });
}

export const DELETE = createSuperAdminDeleteHandler((id) =>
  prisma.task.delete({ where: { id } })
);
