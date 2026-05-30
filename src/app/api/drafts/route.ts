import { z } from "zod";
import { mutateFileDb, shouldUseFileDb } from "@/server/db/file-db";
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
    if (shouldUseFileDb()) {
      await mutateFileDb((db) => {
        const savedAt = new Date().toISOString();
        const existing = db.drafts.findIndex(
          (draft) => draft.userId === user.id && draft.clientId === payload.clientId,
        );
        const draft = {
          id: existing >= 0 ? db.drafts[existing].id : crypto.randomUUID(),
          userId: user.id,
          clientId: payload.clientId,
          resumeId: payload.resumeId,
          payload: payload.payload,
          savedAt,
        };
        if (existing >= 0) db.drafts[existing] = draft;
        else db.drafts.push(draft);
      });
      return ok({ saved: true, savedAt: new Date().toISOString() });
    }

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
