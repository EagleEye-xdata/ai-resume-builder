import type { ResumeData } from "@/features/resumes/types/resume";

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

export function renderResumeHtml(resume: ResumeData) {
  const bullets = (items: string[]) =>
    items.length ? `<ul>${items.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>` : "";

  return `<!doctype html>
<html>
<head>
  <meta charset="utf-8" />
  <title>${escapeHtml(resume.title)}</title>
  <style>
    body { font-family: Arial, sans-serif; color: #111827; line-height: 1.45; max-width: 820px; margin: 32px auto; }
    h1 { margin: 0; font-size: 32px; }
    h2 { margin: 24px 0 8px; border-bottom: 1px solid #d1d5db; font-size: 15px; text-transform: uppercase; letter-spacing: .08em; }
    h3 { margin: 12px 0 2px; font-size: 15px; }
    p { margin: 4px 0; }
    ul { margin: 6px 0 10px 20px; padding: 0; }
    .meta { color: #4b5563; font-size: 13px; }
    .skills { display: flex; flex-wrap: wrap; gap: 6px; }
    .skill { border: 1px solid #d1d5db; padding: 3px 8px; border-radius: 999px; font-size: 12px; }
  </style>
</head>
<body>
  <h1>${escapeHtml(resume.personalInfo.fullName || resume.title)}</h1>
  <p class="meta">${escapeHtml([resume.personalInfo.headline, resume.personalInfo.email, resume.personalInfo.phone, resume.personalInfo.location].filter(Boolean).join(" | "))}</p>
  ${resume.summary ? `<h2>Summary</h2><p>${escapeHtml(resume.summary)}</p>` : ""}
  ${resume.skills.length ? `<h2>Skills</h2><div class="skills">${resume.skills.map((skill) => `<span class="skill">${escapeHtml(skill)}</span>`).join("")}</div>` : ""}
  ${resume.experience.length ? `<h2>Experience</h2>${resume.experience.map((item) => `<h3>${escapeHtml(item.role)} - ${escapeHtml(item.company)}</h3><p class="meta">${escapeHtml(item.startDate)} - ${escapeHtml(item.current ? "Present" : item.endDate)}</p>${bullets(item.bullets)}`).join("")}` : ""}
  ${resume.projects.length ? `<h2>Projects</h2>${resume.projects.map((item) => `<h3>${escapeHtml(item.name)}</h3><p class="meta">${escapeHtml(item.technologies.join(", "))}</p>${bullets(item.bullets)}`).join("")}` : ""}
  ${resume.education.length ? `<h2>Education</h2>${resume.education.map((item) => `<h3>${escapeHtml(item.degree)} ${escapeHtml(item.field)}</h3><p>${escapeHtml(item.institution)} | ${escapeHtml(item.startDate)} - ${escapeHtml(item.endDate)}</p>`).join("")}` : ""}
</body>
</html>`;
}

export function renderSimplePdf(resume: ResumeData) {
  const text = [
    resume.personalInfo.fullName || resume.title,
    resume.personalInfo.headline,
    resume.personalInfo.email,
    "",
    "SUMMARY",
    resume.summary,
    "",
    "SKILLS",
    resume.skills.join(", "),
  ]
    .join("\\n")
    .replace(/[()\\]/g, "\\$&");

  return `%PDF-1.4
1 0 obj << /Type /Catalog /Pages 2 0 R >> endobj
2 0 obj << /Type /Pages /Kids [3 0 R] /Count 1 >> endobj
3 0 obj << /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >> endobj
4 0 obj << /Length ${text.length + 60} >> stream
BT /F1 12 Tf 48 744 Td 14 TL (${text}) Tj ET
endstream endobj
5 0 obj << /Type /Font /Subtype /Type1 /BaseFont /Helvetica >> endobj
xref
0 6
0000000000 65535 f 
trailer << /Root 1 0 R /Size 6 >>
startxref
0
%%EOF`;
}
