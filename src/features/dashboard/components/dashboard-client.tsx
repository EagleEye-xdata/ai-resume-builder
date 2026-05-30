"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { 
  BarChart3, 
  Clock, 
  FileText, 
  LayoutTemplate, 
  Plus, 
  Trash2, 
  Copy, 
  ArrowRight,
  Loader2,
  AlertCircle
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { resumeTemplates } from "@/features/templates/services/template-catalog";

type DashboardData = {
  totalResumes: number;
  averageAtsScore: number;
  recentlyEdited: Array<{
    id: string;
    title: string;
    templateId: string;
    updatedAt?: string;
    atsScore: number;
  }>;
  analytics: Array<{ id: string; event: string; createdAt?: string }>;
};

export function DashboardClient() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [actionLoading, setActionLoading] = useState<string | null>(null);
  const [greeting, setGreeting] = useState("Welcome back");

  useEffect(() => {
    // Dynamic greeting based on hour
    const hour = new Date().getHours();
    if (hour < 12) setGreeting("Good morning");
    else if (hour < 17) setGreeting("Good afternoon");
    else setGreeting("Good evening");

    loadDashboard();
  }, []);

  async function loadDashboard() {
    try {
      setLoading(true);
      const response = await fetch("/api/dashboard");
      if (!response.ok) throw new Error("Sign in to sync dashboard data.");
      const json = await response.json();
      setData(json.data);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Sign in to sync dashboard data.");
    } finally {
      setLoading(false);
    }
  }

  async function createNewResume() {
    try {
      setActionLoading("create");
      const defaultResume = {
        title: "My Professional Resume",
        targetRole: "Full Stack Engineer",
        targetKeywords: ["React", "TypeScript", "Node.js", "API", "Database"],
        templateId: "modern-tech",
        personalInfo: {
          fullName: "",
          headline: "Software Engineer",
          email: "",
          phone: "",
          location: "",
          website: ""
        },
        summary: "Results-driven engineer specializing in modern web architectures and robust backend services.",
        careerObjective: "",
        education: [],
        skills: ["React", "TypeScript", "Node.js", "Git"],
        experience: [],
        certifications: [],
        projects: [],
        achievements: [],
        languages: [],
        socialLinks: [],
        sectionOrder: ["summary", "experience", "projects", "education", "skills"]
      };

      const response = await fetch("/api/resumes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(defaultResume),
      });

      if (!response.ok) throw new Error("Could not create resume");
      
      const json = await response.json();
      window.location.href = `/builder?id=${json.data.id}`;
    } catch {
      alert("Failed to create a new resume. Please ensure you are logged in.");
    } finally {
      setActionLoading(null);
    }
  }

  async function duplicateResume(id: string, e: React.MouseEvent) {
    e.preventDefault();
    e.stopPropagation();
    try {
      setActionLoading(`dup-${id}`);
      // Fetch details of original
      const detailsRes = await fetch(`/api/resumes/${id}`);
      if (!detailsRes.ok) throw new Error("Could not load original details");
      const details = await detailsRes.json();
      
      const duplicatedData = {
        ...details.data,
        title: `${details.data.title} (Copy)`,
        id: undefined,
        createdAt: undefined,
        updatedAt: undefined
      };

      const createRes = await fetch("/api/resumes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(duplicatedData),
      });

      if (!createRes.ok) throw new Error("Could not duplicate");
      await loadDashboard();
    } catch {
      alert("Duplication failed.");
    } finally {
      setActionLoading(null);
    }
  }

  async function deleteResume(id: string, e: React.MouseEvent) {
    e.preventDefault();
    e.stopPropagation();
    if (!confirm("Are you sure you want to delete this resume?")) return;
    
    try {
      setActionLoading(`del-${id}`);
      const res = await fetch(`/api/resumes/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Delete failed");
      await loadDashboard();
    } catch {
      alert("Delete failed.");
    } finally {
      setActionLoading(null);
    }
  }

  // Shimmer skeleton layout
  if (loading) {
    return (
      <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 space-y-10 animate-pulse">
        <div className="space-y-2">
          <div className="h-8 w-60 rounded bg-muted" />
          <div className="h-4 w-96 rounded bg-muted" />
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-28 rounded-xl bg-muted" />
          ))}
        </div>
        <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
          <div className="h-96 rounded-xl bg-muted" />
          <div className="h-96 rounded-xl bg-muted" />
        </div>
      </main>
    );
  }

  if (!data) {
    return (
      <main className="mx-auto max-w-4xl px-4 py-20 text-center">
        <Card className="border border-dashed border-border/80 bg-card/50 backdrop-blur p-8 sm:p-12">
          <CardContent className="flex flex-col items-center gap-6 py-6">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-destructive/10 border border-destructive/20 text-destructive">
              <AlertCircle className="h-7 w-7" />
            </div>
            <div className="space-y-2">
              <h2 className="text-2xl font-extrabold tracking-tight">Sync Workspace Database</h2>
              <p className="max-w-md text-sm text-muted-foreground">
                {error || "Dashboard database requires synchronization. Please log in or register to get started."}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Button asChild className="bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700 text-white">
                <Link href="/signup">Create Account</Link>
              </Button>
              <Button asChild variant="outline" className="border-border hover:bg-secondary/40">
                <Link href="/login">Log In</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-8">
      {/* Visual background lights */}
      <div className="absolute top-[10%] right-[10%] -z-10 h-[400px] w-[400px] rounded-full bg-violet-600/5 blur-[120px]" />
      <div className="absolute bottom-[20%] left-[5%] -z-10 h-[400px] w-[400px] rounded-full bg-emerald-500/5 blur-[120px]" />

      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b pb-6">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl text-gradient">
            {greeting}, Builder!
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Optimize bullet points, check ATS scores, and launch your next high-growth career step.
          </p>
        </div>
        <Button 
          onClick={createNewResume} 
          disabled={actionLoading === "create"}
          className="bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700 text-white shadow-md shadow-indigo-500/20 gap-2 px-5 py-5 rounded-xl font-medium"
        >
          {actionLoading === "create" ? (
            <Loader2 className="h-4.5 w-4.5 animate-spin" />
          ) : (
            <Plus className="h-4.5 w-4.5" />
          )}
          Create Resume
        </Button>
      </div>

      {/* Analytics Stats Grid */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {/* Total Resumes */}
        <Card className="glass-card hover:border-violet-500/30 transition-all duration-300">
          <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
            <CardTitle className="text-sm font-semibold tracking-wider text-muted-foreground uppercase">Resumes Created</CardTitle>
            <div className="p-2 bg-violet-500/10 text-violet-500 rounded-lg">
              <FileText className="h-4 w-4" />
            </div>
          </CardHeader>
          <CardContent className="pt-2">
            <p className="text-3xl font-extrabold tracking-tight">{data.totalResumes}</p>
            <p className="text-xs text-muted-foreground mt-1">In your active cloud workspace</p>
          </CardContent>
        </Card>

        {/* Avg ATS Score */}
        <Card className="glass-card hover:border-emerald-500/30 transition-all duration-300">
          <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
            <CardTitle className="text-sm font-semibold tracking-wider text-muted-foreground uppercase">Average ATS Score</CardTitle>
            <div className="p-2 bg-emerald-500/10 text-emerald-500 rounded-lg">
              <BarChart3 className="h-4 w-4" />
            </div>
          </CardHeader>
          <CardContent className="pt-2 flex items-center justify-between">
            <div>
              <p className="text-3xl font-extrabold tracking-tight">{data.averageAtsScore}/100</p>
              <p className="text-xs text-muted-foreground mt-1">Recruiter screening standard</p>
            </div>
            
            {/* Custom Circular score visual */}
            <div className="relative h-12 w-12 shrink-0">
              <svg className="h-full w-full -rotate-90">
                <circle cx="24" cy="24" r="20" fill="transparent" stroke="currentColor" className="text-muted/40" strokeWidth="3.5" />
                <circle cx="24" cy="24" r="20" fill="transparent" stroke="currentColor" className="text-emerald-500" strokeWidth="3.5"
                  strokeDasharray={2 * Math.PI * 20}
                  strokeDashoffset={2 * Math.PI * 20 * (1 - Math.max(10, data.averageAtsScore) / 100)}
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center text-[10px] font-bold text-emerald-600 dark:text-emerald-400">
                {data.averageAtsScore}%
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Templates Loaded */}
        <Card className="glass-card hover:border-amber-500/30 transition-all duration-300">
          <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
            <CardTitle className="text-sm font-semibold tracking-wider text-muted-foreground uppercase">ATS Templates</CardTitle>
            <div className="p-2 bg-amber-500/10 text-amber-500 rounded-lg">
              <LayoutTemplate className="h-4 w-4" />
            </div>
          </CardHeader>
          <CardContent className="pt-2">
            <p className="text-3xl font-extrabold tracking-tight">{resumeTemplates.length}</p>
            <p className="text-xs text-muted-foreground mt-1">Standard recruiter layouts ready</p>
          </CardContent>
        </Card>
      </div>

      {/* Main Grid */}
      <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
        {/* Resumes List */}
        <Card className="border border-border/60 bg-card/40 shadow-sm rounded-xl">
          <CardHeader className="border-b pb-4">
            <CardTitle className="text-lg font-bold">My Resumes</CardTitle>
            <CardDescription>Click to edit, view details, duplicate, or delete your resumes.</CardDescription>
          </CardHeader>
          <CardContent className="pt-6 space-y-4">
            {data.recentlyEdited.length ? (
              <div className="grid gap-4 sm:grid-cols-2">
                {data.recentlyEdited.map((resume) => {
                  const templateInfo = resumeTemplates.find(t => t.id === resume.templateId);
                  const isDupLoading = actionLoading === `dup-${resume.id}`;
                  const isDelLoading = actionLoading === `del-${resume.id}`;
                  
                  return (
                    <div 
                      key={resume.id}
                      className="group relative flex flex-col justify-between rounded-xl border border-border/80 bg-card p-5 hover:border-primary/50 hover:shadow-md transition-all duration-300"
                    >
                      <div className="space-y-2">
                        <div className="flex items-start justify-between">
                          <Link href={`/builder?id=${resume.id}`} className="block">
                            <h3 className="font-extrabold text-base text-foreground group-hover:text-primary transition-colors pr-6 leading-tight">
                              {resume.title}
                            </h3>
                          </Link>
                          {/* Top corner score circle */}
                          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-secondary text-xs font-bold text-foreground">
                            {resume.atsScore}
                          </div>
                        </div>

                        <p className="text-xs text-muted-foreground">
                          {templateInfo?.name || "Modern Layout"} · {resume.updatedAt ? new Date(resume.updatedAt).toLocaleDateString() : "Just now"}
                        </p>
                      </div>

                      {/* Actions footer inside card */}
                      <div className="mt-5 pt-3 border-t border-border/50 flex items-center justify-between">
                        <Link 
                          href={`/builder?id=${resume.id}`}
                          className="text-xs font-semibold text-primary flex items-center gap-1 hover:underline"
                        >
                          Edit Resume
                          <ArrowRight className="h-3 w-3" />
                        </Link>
                        
                        <div className="flex items-center gap-1">
                          {/* Duplicate action */}
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 rounded-lg hover:bg-secondary text-muted-foreground hover:text-foreground"
                            title="Duplicate"
                            onClick={(e) => duplicateResume(resume.id, e)}
                            disabled={isDupLoading || isDelLoading}
                          >
                            {isDupLoading ? (
                              <Loader2 className="h-3.5 w-3.5 animate-spin" />
                            ) : (
                              <Copy className="h-3.5 w-3.5" />
                            )}
                          </Button>

                          {/* Delete action */}
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 rounded-lg hover:bg-destructive/15 text-muted-foreground hover:text-destructive"
                            title="Delete"
                            onClick={(e) => deleteResume(resume.id, e)}
                            disabled={isDupLoading || isDelLoading}
                          >
                            {isDelLoading ? (
                              <Loader2 className="h-3.5 w-3.5 animate-spin" />
                            ) : (
                              <Trash2 className="h-3.5 w-3.5" />
                            )}
                          </Button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="rounded-xl border border-dashed border-border p-12 text-center space-y-4">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-secondary/80 text-muted-foreground border border-border">
                  <FileText className="h-6 w-6" />
                </div>
                <div className="space-y-1">
                  <h3 className="text-base font-bold">No resumes yet</h3>
                  <p className="text-xs text-muted-foreground max-w-sm mx-auto">
                    Create your first professional, ATS-optimized resume to kick off your job application dashboard.
                  </p>
                </div>
                <Button 
                  onClick={createNewResume}
                  className="bg-primary hover:bg-primary/95 text-primary-foreground gap-1.5"
                >
                  <Plus className="h-4 w-4" /> Create My First Resume
                </Button>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Activity Feed Sidebar */}
        <div className="space-y-6">
          <Card className="border border-border/60 bg-card/40 shadow-sm rounded-xl">
            <CardHeader className="pb-4">
              <CardTitle className="text-lg font-bold flex items-center gap-2">
                <Clock className="h-4 w-4 text-violet-500" />
                Activity Log
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {data.analytics.length ? data.analytics.slice(0, 5).map((event) => (
                <div key={event.id} className="flex gap-3 text-xs leading-relaxed p-3 rounded-lg bg-card/50 border border-border/40">
                  <div className="h-1.5 w-1.5 rounded-full bg-violet-500 mt-1.5 shrink-0" />
                  <div className="space-y-1">
                    <p className="font-semibold capitalize text-foreground/90">
                      {event.event.replace(/_/g, " ")}
                    </p>
                    <p className="text-[10px] text-muted-foreground">
                      {event.createdAt ? new Date(event.createdAt).toLocaleString() : "Just now"}
                    </p>
                  </div>
                </div>
              )) : (
                <p className="text-xs text-muted-foreground text-center py-4">No recent workspace activities recorded.</p>
              )}
            </CardContent>
          </Card>

          {/* Interactive template quick list */}
          <Card className="border border-border/60 bg-card/40 shadow-sm rounded-xl">
            <CardHeader className="pb-4">
              <CardTitle className="text-lg font-bold flex items-center gap-2">
                <LayoutTemplate className="h-4 w-4 text-amber-500" />
                Templates Catalog
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {resumeTemplates.slice(0, 3).map((template) => (
                <div 
                  key={template.id} 
                  className="group flex items-center justify-between rounded-lg border border-border/50 bg-card p-3 transition-colors hover:border-primary/40"
                >
                  <div className="space-y-0.5">
                    <p className="text-xs font-bold text-foreground">{template.name}</p>
                    <p className="text-[10px] text-muted-foreground">{template.audience}</p>
                  </div>
                  <div className="h-2 w-2 rounded-full" style={{ backgroundColor: template.accent }} />
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </main>
  );
}
