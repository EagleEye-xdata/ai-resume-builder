import { renderResumeHtml, renderSimplePdf } from "@/features/export/services/export.service";
import { resumePayloadSchema } from "@/features/resumes/validators/resume.schema";
import { connectToDatabase } from "@/server/db/mongoose";
import { requireUser } from "@/server/services/auth.service";
import { fail, unauthorized } from "@/lib/http/server-response";

export const runtime = "nodejs";

type Params = {
  params: Promise<{ format: string }>;
};

export async function POST(request: Request, { params }: Params) {
  try {
    await connectToDatabase();
    await requireUser();
    const { format } = await params;
    const resume = resumePayloadSchema.parse(await request.json());
    const basename = resume.title.toLowerCase().replace(/[^a-z0-9]+/g, "-") || "resume";

    if (format === "doc") {
      return new Response(renderResumeHtml(resume), {
        headers: {
          "Content-Type": "application/msword",
          "Content-Disposition": `attachment; filename="${basename}.doc"`,
        },
      });
    }

    if (format === "pdf") {
      return new Response(renderSimplePdf(resume), {
        headers: {
          "Content-Type": "application/pdf",
          "Content-Disposition": `attachment; filename="${basename}.pdf"`,
        },
      });
    }

    return fail(new Error("Unsupported export format."), 400);
  } catch (error) {
    return error instanceof Error && error.message === "Unauthorized"
      ? unauthorized()
      : fail(error, 400);
  }
}
