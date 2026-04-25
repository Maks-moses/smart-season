"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { FormField } from "@/components/ui/form-field";
import { Select } from "@/components/ui/select";
import { getErrorMessage } from "@/lib/api/get-error-message";
import { useAssignField } from "@/lib/hooks/useField";
import { useAgents } from "@/lib/hooks/useAgents";
import type { Field } from "@/lib/types/api";
import { toast } from "sonner";

export function AssignFieldForm({ field }: { field: Field }) {
  const { data: agents = [] } = useAgents(true);
  const assignFieldMutation = useAssignField(field.id);
  const [assignedAgentId, setAssignedAgentId] = useState(field.assignedAgent?.id ?? "");

  useEffect(() => {
    setAssignedAgentId(field.assignedAgent?.id ?? "");
  }, [field.assignedAgent?.id]);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!assignedAgentId) {
      toast.error("Select an agent before saving the assignment.");
      return;
    }

    try {
      await assignFieldMutation.mutateAsync({ assignedAgentId });
      toast.success("Assignment updated successfully.");
    } catch (mutationError) {
      toast.error(getErrorMessage(mutationError));
    }
  }

  return (
    <Card className="p-6 sm:p-7">
      <CardHeader>
        <CardTitle>Assignment</CardTitle>
        <CardDescription>
          One field has one current assignee in this version of the system.
        </CardDescription>
      </CardHeader>

      <form className="mt-8 space-y-5" onSubmit={handleSubmit} noValidate>
        <FormField
          label="Assigned field agent"
          htmlFor="assign-field-agent"
          hint="Assignments control which fields appear on the agent dashboard."
        >
          <Select
            id="assign-field-agent"
            value={assignedAgentId}
            onChange={(event) => setAssignedAgentId(event.target.value)}
          >
            <option value="">Select a field agent</option>
            {agents.map((agent) => (
              <option key={agent.id} value={agent.id}>
                {agent.fullName}
              </option>
            ))}
          </Select>
        </FormField>

        <Button type="submit" disabled={assignFieldMutation.isPending}>
          {assignFieldMutation.isPending ? "Saving..." : "Save assignment"}
        </Button>
      </form>
    </Card>
  );
}
