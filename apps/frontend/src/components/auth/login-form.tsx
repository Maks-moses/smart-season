"use client";

import { useRouter } from "next/navigation";
import { startTransition, useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";
import { FormField } from "@/components/ui/form-field";
import { Input } from "@/components/ui/input";
import { getErrorMessage } from "@/lib/api/get-error-message";
import { useAuth, useLogin } from "@/lib/hooks/useAuth";
import { Eye, EyeOff } from "lucide-react";
import { toast } from "sonner";

export function LoginForm() {
  const router = useRouter();
  const { data: user } = useAuth();
  const loginMutation = useLogin();
  const [showPassword, setShowPassword] = useState(false);
  const [form, setForm] = useState({
    email: "admin@smartseason.dev",
    password: "Password123!"
  });

  useEffect(() => {
    if (user) {
      startTransition(() => {
        router.replace("/dashboard");
      });
    }
  }, [router, user]);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    try {
      await loginMutation.mutateAsync(form);
      toast.success("Signed in successfully.");
      startTransition(() => {
        router.replace("/dashboard");
      });
    } catch (mutationError) {
      toast.error(getErrorMessage(mutationError));
    }
  }

  return (
    <div className="canvas-auth flex min-h-screen items-center justify-center px-6 py-10">
      <div className="grid w-full max-w-6xl gap-4 lg:grid-cols-[1.08fr_0.92fr]">
        <Card tone="dark" className="p-8 lg:p-10">
          <p className="label-overline text-sun">SmartSeason</p>
          <h1 className="mt-4 font-display text-4xl font-semibold leading-tight text-balance md:text-5xl">
            Field monitoring that stays simple and explainable.
          </h1>
          <p className="mt-6 max-w-xl text-sm leading-7 text-white/75">
            This assessment focuses on clear operational visibility: field lifecycle,
            recent activity, and risk derived from overdue harvest dates or stale updates.
          </p>
          <div className="mt-10 rounded-panel border border-white/10 bg-white/5 p-5 text-sm text-white/80">
            <p className="font-semibold text-white">Demo credentials</p>
            <p className="mt-3">Admin: admin@smartseason.dev / Password123!</p>
            <p className="mt-1">Agent: agent@smartseason.dev / Password123!</p>
          </div>
        </Card>

        <Card className="flex flex-col justify-center p-8 lg:p-10">
          <p className="label-overline text-moss">Login</p>
          <CardTitle className="mt-3 text-3xl text-ink md:text-4xl">
            Access the monitoring console
          </CardTitle>
          <CardDescription className="mt-4">
            Sign in with a seeded account. Users are admin-managed in this v1 assessment.
          </CardDescription>

          <form className="mt-8 space-y-5" onSubmit={handleSubmit} noValidate>
            <FormField label="Email" htmlFor="login-email">
              <Input
                id="login-email"
                value={form.email}
                onChange={(event) =>
                  setForm((current) => ({ ...current, email: event.target.value }))
                }
                type="email"
                name="email"
                autoComplete="email"
                placeholder="admin@smartseason.dev"
              />
            </FormField>

            <FormField label="Password" htmlFor="login-password">
              <div className="relative">
                <Input
                  id="login-password"
                  value={form.password}
                  onChange={(event) =>
                    setForm((current) => ({ ...current, password: event.target.value }))
                  }
                  type={showPassword ? "text" : "password"}
                  name="password"
                  autoComplete="current-password"
                  placeholder="Password123!"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute inset-y-0 right-0 flex items-center pr-3 text-muted-foreground hover:text-foreground"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? (
                    <EyeOff size={18} />
                  ) : (
                    <Eye size={18} />
                  )}
                </button>
              </div>
            </FormField>

            <Button type="submit" disabled={loginMutation.isPending} className="w-full">
              {loginMutation.isPending ? "Signing in..." : "Sign in"}
            </Button>
          </form>
        </Card>
      </div>
    </div>
  );
}
