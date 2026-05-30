import type { ResumeTemplate } from "@/features/templates/types/template";

export const resumeTemplates: ResumeTemplate[] = [
  {
    id: "modern-tech",
    name: "Modern Tech",
    description: "Compact, metric-led layout for engineering and product roles.",
    accent: "#2563eb",
    audience: "Software, data, product",
  },
  {
    id: "minimal-professional",
    name: "Minimal Professional",
    description: "Quiet typography and strong whitespace for broad business roles.",
    accent: "#18181b",
    audience: "Operations, consulting, admin",
  },
  {
    id: "corporate",
    name: "Corporate",
    description: "Formal section hierarchy for leadership and enterprise roles.",
    accent: "#0f766e",
    audience: "Management, finance, enterprise",
  },
  {
    id: "student-fresher",
    name: "Student/Fresher",
    description: "Education-first format for internships and early-career profiles.",
    accent: "#7c3aed",
    audience: "Students, interns, freshers",
  },
  {
    id: "startup-style",
    name: "Startup Style",
    description: "Outcome-focused layout for fast-moving teams and generalists.",
    accent: "#ea580c",
    audience: "Startups, growth, founders",
  },
];

export function getTemplateById(id: string) {
  return resumeTemplates.find((template) => template.id === id) ?? resumeTemplates[0];
}
