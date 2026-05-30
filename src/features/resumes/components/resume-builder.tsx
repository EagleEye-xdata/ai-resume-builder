"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowDown,
  ArrowUp,
  Download,
  Sparkles,
  FileText,
  LayoutTemplate,
  BarChart3,
  Share2,
  Plus,
  Trash2,
  ChevronDown,
  ChevronUp,
  ZoomIn,
  Maximize,
  Check,
  ChevronLeft,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { analyzeResume } from "@/features/ats/services/ats.service";
import { ResumePreview } from "@/features/resumes/components/resume-preview";
import {
  defaultSectionOrder,
  type ResumeData,
  type ResumeSectionKey,
  type ExperienceItem,
  type ProjectItem,
  type EducationItem,
} from "@/features/resumes/types/resume";
import { createSampleResume } from "@/features/resumes/services/local-resume-store";
import { resumeTemplates } from "@/features/templates/services/template-catalog";

type ResumeListItem = {
  id: string;
};

const labels: Record<ResumeSectionKey, string> = {
  summary: "Summary",
  experience: "Experience",
  projects: "Projects",
  education: "Education",
  skills: "Skills",
  certifications: "Certifications",
  achievements: "Achievements",
  languages: "Languages",
  socialLinks: "Social links",
};

export function ResumeBuilder() {
  const [resume, setResume] = useState<ResumeData>(createSampleResume);
  const [saving, setSaving] = useState("Checking cloud workspace...");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [authenticated, setAuthenticated] = useState(true);

  // Layout states
  const [activeDockTab, setActiveDockTab] = useState<"editor" | "templates" | "ats" | "export">("editor");
  const [editorStep, setEditorStep] = useState<"profile" | "summary" | "experience" | "projects" | "education" | "skills" | "sections">("profile");
  const [expandedItems, setExpandedItems] = useState<Record<string, boolean>>({});
  const [previewZoom, setPreviewZoom] = useState(100);
  const [shareUrl, setShareUrl] = useState("");
  const [copyFeedback, setCopyFeedback] = useState(false);
  const [customMargin, setCustomMargin] = useState<"tight" | "normal" | "wide">("normal");

  useEffect(() => {
    async function loadResume() {
      setLoading(true);
      setError("");
      
      // Get URL params if specific resume requested
      const params = new URLSearchParams(window.location.search);
      const requestedId = params.get("id");

      const listResponse = await fetch("/api/resumes");
      if (listResponse.status === 401) {
        setAuthenticated(false);
        setLoading(false);
        return;
      }
      if (!listResponse.ok) {
        setError("Could not connect to the backend database.");
        setLoading(false);
        return;
      }

      const listJson = await listResponse.json();
      const resumes = listJson.data ?? [];
      
      const targetResume = requestedId
        ? (resumes as ResumeListItem[]).find((item) => item.id === requestedId)
        : (resumes as ResumeListItem[])[0];

      if (targetResume?.id) {
        const response = await fetch(`/api/resumes/${targetResume.id}`);
        if (response.ok) {
          const json = await response.json();
          setResume(json.data);
          setSaving("Loaded from workspace cloud database");
        }
      } else {
        const response = await fetch("/api/resumes", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(createSampleResume()),
        });
        if (response.ok) {
          const json = await response.json();
          setResume(json.data);
          setSaving("Created fresh workspace copy");
        } else {
          setError("Could not create your first backend resume.");
        }
      }

      setLoading(false);
    }

    void loadResume();
  }, []);

  // Autosave timeout
  useEffect(() => {
    if (loading || !authenticated || !resume.id) return;
    const timeout = window.setTimeout(() => {
      setSaving("Saving to cloud...");
      void fetch(`/api/resumes/${resume.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(resume),
      })
        .then((response) => {
          if (!response.ok) throw new Error("Autosave failed.");
          setSaving(`Autosaved at ${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}`);
        })
        .catch(() => setSaving("Autosave offline"));
    }, 800);
    return () => window.clearTimeout(timeout);
  }, [authenticated, loading, resume]);

  const ats = useMemo(() => analyzeResume(resume), [resume]);

  function update(patch: Partial<ResumeData>) {
    setResume((current) => ({ ...current, ...patch }));
  }

  function toggleExpand(id: string) {
    setExpandedItems(curr => ({ ...curr, [id]: !curr[id] }));
  }

  // --- Experience list controls ---
  function addExperience() {
    const newItem: ExperienceItem = {
      id: `exp-${Math.random().toString(36).substr(2, 9)}`,
      company: "Company Name",
      role: resume.targetRole || "Software Engineer",
      startDate: "2024",
      endDate: "Present",
      current: true,
      bullets: ["Designed and implemented high-performance features solving core user requirements."]
    };
    update({ experience: [...resume.experience, newItem] });
    toggleExpand(newItem.id);
  }

  function removeExperience(id: string) {
    update({ experience: resume.experience.filter(item => item.id !== id) });
  }

  function updateExperienceItem(id: string, patch: Partial<ExperienceItem>) {
    update({
      experience: resume.experience.map(item => item.id === id ? { ...item, ...patch } : item)
    });
  }

  // --- Project list controls ---
  function addProject() {
    const newItem: ProjectItem = {
      id: `proj-${Math.random().toString(36).substr(2, 9)}`,
      name: "Project Name",
      bullets: ["Built a modern responsive web client with rich analytics integrations."],
      technologies: ["React", "TypeScript"]
    };
    update({ projects: [...resume.projects, newItem] });
    toggleExpand(newItem.id);
  }

  function removeProject(id: string) {
    update({ projects: resume.projects.filter(item => item.id !== id) });
  }

  function updateProjectItem(id: string, patch: Partial<ProjectItem>) {
    update({
      projects: resume.projects.map(item => item.id === id ? { ...item, ...patch } : item)
    });
  }

  // --- Education list controls ---
  function addEducation() {
    const newItem: EducationItem = {
      id: `edu-${Math.random().toString(36).substr(2, 9)}`,
      institution: "Institution",
      degree: "B.S.",
      field: "Computer Science",
      startDate: "2020",
      endDate: "2024"
    };
    update({ education: [...resume.education, newItem] });
    toggleExpand(newItem.id);
  }

  function removeEducation(id: string) {
    update({ education: resume.education.filter(item => item.id !== id) });
  }

  function updateEducationItem(id: string, patch: Partial<EducationItem>) {
    update({
      education: resume.education.map(item => item.id === id ? { ...item, ...patch } : item)
    });
  }

  // Section movement
  function moveSection(section: ResumeSectionKey, direction: -1 | 1) {
    const order = resume.sectionOrder.length ? [...resume.sectionOrder] : [...defaultSectionOrder];
    const index = order.indexOf(section);
    const nextIndex = index + direction;
    if (nextIndex < 0 || nextIndex >= order.length) return;
    [order[index], order[nextIndex]] = [order[nextIndex], order[index]];
    update({ sectionOrder: order });
  }

  // AI assistant integration
  async function ai(action: "summary" | "objective" | "suggest_skills" | "improve_bullet", textContext?: string, expId?: string) {
    try {
      setSaving("AI generating...");
      const response = await fetch("/api/ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action, resume, text: textContext }),
      });
      if (!response.ok) throw new Error();
      const json = await response.json();
      
      if (action === "summary") {
        update({ summary: json.data.result });
      } else if (action === "objective") {
        update({ careerObjective: json.data.result });
      } else if (action === "suggest_skills") {
        update({ skills: Array.from(new Set([...resume.skills, ...json.data.result])) });
      } else if (action === "improve_bullet" && expId) {
        // Find experience item bullet and swap
        const expItem = resume.experience.find(e => e.id === expId);
        if (expItem) {
          const updatedBullets = expItem.bullets.map(b => b === textContext ? json.data.result : b);
          updateExperienceItem(expId, { bullets: updatedBullets });
        }
      }
      setSaving("AI optimization applied successfully");
    } catch {
      setError("AI generation failed. Please check your network connection.");
    }
  }

  // File download
  async function exportFile(format: "pdf" | "doc") {
    try {
      setSaving(`Exporting ${format.toUpperCase()}...`);
      const response = await fetch(`/api/export/${format}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(resume),
      });
      if (!response.ok) throw new Error();
      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `${resume.title.replace(/\s+/g, "_")}.${format}`;
      link.click();
      URL.revokeObjectURL(url);
      setSaving("Resume exported successfully!");
    } catch {
      setError("Export failed. Please try again.");
    }
  }

  // Create shareable link
  function generateShareLink() {
    const fakeId = resume.id ?? "temp-id";
    const origin = window.location.origin;
    const url = `${origin}/builder?id=${fakeId}`;
    setShareUrl(url);
    navigator.clipboard.writeText(url);
    setCopyFeedback(true);
    setTimeout(() => setCopyFeedback(false), 2000);
  }

  // Quick skill add click
  function handleSkillAdd(skillName: string) {
    if (!resume.skills.includes(skillName)) {
      update({ skills: [...resume.skills, skillName] });
    }
  }

  if (!authenticated) {
    return (
      <main className="mx-auto max-w-md px-4 py-20 text-center">
        <Card className="border border-border/80 bg-card/60 backdrop-blur shadow-xl">
          <CardContent className="flex flex-col items-center gap-6 py-8">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary border border-primary/20">
              <Sparkles className="h-6 w-6" />
            </div>
            <div>
              <h2 className="text-xl font-bold">Connect your account</h2>
              <p className="mt-2 text-sm text-muted-foreground">
                To build and store resume drafts, please sign in or register a new cloud workspace profile.
              </p>
            </div>
            <div className="flex gap-2 w-full">
              <Button asChild className="flex-1"><Link href="/signup">Sign Up</Link></Button>
              <Button asChild variant="outline" className="flex-1"><Link href="/login">Log In</Link></Button>
            </div>
          </CardContent>
        </Card>
      </main>
    );
  }

  if (loading) {
    return (
      <main className="mx-auto max-w-7xl px-4 py-12 animate-pulse space-y-8">
        <div className="h-6 w-60 rounded bg-muted" />
        <div className="grid gap-6 lg:grid-cols-[80px_1fr_1fr]">
          <div className="h-[500px] rounded-lg bg-muted" />
          <div className="h-[500px] rounded-lg bg-muted" />
          <div className="h-[500px] rounded-lg bg-muted" />
        </div>
      </main>
    );
  }

  return (
    <div className="min-h-screen bg-background pb-12">
      {/* Visual background lights */}
      <div className="absolute top-[20%] left-[30%] -z-10 h-[300px] w-[300px] rounded-full bg-violet-600/5 blur-[100px]" />
      <div className="absolute bottom-[20%] right-[30%] -z-10 h-[300px] w-[300px] rounded-full bg-emerald-500/5 blur-[100px]" />

      {/* Editor Sub-Header Panel */}
      <div className="sticky top-16 z-30 flex items-center justify-between border-b bg-card/70 backdrop-blur-xl px-6 py-3.5">
        <div className="flex items-center gap-3">
          <Link href="/dashboard" className="text-xs text-muted-foreground hover:text-foreground flex items-center gap-1">
            <ChevronLeft className="h-3.5 w-3.5" /> Dashboard
          </Link>
          <span className="text-muted-foreground/40">/</span>
          <div>
            <h2 className="text-sm font-extrabold flex items-center gap-1.5 leading-none">
              {resume.title}
              <span className="rounded-full bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 text-[9px] font-bold text-emerald-500">
                {ats.score}/100 ATS
              </span>
            </h2>
            <p className="text-[10px] text-muted-foreground mt-0.5">{saving}</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {error && <span className="text-xs text-destructive pr-2 font-medium">{error}</span>}
          <Button variant="outline" size="sm" onClick={() => exportFile("doc")} className="h-8.5 rounded-lg border-border">
            DOCX
          </Button>
          <Button onClick={() => exportFile("pdf")} size="sm" className="bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700 text-white shadow shadow-indigo-500/10 h-8.5 rounded-lg">
            Download PDF
          </Button>
        </div>
      </div>

      {/* 3-Column IDE Workspace Grid */}
      <div className="mx-auto max-w-[1440px] px-4 pt-6 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-[68px_480px_1fr]">
          
          {/* Column A: Left Iconic Navigation Dock */}
          <div className="flex flex-row lg:flex-col items-center justify-between lg:justify-start gap-2.5 rounded-xl border border-border/60 bg-card/65 p-2 backdrop-blur-md h-fit w-full lg:w-fit shadow-sm">
            <Button
              variant={activeDockTab === "editor" ? "default" : "ghost"}
              size="icon"
              className="h-12 w-12 rounded-xl transition-all"
              onClick={() => setActiveDockTab("editor")}
              title="Form Editor"
            >
              <FileText className="h-5 w-5" />
            </Button>
            
            <Button
              variant={activeDockTab === "templates" ? "default" : "ghost"}
              size="icon"
              className="h-12 w-12 rounded-xl transition-all"
              onClick={() => setActiveDockTab("templates")}
              title="Template Styles"
            >
              <LayoutTemplate className="h-5 w-5" />
            </Button>

            <Button
              variant={activeDockTab === "ats" ? "default" : "ghost"}
              size="icon"
              className="h-12 w-12 rounded-xl transition-all relative"
              onClick={() => setActiveDockTab("ats")}
              title="ATS Scoring Core"
            >
              <BarChart3 className="h-5 w-5" />
              {ats.suggestions.length > 0 && (
                <span className="absolute top-2 right-2 h-2.5 w-2.5 rounded-full bg-amber-500 ring-2 ring-background animate-pulse" />
              )}
            </Button>

            <Button
              variant={activeDockTab === "export" ? "default" : "ghost"}
              size="icon"
              className="h-12 w-12 rounded-xl transition-all"
              onClick={() => setActiveDockTab("export")}
              title="Export & Sharing"
            >
              <Share2 className="h-5 w-5" />
            </Button>
          </div>

          {/* Column B: Form Controls (Active Panel depends on Column A) */}
          <div className="space-y-4">
            
            {/* Tab Panel 1: EDITOR */}
            {activeDockTab === "editor" && (
              <div className="space-y-4">
                {/* Steps Horizontal Sub-Bar */}
                <div className="flex overflow-x-auto gap-1 border-b pb-2 text-xs scrollbar-none shrink-0 font-medium">
                  {([
                    { id: "profile", label: "Profile" },
                    { id: "summary", label: "Summary" },
                    { id: "experience", label: "Experience" },
                    { id: "projects", label: "Projects" },
                    { id: "education", label: "Education" },
                    { id: "skills", label: "Skills" },
                    { id: "sections", label: "Layout" }
                  ] as const).map(step => (
                    <button
                      key={step.id}
                      onClick={() => setEditorStep(step.id)}
                      className={`px-3 py-1.5 rounded-lg border whitespace-nowrap shrink-0 transition-colors ${
                        editorStep === step.id 
                          ? "bg-primary/10 border-primary/20 text-primary font-bold" 
                          : "border-transparent text-muted-foreground hover:text-foreground hover:bg-secondary/40"
                      }`}
                    >
                      {step.label}
                    </button>
                  ))}
                </div>

                {/* Sub-step panels */}
                {editorStep === "profile" && (
                  <Card className="border-border/60 bg-card/65 backdrop-blur-sm">
                    <CardHeader className="pb-4">
                      <CardTitle className="text-base font-bold">Personal Profile</CardTitle>
                      <CardDescription>Enter contact details and job-role targets.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-3.5">
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Resume Title</label>
                        <Input value={resume.title} onChange={(e) => update({ title: e.target.value })} placeholder="e.g. Aarav Sharma - Frontend Tech Lead" />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Target Role</label>
                        <Input value={resume.targetRole} onChange={(e) => update({ targetRole: e.target.value })} placeholder="e.g. Senior Frontend Architect" />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Target Keywords</label>
                        <Input value={resume.targetKeywords.join(", ")} onChange={(e) => update({ targetKeywords: e.target.value.split(",").map(t=>t.trim()).filter(Boolean) })} placeholder="React, Next.js, API, Performance (Separated by commas)" />
                      </div>

                      <div className="border-t pt-4 mt-4 space-y-3.5">
                        <div className="space-y-1">
                          <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Full Name</label>
                          <Input value={resume.personalInfo.fullName} onChange={(e) => update({ personalInfo: { ...resume.personalInfo, fullName: e.target.value } })} placeholder="Full Name" />
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                          <div className="space-y-1">
                            <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Email Address</label>
                            <Input value={resume.personalInfo.email} onChange={(e) => update({ personalInfo: { ...resume.personalInfo, email: e.target.value } })} placeholder="Email" />
                          </div>
                          <div className="space-y-1">
                            <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Phone Number</label>
                            <Input value={resume.personalInfo.phone} onChange={(e) => update({ personalInfo: { ...resume.personalInfo, phone: e.target.value } })} placeholder="Phone" />
                          </div>
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                          <div className="space-y-1">
                            <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Location</label>
                            <Input value={resume.personalInfo.location} onChange={(e) => update({ personalInfo: { ...resume.personalInfo, location: e.target.value } })} placeholder="e.g. San Francisco, CA" />
                          </div>
                          <div className="space-y-1">
                            <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Website / Portfolio</label>
                            <Input value={resume.personalInfo.website} onChange={(e) => update({ personalInfo: { ...resume.personalInfo, website: e.target.value } })} placeholder="Website URL" />
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )}

                {editorStep === "summary" && (
                  <Card className="border-border/60 bg-card/65 backdrop-blur-sm">
                    <CardHeader className="pb-4">
                      <CardTitle className="text-base font-bold">AI Professional Pitch</CardTitle>
                      <CardDescription>Compose a concise summary or general career objectives.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Recruiter Summary</label>
                        <Textarea 
                          value={resume.summary} 
                          onChange={(e) => update({ summary: e.target.value })} 
                          placeholder="Introduce your core skills and the value you bring to engineering organizations..." 
                          className="min-h-[140px]"
                        />
                        <div className="flex gap-2">
                          <Button size="sm" onClick={() => ai("summary")} className="bg-primary/10 border-primary/20 text-primary hover:bg-primary/20 flex items-center gap-1 border">
                            <Sparkles className="h-3.5 w-3.5" /> Re-Write With AI
                          </Button>
                        </div>
                      </div>

                      <div className="border-t pt-4 space-y-2">
                        <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Career Objectives (Alternative)</label>
                        <Textarea 
                          value={resume.careerObjective} 
                          onChange={(e) => update({ careerObjective: e.target.value })} 
                          placeholder="State what roles you are seeking and what you intend to accomplish..." 
                          className="min-h-[90px]"
                        />
                        <Button size="sm" variant="outline" onClick={() => ai("objective")} className="flex items-center gap-1 border-border">
                          <Sparkles className="h-3.5 w-3.5" /> Build Objective
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                )}

                {editorStep === "experience" && (
                  <div className="space-y-3">
                    <div className="flex items-center justify-between pb-1">
                      <h3 className="text-sm font-bold">Work History ({resume.experience.length})</h3>
                      <Button onClick={addExperience} size="sm" className="bg-primary text-primary-foreground gap-1 h-8 rounded-lg">
                        <Plus className="h-3.5 w-3.5" /> Add Experience
                      </Button>
                    </div>

                    {resume.experience.map((exp) => {
                      const isExpanded = expandedItems[exp.id] ?? false;
                      return (
                        <Card key={exp.id} className="border-border/60 bg-card/65 backdrop-blur-sm overflow-hidden">
                          <div 
                            className="flex items-center justify-between px-4 py-3 bg-secondary/20 cursor-pointer"
                            onClick={() => toggleExpand(exp.id)}
                          >
                            <div className="space-y-0.5">
                              <h4 className="font-extrabold text-sm text-foreground/90">{exp.role || "Software Engineer"}</h4>
                              <p className="text-[11px] text-muted-foreground">{exp.company || "Company"} · {exp.startDate} - {exp.current ? "Present" : exp.endDate}</p>
                            </div>
                            <div className="flex items-center gap-1.5" onClick={(e) => e.stopPropagation()}>
                              <Button variant="ghost" size="icon" className="h-7 w-7 text-muted-foreground hover:text-destructive rounded-md" onClick={() => removeExperience(exp.id)}>
                                <Trash2 className="h-3.5 w-3.5" />
                              </Button>
                              <Button variant="ghost" size="icon" className="h-7 w-7 text-muted-foreground rounded-md" onClick={() => toggleExpand(exp.id)}>
                                {isExpanded ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
                              </Button>
                            </div>
                          </div>

                          {isExpanded && (
                            <CardContent className="p-4 border-t space-y-3.5">
                              <div className="grid grid-cols-2 gap-3">
                                <div className="space-y-1">
                                  <label className="text-[9px] font-bold text-muted-foreground uppercase">Company</label>
                                  <Input value={exp.company} onChange={(e) => updateExperienceItem(exp.id, { company: e.target.value })} placeholder="Stripe" />
                                </div>
                                <div className="space-y-1">
                                  <label className="text-[9px] font-bold text-muted-foreground uppercase">Job Title</label>
                                  <Input value={exp.role} onChange={(e) => updateExperienceItem(exp.id, { role: e.target.value })} placeholder="Software Engineer" />
                                </div>
                              </div>
                              <div className="grid grid-cols-2 gap-3">
                                <div className="space-y-1">
                                  <label className="text-[9px] font-bold text-muted-foreground uppercase">Start Date</label>
                                  <Input value={exp.startDate} onChange={(e) => updateExperienceItem(exp.id, { startDate: e.target.value })} placeholder="Jan 2024" />
                                </div>
                                <div className="space-y-1">
                                  <label className="text-[9px] font-bold text-muted-foreground uppercase">End Date</label>
                                  <Input value={exp.endDate} onChange={(e) => updateExperienceItem(exp.id, { endDate: e.target.value, current: false })} placeholder="Dec 2025" disabled={exp.current} />
                                </div>
                              </div>
                              <div className="flex items-center gap-2">
                                <input type="checkbox" id={`curr-${exp.id}`} checked={exp.current} onChange={(e) => updateExperienceItem(exp.id, { current: e.target.checked })} className="rounded border-border text-primary focus:ring-primary/20" />
                                <label htmlFor={`curr-${exp.id}`} className="text-xs font-semibold text-foreground/80">I currently work here</label>
                              </div>

                              <div className="space-y-2 pt-2 border-t">
                                <label className="text-[9px] font-bold text-muted-foreground uppercase flex items-center justify-between">
                                  Bullet point achievements (one per line)
                                </label>
                                <Textarea 
                                  value={exp.bullets.join("\n")} 
                                  onChange={(e) => updateExperienceItem(exp.id, { bullets: e.target.value.split("\n").filter(Boolean) })}
                                  placeholder="* Built scalable component systems improving performance by +24%."
                                  className="min-h-[100px] text-xs font-mono leading-relaxed"
                                />
                                <div className="flex gap-2">
                                  <Button size="sm" variant="outline" className="text-xs border-border flex items-center gap-1" onClick={() => ai("improve_bullet", exp.bullets[0], exp.id)}>
                                    <Sparkles className="h-3 w-3 text-violet-500" /> Auto-Tune Bullet 1
                                  </Button>
                                </div>
                              </div>
                            </CardContent>
                          )}
                        </Card>
                      );
                    })}
                  </div>
                )}

                {editorStep === "projects" && (
                  <div className="space-y-3">
                    <div className="flex items-center justify-between pb-1">
                      <h3 className="text-sm font-bold">Projects List ({resume.projects.length})</h3>
                      <Button onClick={addProject} size="sm" className="bg-primary text-primary-foreground gap-1 h-8 rounded-lg">
                        <Plus className="h-3.5 w-3.5" /> Add Project
                      </Button>
                    </div>

                    {resume.projects.map((proj) => {
                      const isExpanded = expandedItems[proj.id] ?? false;
                      return (
                        <Card key={proj.id} className="border-border/60 bg-card/65 backdrop-blur-sm overflow-hidden">
                          <div 
                            className="flex items-center justify-between px-4 py-3 bg-secondary/20 cursor-pointer"
                            onClick={() => toggleExpand(proj.id)}
                          >
                            <div className="space-y-0.5">
                              <h4 className="font-extrabold text-sm text-foreground/90">{proj.name || "Project Name"}</h4>
                              <p className="text-[11px] text-muted-foreground">{proj.technologies.slice(0, 3).join(", ") || "Stack"}</p>
                            </div>
                            <div className="flex items-center gap-1.5" onClick={(e) => e.stopPropagation()}>
                              <Button variant="ghost" size="icon" className="h-7 w-7 text-muted-foreground hover:text-destructive rounded-md" onClick={() => removeProject(proj.id)}>
                                <Trash2 className="h-3.5 w-3.5" />
                              </Button>
                              <Button variant="ghost" size="icon" className="h-7 w-7 text-muted-foreground rounded-md" onClick={() => toggleExpand(proj.id)}>
                                {isExpanded ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
                              </Button>
                            </div>
                          </div>

                          {isExpanded && (
                            <CardContent className="p-4 border-t space-y-3.5">
                              <div className="space-y-1">
                                <label className="text-[9px] font-bold text-muted-foreground uppercase">Project Name</label>
                                <Input value={proj.name} onChange={(e) => updateProjectItem(proj.id, { name: e.target.value })} placeholder="Portfolio website" />
                              </div>
                              <div className="space-y-1">
                                <label className="text-[9px] font-bold text-muted-foreground uppercase">Technologies Used</label>
                                <Input value={proj.technologies.join(", ")} onChange={(e) => updateProjectItem(proj.id, { technologies: e.target.value.split(",").map(t=>t.trim()).filter(Boolean) })} placeholder="React, TypeScript, AWS" />
                              </div>
                              <div className="space-y-1.5">
                                <label className="text-[9px] font-bold text-muted-foreground uppercase">Bullet achievements (one per line)</label>
                                <Textarea 
                                  value={proj.bullets.join("\n")} 
                                  onChange={(e) => updateProjectItem(proj.id, { bullets: e.target.value.split("\n").filter(Boolean) })}
                                  placeholder="* Developed a serverless layout rendering engine."
                                  className="min-h-[80px] text-xs font-mono"
                                />
                              </div>
                            </CardContent>
                          )}
                        </Card>
                      );
                    })}
                  </div>
                )}

                {editorStep === "education" && (
                  <div className="space-y-3">
                    <div className="flex items-center justify-between pb-1">
                      <h3 className="text-sm font-bold">Academic History ({resume.education.length})</h3>
                      <Button onClick={addEducation} size="sm" className="bg-primary text-primary-foreground gap-1 h-8 rounded-lg">
                        <Plus className="h-3.5 w-3.5" /> Add School
                      </Button>
                    </div>

                    {resume.education.map((edu) => {
                      const isExpanded = expandedItems[edu.id] ?? false;
                      return (
                        <Card key={edu.id} className="border-border/60 bg-card/65 backdrop-blur-sm overflow-hidden">
                          <div 
                            className="flex items-center justify-between px-4 py-3 bg-secondary/20 cursor-pointer"
                            onClick={() => toggleExpand(edu.id)}
                          >
                            <div className="space-y-0.5">
                              <h4 className="font-extrabold text-sm text-foreground/90">{edu.degree} {edu.field || "Computer Science"}</h4>
                              <p className="text-[11px] text-muted-foreground">{edu.institution || "College"} · {edu.startDate} - {edu.endDate}</p>
                            </div>
                            <div className="flex items-center gap-1.5" onClick={(e) => e.stopPropagation()}>
                              <Button variant="ghost" size="icon" className="h-7 w-7 text-muted-foreground hover:text-destructive rounded-md" onClick={() => removeEducation(edu.id)}>
                                <Trash2 className="h-3.5 w-3.5" />
                              </Button>
                              <Button variant="ghost" size="icon" className="h-7 w-7 text-muted-foreground rounded-md" onClick={() => toggleExpand(edu.id)}>
                                {isExpanded ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
                              </Button>
                            </div>
                          </div>

                          {isExpanded && (
                            <CardContent className="p-4 border-t space-y-3.5">
                              <div className="space-y-1">
                                <label className="text-[9px] font-bold text-muted-foreground uppercase">Institution / School</label>
                                <Input value={edu.institution} onChange={(e) => updateEducationItem(edu.id, { institution: e.target.value })} placeholder="Stanford University" />
                              </div>
                              <div className="grid grid-cols-2 gap-3">
                                <div className="space-y-1">
                                  <label className="text-[9px] font-bold text-muted-foreground uppercase">Degree</label>
                                  <Input value={edu.degree} onChange={(e) => updateEducationItem(edu.id, { degree: e.target.value })} placeholder="B.S." />
                                </div>
                                <div className="space-y-1">
                                  <label className="text-[9px] font-bold text-muted-foreground uppercase">Field of Study</label>
                                  <Input value={edu.field} onChange={(e) => updateEducationItem(edu.id, { field: e.target.value })} placeholder="Computer Science" />
                                </div>
                              </div>
                              <div className="grid grid-cols-2 gap-3">
                                <div className="space-y-1">
                                  <label className="text-[9px] font-bold text-muted-foreground uppercase">Start Date</label>
                                  <Input value={edu.startDate} onChange={(e) => updateEducationItem(edu.id, { startDate: e.target.value })} placeholder="2020" />
                                </div>
                                <div className="space-y-1">
                                  <label className="text-[9px] font-bold text-muted-foreground uppercase">End Date</label>
                                  <Input value={edu.endDate} onChange={(e) => updateEducationItem(edu.id, { endDate: e.target.value })} placeholder="2024" />
                                </div>
                              </div>
                            </CardContent>
                          )}
                        </Card>
                      );
                    })}
                  </div>
                )}

                {editorStep === "skills" && (
                  <Card className="border-border/60 bg-card/65 backdrop-blur-sm">
                    <CardHeader className="pb-4">
                      <CardTitle className="text-base font-bold">Skills Catalog</CardTitle>
                      <CardDescription>Add, remove, and manage technical credentials.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-5">
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Active Skills (Separated by commas)</label>
                        <Textarea 
                          value={resume.skills.join(", ")} 
                          onChange={(e) => update({ skills: e.target.value.split(",").map(s=>s.trim()).filter(Boolean) })}
                          placeholder="React, TypeScript, Node.js"
                          className="min-h-[90px] text-xs font-semibold"
                        />
                      </div>

                      {/* AI suggestions Tag Cloud */}
                      <div className="border-t pt-4 space-y-2">
                        <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest flex items-center justify-between">
                          <span>AI Suggested Skills</span>
                          <Button size="icon" variant="ghost" className="h-6 w-6 rounded-md hover:bg-violet-500/10 text-violet-500" onClick={() => ai("suggest_skills")}>
                            <Sparkles className="h-3.5 w-3.5" />
                          </Button>
                        </label>
                        <div className="flex flex-wrap gap-1.5">
                          {ats.missingKeywords.length > 0 ? (
                            ats.missingKeywords.map(skill => (
                              <button
                                key={skill}
                                onClick={() => handleSkillAdd(skill)}
                                className="inline-flex items-center gap-1 rounded-md border border-dashed border-primary/40 bg-primary/5 hover:bg-primary/10 px-2 py-0.5 text-xs text-primary font-medium transition-colors"
                              >
                                <Plus className="h-2.5 w-2.5" />
                                {skill}
                              </button>
                            ))
                          ) : (
                            <p className="text-[10px] text-muted-foreground">All target role keywords present on your resume!</p>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )}

                {editorStep === "sections" && (
                  <Card className="border-border/60 bg-card/65 backdrop-blur-sm">
                    <CardHeader className="pb-4">
                      <CardTitle className="text-base font-bold">Layout Architect</CardTitle>
                      <CardDescription>Adjust the layout order of sections on your page.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-2.5">
                      {(resume.sectionOrder.length ? resume.sectionOrder : defaultSectionOrder).map((sec) => (
                        <div 
                          key={sec} 
                          className="flex items-center justify-between rounded-lg border border-border/80 bg-card px-4 py-2.5 shadow-sm"
                        >
                          <span className="text-xs font-semibold text-foreground/80">{labels[sec]}</span>
                          <div className="flex items-center gap-1">
                            <Button size="icon" variant="ghost" className="h-7 w-7 rounded-md" onClick={() => moveSection(sec, -1)}>
                              <ArrowUp className="h-3.5 w-3.5" />
                            </Button>
                            <Button size="icon" variant="ghost" className="h-7 w-7 rounded-md" onClick={() => moveSection(sec, 1)}>
                              <ArrowDown className="h-3.5 w-3.5" />
                            </Button>
                          </div>
                        </div>
                      ))}
                    </CardContent>
                  </Card>
                )}
              </div>
            )}

            {/* Tab Panel 2: TEMPLATE STYLES */}
            {activeDockTab === "templates" && (
              <Card className="border-border/60 bg-card/65 backdrop-blur-sm">
                <CardHeader className="pb-4">
                  <CardTitle className="text-base font-bold">Layout Templates</CardTitle>
                  <CardDescription>Swap layout spacing and accent markers instantly.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Spacing Margin Selector */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Layout Padding</label>
                    <div className="grid grid-cols-3 gap-2">
                      {(["tight", "normal", "wide"] as const).map(margin => (
                        <Button
                          key={margin}
                          variant={customMargin === margin ? "default" : "outline"}
                          size="sm"
                          onClick={() => setCustomMargin(margin)}
                          className="capitalize text-xs rounded-lg"
                        >
                          {margin}
                        </Button>
                      ))}
                    </div>
                  </div>

                  <div className="border-t pt-4 space-y-3">
                    <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Select Template</label>
                    <div className="space-y-3">
                      {resumeTemplates.map((template) => {
                        const isSelected = resume.templateId === template.id;
                        return (
                          <div
                            key={template.id}
                            onClick={() => update({ templateId: template.id })}
                            className={`group border rounded-xl p-4 cursor-pointer transition-all hover:shadow-sm ${
                              isSelected 
                                ? "border-primary bg-primary/5 ring-1 ring-primary/20" 
                                : "border-border/80 bg-card/50 hover:border-primary/40"
                            }`}
                          >
                            <div className="flex items-center justify-between">
                              <h4 className="font-extrabold text-sm text-foreground">{template.name}</h4>
                              <div className="h-3 w-3 rounded-full border border-white/20" style={{ backgroundColor: template.accent }} />
                            </div>
                            <p className="text-xs text-muted-foreground mt-1.5 leading-normal">{template.description}</p>
                            <div className="mt-3 flex items-center justify-between">
                              <span className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider">{template.audience}</span>
                              {isSelected && (
                                <span className="flex items-center gap-1 text-[10px] font-bold text-primary">
                                  <Check className="h-3.5 w-3.5" /> Active
                                </span>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Tab Panel 3: ATS SCREEN */}
            {activeDockTab === "ats" && (
              <Card className="border-border/60 bg-card/65 backdrop-blur-sm">
                <CardHeader className="pb-4">
                  <CardTitle className="text-base font-bold flex items-center gap-2">
                    <Sparkles className="h-4.5 w-4.5 text-primary" />
                    ATS Optimization Core
                  </CardTitle>
                  <CardDescription>Analyze your resume score against recruiter parameters.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* ATS Circular Score Dial */}
                  <div className="flex flex-col items-center justify-center p-5 bg-secondary/20 rounded-2xl border border-border/40">
                    <div className="relative h-24 w-24">
                      <svg className="h-full w-full -rotate-90">
                        <circle cx="48" cy="48" r="42" fill="transparent" stroke="currentColor" className="text-muted/40" strokeWidth="6" />
                        <circle cx="48" cy="48" r="42" fill="transparent" stroke="currentColor" className={ats.score > 80 ? "text-emerald-500" : "text-violet-500"} strokeWidth="6"
                          strokeDasharray={2 * Math.PI * 42}
                          strokeDashoffset={2 * Math.PI * 42 * (1 - ats.score / 100)}
                        />
                      </svg>
                      <div className="absolute inset-0 flex flex-col items-center justify-center">
                        <span className="text-2xl font-extrabold tracking-tight text-foreground">{ats.score}%</span>
                        <span className="text-[8px] font-bold text-muted-foreground uppercase tracking-widest">ATS Match</span>
                      </div>
                    </div>

                    <div className="mt-4 text-center space-y-1">
                      <h4 className="text-sm font-bold">
                        {ats.score > 80 ? "Excellent Match!" : ats.score > 60 ? "Good Progress" : "Needs Adjustments"}
                      </h4>
                      <p className="text-xs text-muted-foreground max-w-xs leading-normal">
                        Your resume matches {ats.foundKeywords.length} out of {resume.targetKeywords.length || resume.skills.length} target role keywords.
                      </p>
                    </div>
                  </div>

                  {/* Completeness breakdown */}
                  <div className="space-y-3.5">
                    <h4 className="text-xs font-bold text-foreground/90 uppercase tracking-wider">Metrics Breakdown</h4>
                    
                    <div className="space-y-2.5">
                      <div>
                        <div className="flex justify-between text-xs font-semibold mb-1">
                          <span className="text-muted-foreground">Completeness Score</span>
                          <span>{ats.completenessScore}%</span>
                        </div>
                        <div className="h-1.5 w-full bg-secondary rounded-full overflow-hidden">
                          <div className="h-full bg-violet-500 rounded-full" style={{ width: `${ats.completenessScore}%` }} />
                        </div>
                      </div>

                      <div>
                        <div className="flex justify-between text-xs font-semibold mb-1">
                          <span className="text-muted-foreground">Keyword Density Score</span>
                          <span>{ats.keywordScore}%</span>
                        </div>
                        <div className="h-1.5 w-full bg-secondary rounded-full overflow-hidden">
                          <div className="h-full bg-emerald-500 rounded-full" style={{ width: `${ats.keywordScore}%` }} />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Optimizations check list */}
                  <div className="border-t pt-4 space-y-3">
                    <h4 className="text-xs font-bold text-foreground/90 uppercase tracking-wider">Recruiter Checklists</h4>
                    <div className="space-y-2.5">
                      {ats.suggestions.map((suggestion, index) => (
                        <div key={index} className="flex gap-2.5 text-xs leading-relaxed p-3 bg-amber-500/5 border border-amber-500/20 rounded-xl">
                          <span className="text-amber-500 shrink-0 font-bold">!</span>
                          <span className="text-muted-foreground font-medium">{suggestion}</span>
                        </div>
                      ))}
                      {ats.suggestions.length === 0 && (
                        <div className="flex items-center gap-2 p-3 bg-emerald-500/5 border border-emerald-500/20 rounded-xl text-xs text-emerald-600 dark:text-emerald-400 font-bold">
                          <Check className="h-4 w-4" /> All optimization parameters satisfied!
                        </div>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Tab Panel 4: EXPORT & SHARING */}
            {activeDockTab === "export" && (
              <Card className="border-border/60 bg-card/65 backdrop-blur-sm">
                <CardHeader className="pb-4">
                  <CardTitle className="text-base font-bold">Download & Share</CardTitle>
                  <CardDescription>Export your finalized resume to professional formats.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-5">
                  <div className="space-y-3">
                    <Button onClick={() => exportFile("pdf")} className="w-full bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700 text-white font-bold h-11 shadow-md shadow-indigo-500/10">
                      <Download className="h-4.5 w-4.5 mr-2" /> Download PDF Format
                    </Button>
                    <Button onClick={() => exportFile("doc")} variant="outline" className="w-full h-11 border-border font-bold">
                      <FileText className="h-4.5 w-4.5 mr-2 text-muted-foreground" /> Download Word DOCX
                    </Button>
                  </div>

                  <div className="border-t pt-5 space-y-3">
                    <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Shareable Links</label>
                    <p className="text-xs text-muted-foreground leading-normal">
                      Generate a unique read-only link for recruiters to view your high-fidelity dynamic resume web sheet.
                    </p>
                    
                    <div className="space-y-2">
                      <Button onClick={generateShareLink} className="w-full h-10 gap-2 border-dashed" variant="outline">
                        <Share2 className="h-4 w-4" /> 
                        {copyFeedback ? "Copied To Clipboard!" : "Generate Share Link"}
                      </Button>

                      {shareUrl && (
                        <div className="p-2.5 rounded-lg bg-secondary/40 border border-border/80 text-[10px] font-mono break-all text-muted-foreground select-all">
                          {shareUrl}
                        </div>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Column C: Interactive Canvas Live Preview */}
          <div className="space-y-4">
            {/* Zoom / Layout controls bar */}
            <div className="flex items-center justify-between p-2.5 rounded-xl border border-border/60 bg-card/65 backdrop-blur-md shadow-sm">
              <div className="flex items-center gap-1">
                <Button size="icon" variant="ghost" className="h-8 w-8 rounded-md" onClick={() => setPreviewZoom(z => Math.max(50, z - 10))} title="Zoom Out">
                  <ZoomIn className="h-4 w-4 rotate-180" />
                </Button>
                <span className="text-xs font-semibold w-10 text-center text-muted-foreground select-none">{previewZoom}%</span>
                <Button size="icon" variant="ghost" className="h-8 w-8 rounded-md" onClick={() => setPreviewZoom(z => Math.min(150, z + 10))} title="Zoom In">
                  <ZoomIn className="h-4 w-4" />
                </Button>
              </div>

              <div className="flex items-center gap-2">
                <span className="rounded-full bg-primary/10 border border-primary/20 px-2 py-0.5 text-[10px] font-semibold text-primary capitalize select-none">
                  {resume.templateId.replace(/-/g, " ")} Layout
                </span>
                <Button size="icon" variant="ghost" className="h-8 w-8 rounded-md hover:bg-secondary" onClick={() => setPreviewZoom(100)} title="Reset zoom">
                  <Maximize className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Paper preview sheet container */}
            <div className="overflow-auto rounded-xl border border-border/60 bg-secondary/35 p-6 min-h-[760px] max-h-[880px] shadow-inner relative flex justify-center scrollbar-none">
              <div 
                style={{ 
                  transform: `scale(${previewZoom / 100})`, 
                  transformOrigin: "top center",
                  padding: customMargin === "tight" ? "1.5rem" : customMargin === "wide" ? "3rem" : "2.5rem"
                }}
                className="w-[794px] min-h-[1123px] h-fit bg-white text-zinc-950 shadow-lg shrink-0 rounded-sm border border-zinc-200/50 transition-all duration-300 relative"
              >
                <ResumePreview resume={{ ...resume, ats }} />
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
