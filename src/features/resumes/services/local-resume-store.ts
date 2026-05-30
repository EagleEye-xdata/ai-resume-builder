import { emptyResume, type ResumeData } from "@/features/resumes/types/resume";

export function createSampleResume(): ResumeData {
  return {
    ...emptyResume,
    title: "Software Engineer Resume",
    targetRole: "Frontend Engineer",
    personalInfo: {
      fullName: "Aarav Sharma",
      headline: "Frontend Engineer | React, TypeScript, Design Systems",
      email: "aarav@example.com",
      phone: "+91 98765 43210",
      location: "Bengaluru, India",
      website: "https://portfolio.example.com",
    },
    summary:
      "Frontend Engineer with experience building responsive SaaS dashboards, reusable component systems, and performance-focused web applications. Strong in React, TypeScript, API integration, accessibility, and collaboration with product teams.",
    careerObjective:
      "Seeking a Frontend Engineer role where I can build polished user experiences, improve product velocity, and grow with a high-performing engineering team.",
    skills: ["React", "TypeScript", "Next.js", "Tailwind CSS", "REST APIs", "Testing", "Accessibility"],
    experience: [
      {
        id: "exp-1",
        company: "NovaCloud",
        role: "Frontend Developer",
        location: "Remote",
        startDate: "Jan 2024",
        endDate: "Present",
        current: true,
        bullets: [
          "Improved dashboard load time by 32% through code splitting and query optimization.",
          "Built reusable UI components used across 7 product workflows.",
        ],
      },
    ],
    projects: [
      {
        id: "project-1",
        name: "AI Resume Builder",
        role: "Full-stack Developer",
        url: "",
        startDate: "2026",
        endDate: "",
        technologies: ["Next.js", "MongoDB", "JWT", "Tailwind"],
        bullets: ["Created ATS scoring, live preview, autosave, and export workflows."],
      },
    ],
    education: [
      {
        id: "edu-1",
        institution: "Visvesvaraya Technological University",
        degree: "B.Tech",
        field: "Computer Science",
        startDate: "2020",
        endDate: "2024",
        grade: "8.4 CGPA",
      },
    ],
    certifications: [
      { id: "cert-1", name: "Frontend Developer", issuer: "Meta", date: "2025" },
    ],
    achievements: [
      { id: "ach-1", title: "Hackathon Finalist", description: "Placed top 5 among 80 teams." },
    ],
    languages: [
      { id: "lang-1", name: "English", proficiency: "Professional" },
      { id: "lang-2", name: "Hindi", proficiency: "Native" },
    ],
    socialLinks: [
      { id: "social-1", label: "LinkedIn", url: "https://linkedin.com/in/example" },
      { id: "social-2", label: "GitHub", url: "https://github.com/example" },
    ],
  };
}
