import crypto from "node:crypto";
import bcrypt from "bcryptjs";
import { mutateFileDb, shouldUseFileDb } from "@/server/db/file-db";
import { forgotPasswordSchema } from "@/features/auth/validators/auth.schema";
import { connectToDatabase } from "@/server/db/mongoose";
import { UserModel } from "@/server/models/user.model";
import { fail, ok } from "@/lib/http/server-response";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    await connectToDatabase();
    const { email } = forgotPasswordSchema.parse(await request.json());
    if (shouldUseFileDb()) {
      await mutateFileDb(async (db) => {
        const user = db.users.find((item) => item.email === email.toLowerCase());
        if (!user) return;
        const token = crypto.randomBytes(32).toString("hex");
        user.resetPasswordTokenHash = await bcrypt.hash(token, 8);
        user.resetPasswordExpiresAt = new Date(Date.now() + 1000 * 60 * 30).toISOString();
        user.updatedAt = new Date().toISOString();
      });
      return ok({
        success: true,
        message: "If an account exists, password reset instructions will be sent.",
      });
    }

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
