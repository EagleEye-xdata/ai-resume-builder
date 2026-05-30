"use client";

import type { ResumeData, ResumeSectionKey } from "@/features/resumes/types/resume";
import { getTemplateById } from "@/features/templates/services/template-catalog";
import { cn } from "@/lib/utils";

function Section({ title, children, templateId }: { title: string; children: React.ReactNode; templateId: string }) {
  const isMinimal = templateId === "minimal-professional";
  const isTech = templateId === "modern-tech";
  const isStartup = templateId === "startup-style";
  
  return (
    <section className="break-inside-avoid mb-5">
      <h3 className={cn(
        "mb-2.5 pb-1 text-[11px] font-bold uppercase tracking-[0.16em]",
        isMinimal ? "text-center text-zinc-950 border-zinc-900 border-b-2" : "",
        isTech ? "text-blue-600 border-b border-zinc-200" : "",
        isStartup ? "text-orange-600 border-b border-orange-100" : "",
        (!isMinimal && !isTech && !isStartup) ? "text-zinc-700 border-b" : ""
      )}>
        {title}
      </h3>
      {children}
    </section>
  );
}

export function ResumePreview({ resume }: { resume: ResumeData }) {
  const template = getTemplateById(resume.templateId);
  const tId = resume.templateId;

  const renderSection = (section: ResumeSectionKey) => {
    switch (section) {
      case "summary":
        return resume.summary ? (
          <Section title="Professional Summary" templateId={tId}>
            <p className={cn(
              "text-[12.5px] leading-relaxed text-zinc-800",
              tId === "minimal-professional" && "text-center leading-loose"
            )}>
              {resume.summary}
            </p>
          </Section>
        ) : null;
      case "experience":
        return resume.experience.length ? (
          <Section title="Professional Experience" templateId={tId}>
            <div className="space-y-4">
              {resume.experience.map((item) => (
                <div key={item.id} className="space-y-1">
                  <div className="flex justify-between items-baseline gap-3">
                    <p className="font-bold text-[13px] text-zinc-900">
                      {item.role} <span className="font-normal text-zinc-500">· {item.company}</span>
                    </p>
                    <p className="text-[10px] text-zinc-500 font-medium whitespace-nowrap">
                      {item.startDate} - {item.current ? "Present" : item.endDate}
                    </p>
                  </div>
                  <ul className="list-disc space-y-1 pl-4 text-[12px] text-zinc-700 leading-relaxed">
                    {item.bullets.map((bullet, i) => (
                      <li key={i}>{bullet}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </Section>
        ) : null;
      case "projects":
        return resume.projects.length ? (
          <Section title="Key Projects" templateId={tId}>
            <div className="space-y-4">
              {resume.projects.map((item) => (
                <div key={item.id} className="space-y-1">
                  <div className="flex justify-between items-baseline gap-3">
                    <p className="font-bold text-[13px] text-zinc-900">{item.name}</p>
                    <p className="text-[10px] font-semibold text-zinc-400 uppercase tracking-widest">
                      {item.technologies.slice(0, 4).join(" · ")}
                    </p>
                  </div>
                  <ul className="list-disc space-y-1 pl-4 text-[12px] text-zinc-700 leading-relaxed">
                    {item.bullets.map((bullet, i) => (
                      <li key={i}>{bullet}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </Section>
        ) : null;
      case "education":
        return resume.education.length ? (
          <Section title="Academic History" templateId={tId}>
            <div className="space-y-3">
              {resume.education.map((item) => (
                <div key={item.id} className="flex justify-between items-start gap-4">
                  <div>
                    <p className="font-bold text-[12.5px] text-zinc-900">{item.degree} in {item.field}</p>
                    <p className="text-[11.5px] text-zinc-600">{item.institution}</p>
                  </div>
                  <p className="text-[10px] text-zinc-500 font-medium whitespace-nowrap">
                    {item.startDate} - {item.endDate}
                  </p>
                </div>
              ))}
            </div>
          </Section>
        ) : null;
      case "skills":
        return resume.skills.length ? (
          <Section title="Technical Skills" templateId={tId}>
            {tId === "modern-tech" || tId === "startup-style" ? (
              <div className="flex flex-wrap gap-1.5 pt-1">
                {resume.skills.map((skill, idx) => (
                  <span 
                    key={idx} 
                    className="rounded-md border border-zinc-200 bg-zinc-50 px-2 py-0.5 text-[11px] font-semibold text-zinc-700"
                    style={{ borderLeft: `2.5px solid ${template.accent}` }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            ) : (
              <p className={cn(
                "text-[12px] text-zinc-750 leading-relaxed",
                tId === "minimal-professional" && "text-center"
              )}>
                {resume.skills.join("  ·  ")}
              </p>
            )}
          </Section>
        ) : null;
      case "certifications":
        return resume.certifications.length ? (
          <Section title="Certifications" templateId={tId}>
            <div className="space-y-1">
              {resume.certifications.map((item) => (
                <p key={item.id} className="text-[11.5px] text-zinc-700">
                  <span className="font-bold text-zinc-900">{item.name}</span> · {item.issuer} <span className="text-[10px] text-zinc-500">({item.date})</span>
                </p>
              ))}
            </div>
          </Section>
        ) : null;
      case "achievements":
        return resume.achievements.length ? (
          <Section title="Honors & Achievements" templateId={tId}>
            <div className="space-y-1.5">
              {resume.achievements.map((item) => (
                <p key={item.id} className="text-[12px] text-zinc-700 leading-normal">
                  <strong className="text-zinc-900 font-semibold">{item.title}:</strong> {item.description}
                </p>
              ))}
            </div>
          </Section>
        ) : null;
      case "languages":
        return resume.languages.length ? (
          <Section title="Languages" templateId={tId}>
            <p className={cn("text-[12px] text-zinc-750", tId === "minimal-professional" && "text-center")}>
              {resume.languages.map((item) => `${item.name} (${item.proficiency})`).join("  ·  ")}
            </p>
          </Section>
        ) : null;
      case "socialLinks":
        return resume.socialLinks.length ? (
          <Section title="Online Presence" templateId={tId}>
            <p className={cn("text-[11.5px] text-zinc-750", tId === "minimal-professional" && "text-center")}>
              {resume.socialLinks.map((item) => `${item.label}: ${item.url}`).join("  ·  ")}
            </p>
          </Section>
        ) : null;
      default:
        return null;
    }
  };

  // Render Layout variants
  if (tId === "minimal-professional") {
    // Elegant centered minimalist template
    return (
      <div className="w-full text-zinc-950 font-serif leading-normal select-none">
        <header className="text-center pb-6 border-zinc-200 border-b mb-6">
          <h1 className="text-3xl tracking-[0.08em] font-light uppercase text-zinc-900">
            {resume.personalInfo.fullName || "Your Name"}
          </h1>
          <p className="mt-2 text-xs tracking-widest font-semibold uppercase text-zinc-500">
            {resume.personalInfo.headline || resume.targetRole}
          </p>
          <div className="mt-3 flex justify-center flex-wrap gap-x-4 gap-y-1 text-[11px] text-zinc-400 font-sans tracking-wide">
            {resume.personalInfo.email && <span>{resume.personalInfo.email}</span>}
            {resume.personalInfo.phone && <span>{resume.personalInfo.phone}</span>}
            {resume.personalInfo.location && <span>{resume.personalInfo.location}</span>}
            {resume.personalInfo.website && <span>{resume.personalInfo.website}</span>}
          </div>
        </header>
        
        <div className="space-y-6">
          {resume.sectionOrder.map((section) => (
            <div key={section}>{renderSection(section)}</div>
          ))}
        </div>
      </div>
    );
  }

  if (tId === "corporate") {
    // 2-Column Corporate split template
    return (
      <div className="w-full text-zinc-950 select-none">
        <header className="border-b pb-5 mb-6 flex justify-between items-start gap-4">
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight text-zinc-900">
              {resume.personalInfo.fullName || "Your Name"}
            </h1>
            <p className="mt-1 text-sm font-semibold uppercase tracking-wider text-zinc-600">
              {resume.personalInfo.headline || resume.targetRole}
            </p>
          </div>
          <div className="text-right text-[11.5px] text-zinc-500 space-y-0.5 leading-normal font-medium">
            {resume.personalInfo.email && <p>{resume.personalInfo.email}</p>}
            {resume.personalInfo.phone && <p>{resume.personalInfo.phone}</p>}
            {resume.personalInfo.location && <p>{resume.personalInfo.location}</p>}
            {resume.personalInfo.website && <p className="text-teal-600 font-semibold">{resume.personalInfo.website.replace(/^https?:\/\//, "")}</p>}
          </div>
        </header>

        <div className="grid grid-cols-[1fr_240px] gap-8">
          {/* Main Column */}
          <div className="space-y-6">
            {["summary", "experience", "projects", "achievements"].map((sec) => {
              if (resume.sectionOrder.includes(sec as ResumeSectionKey)) {
                return <div key={sec}>{renderSection(sec as ResumeSectionKey)}</div>;
              }
              return null;
            })}
          </div>

          {/* Sidebar Column */}
          <div className="space-y-6 p-4 rounded-xl bg-zinc-50/70 border border-zinc-200/50 h-fit">
            {["skills", "education", "certifications", "languages", "socialLinks"].map((sec) => {
              if (resume.sectionOrder.includes(sec as ResumeSectionKey)) {
                return <div key={sec}>{renderSection(sec as ResumeSectionKey)}</div>;
              }
              return null;
            })}
          </div>
        </div>
      </div>
    );
  }

  // Default Standard modern Layout (for modern-tech, startup-style, student-fresher)
  return (
    <div className="w-full text-zinc-950 select-none">
      <header className={cn(
        "border-b pb-5 mb-5",
        tId === "startup-style" && "border-orange-500/20 bg-orange-50/20 p-5 rounded-xl border"
      )}>
        <div className="h-1.5 w-16 rounded-full" style={{ backgroundColor: template.accent }} />
        <h1 className="mt-4 text-3.5xl font-extrabold tracking-tight text-zinc-900 leading-none">
          {resume.personalInfo.fullName || "Your Name"}
        </h1>
        <p className="mt-2 text-sm font-semibold tracking-wide text-zinc-700 uppercase" style={{ color: tId === "startup-style" ? "#c2410c" : undefined }}>
          {resume.personalInfo.headline || resume.targetRole}
        </p>
        
        <div className="mt-3.5 flex flex-wrap gap-x-3.5 gap-y-1 text-[11.5px] text-zinc-500 font-medium">
          {resume.personalInfo.email && <span className="hover:underline">{resume.personalInfo.email}</span>}
          {resume.personalInfo.email && <span className="text-zinc-300">|</span>}
          {resume.personalInfo.phone && <span>{resume.personalInfo.phone}</span>}
          {resume.personalInfo.phone && <span className="text-zinc-300">|</span>}
          {resume.personalInfo.location && <span>{resume.personalInfo.location}</span>}
          {resume.personalInfo.website && (
            <>
              <span className="text-zinc-300">|</span>
              <span className="font-semibold text-zinc-750 hover:underline">{resume.personalInfo.website}</span>
            </>
          )}
        </div>
      </header>
      
      <div className="space-y-5">
        {resume.sectionOrder.map((section) => {
          // In corporate flow, these might be rendered inside the split. Avoid double rendering.
          return <div key={section}>{renderSection(section)}</div>;
        })}
      </div>
    </div>
  );
}
