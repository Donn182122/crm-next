import { NextRequest, NextResponse } from "next/server";
import { getSession, isSuperAdmin } from "@/lib/auth";

export function createSuperAdminDeleteHandler(
  deleteFn: (id: string) => Promise<unknown>
) {
  return async function DELETE(req: NextRequest) {
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }
    if (!isSuperAdmin(session)) {
      return NextResponse.json(
        { message: "Forbidden: Superadmin only" },
        { status: 403 }
      );
    }

    const id = req.nextUrl.searchParams.get("id");
    if (!id) {
      return NextResponse.json({ message: "Missing id" }, { status: 400 });
    }

    try {
      await deleteFn(id);
      return NextResponse.json({ success: true });
    } catch {
      return NextResponse.json(
        { message: "Failed to delete record." },
        { status: 400 }
      );
    }
  };
}
