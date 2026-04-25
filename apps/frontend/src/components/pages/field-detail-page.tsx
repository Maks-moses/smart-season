"use client";

import Link from "next/link";
import { AuthGuard } from "@/components/auth/auth-guard";
import { AssignFieldForm } from "@/components/fields/assign-field-form";
import { FieldEditorForm } from "@/components/fields/field-editor-form";
import { UpdateForm } from "@/components/fields/update-form";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { PageStatus } from "@/components/ui/page-status";
import { StageBadge } from "@/components/ui/stage-badge";
import { StatusBadge } from "@/components/ui/status-badge";
import { useAuth } from "@/lib/hooks/useAuth";
import { useField } from "@/lib/hooks/useField";
import { useFieldUpdates } from "@/lib/hooks/useFieldUpdates";
import { formatDate, formatDateTime } from "@/lib/utils/format";

export function FieldDetailPageClient({ fieldId }: { fieldId: string }) {
  const { data: user } = useAuth();
  const { data: field, isLoading: isFieldLoading } = useField(fieldId);
  const { data: updates = [], isLoading: isUpdatesLoading } = useFieldUpdates(fieldId);

  const canAddUpdate =
    user?.role === "ADMIN" ||
    (user?.role === "FIELD_AGENT" && field?.assignedAgent?.id === user.id);

  return (
    <AuthGuard title="Field Detail">
      {isFieldLoading || !field ? (
        <PageStatus>Loading field...</PageStatus>
      ) : (
        <div className="space-y-8">
          <div className="flex items-center gap-3 text-sm text-ink/55">
            <Link href="/fields">Fields</Link>
            <span>/</span>
            <span>{field.name}</span>
          </div>

          <Card className="p-6">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
              <div>
                <p className="label-overline text-moss">{field.cropType}</p>
                <h2 className="mt-3 font-display text-4xl font-semibold text-ink">
                  {field.name}
                </h2>
                <p className="mt-3 text-sm text-ink-soft">{field.location}</p>
                <div className="mt-5 flex flex-wrap gap-3">
                  <StageBadge stage={field.currentStage} />
                  <StatusBadge status={field.computedStatus} />
                </div>
              </div>

              <div className="grid gap-4 rounded-panel bg-mist/90 p-5 text-sm text-ink/70 sm:grid-cols-2">
                <div>
                  <p className="text-xs uppercase tracking-wide text-ink/45">Planted</p>
                  <time className="mt-2 block font-medium text-ink" dateTime={field.plantedAt}>
                    {formatDate(field.plantedAt)}
                  </time>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wide text-ink/45">Expected Harvest</p>
                  <time
                    className="mt-2 block font-medium text-ink"
                    dateTime={field.expectedHarvestDate}
                  >
                    {formatDate(field.expectedHarvestDate)}
                  </time>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wide text-ink/45">Last Activity</p>
                  <time
                    className="mt-2 block font-medium text-ink"
                    dateTime={field.lastActivityAt}
                  >
                    {formatDate(field.lastActivityAt)}
                  </time>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wide text-ink/45">Assigned Agent</p>
                  <p className="mt-2 font-medium text-ink">
                    {field.assignedAgent?.fullName ?? "Unassigned"}
                  </p>
                </div>
              </div>
            </div>
          </Card>

          <div className="grid gap-8 xl:grid-cols-[1.1fr_0.9fr]">
            <div className="space-y-8">
              {user?.role === "ADMIN" ? <FieldEditorForm field={field} /> : null}
              {user?.role === "ADMIN" ? <AssignFieldForm field={field} /> : null}
              {canAddUpdate ? (
                <UpdateForm fieldId={field.id} currentStage={field.currentStage} />
              ) : null}
            </div>

            <Card className="p-6">
              <CardHeader>
                <CardTitle className="text-xl text-ink">Update History</CardTitle>
                <CardDescription>
                  Each update records notes and any optional lifecycle advance.
                </CardDescription>
              </CardHeader>

              {isUpdatesLoading ? (
                <PageStatus className="mt-6">Loading updates...</PageStatus>
              ) : updates.length === 0 ? (
                <EmptyState className="mt-6" description="No field updates recorded yet." />
              ) : (
                <div className="mt-6 space-y-4">
                  {updates.map((update) => (
                    <article key={update.id} className="rounded-panel border border-moss/10 bg-mist/75 p-4">
                      <div className="flex flex-wrap items-center gap-3">
                        <p className="font-semibold text-ink">{update.author.fullName}</p>
                        {update.stage ? <StageBadge stage={update.stage} /> : null}
                      </div>
                      <p className="mt-3 text-sm text-ink/80">{update.note}</p>
                      <time className="mt-3 block text-xs text-ink/55" dateTime={update.createdAt}>
                        {formatDateTime(update.createdAt)}
                      </time>
                    </article>
                  ))}
                </div>
              )}
            </Card>
          </div>
        </div>
      )}
    </AuthGuard>
  );
}
