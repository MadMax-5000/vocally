import { SkeletonBlock, SkeletonStackedCard } from "@/components/ui/loading-skeleton";

export default function TemplatesLoading() {
  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 py-2">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <SkeletonBlock className="h-8 w-8 rounded-full" />
          <div className="space-y-2">
            <SkeletonBlock className="h-6 w-32" />
            <SkeletonBlock className="h-3 w-64 max-w-full" />
          </div>
        </div>
        <SkeletonBlock className="h-8 w-36" />
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {Array.from({ length: 9 }).map((_, i) => (
          <SkeletonStackedCard key={i} />
        ))}
      </div>
    </div>
  );
}
