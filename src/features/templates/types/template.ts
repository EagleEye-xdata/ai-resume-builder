import type { ResumeTemplateId } from "@/features/resumes/types/resume";

export type ResumeTemplate = {
  id: ResumeTemplateId;
  name: string;
  description: string;
  accent: string;
  audience: string;
};
