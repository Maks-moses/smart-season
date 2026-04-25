"use client";

import { useRouter } from "next/navigation";
import { startTransition, useEffect } from "react";
import { PageStatus } from "@/components/ui/page-status";
import { useAuth } from "@/lib/hooks/useAuth";
import { AppShell } from "../layout/app-shell";

export function AuthGuard({
  title,
  children
}: {
  title: string;
  children: React.ReactNode;
}) {
  const router = useRouter();
  const { data: user, isLoading, isError } = useAuth();

  useEffect(() => {
    if (!isLoading && (isError || !user)) {
      startTransition(() => {
        router.replace("/login");
      });
    }
  }, [isError, isLoading, router, user]);

  if (isLoading || !user) {
    return (
      <div className="canvas-app flex min-h-screen items-center justify-center px-6">
        <PageStatus>Checking your session...</PageStatus>
      </div>
    );
  }

  return (
    <AppShell title={title} user={user}>
      {children}
    </AppShell>
  );
}
