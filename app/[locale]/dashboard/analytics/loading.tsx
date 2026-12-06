import { SkeletonBlock } from "@/components/ui/loading-skeleton";

function SkeletonChartStatCard() {
  return (
    <div className="overflow-hidden rounded-xl border border-hairline bg-surface-card">
      <div className="flex items-start justify-between px-4 pb-1 pt-4">
        <SkeletonBlock className="h-3 w-32" />
        <SkeletonBlock className="h-7 w-7 rounded-md" />
      </div>
      <div className="px-4 pb-3">
        <SkeletonBlock className="h-6 w-20" />
      </div>
      <SkeletonBlock className="mx-1 mb-1 h-[170px] rounded-md" />
    </div>
  );
}

export default function AnalyticsLoading() {
  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-3 px-6">
      <div className="flex items-center justify-between">
        <SkeletonBlock className="h-6 w-40" />
        <SkeletonBlock className="h-7 w-32 rounded-full" />
      </div>

      <div className="overflow-hidden rounded-xl border border-hairline bg-surface-card">
        <div className="flex flex-wrap border-b border-hairline">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="flex flex-1 flex-col gap-1 border-r border-hairline px-4 py-3 last:border-r-0"
            >
              <SkeletonBlock className="h-3 w-16" />
              <SkeletonBlock className="h-5 w-20" />
            </div>
          ))}
        </div>

        <div className="px-3 pt-3">
          <SkeletonBlock className="h-[260px] w-full rounded-md" />
        </div>

        <div className="mt-3 flex items-center justify-between border-t border-hairline px-4 py-2.5">
          <SkeletonBlock className="h-6 w-24 rounded-md" />
          <div className="flex items-center gap-1.5">
            <SkeletonBlock className="h-7 w-7 rounded-md" />
            <SkeletonBlock className="h-7 w-40 rounded-md" />
          </div>
        </div>
      </div>

      {Array.from({ length: 2 }).map((_, row) => (
        <div key={row} className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <SkeletonChartStatCard />
          <SkeletonChartStatCard />
        </div>
      ))}
    </div>
  );
}
