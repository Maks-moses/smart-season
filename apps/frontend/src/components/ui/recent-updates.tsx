"use client";

import Link from "next/link";
import type { FieldStage } from "@/lib/types/api";
import { formatDateTime } from "@/lib/utils/format";
import { Card, CardDescription, CardHeader, CardTitle } from "./card";
import { EmptyState } from "./empty-state";
import { StageBadge } from "./stage-badge";

interface RecentUpdateItem {
  id: string;
  note: string;
  stage: FieldStage | null;
  createdAt: string;
  field: {
    id: string;
    name: string;
  };
  author?: {
    id: string;
    fullName: string;
  };
}

export function RecentUpdates({
  title,
  emptyLabel,
  updates
}: {
  title: string;
  emptyLabel: string;
  updates: RecentUpdateItem[];
}) {
  return (
    <Card className="p-6">
      <CardHeader className="gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-2">
          <CardTitle className="text-xl text-ink">{title}</CardTitle>
          <CardDescription>
            Recent notes and stage changes recorded by the field team.
          </CardDescription>
        </div>
        <Link href="/fields" className="text-sm font-medium text-moss">
          View fields
        </Link>
      </CardHeader>

      {updates.length === 0 ? (
        <EmptyState className="mt-6" description={emptyLabel} />
      ) : (
        <div className="mt-6 space-y-4">
          {updates.map((update) => (
            <article key={update.id} className="rounded-panel border border-moss/10 bg-mist/75 p-4">
              <div className="flex flex-wrap items-center gap-3">
                <Link href={`/fields/${update.field.id}`} className="font-semibold text-ink">
                  {update.field.name}
                </Link>
                {update.stage ? <StageBadge stage={update.stage} /> : null}
              </div>
              <p className="mt-3 text-sm text-ink/80">{update.note}</p>
              <time className="mt-3 block text-xs text-ink/55" dateTime={update.createdAt}>
                {update.author ? `${update.author.fullName} / ` : ""}
                {formatDateTime(update.createdAt)}
              </time>
            </article>
          ))}
        </div>
      )}
    </Card>
  );
}
