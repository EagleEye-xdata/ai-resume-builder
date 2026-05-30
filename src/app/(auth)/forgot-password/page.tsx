import { AuthForm } from "@/features/auth/components/auth-form";

export default function ForgotPasswordPage() {
  return (
    <main className="relative flex min-h-screen items-center justify-center bg-background px-4 py-12">
      {/* Visual background lights */}
      <div className="absolute top-[20%] left-[25%] -z-10 h-[300px] w-[300px] rounded-full bg-violet-600/5 blur-[80px]" />
      <div className="absolute bottom-[20%] right-[25%] -z-10 h-[300px] w-[300px] rounded-full bg-emerald-500/5 blur-[80px]" />
      
      <div className="w-full max-w-md space-y-4">
        <AuthForm mode="forgot" />
      </div>
    </main>
  );
}
