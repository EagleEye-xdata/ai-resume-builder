import { emptyResume, type ResumeData } from "@/features/resumes/types/resume";
import { resumePayloadSchema } from "@/features/resumes/validators/resume.schema";
import {
  mutateFileDb,
  readFileDb,
  shouldUseFileDb,
  type FileResume,
} from "@/server/db/file-db";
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
  if (shouldUseFileDb()) {
    const db = await readFileDb();
    return db.resumes
      .filter((resume) => resume.userId === userId)
      .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))
      .map((resume) => ({
        id: resume.id,
        title: resume.title,
        targetRole: String(resume.targetRole ?? ""),
        templateId: String(resume.templateId ?? "modern-tech"),
        atsScore: resume.ats?.score ?? 0,
        updatedAt: resume.updatedAt,
      }));
  }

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
  if (shouldUseFileDb()) {
    const db = await readFileDb();
    const resume = db.resumes.find(
      (item) => item.id === resumeId && item.userId === userId,
    );
    return resume ? (resume as unknown as ResumeData) : null;
  }

  const resume = await ResumeModel.findOne({ _id: resumeId, userId });
  return resume ? serialize(resume) : null;
}

export async function createResume(userId: string, payload?: Partial<ResumeData>) {
  const parsed = resumePayloadSchema.parse({
    ...emptyResume,
    ...payload,
    title: payload?.title || "Untitled Resume",
  });
  if (shouldUseFileDb()) {
    return mutateFileDb((db) => {
      const now = new Date().toISOString();
      const resume = {
        ...parsed,
        id: crypto.randomUUID(),
        userId,
        versions: [],
        lastEditedAt: now,
        createdAt: now,
        updatedAt: now,
      } as FileResume;
      db.resumes.push(resume);
      return resume as unknown as ResumeData;
    });
  }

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
  if (shouldUseFileDb()) {
    return mutateFileDb((db) => {
      const index = db.resumes.findIndex(
        (item) => item.id === resumeId && item.userId === userId,
      );
      if (index < 0) return null;
      const existing = db.resumes[index];
      const updated = {
        ...existing,
        ...parsed,
        id: existing.id,
        userId,
        lastEditedAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      } as FileResume;
      db.resumes[index] = updated;
      return updated as unknown as ResumeData;
    });
  }

  const resume = await ResumeModel.findOneAndUpdate(
    { _id: resumeId, userId },
    { ...parsed, lastEditedAt: new Date() },
    { new: true },
  );
  return resume ? serialize(resume) : null;
}

export async function deleteResume(userId: string, resumeId: string) {
  if (shouldUseFileDb()) {
    return mutateFileDb((db) => {
      const before = db.resumes.length;
      db.resumes = db.resumes.filter(
        (resume) => !(resume.id === resumeId && resume.userId === userId),
      );
      return db.resumes.length !== before;
    });
  }

  const result = await ResumeModel.deleteOne({ _id: resumeId, userId });
  return result.deletedCount === 1;
}

export async function saveResumeVersion(
  userId: string,
  resumeId: string,
  label: string,
) {
  if (shouldUseFileDb()) {
    return mutateFileDb((db) => {
      const index = db.resumes.findIndex(
        (item) => item.id === resumeId && item.userId === userId,
      );
      if (index < 0) return null;
      const resume = db.resumes[index];
      resume.versions ??= [];
      resume.versions.push({
        id: crypto.randomUUID(),
        label,
        createdAt: new Date().toISOString(),
        snapshot: resume,
      });
      resume.updatedAt = new Date().toISOString();
      return resume as unknown as ResumeData;
    });
  }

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
