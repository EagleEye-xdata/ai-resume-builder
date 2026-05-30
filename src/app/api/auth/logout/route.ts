import { clearSession } from "@/server/services/auth.service";
import { ok } from "@/lib/http/server-response";

export const runtime = "nodejs";

export async function POST() {
  await clearSession();
  return ok({ success: true });
}
