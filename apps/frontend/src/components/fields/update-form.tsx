"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { FormField } from "@/components/ui/form-field";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { getErrorMessage } from "@/lib/api/get-error-message";
import { useCreateFieldUpdate } from "@/lib/hooks/useFieldUpdates";
import type { FieldStage } from "@/lib/types/api";
import { toast } from "sonner";

const stageOptions: FieldStage[] = ["PLANTED", "GROWING", "READY", "HARVESTED"];

export function UpdateForm({
  fieldId,
  currentStage
}: {
  fieldId: string;
  currentStage: FieldStage;
}) {
  const createFieldUpdateMutation = useCreateFieldUpdate(fieldId);
  const [note, setNote] = useState("");
  const [stage, setStage] = useState<FieldStage | "">("");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    try {
      await createFieldUpdateMutation.mutateAsync({
        note,
        stage: stage || undefined
      });
      setNote("");
      setStage("");
      toast.success("Field update saved successfully.");
    } catch (mutationError) {
      toast.error(getErrorMessage(mutationError));
    }
  }

  return (
    <Card className="p-6 sm:p-7">
      <CardHeader>
        <CardTitle>Add Field Update</CardTitle>
        <CardDescription>
          Notes are required. Stage changes are optional, but they cannot move backward.
        </CardDescription>
      </CardHeader>

      <form className="mt-8 space-y-5" onSubmit={handleSubmit} noValidate>
        <FormField
          label="Field notes"
          htmlFor="field-update-note"
          hint="Capture a short operational update so recent activity stays visible on the dashboard."
        >
          <Textarea
            id="field-update-note"
            value={note}
            onChange={(event) => setNote(event.target.value)}
            rows={5}
            placeholder="Share what changed in the field..."
            className="resize-none"
            required
          />
        </FormField>

        <FormField
          label="Stage change"
          htmlFor="field-update-stage"
          hint={`Current stage: ${currentStage}`}
        >
          <Select
            id="field-update-stage"
            value={stage}
            onChange={(event) => setStage(event.target.value as FieldStage | "")}
          >
            <option value="">Keep current stage ({currentStage})</option>
            {stageOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </Select>
        </FormField>

        <Button type="submit" disabled={createFieldUpdateMutation.isPending}>
          {createFieldUpdateMutation.isPending ? "Saving..." : "Save update"}
        </Button>
      </form>
    </Card>
  );
}
