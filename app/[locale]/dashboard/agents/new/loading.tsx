import { SkeletonBlock } from "@/components/ui/loading-skeleton";

export default function NewAgentLoading() {
  return (
    <div className="relative flex min-h-dvh flex-col bg-surface-card">
      <div className="absolute inset-x-0 top-0 z-10 flex items-center justify-between px-3 py-3 sm:px-5">
        <SkeletonBlock className="h-7 w-7 rounded-md" />
        <SkeletonBlock className="h-7 w-7 rounded-md" />
      </div>

      <div className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-6 px-5 pb-20 pt-10 sm:pb-24">
        <div className="flex flex-col gap-6">
          <div className="space-y-2">
            <SkeletonBlock className="h-6 w-64 max-w-full" />
            <SkeletonBlock className="h-3 w-full max-w-xl" />
            <SkeletonBlock className="h-3 w-2/3 max-w-xl" />
          </div>

          <div className="flex flex-row gap-4">
            {Array.from({ length: 2 }).map((_, i) => (
              <div
                key={i}
                className="flex min-w-0 flex-1 flex-col gap-4 rounded-xl border border-hairline bg-surface-card p-6"
              >
                <SkeletonBlock className="h-10 w-10 rounded-[10px]" />
                <div className="space-y-2">
                  <SkeletonBlock className="h-4 w-32" />
                  <SkeletonBlock className="h-3 w-full" />
                  <SkeletonBlock className="h-3 w-2/3" />
                </div>
                <SkeletonBlock className="mt-1 aspect-[6/3] w-full rounded-lg" />
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="fixed bottom-5 left-0 right-0 z-10 flex justify-center gap-1.5 px-4 sm:bottom-7">
        <SkeletonBlock className="h-1 w-3 rounded-pill" />
        {Array.from({ length: 5 }).map((_, i) => (
          <SkeletonBlock key={i} className="h-1 w-1 rounded-pill" />
        ))}
      </div>
    </div>
  );
}
