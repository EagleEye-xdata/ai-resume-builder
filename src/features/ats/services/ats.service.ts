import type { AtsAnalysis, ResumeData } from "@/features/resumes/types/resume";

function normalize(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9+#.\s-]/g, " ");
}

function resumeText(resume: ResumeData) {
  return normalize(
    [
      resume.personalInfo.fullName,
      resume.personalInfo.headline,
      resume.summary,
      resume.careerObjective,
      resume.skills.join(" "),
      resume.experience.map((item) => `${item.role} ${item.company} ${item.bullets.join(" ")}`).join(" "),
      resume.projects.map((item) => `${item.name} ${item.technologies.join(" ")} ${item.bullets.join(" ")}`).join(" "),
      resume.education.map((item) => `${item.degree} ${item.field} ${item.institution}`).join(" "),
    ].join(" "),
  );
}

export function analyzeResume(resume: ResumeData): AtsAnalysis {
  const text = resumeText(resume);
  const keywords = resume.targetKeywords.length
    ? resume.targetKeywords
    : resume.skills.slice(0, 10);

  const foundKeywords = keywords.filter((keyword) =>
    text.includes(normalize(keyword).trim()),
  );
  const missingKeywords = keywords.filter(
    (keyword) => !foundKeywords.includes(keyword),
  );

  const requiredSections = [
    Boolean(resume.personalInfo.fullName && resume.personalInfo.email),
    resume.summary.length > 80 || resume.careerObjective.length > 80,
    resume.skills.length >= 6,
    resume.experience.length > 0 || resume.projects.length > 0,
    resume.education.length > 0,
  ];

  const completenessScore = Math.round(
    (requiredSections.filter(Boolean).length / requiredSections.length) * 100,
  );
  const keywordScore = keywords.length
    ? Math.round((foundKeywords.length / keywords.length) * 100)
    : 70;

  const suggestions: string[] = [];
  if (!resume.summary || resume.summary.length < 80) {
    suggestions.push("Add a 3-4 line professional summary with role, skills, and impact.");
  }
  if (resume.skills.length < 6) {
    suggestions.push("Add at least 6 role-specific hard skills.");
  }
  if (missingKeywords.length) {
    suggestions.push(`Include missing keywords naturally: ${missingKeywords.slice(0, 5).join(", ")}.`);
  }
  if (!resume.experience.some((item) => item.bullets.some((bullet) => /\d/.test(bullet)))) {
    suggestions.push("Add measurable results to experience bullets, such as %, revenue, time saved, or users impacted.");
  }

  return {
    score: Math.round(completenessScore * 0.55 + keywordScore * 0.45),
    completenessScore,
    keywordScore,
    foundKeywords,
    missingKeywords,
    suggestions,
    updatedAt: new Date().toISOString(),
  };
}
