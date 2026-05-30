import { NextResponse } from "next/server";
import { signupSchema } from "@/features/auth/validators/auth.schema";
import { connectToDatabase } from "@/server/db/mongoose";
import { setSession, signup } from "@/server/services/auth.service";
import { fail } from "@/lib/http/server-response";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    await connectToDatabase();
    const payload = signupSchema.parse(await request.json());
    const user = await signup(payload);
    await setSession(user);
    return NextResponse.json({ data: user }, { status: 201 });
  } catch (error) {
    return fail(error, 400);
  }
}
