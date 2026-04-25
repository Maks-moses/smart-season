"use client";

import { useRouter } from "next/navigation";
import { startTransition, useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { FormField } from "@/components/ui/form-field";
import { Input } from "@/components/ui/input";
import { getErrorMessage } from "@/lib/api/get-error-message";
import { useDeleteField } from "@/lib/hooks/useFields";
import { useUpdateField } from "@/lib/hooks/useField";
import type { Field } from "@/lib/types/api";
import { Trash2 } from "lucide-react";
import { toast } from "sonner";

export function FieldEditorForm({ field }: { field: Field }) {
  const router = useRouter();
  const updateFieldMutation = useUpdateField(field.id);
  const deleteFieldMutation = useDeleteField();
  const [form, setForm] = useState({
    name: field.name,
    location: field.location,
    cropType: field.cropType,
    plantedAt: field.plantedAt.slice(0, 10),
    expectedHarvestDate: field.expectedHarvestDate.slice(0, 10)
  });

  useEffect(() => {
    setForm({
      name: field.name,
      location: field.location,
      cropType: field.cropType,
      plantedAt: field.plantedAt.slice(0, 10),
      expectedHarvestDate: field.expectedHarvestDate.slice(0, 10)
    });
  }, [field]);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    try {
      await updateFieldMutation.mutateAsync(form);
      toast.success("Field changes saved successfully.");
    } catch (mutationError) {
      toast.error(getErrorMessage(mutationError));
    }
  }

  function handleDelete() {
    if (deleteFieldMutation.isPending) {
      return;
    }

    toast("Delete this field?", {
      description: "This permanently removes the field and its update history.",
      duration: 10000,
      action: {
        label: "Delete",
        onClick: () => {
          void confirmDelete();
        }
      },
      cancel: {
        label: "Cancel",
        onClick: () => undefined
      }
    });
  }

  async function confirmDelete() {
    try {
      await deleteFieldMutation.mutateAsync(field.id);
      toast.success("Field deleted successfully.");
      startTransition(() => {
        router.replace("/fields");
      });
    } catch (mutationError) {
      toast.error(getErrorMessage(mutationError));
    }
  }

  return (
    <Card className="p-6 sm:p-7">
      <div className="flex flex-col gap-5 md:flex-row md:items-start md:justify-between">
        <CardHeader className="gap-2">
          <CardTitle>Edit Field</CardTitle>
          <CardDescription>
            Metadata changes stay separate from lifecycle changes and field update history.
          </CardDescription>
        </CardHeader>

        <Button
          className="max-w-fit gap-2"
          type="button"
          variant="danger"
          disabled={deleteFieldMutation.isPending}
          onClick={() => void handleDelete()}
        >
          <Trash2 className="size-4" />
          {deleteFieldMutation.isPending ? "Deleting..." : "Delete"}
        </Button>
      </div>

      <form className="mt-8 grid gap-5" onSubmit={handleSubmit} noValidate>
        <FormField label="Field name" htmlFor="edit-field-name">
          <Input
            id="edit-field-name"
            value={form.name}
            onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))}
            placeholder="Field name"
            required
          />
        </FormField>

        <FormField label="Location" htmlFor="edit-field-location">
          <Input
            id="edit-field-location"
            value={form.location}
            onChange={(event) =>
              setForm((current) => ({ ...current, location: event.target.value }))
            }
            placeholder="Location"
            required
          />
        </FormField>

        <FormField label="Crop type" htmlFor="edit-field-crop-type">
          <Input
            id="edit-field-crop-type"
            value={form.cropType}
            onChange={(event) =>
              setForm((current) => ({ ...current, cropType: event.target.value }))
            }
            placeholder="Crop type"
            required
          />
        </FormField>

        <div className="grid gap-5 sm:grid-cols-2">
          <FormField label="Planted date" htmlFor="edit-field-planted-at">
            <Input
              id="edit-field-planted-at"
              type="date"
              value={form.plantedAt}
              onChange={(event) =>
                setForm((current) => ({ ...current, plantedAt: event.target.value }))
              }
              required
            />
          </FormField>

          <FormField label="Expected harvest date" htmlFor="edit-field-expected-harvest-date">
            <Input
              id="edit-field-expected-harvest-date"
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

        <div>
          <Button type="submit" disabled={updateFieldMutation.isPending}>
            {updateFieldMutation.isPending ? "Saving..." : "Save changes"}
          </Button>
        </div>
      </form>
    </Card>
  );
}
