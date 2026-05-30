import type { ResumeData } from "@/features/resumes/types/resume";

const actionVerbs = [
  "Designed",
  "Built",
  "Improved",
  "Automated",
  "Led",
  "Optimized",
  "Delivered",
  "Launched",
];

function compact(values: Array<string | undefined>) {
  return values.filter(Boolean).join(" ");
}

export function generateProfessionalSummary(resume: ResumeData) {
  const skills = resume.skills.slice(0, 5).join(", ");
  const role = resume.targetRole || resume.personalInfo.headline || "professional";
  const experience = resume.experience[0];

  return compact([
    `${role} with hands-on experience delivering measurable business outcomes.`,
    skills ? `Skilled in ${skills}.` : undefined,
    experience
      ? `Recently worked as ${experience.role} at ${experience.company}, focusing on reliable execution and cross-functional collaboration.`
      : undefined,
    "Known for translating requirements into clean, ATS-friendly accomplishments.",
  ]);
}

export function generateCareerObjective(resume: ResumeData) {
  const role = resume.targetRole || "a growth-oriented role";
  return `Seeking ${role} where I can apply ${resume.skills.slice(0, 3).join(", ") || "my technical and analytical strengths"} to solve practical problems, grow with a high-performing team, and deliver measurable impact.`;
}

export function improveBulletPoint(text: string) {
  const cleaned = text.trim().replace(/\.$/, "");
  const verb = actionVerbs.find((item) =>
    cleaned.toLowerCase().startsWith(item.toLowerCase()),
  );
  return `${verb ? cleaned : `${actionVerbs[0]} ${cleaned.charAt(0).toLowerCase()}${cleaned.slice(1)}`} by improving quality, speed, or reliability; add a metric such as percentage, revenue, users, time saved, or defect reduction.`;
}

export function suggestMissingSkills(resume: ResumeData) {
  const target = resume.targetKeywords.map((keyword) => keyword.toLowerCase());
  const existing = new Set(resume.skills.map((skill) => skill.toLowerCase()));
  return target
    .filter((keyword) => !existing.has(keyword))
    .slice(0, 8)
    .map((keyword) => keyword.replace(/\b\w/g, (letter) => letter.toUpperCase()));
}

export function rewriteDescriptionProfessionally(text: string) {
  return text
    .split("\n")
    .filter(Boolean)
    .map((line) => improveBulletPoint(line))
    .join("\n");
}
