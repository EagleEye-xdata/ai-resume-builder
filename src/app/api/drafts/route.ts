import { z } from "zod";
import { connectToDatabase } from "@/server/db/mongoose";
import { SavedDraftModel } from "@/server/models/saved-draft.model";
import { requireUser } from "@/server/services/auth.service";
import { fail, ok, unauthorized } from "@/lib/http/server-response";

export const runtime = "nodejs";

const draftSchema = z.object({
  clientId: z.string().min(1),
  resumeId: z.string().optional(),
  payload: z.unknown(),
});

export async function POST(request: Request) {
  try {
    await connectToDatabase();
    const user = await requireUser();
    const payload = draftSchema.parse(await request.json());
    await SavedDraftModel.findOneAndUpdate(
      { userId: user.id, clientId: payload.clientId },
      { ...payload, userId: user.id, savedAt: new Date() },
      { upsert: true, new: true },
    );
    return ok({ saved: true, savedAt: new Date().toISOString() });
  } catch (error) {
    return error instanceof Error && error.message === "Unauthorized"
      ? unauthorized()
      : fail(error, 400);
  }
}
