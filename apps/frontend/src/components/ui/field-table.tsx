"use client";

import Link from "next/link";
import type { Field } from "@/lib/types/api";
import { formatDate } from "@/lib/utils/format";
import { Card } from "./card";
import { StageBadge } from "./stage-badge";
import { StatusBadge } from "./status-badge";

export function FieldTable({ fields }: { fields: Field[] }) {
  return (
    <Card className="overflow-hidden">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-moss/10" aria-label="Field registry">
          <caption className="sr-only">Registered fields and their current operational state.</caption>
          <thead className="bg-mist">
            <tr className="text-left text-xs uppercase tracking-wide text-ink/60">
              <th scope="col" className="px-5 py-4">Field</th>
              <th scope="col" className="px-5 py-4">Crop</th>
              <th scope="col" className="px-5 py-4">Stage</th>
              <th scope="col" className="px-5 py-4">Status</th>
              <th scope="col" className="px-5 py-4">Assigned Agent</th>
              <th scope="col" className="px-5 py-4">Last Activity</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-moss/10 text-sm text-ink/80">
            {fields.map((field) => (
              <tr key={field.id} className="align-top">
                <td className="px-5 py-4">
                  <Link href={`/fields/${field.id}`} className="font-semibold text-ink">
                    {field.name}
                  </Link>
                  <p className="mt-1 text-xs text-ink/55">{field.location}</p>
                </td>
                <td className="px-5 py-4">{field.cropType}</td>
                <td className="px-5 py-4">
                  <StageBadge stage={field.currentStage} />
                </td>
                <td className="px-5 py-4">
                  <StatusBadge status={field.computedStatus} />
                </td>
                <td className="px-5 py-4">
                  {field.assignedAgent ? field.assignedAgent.fullName : "Unassigned"}
                </td>
                <td className="px-5 py-4">{formatDate(field.lastActivityAt)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
