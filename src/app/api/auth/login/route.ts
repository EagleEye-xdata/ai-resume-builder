import { loginSchema } from "@/features/auth/validators/auth.schema";
import { connectToDatabase } from "@/server/db/mongoose";
import { login, setSession } from "@/server/services/auth.service";
import { fail, ok } from "@/lib/http/server-response";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    await connectToDatabase();
    const payload = loginSchema.parse(await request.json());
    const user = await login(payload);
    await setSession(user);
    return ok(user);
  } catch (error) {
    return fail(error, 401);
  }
}
