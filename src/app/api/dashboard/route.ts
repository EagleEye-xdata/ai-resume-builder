import { connectToDatabase } from "@/server/db/mongoose";
import { AnalyticsModel } from "@/server/models/analytics.model";
import { ResumeModel } from "@/server/models/resume.model";
import { requireUser } from "@/server/services/auth.service";
import { fail, ok, unauthorized } from "@/lib/http/server-response";

export const runtime = "nodejs";

export async function GET() {
  try {
    await connectToDatabase();
    const user = await requireUser();
    const [resumes, events] = await Promise.all([
      ResumeModel.find({ userId: user.id }).sort({ updatedAt: -1 }).limit(6).lean(),
      AnalyticsModel.find({ userId: user.id }).sort({ createdAt: -1 }).limit(30).lean(),
    ]);

    return ok({
      totalResumes: resumes.length,
      averageAtsScore: Math.round(
        resumes.reduce((sum, resume) => sum + (resume.ats?.score ?? 0), 0) /
          Math.max(resumes.length, 1),
      ),
      recentlyEdited: resumes.map((resume) => ({
        id: String(resume._id),
        title: resume.title,
        templateId: resume.templateId,
        updatedAt: resume.updatedAt?.toISOString(),
        atsScore: resume.ats?.score ?? 0,
      })),
      analytics: events.map((event) => ({
        id: String(event._id),
        event: event.event,
        createdAt: event.createdAt?.toISOString(),
        metadata: event.metadata,
      })),
    });
  } catch (error) {
    return error instanceof Error && error.message === "Unauthorized"
      ? unauthorized()
      : fail(error);
  }
}
