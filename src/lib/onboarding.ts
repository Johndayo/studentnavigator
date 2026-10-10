export type Stage = "admitted" | "registering" | "in_class";

export const STAGES: { id: Stage; label: string; sub: string; startsAt: string | null }[] = [
  { id: "admitted", label: "Just got admitted", sub: "Start from accepting admission", startsAt: null },
  { id: "registering", label: "Registering now", sub: "Done with clearance, on course registration", startsAt: "course-registration" },
  { id: "in_class", label: "Already in class", sub: "Returning or transfer student", startsAt: "begin-classes" },
];

/** Index of the first task that matters for this stage (0 if not found). */
export function stageStartIndex(stage: Stage | string | null | undefined, processIds: string[]): number {
  const start = STAGES.find((s) => s.id === stage)?.startsAt;
  if (!start) return 0;
  const i = processIds.indexOf(start);
  return i < 0 ? 0 : i;
}

/** Placeholder used when a school has no faculties/departments listed. */
export const GENERAL = "general";
