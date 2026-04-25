"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { FormField } from "@/components/ui/form-field";
import { Input } from "@/components/ui/input";
import { getErrorMessage } from "@/lib/api/get-error-message";
import { useCreateField } from "@/lib/hooks/useFields";
import { toast } from "sonner";

const initialState = {
  name: "",
  location: "",
  cropType: "",
  plantedAt: "",
  expectedHarvestDate: ""
};

export function CreateFieldForm() {
  const createFieldMutation = useCreateField();
  const [form, setForm] = useState(initialState);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    try {
      await createFieldMutation.mutateAsync(form);
      setForm(initialState);
      toast.success("Field created successfully.");
    } catch (mutationError) {
      toast.error(getErrorMessage(mutationError));
    }
  }

  return (
    <Card className="p-6 sm:p-7">
      <CardHeader>
        <CardTitle>Create Field</CardTitle>
        <CardDescription>
          New fields start at the planted stage. Status is computed from dates and recent
          activity.
        </CardDescription>
      </CardHeader>

      <form className="mt-8 grid gap-5 md:grid-cols-2" onSubmit={handleSubmit} noValidate>
        <FormField label="Field name" htmlFor="create-field-name">
          <Input
            id="create-field-name"
            placeholder="North Plot"
            value={form.name}
            onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))}
            required
          />
        </FormField>

        <FormField label="Location" htmlFor="create-field-location">
          <Input
            id="create-field-location"
            placeholder="Sector A, Block 4"
            value={form.location}
            onChange={(event) =>
              setForm((current) => ({ ...current, location: event.target.value }))
            }
            required
          />
        </FormField>

        <FormField
          label="Crop type"
          htmlFor="create-field-crop-type"
          hint="Keep crop names simple so list filters remain readable."
        >
          <Input
            id="create-field-crop-type"
            placeholder="Maize"
            value={form.cropType}
            onChange={(event) =>
              setForm((current) => ({ ...current, cropType: event.target.value }))
            }
            required
          />
        </FormField>

        <div className="grid gap-5 sm:grid-cols-2 md:col-span-2">
          <FormField label="Planted date" htmlFor="create-field-planted-at">
            <Input
              id="create-field-planted-at"
              type="date"
              value={form.plantedAt}
              onChange={(event) =>
                setForm((current) => ({ ...current, plantedAt: event.target.value }))
              }
              required
            />
          </FormField>

          <FormField
            label="Expected harvest date"
            htmlFor="create-field-expected-harvest-date"
            hint="Used with recent activity to compute field status."
          >
            <Input
              id="create-field-expected-harvest-date"
              type="date"
              value={form.expectedHarvestDate}
              onChange={(event) =>
                setForm((current) => ({
                  ...current,
                  expectedHarvestDate: event.target.value
                }))
              }
              required
            />
          </FormField>
        </div>

        <div className="md:col-span-2">
          <Button type="submit" disabled={createFieldMutation.isPending}>
            {createFieldMutation.isPending ? "Saving..." : "Create field"}
          </Button>
        </div>
      </form>
    </Card>
  );
}
