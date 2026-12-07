import { PhasesLoader } from "@/components/ui/PhasesLoader";

export default function Loading() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-2 pt-24">
      <PhasesLoader label="Loading page" />
      <span aria-hidden="true">Loading page</span>
    </div>
  );
}
