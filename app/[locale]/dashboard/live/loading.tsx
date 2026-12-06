import { SkeletonBlock, SkeletonTable } from "@/components/ui/loading-skeleton";

const TABLE_COLUMNS = ["w-4", "w-16", "w-20", "w-20", "w-16", "w-16", "w-16", "w-12"];

export default function LiveLoading() {
  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-3 px-6">
      <div className="flex items-center justify-between">
        <SkeletonBlock className="h-6 w-32" />
        <SkeletonBlock className="h-7 w-36 rounded-full" />
      </div>

      <div className="space-y-4">
        {Array.from({ length: 2 }).map((_, i) => (
          <div key={i} className="overflow-hidden rounded-xl border border-hairline bg-surface-card">
            <div className="flex items-center gap-2 border-b border-hairline px-4 py-2.5">
              <SkeletonBlock className="h-5 w-20 rounded-full" />
              <SkeletonBlock className="h-3 w-4" />
            </div>
            <SkeletonTable rows={4} columns={TABLE_COLUMNS} />
          </div>
        ))}
      </div>
    </div>
  );
}
