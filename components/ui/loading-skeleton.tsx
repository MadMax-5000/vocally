import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

export function SkeletonBlock({ className }: { className?: string }) {
  return (
    <div
      className={[
        "animate-pulse rounded-md bg-hairline",
        className ?? "",
      ].join(" ")}
    />
  );
}

export function SkeletonAvatar({ className }: { className?: string }) {
  return (
    <div
      className={[
        "animate-pulse rounded-full bg-hairline",
        className ?? "h-8 w-8",
      ].join(" ")}
    />
  );
}

export function SkeletonStackedCard({ className }: { className?: string }) {
  return (
    <div
      className={[
        "flex flex-col rounded-xl border border-hairline bg-surface-card p-4",
        className ?? "",
      ].join(" ")}
    >
      <div className="flex items-start gap-3">
        <SkeletonAvatar className="h-9 w-9 shrink-0" />
        <div className="min-w-0 flex-1 space-y-2 pt-1">
          <SkeletonBlock className="h-4 w-2/3" />
          <SkeletonBlock className="h-3 w-1/2" />
        </div>
        <SkeletonBlock className="h-7 w-7 shrink-0 rounded-md" />
      </div>
      <div className="mt-3 flex items-center justify-between border-t border-hairline-soft pt-3">
        <div className="flex items-center gap-1.5">
          <SkeletonAvatar className="h-7 w-7" />
          <SkeletonAvatar className="h-7 w-7" />
        </div>
        <div className="flex items-center gap-1.5">
          <SkeletonAvatar className="h-7 w-7" />
          <SkeletonAvatar className="h-7 w-7" />
        </div>
      </div>
    </div>
  );
}

export function SkeletonTable({
  rows,
  columns,
  cellClassName,
  headClassName,
}: {
  rows: number;
  columns: string[];
  cellClassName?: string;
  headClassName?: string;
}) {
  return (
    <Table>
      <TableHeader>
        <TableRow className="hover:bg-transparent">
          {columns.map((column, i) => (
            <TableHead key={i} className={headClassName}>
              <SkeletonBlock className={["h-3", column].join(" ")} />
            </TableHead>
          ))}
        </TableRow>
      </TableHeader>
      <TableBody>
        {Array.from({ length: rows }).map((_, row) => (
          <TableRow key={row} className="hover:bg-transparent">
            {columns.map((column, cell) => (
              <TableCell key={cell} className={cellClassName ?? "h-9 py-2"}>
                <SkeletonBlock className={["h-3", column].join(" ")} />
              </TableCell>
            ))}
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
