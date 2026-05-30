import { z } from "zod";
import { connectToDatabase } from "@/server/db/mongoose";
import { requireUser } from "@/server/services/auth.service";
import { saveResumeVersion } from "@/server/services/resume.service";
import { fail, ok, unauthorized } from "@/lib/http/server-response";

export const runtime = "nodejs";

const versionSchema = z.object({
  label: z.string().min(1).max(80).default("Saved version"),
});

type Params = {
  params: Promise<{ id: string }>;
};

export async function POST(request: Request, { params }: Params) {
  try {
    await connectToDatabase();
    const user = await requireUser();
    const { id } = await params;
    const { label } = versionSchema.parse(await request.json());
    const resume = await saveResumeVersion(user.id, id, label);
    if (!resume) return fail(new Error("Resume not found."), 404);
    return ok(resume);
  } catch (error) {
    return error instanceof Error && error.message === "Unauthorized"
      ? unauthorized()
      : fail(error, 400);
  }
}
