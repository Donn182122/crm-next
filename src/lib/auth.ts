import { cookies } from "next/headers";
import crypto from "crypto";

const COOKIE_NAME = "crm_session";
const SECRET = process.env.AUTH_SECRET || "dev-secret-change-in-production";

export interface SessionUser {
  id: string;
  email: string;
  name: string;
  role: string;
}

function sign(payload: string): string {
  return crypto.createHmac("sha256", SECRET).update(payload).digest("hex");
}

export async function createSessionCookie(user: SessionUser): Promise<void> {
  const data = Buffer.from(JSON.stringify(user)).toString("base64url");
  const sig = sign(data);
  const store = await cookies();
  store.set(COOKIE_NAME, `${data}.${sig}`, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });
}

export async function getSession(): Promise<SessionUser | null> {
  const store = await cookies();
  const raw = store.get(COOKIE_NAME)?.value;
  if (!raw) return null;

  const [data, sig] = raw.split(".");
  if (!data || !sig || sign(data) !== sig) return null;

  try {
    return JSON.parse(Buffer.from(data, "base64url").toString("utf8")) as SessionUser;
  } catch {
    return null;
  }
}

export function isSuperAdmin(session: SessionUser | null | undefined): boolean {
  return String(session?.role ?? "").toUpperCase() === "SUPERADMIN";
}

export async function clearSession(): Promise<void> {
  const store = await cookies();
  store.delete(COOKIE_NAME);
}
