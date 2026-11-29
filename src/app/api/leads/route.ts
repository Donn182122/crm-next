import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { createSuperAdminDeleteHandler } from "@/lib/delete-handler";

export async function POST(req: NextRequest) {
  const apiKey = req.headers.get("x-api-key") ?? "";

  if (!apiKey) {
    return NextResponse.json(
      { success: false, message: "Missing X-API-KEY header." },
      { status: 401 }
    );
  }

  const keyRecord = await prisma.apiKey.findFirst({
    where: { key: apiKey, active: true },
  });

  if (!keyRecord) {
    return NextResponse.json(
      { success: false, message: "Invalid or inactive API key." },
      { status: 401 }
    );
  }

  const body = await req.json().catch(() => null);
  if (!body || typeof body !== "object") {
    return NextResponse.json(
      { success: false, message: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  const type = body.company_name ? "company" : "individual";
  if (type === "individual" && (!body.first_name || !body.last_name)) {
    return NextResponse.json(
      { success: false, message: "first_name and last_name are required for individual leads." },
      { status: 422 }
    );
  }

  const lead = await prisma.lead.create({
    data: {
      type,
      companyName: body.company_name ?? null,
      firstName: body.first_name ?? null,
      lastName: body.last_name ?? null,
      email: body.email ?? null,
      phone: body.phone ?? null,
      website: body.website ?? null,
      notes: body.notes ?? null,
      source: body.source ?? "website",
      status: "new",
    },
  });

  return NextResponse.json(
    { success: true, leadId: lead.id, message: "Lead created successfully." },
    { status: 201 }
  );
}

export const DELETE = createSuperAdminDeleteHandler((id) =>
  prisma.lead.delete({ where: { id } })
);
