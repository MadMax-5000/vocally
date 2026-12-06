import { SkeletonBlock, SkeletonTable } from "@/components/ui/loading-skeleton";

export default function LeadsLoading() {
  return (
    <div className="flex h-full flex-col">
      <div className="border-b border-hairline bg-surface-card px-6 py-5">
        <SkeletonBlock className="h-7 w-40" />
        <SkeletonBlock className="mt-2 h-4 w-96 max-w-full" />
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <SkeletonBlock className="h-8 w-24 rounded-md" />
          <SkeletonBlock className="h-8 w-24 rounded-md" />
        </div>
      </div>

      <div className="flex-1 overflow-hidden px-6 py-4">
        <SkeletonBlock className="mb-3 h-3 w-24" />
        <div className="overflow-hidden rounded-xl border border-hairline bg-surface-card">
          <SkeletonTable
            rows={8}
            columns={["w-40", "w-28", "w-20", "w-16", "w-24"]}
          />
        </div>
      </div>
    </div>
  );
}
