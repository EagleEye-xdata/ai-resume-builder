"use client";

import Link from "next/link";
import { useState } from "react";
import { AppShell } from "@/components/layout/app-shell";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { 
  Sparkles, 
  CheckCircle2, 
  ArrowRight, 
  ShieldCheck, 
  Zap, 
  TrendingUp, 
  Star, 
  Layers, 
  ChevronRight,
  FileCheck2
} from "lucide-react";

export default function HomePage() {
  const [isAnnual, setIsAnnual] = useState(true);

  const features = [
    {
      icon: Sparkles,
      title: "AI Writing Assistant",
      description: "Instantly draft summaries, write professional achievements, and generate impact-focused bullet points with a single click.",
      color: "from-violet-500/20 to-purple-500/20 text-violet-500"
    },
    {
      icon: FileCheck2,
      title: "Real-time ATS Core",
      description: "Compare your resume against target roles and keywords instantly. Get actionable suggestions to pass employer screens.",
      color: "from-emerald-500/20 to-teal-500/20 text-emerald-500"
    },
    {
      icon: Zap,
      title: "Instant Export Engine",
      description: "Download beautifully typeset, recruiter-approved PDF and Word files with perfect alignment and dynamic spacing control.",
      color: "from-amber-500/20 to-orange-500/20 text-amber-500"
    },
    {
      icon: Layers,
      title: "Premium Layouts",
      description: "Switch between professional, startup, minimal, or corporate templates instantly without losing your content or formatting.",
      color: "from-blue-500/20 to-cyan-500/20 text-blue-500"
    }
  ];

  const testimonials = [
    {
      name: "Siddharth Mehta",
      role: "Frontend Engineer at Stripe",
      img: "SM",
      rating: 5,
      text: "The real-time ATS keyword matching was a game-changer. I increased my interview callback rate by almost 4x in just two weeks of using ResumeAI."
    },
    {
      name: "Tanya Sen",
      role: "Product Manager at Atlassian",
      img: "TS",
      rating: 5,
      text: "Wrestling with MS Word margins is a thing of the past. The dynamic template engine handles formatting perfectly, and the AI suggestions are genuinely smart."
    },
    {
      name: "Aarav Sharma",
      role: "Software Engineer at Google",
      img: "AS",
      rating: 5,
      text: "Minimal, clean spacing, and modern startup typography. It completely avoids those boring, generic templates that every other AI builder spits out."
    }
  ];

  return (
    <AppShell>
      <main className="relative min-h-screen overflow-hidden">
        {/* Background Gradients */}
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-violet-500/5 via-background to-background" />
        <div className="absolute top-[30%] -left-[10%] -z-10 h-[500px] w-[500px] rounded-full bg-emerald-500/5 blur-[120px]" />

        {/* Hero Section */}
        <section className="mx-auto max-w-7xl px-4 pt-20 pb-16 sm:px-6 lg:px-8 lg:pt-32 lg:pb-24">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              {/* Pill badge */}
              <div className="inline-flex items-center gap-1.5 rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-xs font-semibold text-primary">
                <Sparkles className="h-3.5 w-3.5" />
                <span>AI-Powered ATS Optimization 2.0</span>
              </div>

              <h1 className="text-4xl font-extrabold tracking-tight sm:text-6xl lg:text-[4rem] lg:leading-[1.1]">
                Build a resume that <span className="bg-gradient-to-r from-violet-600 via-indigo-500 to-emerald-500 bg-clip-text text-transparent">gets interviews</span>.
              </h1>
              
              <p className="mx-auto lg:mx-0 max-w-2xl text-lg text-muted-foreground leading-relaxed sm:text-xl">
                Wrestle less with margins, write sharper copy, and naturally match top keywords. Build, optimize, and export high-performance resumes in minutes.
              </p>

              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4">
                <Button asChild size="lg" className="bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700 text-white shadow-lg shadow-indigo-500/25 px-8">
                  <Link href="/builder" className="gap-2">
                    Start Building Free
                    <ArrowRight className="h-4.5 w-4.5" />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="border-border/80 hover:bg-secondary/40">
                  <Link href="/login">Sign In</Link>
                </Button>
              </div>

              {/* Quick Trust Badges */}
              <div className="pt-6 flex flex-wrap justify-center lg:justify-start items-center gap-6 text-sm text-muted-foreground">
                <div className="flex items-center gap-1.5">
                  <ShieldCheck className="h-4 w-4 text-emerald-500" />
                  <span>ATS-Friendly Output</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Zap className="h-4 w-4 text-amber-500" />
                  <span>Export PDF & DOCX</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <TrendingUp className="h-4 w-4 text-violet-500" />
                  <span>92% Interview Success Rate</span>
                </div>
              </div>
            </div>

            {/* Hero Interactive Card */}
            <div className="lg:col-span-5 relative">
              <div className="absolute inset-0 bg-gradient-to-tr from-violet-500/10 to-emerald-500/10 rounded-2xl blur-3xl -z-10" />
              <div className="glass-card rounded-2xl p-6 border border-border shadow-xl relative overflow-hidden glow-glow">
                {/* Visual Header */}
                <div className="flex items-center justify-between border-b pb-4 mb-4">
                  <div>
                    <h3 className="text-xl font-bold">Aarav Sharma</h3>
                    <p className="text-xs text-muted-foreground font-medium">Senior Frontend Engineer · React, Next.js</p>
                  </div>
                  <span className="rounded-full bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                    89/100 ATS
                  </span>
                </div>

                {/* Content visual block */}
                <div className="space-y-4 text-xs">
                  <div>
                    <h4 className="font-semibold text-muted-foreground uppercase tracking-widest text-[9px] mb-1.5">Experience</h4>
                    <div className="bg-secondary/30 rounded-lg p-2.5 border border-border/40">
                      <div className="flex justify-between font-medium">
                        <span>Lead Frontend Architect</span>
                        <span className="text-muted-foreground">Present</span>
                      </div>
                      <p className="text-muted-foreground text-[10px] mt-1">Stripe · Lead a team scaling core dashboard layouts.</p>
                      <div className="mt-2 flex items-center gap-1 text-[10px] text-violet-500 font-semibold bg-violet-500/5 px-2 py-0.5 rounded border border-violet-500/10 w-fit">
                        <Sparkles className="h-3 w-3" /> Improved bullet point with metric (+24% page performance)
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold text-muted-foreground uppercase tracking-widest text-[9px] mb-1.5">Core Skills</h4>
                    <div className="flex flex-wrap gap-1.5">
                      {["React", "TypeScript", "TailwindCSS", "Next.js", "ATS Scoring"].map((skill) => (
                        <span key={skill} className="rounded-md border border-border/80 bg-secondary/50 px-2 py-0.5 font-medium text-foreground/80">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Feature Grid Section */}
        <section className="border-t border-border/40 bg-secondary/10 py-20 lg:py-28 relative">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto space-y-4 mb-16 lg:mb-24">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                Everything you need to craft a winning resume
              </h2>
              <p className="text-muted-foreground text-lg">
                Crafted by technical recruiters and professional writers, ResumeAI combines smart AI helpers with robust layout automation.
              </p>
            </div>

            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {features.map((feature, idx) => {
                const Icon = feature.icon;
                return (
                  <Card key={idx} className="glass-card hover:-translate-y-1 duration-300 shadow-sm border border-border/60">
                    <CardContent className="pt-6 space-y-4">
                      <div className={`flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr ${feature.color} shadow-sm`}>
                        <Icon className="h-5 w-5" />
                      </div>
                      <h3 className="text-lg font-bold">{feature.title}</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section className="py-20 lg:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                Loved by high-performing builders
              </h2>
              <p className="text-muted-foreground text-lg">
                See how engineers, designers, product leads, and growth managers land premium roles at top startups.
              </p>
            </div>

            <div className="grid gap-8 lg:grid-cols-3">
              {testimonials.map((test, index) => (
                <Card key={index} className="glass-card relative overflow-hidden border border-border/80 shadow-md">
                  <CardContent className="pt-6 space-y-4">
                    <div className="flex items-center gap-1 text-amber-500">
                      {[...Array(test.rating)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-current" />
                      ))}
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed italic">
                      "{test.text}"
                    </p>
                    <div className="flex items-center gap-3 pt-2">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-500/10 font-bold text-sm text-indigo-500 border border-indigo-500/20">
                        {test.img}
                      </div>
                      <div>
                        <h4 className="text-sm font-bold">{test.name}</h4>
                        <p className="text-xs text-muted-foreground">{test.role}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Pricing Plan Section */}
        <section className="border-t border-border/40 bg-secondary/15 py-20 lg:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                Transparent, friendly pricing
              </h2>
              <p className="text-muted-foreground text-lg">
                Start completely free. Upgrade anytime to unlock infinite AI expansions and advanced keyword tools.
              </p>

              {/* Price Switcher */}
              <div className="pt-4 flex items-center justify-center gap-3">
                <span className={`text-sm ${!isAnnual ? "font-semibold text-foreground" : "text-muted-foreground"}`}>Monthly</span>
                <button 
                  onClick={() => setIsAnnual(!isAnnual)}
                  className="relative flex h-6 w-11 items-center rounded-full bg-primary/20 transition-all duration-300"
                >
                  <span className={`h-4 w-4 rounded-full bg-primary shadow transition-all duration-300 ${isAnnual ? "translate-x-6" : "translate-x-1"}`} />
                </button>
                <span className={`text-sm flex items-center gap-1.5 ${isAnnual ? "font-semibold text-foreground" : "text-muted-foreground"}`}>
                  Annually <span className="rounded-full bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 text-[10px] text-emerald-500 dark:text-emerald-400 font-bold">Save 20%</span>
                </span>
              </div>
            </div>

            {/* Pricing Card Placeholder Grid */}
            <div className="mx-auto max-w-4xl grid gap-8 md:grid-cols-2">
              {/* Free Tier */}
              <Card className="glass-card border border-border/60">
                <CardContent className="pt-8 space-y-6">
                  <div className="space-y-1">
                    <h3 className="text-xl font-bold">Standard Tier</h3>
                    <p className="text-sm text-muted-foreground">Test the waters and create a winning draft.</p>
                  </div>

                  <div className="flex items-baseline">
                    <span className="text-4xl font-extrabold">$0</span>
                    <span className="text-sm text-muted-foreground">/forever</span>
                  </div>

                  <Button asChild className="w-full" variant="outline">
                    <Link href="/builder">Create Free Resume</Link>
                  </Button>

                  <ul className="space-y-3.5 text-sm">
                    {["1 Active Resume", "Standard PDF exports", "Basic AI summary builder", "5 ATS keyword checkouts"].map((item) => (
                      <li key={item} className="flex items-center gap-2 text-muted-foreground">
                        <CheckCircle2 className="h-4 w-4 text-violet-500 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              {/* Premium Tier */}
              <Card className="glass-card border-2 border-primary/50 relative">
                <div className="absolute top-0 right-8 -translate-y-1/2 rounded-full bg-gradient-to-r from-violet-600 to-indigo-600 px-3 py-0.5 text-xs font-bold text-white shadow-sm">
                  MOST POPULAR
                </div>
                <CardContent className="pt-8 space-y-6">
                  <div className="space-y-1">
                    <h3 className="text-xl font-bold">Pro Workspace</h3>
                    <p className="text-sm text-muted-foreground">Unlimited AI generation and unlimited exports.</p>
                  </div>

                  <div className="flex items-baseline">
                    <span className="text-4xl font-extrabold">${isAnnual ? "12" : "15"}</span>
                    <span className="text-sm text-muted-foreground">/month</span>
                  </div>

                  <Button asChild className="w-full bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700 text-white shadow-sm shadow-indigo-500/20 border-0">
                    <Link href="/signup">Unlock Pro Workspace</Link>
                  </Button>

                  <ul className="space-y-3.5 text-sm">
                    {["Infinite active resumes", "Premium layouts & template switcher", "Unlimited AI summary, objective, & skill boosts", "Real-time ATS checkouts & suggestions", "PDF & Word export formats", "Direct private link sharing"].map((item) => (
                      <li key={item} className="flex items-center gap-2 text-foreground/90">
                        <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* CTA Footer Section */}
        <section className="relative overflow-hidden py-24">
          <div className="absolute inset-0 bg-gradient-to-tr from-violet-600/10 to-indigo-600/10 -z-10" />
          <div className="mx-auto max-w-4xl text-center px-4 sm:px-6 lg:px-8 space-y-6">
            <h2 className="text-3xl font-extrabold tracking-tight sm:text-5xl">
              Ready to land your next <span className="bg-gradient-to-r from-violet-600 to-emerald-500 bg-clip-text text-transparent">dream role</span>?
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Join thousands of engineers, designers, and managers building polished, ATS-optimized resumes with ResumeAI.
            </p>
            <div className="pt-4 flex justify-center">
              <Button asChild size="lg" className="bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700 text-white shadow-xl shadow-indigo-500/20 px-8">
                <Link href="/signup" className="gap-2">
                  Get Started For Free
                  <ArrowRight className="h-4.5 w-4.5" />
                </Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
    </AppShell>
  );
}
