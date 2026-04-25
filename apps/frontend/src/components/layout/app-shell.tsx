"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { startTransition } from "react";
import { Button } from "@/components/ui/button";
import { useLogout } from "@/lib/hooks/useAuth";
import type { User } from "@/lib/types/api";
import { cn } from "@/lib/utils/cn";

const navigation = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/fields", label: "Fields" }
];

export function AppShell({
  title,
  user,
  children
}: {
  title: string;
  user: User;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const logoutMutation = useLogout();

  async function handleLogout() {
    await logoutMutation.mutateAsync();
    startTransition(() => {
      router.replace("/login");
    });
  }

  return (
    <div className="canvas-app min-h-screen">
      <header className="sticky top-0 z-20 border-b border-moss/10 bg-white/85 backdrop-blur-sm">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 px-6 py-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="space-y-2">
            <p className="label-overline text-moss">SmartSeason</p>
            <h1 className="font-display text-3xl font-semibold text-ink">{title}</h1>
          </div>

          <div className="flex flex-col gap-4 lg:items-end">
            <nav className="flex flex-wrap items-center gap-2" aria-label="Primary navigation">
              {navigation.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "inline-flex min-h-10 items-center rounded-pill px-4 text-sm font-medium transition",
                    pathname.startsWith(item.href)
                      ? "bg-moss text-white shadow-[0_16px_30px_-22px_rgba(63,111,74,0.75)]"
                      : "bg-mist text-ink-soft hover:bg-white hover:text-ink"
                  )}
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <div className="text-left sm:text-right">
                <p className="text-sm font-semibold text-ink">{user.fullName}</p>
                <p className="text-xs uppercase tracking-wide text-ink/50">
                  {user.role === "ADMIN" ? "Admin" : "Field Agent"}
                </p>
              </div>
              <Button size="sm" shape="pill" variant="secondary" onClick={() => void handleLogout()}>
                Sign out
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-6 py-8 sm:py-10">{children}</main>
    </div>
  );
}
