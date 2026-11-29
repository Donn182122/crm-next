import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";
import { createSuperAdminDeleteHandler } from "@/lib/delete-handler";

export async function POST(req: NextRequest) {
  const session = await getSession();
  if (!session) return NextResponse.json({ message: "Unauthorized" }, { status: 401 });

  const body = await req.json().catch(() => ({}));
  if (!body.name) {
    return NextResponse.json({ message: "Project name is required." }, { status: 422 });
  }

  const project = await prisma.project.create({
    data: {
      name: String(body.name),
      description: body.description ? String(body.description) : null,
      status: "in_progress",
    },
  });

  return NextResponse.json({ success: true, project }, { status: 201 });
}

export const DELETE = createSuperAdminDeleteHandler((id) =>
  prisma.project.delete({ where: { id } })
);
