import { AppShell } from "@/components/layout/app-shell";
import { DashboardClient } from "@/features/dashboard/components/dashboard-client";

export const metadata = {
  title: "Dashboard – ResumeAI",
  description: "Track your resumes, ATS progress, and recent activity.",
};

export default function DashboardPage() {
  return (
    <AppShell>
      <DashboardClient />
    </AppShell>
  );
}
