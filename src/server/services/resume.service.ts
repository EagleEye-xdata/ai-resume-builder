import { emptyResume, type ResumeData } from "@/features/resumes/types/resume";
import { resumePayloadSchema } from "@/features/resumes/validators/resume.schema";
import { ResumeModel } from "@/server/models/resume.model";

function serialize(doc: { toObject: () => Record<string, unknown> }): ResumeData {
  const value = doc.toObject();
  return {
    ...(value as unknown as ResumeData),
    id: String(value._id),
    createdAt: value.createdAt instanceof Date ? value.createdAt.toISOString() : undefined,
    updatedAt: value.updatedAt instanceof Date ? value.updatedAt.toISOString() : undefined,
  };
}

export async function listResumes(userId: string) {
  const resumes = await ResumeModel.find({ userId }).sort({ updatedAt: -1 }).lean();
  return resumes.map((resume) => ({
    id: String(resume._id),
    title: resume.title,
    targetRole: resume.targetRole,
    templateId: resume.templateId,
    atsScore: resume.ats?.score ?? 0,
    updatedAt: resume.updatedAt?.toISOString(),
  }));
}

export async function getResume(userId: string, resumeId: string) {
  const resume = await ResumeModel.findOne({ _id: resumeId, userId });
  return resume ? serialize(resume) : null;
}

export async function createResume(userId: string, payload?: Partial<ResumeData>) {
  const parsed = resumePayloadSchema.parse({
    ...emptyResume,
    ...payload,
    title: payload?.title || "Untitled Resume",
  });
  const resume = await ResumeModel.create({
    ...parsed,
    userId,
    lastEditedAt: new Date(),
  });
  return serialize(resume);
}

export async function updateResume(
  userId: string,
  resumeId: string,
  payload: unknown,
) {
  const parsed = resumePayloadSchema.parse(payload);
  const resume = await ResumeModel.findOneAndUpdate(
    { _id: resumeId, userId },
    { ...parsed, lastEditedAt: new Date() },
    { new: true },
  );
  return resume ? serialize(resume) : null;
}

export async function deleteResume(userId: string, resumeId: string) {
  const result = await ResumeModel.deleteOne({ _id: resumeId, userId });
  return result.deletedCount === 1;
}

export async function saveResumeVersion(
  userId: string,
  resumeId: string,
  label: string,
) {
  const resume = await ResumeModel.findOne({ _id: resumeId, userId });
  if (!resume) return null;
  const snapshot = serialize(resume);
  resume.versions.push({
    id: crypto.randomUUID(),
    label,
    createdAt: new Date().toISOString(),
    snapshot,
  });
  await resume.save();
  return serialize(resume);
}
