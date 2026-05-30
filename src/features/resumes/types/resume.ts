export type ResumeTemplateId =
  | "modern-tech"
  | "minimal-professional"
  | "corporate"
  | "student-fresher"
  | "startup-style";

export type ResumeSectionKey =
  | "summary"
  | "experience"
  | "projects"
  | "education"
  | "skills"
  | "certifications"
  | "achievements"
  | "languages"
  | "socialLinks";

export type PersonalInfo = {
  fullName: string;
  headline: string;
  email: string;
  phone: string;
  location: string;
  website?: string;
};

export type EducationItem = {
  id: string;
  institution: string;
  degree: string;
  field: string;
  startDate: string;
  endDate: string;
  grade?: string;
  description?: string;
};

export type ExperienceItem = {
  id: string;
  company: string;
  role: string;
  location?: string;
  startDate: string;
  endDate: string;
  current: boolean;
  bullets: string[];
};

export type ProjectItem = {
  id: string;
  name: string;
  role?: string;
  url?: string;
  startDate?: string;
  endDate?: string;
  bullets: string[];
  technologies: string[];
};

export type CertificationItem = {
  id: string;
  name: string;
  issuer: string;
  date: string;
  url?: string;
};

export type AchievementItem = {
  id: string;
  title: string;
  description: string;
};

export type LanguageItem = {
  id: string;
  name: string;
  proficiency: "Basic" | "Conversational" | "Professional" | "Native";
};

export type SocialLinkItem = {
  id: string;
  label: string;
  url: string;
};

export type AtsAnalysis = {
  score: number;
  completenessScore: number;
  keywordScore: number;
  foundKeywords: string[];
  missingKeywords: string[];
  suggestions: string[];
  updatedAt: string;
};

export type ResumeVersion = {
  id: string;
  label: string;
  createdAt: string;
  snapshot: ResumeData;
};

export type ResumeData = {
  id?: string;
  title: string;
  targetRole: string;
  targetKeywords: string[];
  templateId: ResumeTemplateId;
  personalInfo: PersonalInfo;
  summary: string;
  careerObjective: string;
  education: EducationItem[];
  skills: string[];
  experience: ExperienceItem[];
  certifications: CertificationItem[];
  projects: ProjectItem[];
  achievements: AchievementItem[];
  languages: LanguageItem[];
  socialLinks: SocialLinkItem[];
  sectionOrder: ResumeSectionKey[];
  ats?: AtsAnalysis;
  createdAt?: string;
  updatedAt?: string;
};

export const defaultSectionOrder: ResumeSectionKey[] = [
  "summary",
  "experience",
  "projects",
  "education",
  "skills",
  "certifications",
  "achievements",
  "languages",
  "socialLinks",
];

export const emptyResume: ResumeData = {
  title: "Untitled Resume",
  targetRole: "Frontend Engineer",
  targetKeywords: ["React", "TypeScript", "API", "Performance", "Testing"],
  templateId: "modern-tech",
  personalInfo: {
    fullName: "",
    headline: "",
    email: "",
    phone: "",
    location: "",
    website: "",
  },
  summary: "",
  careerObjective: "",
  education: [],
  skills: [],
  experience: [],
  certifications: [],
  projects: [],
  achievements: [],
  languages: [],
  socialLinks: [],
  sectionOrder: defaultSectionOrder,
};
