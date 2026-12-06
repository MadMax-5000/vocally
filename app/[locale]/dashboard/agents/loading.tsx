import { SkeletonBlock, SkeletonStackedCard } from "@/components/ui/loading-skeleton";

export default function AgentsLoading() {
  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-3 px-6">
      <div className="flex items-center justify-between gap-3">
        <SkeletonBlock className="h-6 w-32" />
        <div className="flex items-center gap-2">
          <SkeletonBlock className="h-8 w-32" />
          <SkeletonBlock className="h-8 w-28" />
        </div>
      </div>

      <SkeletonBlock className="h-9 w-full rounded-lg" />

      <div className="flex items-center gap-1.5">
        <SkeletonBlock className="h-6 w-16 rounded-md" />
        <SkeletonBlock className="h-6 w-16 rounded-md" />
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <SkeletonStackedCard key={i} />
        ))}
      </div>
    </div>
  );
}
