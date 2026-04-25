"use client";

import Link from "next/link";
import { AuthGuard } from "@/components/auth/auth-guard";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { DashboardStats } from "@/components/ui/dashboard-stats";
import { EmptyState } from "@/components/ui/empty-state";
import { PageStatus } from "@/components/ui/page-status";
import { RecentUpdates } from "@/components/ui/recent-updates";
import { StageBadge } from "@/components/ui/stage-badge";
import { StatusBadge } from "@/components/ui/status-badge";
import { useAuth } from "@/lib/hooks/useAuth";
import { useDashboard } from "@/lib/hooks/useDashboard";
import { formatDate } from "@/lib/utils/format";

export function DashboardPageClient() {
  const { data: user } = useAuth();
  const { data, isLoading } = useDashboard(user?.role);

  const isAdminDashboard = user?.role === "ADMIN" && data && "totalFields" in data;
  const isAgentDashboard =
    user?.role === "FIELD_AGENT" && data && "assignedFieldsCount" in data;

  return (
    <AuthGuard title="Dashboard">
      {isLoading || !data ? (
        <PageStatus>Loading dashboard...</PageStatus>
      ) : isAdminDashboard ? (
        <div className="space-y-8">
          <DashboardStats
            items={[
              { label: "Total Fields", value: data.totalFields },
              { label: "Active", value: data.statusBreakdown.ACTIVE, accent: "text-moss" },
              { label: "At Risk", value: data.statusBreakdown.AT_RISK, accent: "text-clay" },
              {
                label: "Completed",
                value: data.statusBreakdown.COMPLETED,
                accent: "text-ink"
              }
            ]}
          />
          <RecentUpdates
            title="Recent Updates"
            emptyLabel="No field updates have been recorded yet."
            updates={data.recentUpdates}
          />
        </div>
      ) : isAgentDashboard ? (
        <div className="space-y-8">
          <DashboardStats
            items={[
              { label: "Assigned Fields", value: data.assignedFieldsCount },
              {
                label: "Need Attention",
                value: data.fieldsNeedingAttentionCount,
                accent: "text-clay"
              },
              { label: "Active", value: data.statusBreakdown.ACTIVE, accent: "text-moss" },
              {
                label: "Completed",
                value: data.statusBreakdown.COMPLETED,
                accent: "text-ink"
              }
            ]}
          />

          <Card className="p-6">
            <CardHeader className="gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="space-y-2">
                <CardTitle className="text-xl text-ink">Fields Needing Attention</CardTitle>
                <CardDescription>
                  These assigned fields are overdue or have gone quiet for more than seven days.
                </CardDescription>
              </div>
              <Link href="/fields" className="text-sm font-medium text-moss">
                Open fields list
              </Link>
            </CardHeader>

            {data.fieldsNeedingAttention.length === 0 ? (
              <EmptyState
                className="mt-6"
                description="No assigned fields are currently flagged as at risk."
              />
            ) : (
              <div className="mt-6 space-y-4">
                {data.fieldsNeedingAttention.map((field) => (
                  <article key={field.id} className="rounded-panel border border-moss/10 bg-mist/75 p-4">
                    <div className="flex flex-wrap items-center gap-3">
                      <Link href={`/fields/${field.id}`} className="font-semibold text-ink">
                        {field.name}
                      </Link>
                      <StageBadge stage={field.currentStage} />
                      <StatusBadge status={field.computedStatus} />
                    </div>
                    <p className="mt-2 text-sm text-ink/70">
                      {field.location} / {field.cropType}
                    </p>
                    <p className="mt-2 text-xs text-ink/55">
                      Expected harvest {formatDate(field.expectedHarvestDate)} / Last activity{" "}
                      {formatDate(field.lastActivityAt)}
                    </p>
                  </article>
                ))}
              </div>
            )}
          </Card>

          <RecentUpdates
            title="Recent Assigned Updates"
            emptyLabel="No updates have been logged on your assigned fields yet."
            updates={data.recentAssignedUpdates}
          />
        </div>
      ) : (
        <PageStatus>Dashboard data is unavailable.</PageStatus>
      )}
    </AuthGuard>
  );
}
