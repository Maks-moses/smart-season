"use client";

import { useDeferredValue, useState } from "react";
import { AuthGuard } from "@/components/auth/auth-guard";
import { CreateFieldForm } from "@/components/fields/create-field-form";
import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { FieldTable } from "@/components/ui/field-table";
import { Input } from "@/components/ui/input";
import { PageStatus } from "@/components/ui/page-status";
import { useAuth } from "@/lib/hooks/useAuth";
import { useFields } from "@/lib/hooks/useFields";
import type { FieldStatus } from "@/lib/types/api";

const statusFilters: Array<{ label: string; value?: FieldStatus }> = [
  { label: "All" },
  { label: "Active", value: "ACTIVE" },
  { label: "At Risk", value: "AT_RISK" },
  { label: "Completed", value: "COMPLETED" }
];

export function FieldsPageClient() {
  const { data: user } = useAuth();
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState<FieldStatus | undefined>();
  const deferredSearch = useDeferredValue(search);
  const { data: fields = [], isLoading } = useFields({
    search: deferredSearch || undefined,
    status
  });

  return (
    <AuthGuard title="Fields">
      <div className="space-y-8">
        {user?.role === "ADMIN" ? <CreateFieldForm /> : null}

        <section className="space-y-4">
          <Card className="flex flex-col gap-4 p-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="space-y-2">
              <CardTitle className="text-xl text-ink">Field Registry</CardTitle>
              <CardDescription>
                Search by name, crop type, or location. Status stays computed on the backend.
              </CardDescription>
            </div>
            <div className="w-full max-w-md">
              <Input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search fields..."
                aria-label="Search fields"
              />
            </div>
          </Card>

          <div className="flex flex-wrap gap-3">
            {statusFilters.map((filter) => (
              <Button
                key={filter.label}
                onClick={() => setStatus(filter.value)}
                variant={status === filter.value ? "primary" : "subtle"}
                shape="pill"
                size="sm"
              >
                {filter.label}
              </Button>
            ))}
          </div>

          {isLoading ? (
            <PageStatus>Loading fields...</PageStatus>
          ) : fields.length === 0 ? (
            <EmptyState description="No fields match the current filters." />
          ) : (
            <FieldTable fields={fields} />
          )}
        </section>
      </div>
    </AuthGuard>
  );
}
