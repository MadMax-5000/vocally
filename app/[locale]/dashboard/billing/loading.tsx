import { SkeletonBlock } from "@/components/ui/loading-skeleton";

export default function BillingLoading() {
  return (
    <div className="mx-auto max-w-3xl space-y-8">
      <header>
        <SkeletonBlock className="h-3 w-24" />
        <SkeletonBlock className="mt-2 h-7 w-48" />
        <SkeletonBlock className="mt-3 h-4 w-full" />
        <SkeletonBlock className="mt-1 h-4 w-2/3" />
      </header>

      <section className="rounded-xl border border-hairline bg-surface-card p-6 shadow-sm">
        <SkeletonBlock className="h-6 w-40" />
        <div className="mt-4 space-y-4">
          {Array.from({ length: 3 }).map((_, i) => (
            <div
              key={i}
              className="flex flex-col gap-3 border-b border-hairline-soft pb-4 last:border-b-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="space-y-1.5">
                <SkeletonBlock className="h-4 w-28" />
                <SkeletonBlock className="h-3 w-64 max-w-full" />
              </div>
              <SkeletonBlock className="h-8 w-28 shrink-0 rounded-md" />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
