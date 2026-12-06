import { SkeletonBlock, SkeletonTable } from "@/components/ui/loading-skeleton";

export default function KnowledgeLoading() {
  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-2 py-4">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex items-center gap-2">
          <SkeletonBlock className="h-6 w-40" />
          <SkeletonBlock className="h-4 w-4 rounded-sm" />
        </div>
        <SkeletonBlock className="h-7 w-44 rounded-pill" />
      </div>

      <div className="grid max-w-xl grid-cols-2 gap-2 sm:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div
            key={i}
            className="flex h-[76px] flex-col justify-between rounded-xl border border-hairline bg-surface-card px-4 py-3"
          >
            <SkeletonBlock className="h-5 w-5 rounded-sm" />
            <SkeletonBlock className="h-3 w-20" />
          </div>
        ))}
      </div>

      <SkeletonBlock className="h-10 w-full rounded-md" />

      <div className="flex flex-wrap items-center gap-2">
        <SkeletonBlock className="h-8 w-20 rounded-md" />
        <SkeletonBlock className="h-8 w-24 rounded-md" />
      </div>

      <SkeletonTable
        rows={8}
        columns={["w-4", "w-40", "w-24", "w-20", "w-6"]}
      />
    </div>
  );
}
