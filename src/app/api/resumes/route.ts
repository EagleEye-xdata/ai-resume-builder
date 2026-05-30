import { connectToDatabase } from "@/server/db/mongoose";
import { requireUser } from "@/server/services/auth.service";
import { createResume, listResumes } from "@/server/services/resume.service";
import { trackEvent } from "@/server/services/analytics.service";
import { fail, ok, unauthorized } from "@/lib/http/server-response";

export const runtime = "nodejs";

export async function GET() {
  try {
    await connectToDatabase();
    const user = await requireUser();
    return ok(await listResumes(user.id));
  } catch (error) {
    return error instanceof Error && error.message === "Unauthorized"
      ? unauthorized()
      : fail(error);
  }
}

export async function POST(request: Request) {
  try {
    await connectToDatabase();
    const user = await requireUser();
    const resume = await createResume(user.id, await request.json());
    await trackEvent({ userId: user.id, resumeId: resume.id ?? "", event: "created" });
    return ok(resume, { status: 201 });
  } catch (error) {
    return error instanceof Error && error.message === "Unauthorized"
      ? unauthorized()
      : fail(error, 400);
  }
}
