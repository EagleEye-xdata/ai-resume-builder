import { z } from "zod";
import {
  generateCareerObjective,
  generateProfessionalSummary,
  improveBulletPoint,
  rewriteDescriptionProfessionally,
  suggestMissingSkills,
} from "@/features/ai/services/resume-ai.service";
import { resumePayloadSchema } from "@/features/resumes/validators/resume.schema";
import { connectToDatabase } from "@/server/db/mongoose";
import { requireUser } from "@/server/services/auth.service";
import { fail, ok, unauthorized } from "@/lib/http/server-response";

export const runtime = "nodejs";

const aiSchema = z.object({
  action: z.enum([
    "summary",
    "objective",
    "improve_bullet",
    "suggest_skills",
    "rewrite_description",
  ]),
  resume: resumePayloadSchema,
  text: z.string().optional(),
});

export async function POST(request: Request) {
  try {
    await connectToDatabase();
    await requireUser();
    const { action, resume, text } = aiSchema.parse(await request.json());
    const result =
      action === "summary"
        ? generateProfessionalSummary(resume)
        : action === "objective"
          ? generateCareerObjective(resume)
          : action === "improve_bullet"
            ? improveBulletPoint(text ?? "")
            : action === "rewrite_description"
              ? rewriteDescriptionProfessionally(text ?? "")
              : suggestMissingSkills(resume);
    return ok({ result });
  } catch (error) {
    return error instanceof Error && error.message === "Unauthorized"
      ? unauthorized()
      : fail(error, 400);
  }
}
