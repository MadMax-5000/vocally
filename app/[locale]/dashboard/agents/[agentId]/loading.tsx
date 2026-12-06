import { SkeletonAvatar, SkeletonBlock } from "@/components/ui/loading-skeleton";

export default function AgentDetailLoading() {
  return (
    <div className="flex flex-col gap-0 py-0">
      <div className="-mx-4 bg-surface-card px-4">
        <div className="flex h-12 items-center justify-between gap-3">
          <div className="flex min-w-0 flex-1 items-center gap-1.5">
            <SkeletonBlock className="h-8 w-8 rounded-md" />
            <SkeletonBlock className="h-8 w-8 rounded-md" />
            <SkeletonBlock className="h-4 w-40 max-w-full" />
          </div>
          <div className="flex items-center gap-1.5">
            <SkeletonBlock className="h-7 w-44 rounded-md" />
            <SkeletonBlock className="h-7 w-20 rounded-md" />
            <SkeletonBlock className="h-7 w-7 rounded-md" />
          </div>
        </div>
      </div>

      <div className="-mx-4 -mt-1 border-b border-hairline bg-surface-card px-4">
        <div className="flex gap-1 overflow-hidden py-[2px] pb-2">
          {Array.from({ length: 8 }).map((_, i) => (
            <SkeletonBlock key={i} className="h-6 w-16 shrink-0 rounded-lg" />
          ))}
        </div>
      </div>

      <div className="pt-6">
        <div className="flex justify-center px-4 py-4">
          <div className="flex h-[min(660px,72vh)] w-full max-w-[380px] flex-col overflow-hidden rounded-2xl border border-hairline bg-surface-card">
            <div className="flex items-center gap-2 border-b border-hairline px-3 py-3">
              <SkeletonAvatar className="h-8 w-8 shrink-0" />
              <div className="space-y-1.5">
                <SkeletonBlock className="h-3 w-24" />
                <SkeletonBlock className="h-2.5 w-16" />
              </div>
            </div>
            <div className="flex-1 space-y-3 p-3">
              <SkeletonBlock className="h-10 w-3/4 rounded-xl" />
              <SkeletonBlock className="ml-auto h-10 w-2/3 rounded-xl" />
              <SkeletonBlock className="h-10 w-1/2 rounded-xl" />
            </div>
            <div className="border-t border-hairline p-3">
              <SkeletonBlock className="h-10 w-full rounded-pill" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
