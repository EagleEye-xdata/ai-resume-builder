import crypto from "node:crypto";
import bcrypt from "bcryptjs";
import { forgotPasswordSchema } from "@/features/auth/validators/auth.schema";
import { connectToDatabase } from "@/server/db/mongoose";
import { UserModel } from "@/server/models/user.model";
import { fail, ok } from "@/lib/http/server-response";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    await connectToDatabase();
    const { email } = forgotPasswordSchema.parse(await request.json());
    const user = await UserModel.findOne({ email: email.toLowerCase() });
    if (user) {
      const token = crypto.randomBytes(32).toString("hex");
      user.resetPasswordTokenHash = await bcrypt.hash(token, 10);
      user.resetPasswordExpiresAt = new Date(Date.now() + 1000 * 60 * 30);
      await user.save();
    }
    return ok({
      success: true,
      message: "If an account exists, password reset instructions will be sent.",
    });
  } catch (error) {
    return fail(error, 400);
  }
}
