import { SkeletonBlock, SkeletonTable } from "@/components/ui/loading-skeleton";

export default function InboxLoading() {
  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-3 px-6">
      <SkeletonBlock className="h-6 w-56" />

      <SkeletonBlock className="h-9 w-full rounded-lg" />

      <div className="flex items-center gap-1.5 overflow-hidden">
        {Array.from({ length: 10 }).map((_, i) => (
          <SkeletonBlock key={i} className="h-6 w-20 shrink-0 rounded-md" />
        ))}
        <SkeletonBlock className="ml-auto h-6 w-7 shrink-0 rounded-md" />
      </div>

      <SkeletonBlock className="h-3 w-32" />

      <SkeletonTable
        rows={10}
        cellClassName="h-9 py-1.5"
        columns={["w-20", "w-full max-w-[360px]", "w-24", "w-10", "w-8", "w-16"]}
      />
    </div>
  );
}
