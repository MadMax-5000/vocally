import { SkeletonBlock, SkeletonTable } from "@/components/ui/loading-skeleton";

export default function ReservationsLoading() {
  return (
    <div className="flex h-full flex-col">
      <div className="border-b border-hairline bg-surface-card px-6 py-5">
        <SkeletonBlock className="h-7 w-48" />
        <SkeletonBlock className="mt-2 h-4 w-96 max-w-full" />
        <div className="mt-4 flex flex-wrap items-center gap-2">
          {Array.from({ length: 6 }).map((_, i) => (
            <SkeletonBlock key={i} className="h-8 w-20 rounded-md" />
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-hidden px-6 py-4">
        <div className="overflow-hidden rounded-xl border border-hairline bg-surface-card">
          <SkeletonTable
            rows={8}
            columns={["w-32", "w-40", "w-24", "w-24", "w-24", "w-16"]}
          />
        </div>
      </div>
    </div>
  );
}
