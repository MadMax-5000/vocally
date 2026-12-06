import { SkeletonBlock } from "@/components/ui/loading-skeleton";

export default function DeployLoading() {
  return (
    <div className="-mx-4 -my-3 flex h-[calc(100dvh-3rem)] min-h-0 overflow-hidden bg-surface-card">
      <div className="grid min-h-0 flex-1 lg:grid-cols-[minmax(0,520px)_minmax(0,1fr)]">
        <div className="flex min-h-0 flex-col overflow-hidden border-r border-hairline bg-surface-card">
          <div className="shrink-0 border-b border-hairline px-4 pt-3">
            <SkeletonBlock className="mb-3 h-4 w-28" />
            <div className="flex items-start justify-between gap-4 pb-3">
              <div className="space-y-1.5">
                <SkeletonBlock className="h-6 w-32" />
                <SkeletonBlock className="h-3 w-44" />
              </div>
              <SkeletonBlock className="h-5 w-9 shrink-0 rounded-full" />
            </div>
            <div className="flex gap-1 py-[2px] pb-2">
              <SkeletonBlock className="h-5 w-16 rounded-lg" />
              <SkeletonBlock className="h-5 w-16 rounded-lg" />
            </div>
          </div>

          <div className="flex-1 space-y-4 overflow-hidden p-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="space-y-1.5">
                <SkeletonBlock className="h-3 w-24" />
                <SkeletonBlock className="h-9 w-full" />
              </div>
            ))}
          </div>
        </div>

        <div className="hidden min-h-0 flex-col p-6 lg:flex">
          <SkeletonBlock className="h-full w-full rounded-xl" />
        </div>
      </div>
    </div>
  );
}
