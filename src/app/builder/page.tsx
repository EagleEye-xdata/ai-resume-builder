import { AppShell } from "@/components/layout/app-shell";
import { ResumeBuilder } from "@/features/resumes/components/resume-builder";

export const metadata = {
  title: "Builder – ResumeAI",
  description: "Build your ATS-optimized resume with AI assistance and live preview.",
};

export default function BuilderPage() {
  return (
    <AppShell>
      <ResumeBuilder />
    </AppShell>
  );
}
