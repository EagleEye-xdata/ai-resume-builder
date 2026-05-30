"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Mail, Lock, User, Loader2, Sparkles } from "lucide-react";

type Mode = "login" | "signup" | "forgot";

export function AuthForm({ mode }: { mode: Mode }) {
  const router = useRouter();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError("");
    setMessage("");
    const form = new FormData(event.currentTarget);
    const payload = Object.fromEntries(form.entries());

    const endpoint =
      mode === "signup"
        ? "/api/auth/signup"
        : mode === "forgot"
          ? "/api/auth/forgot-password"
          : "/api/auth/login";

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const result = await response.json();
      setLoading(false);

      if (!response.ok) {
        setError(result.error ?? "Something went wrong.");
        return;
      }

      if (mode === "forgot") {
        setMessage(result.data?.message ?? "Password reset instructions have been sent!");
        return;
      }

      router.push("/dashboard");
      router.refresh();
    } catch (err) {
      setLoading(false);
      setError("Failed to connect to the authentication server.");
    }
  }

  return (
    <Card className="w-full border border-border/60 bg-card/70 shadow-xl backdrop-blur-md relative overflow-hidden glow-glow">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-violet-600 via-indigo-600 to-emerald-500" />
      
      <CardHeader className="space-y-2.5 pb-6 pt-8 text-center">
        <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 border border-primary/20 text-primary">
          <Sparkles className="h-5 w-5" />
        </div>
        <CardTitle className="text-2xl font-extrabold tracking-tight">
          {mode === "signup"
            ? "Create your account"
            : mode === "forgot"
              ? "Reset password"
              : "Welcome back"}
        </CardTitle>
        <CardDescription className="text-sm text-muted-foreground">
          {mode === "signup"
            ? "Enter your details to get started with ResumeAI"
            : mode === "forgot"
              ? "We will email you link instructions to reset your account"
              : "Log in with your email to access your workspace"}
        </CardDescription>
      </CardHeader>
      
      <CardContent>
        <form className="space-y-4" onSubmit={submit}>
          {mode === "signup" ? (
            <div className="relative">
              <User className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input 
                name="name" 
                placeholder="Full name" 
                autoComplete="name" 
                required 
                className="pl-10 h-11 border-border/85 focus-visible:ring-primary/20"
                disabled={loading}
              />
            </div>
          ) : null}

          <div className="relative">
            <Mail className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input 
              name="email" 
              type="email" 
              placeholder="Email address" 
              autoComplete="email" 
              required 
              className="pl-10 h-11 border-border/85 focus-visible:ring-primary/20"
              disabled={loading}
            />
          </div>

          {mode !== "forgot" ? (
            <div className="relative">
              <Lock className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                name="password"
                type="password"
                placeholder="Password"
                autoComplete={mode === "signup" ? "new-password" : "current-password"}
                required
                className="pl-10 h-11 border-border/85 focus-visible:ring-primary/20"
                disabled={loading}
              />
            </div>
          ) : null}

          {error ? (
            <div className="rounded-lg bg-destructive/10 border border-destructive/20 p-3 text-xs font-semibold text-destructive">
              {error}
            </div>
          ) : null}

          {message ? (
            <div className="rounded-lg bg-emerald-500/10 border border-emerald-500/20 p-3 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
              {message}
            </div>
          ) : null}

          <Button 
            className="w-full h-11 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700 text-white font-semibold shadow-md shadow-indigo-500/15" 
            disabled={loading}
          >
            {loading ? (
              <span className="flex items-center gap-2">
                <Loader2 className="h-4 w-4 animate-spin" />
                Please wait...
              </span>
            ) : mode === "signup" ? (
              "Sign Up"
            ) : mode === "forgot" ? (
              "Send Reset Link"
            ) : (
              "Sign In"
            )}
          </Button>
        </form>

        <div className="mt-6 pt-5 border-t border-border/40 text-center text-sm">
          {mode === "login" ? (
            <p className="text-muted-foreground">
              New here?{" "}
              <Link className="font-semibold text-primary hover:underline" href="/signup">
                Create account
              </Link>
              {" · "}
              <Link className="font-medium text-foreground hover:underline" href="/forgot-password">
                Forgot password?
              </Link>
            </p>
          ) : mode === "signup" ? (
            <p className="text-muted-foreground">
              Already have an account?{" "}
              <Link className="font-semibold text-primary hover:underline" href="/login">
                Log in
              </Link>
            </p>
          ) : (
            <p className="text-muted-foreground">
              Remember your password?{" "}
              <Link className="font-semibold text-primary hover:underline" href="/login">
                Log in
              </Link>
            </p>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
