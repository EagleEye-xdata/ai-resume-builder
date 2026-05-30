import { getCurrentUser } from "@/server/services/auth.service";
import { ok, unauthorized } from "@/lib/http/server-response";

export const runtime = "nodejs";

export async function GET() {
  const user = await getCurrentUser();
  if (!user) return unauthorized();
  return ok(user);
}
