import { z } from "zod";

const id = z.string().min(1);
const sectionKeySchema = z.enum([
  "summary",
  "experience",
  "projects",
  "education",
  "skills",
  "certifications",
  "achievements",
  "languages",
  "socialLinks",
]);

export const resumePayloadSchema = z.object({
  title: z.string().min(1).max(120),
  targetRole: z.string().max(120).default(""),
  targetKeywords: z.array(z.string().min(1).max(60)).max(40).default([]),
  templateId: z.enum([
    "modern-tech",
    "minimal-professional",
    "corporate",
    "student-fresher",
    "startup-style",
  ]),
  personalInfo: z.object({
    fullName: z.string().max(120).default(""),
    headline: z.string().max(160).default(""),
    email: z.string().max(160).default(""),
    phone: z.string().max(60).default(""),
    location: z.string().max(120).default(""),
    website: z.string().max(200).optional().default(""),
  }),
  summary: z.string().max(1200).default(""),
  careerObjective: z.string().max(1200).default(""),
  education: z.array(
    z.object({
      id,
      institution: z.string().max(160),
      degree: z.string().max(120),
      field: z.string().max(120),
      startDate: z.string().max(40),
      endDate: z.string().max(40),
      grade: z.string().max(80).optional(),
      description: z.string().max(600).optional(),
    }),
  ),
  skills: z.array(z.string().min(1).max(60)).max(80),
  experience: z.array(
    z.object({
      id,
      company: z.string().max(160),
      role: z.string().max(140),
      location: z.string().max(120).optional(),
      startDate: z.string().max(40),
      endDate: z.string().max(40),
      current: z.boolean().default(false),
      bullets: z.array(z.string().max(280)).max(8),
    }),
  ),
  certifications: z.array(
    z.object({
      id,
      name: z.string().max(160),
      issuer: z.string().max(120),
      date: z.string().max(40),
      url: z.string().max(200).optional(),
    }),
  ),
  projects: z.array(
    z.object({
      id,
      name: z.string().max(160),
      role: z.string().max(120).optional(),
      url: z.string().max(200).optional(),
      startDate: z.string().max(40).optional(),
      endDate: z.string().max(40).optional(),
      bullets: z.array(z.string().max(280)).max(8),
      technologies: z.array(z.string().max(60)).max(20),
    }),
  ),
  achievements: z.array(
    z.object({
      id,
      title: z.string().max(160),
      description: z.string().max(500),
    }),
  ),
  languages: z.array(
    z.object({
      id,
      name: z.string().max(80),
      proficiency: z.enum(["Basic", "Conversational", "Professional", "Native"]),
    }),
  ),
  socialLinks: z.array(
    z.object({
      id,
      label: z.string().max(80),
      url: z.string().max(200),
    }),
  ),
  sectionOrder: z.array(sectionKeySchema).default([]),
  ats: z.any().optional(),
});

export type ResumePayload = z.infer<typeof resumePayloadSchema>;
