"use client";

import { LoaderCircle, Plus, Save, Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";

import { confirmDestructiveAction, notifyError, notifySuccess, notifyWarning } from "@/lib/alerts";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  addProjectTechnologyAction,
  removeProjectTechnologyAction,
  updateProjectTechnologyOrderAction,
} from "@/features/admin/projects/project-actions";

type TechnologyOption = {
  id: string;
  name: string;
};

type ProjectTechnologyLink = {
  projectId: string;
  technologyId: string;
  displayOrder: number;
  name: string;
  slug: string;
};

type ProjectTechnologyManagerProps = {
  projectId: string;
  technologies: TechnologyOption[];
  links: ProjectTechnologyLink[];
};

export function ProjectTechnologyManager({
  projectId,
  technologies,
  links,
}: ProjectTechnologyManagerProps) {
  const router = useRouter();

  const [isPending, startTransition] = useTransition();

  const [selectedTechnologyId, setSelectedTechnologyId] = useState("");

  const assignedIds = new Set(links.map((link) => link.technologyId));

  const available = technologies.filter((technology) => !assignedIds.has(technology.id));

  function addTechnology() {
    if (!selectedTechnologyId) {
      notifyWarning(
        "No technology selected",
        "Select a technology before adding it to the project.",
      );

      return;
    }

    startTransition(async () => {
      const result = await addProjectTechnologyAction(projectId, selectedTechnologyId);

      if (!result.ok) {
        notifyError("Failed to add technology", result.message);

        return;
      }

      setSelectedTechnologyId("");
      notifySuccess("Technology added successfully", result.message);

      router.refresh();
    });
  }

  return (
    <div className="space-y-6">
      <div className="grid gap-3 md:grid-cols-[1fr_auto] md:items-end">
        <div className="space-y-2">
          <Label htmlFor="technologyToAdd">Add Technology</Label>

          <select
            id="technologyToAdd"
            value={selectedTechnologyId}
            onChange={(event) => setSelectedTechnologyId(event.target.value)}
            disabled={isPending || available.length === 0}
            className="flex h-10 w-full rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground shadow-sm outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-50"
          >
            <option value="">
              {available.length > 0
                ? "Select a technology"
                : "All technologies have already been added"}
            </option>

            {available.map((technology) => (
              <option key={technology.id} value={technology.id}>
                {technology.name}
              </option>
            ))}
          </select>
        </div>

        <Button
          type="button"
          disabled={isPending || !selectedTechnologyId}
          onClick={addTechnology}
          title="Add the selected technology to this project."
        >
          {isPending ? (
            <LoaderCircle className="size-4 animate-spin" aria-hidden="true" />
          ) : (
            <Plus className="size-4" aria-hidden="true" />
          )}
          Add
        </Button>
      </div>

      {links.length === 0 ? (
        <div className="rounded-xl border border-dashed border-border p-6 text-center">
          <p className="text-sm font-medium">No technologies have been added yet</p>

          <p className="mt-1 text-xs text-muted-foreground">
            Add technologies to describe the tools used in this project.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {links.map((link) => (
            <TechnologyRelationshipRow key={link.technologyId} projectId={projectId} link={link} />
          ))}
        </div>
      )}
    </div>
  );
}

type TechnologyRelationshipRowProps = {
  projectId: string;
  link: ProjectTechnologyLink;
};

function TechnologyRelationshipRow({ projectId, link }: TechnologyRelationshipRowProps) {
  const router = useRouter();

  const [isPending, startTransition] = useTransition();

  const [displayOrder, setDisplayOrder] = useState(link.displayOrder);

  function saveOrder() {
    startTransition(async () => {
      const result = await updateProjectTechnologyOrderAction(
        projectId,
        link.technologyId,
        displayOrder,
      );
      if (result.ok) {
        notifySuccess("Technology order saved successfully", result.message);
        router.refresh();
      } else {
        notifyError("Failed to save technology order", result.message);
      }
    });
  }

  async function removeTechnology() {
    const confirmed = await confirmDestructiveAction({
      title: "Remove this technology from the project?",
      text: `Technology ${link.name} will be removed from this project. Its record will remain.`,
      confirmText: "Yes, Remove",
    });

    if (!confirmed) return;

    startTransition(async () => {
      const result = await removeProjectTechnologyAction(projectId, link.technologyId);

      if (result.ok) {
        notifySuccess("Technology removed successfully", result.message);
        router.refresh();
      } else {
        notifyError("Failed to remove technology", result.message);
      }
    });
  }

  return (
    <div className="flex flex-col gap-4 rounded-xl border border-border p-4 sm:flex-row sm:items-end sm:justify-between">
      <div className="min-w-0">
        <p className="font-medium">{link.name}</p>

        <p className="mt-1 text-xs break-all text-muted-foreground">{link.slug}</p>
      </div>

      <div className="flex flex-wrap items-end gap-2">
        <div className="space-y-1">
          <Label htmlFor={`technology-order-${link.technologyId}`} className="text-xs">
            Order
          </Label>

          <Input
            id={`technology-order-${link.technologyId}`}
            type="number"
            min={0}
            value={displayOrder}
            onChange={(event) => setDisplayOrder(Number(event.target.value))}
            className="w-24"
          />
        </div>

        <Button
          type="button"
          size="sm"
          variant="outline"
          disabled={isPending}
          onClick={saveOrder}
          title="Save the technology display order for this project."
        >
          {isPending ? (
            <LoaderCircle className="size-4 animate-spin" aria-hidden="true" />
          ) : (
            <Save className="size-4" aria-hidden="true" />
          )}
          Save
        </Button>

        <Button
          type="button"
          size="sm"
          variant="destructive"
          disabled={isPending}
          onClick={removeTechnology}
          title="Remove this technology from the project without deleting its record."
        >
          <Trash2 className="size-4" aria-hidden="true" />
          Remove
        </Button>
      </div>
    </div>
  );
}
