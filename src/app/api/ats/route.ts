import { analyzeResume } from "@/features/ats/services/ats.service";
import { resumePayloadSchema } from "@/features/resumes/validators/resume.schema";
import { connectToDatabase } from "@/server/db/mongoose";
import { requireUser } from "@/server/services/auth.service";
import { fail, ok, unauthorized } from "@/lib/http/server-response";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    await connectToDatabase();
    await requireUser();
    const resume = resumePayloadSchema.parse(await request.json());
    return ok(analyzeResume(resume));
  } catch (error) {
    return error instanceof Error && error.message === "Unauthorized"
      ? unauthorized()
      : fail(error, 400);
  }
}
