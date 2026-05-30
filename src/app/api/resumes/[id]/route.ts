import { connectToDatabase } from "@/server/db/mongoose";
import { requireUser } from "@/server/services/auth.service";
import {
  deleteResume,
  getResume,
  updateResume,
} from "@/server/services/resume.service";
import { trackEvent } from "@/server/services/analytics.service";
import { fail, ok, unauthorized } from "@/lib/http/server-response";

export const runtime = "nodejs";

type Params = {
  params: Promise<{ id: string }>;
};

export async function GET(_request: Request, { params }: Params) {
  try {
    await connectToDatabase();
    const user = await requireUser();
    const { id } = await params;
    const resume = await getResume(user.id, id);
    if (!resume) return fail(new Error("Resume not found."), 404);
    return ok(resume);
  } catch (error) {
    return error instanceof Error && error.message === "Unauthorized"
      ? unauthorized()
      : fail(error);
  }
}

export async function PUT(request: Request, { params }: Params) {
  try {
    await connectToDatabase();
    const user = await requireUser();
    const { id } = await params;
    const resume = await updateResume(user.id, id, await request.json());
    if (!resume) return fail(new Error("Resume not found."), 404);
    await trackEvent({ userId: user.id, resumeId: id, event: "updated" });
    return ok(resume);
  } catch (error) {
    return error instanceof Error && error.message === "Unauthorized"
      ? unauthorized()
      : fail(error, 400);
  }
}

export async function DELETE(_request: Request, { params }: Params) {
  try {
    await connectToDatabase();
    const user = await requireUser();
    const { id } = await params;
    const deleted = await deleteResume(user.id, id);
    return ok({ deleted });
  } catch (error) {
    return error instanceof Error && error.message === "Unauthorized"
      ? unauthorized()
      : fail(error);
  }
}
