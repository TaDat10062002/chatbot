import { Skeleton } from "@/src/components/ui/skeleton";

const shimmer = "bg-linear-to-r from-neutral-200 from-35% via-neutral-50 via-50% to-neutral-200 to-65% bg-[length:220%_100%] animate-[shimmer_1.4s_linear_infinite] dark:from-neutral-800 dark:via-neutral-600 dark:to-neutral-800 motion-reduce:animate-none";

export default function MessageHistorySkeleton() {
  return (
    <div className="mx-auto w-full max-w-4xl space-y-8 px-4 py-8 sm:space-y-10 sm:px-6 sm:py-10 lg:px-8" role="status" aria-label="Đang tải tin nhắn">
      <span className="sr-only">Đang tải tin nhắn...</span>
      <div aria-hidden="true" className="flex justify-end">
        <Skeleton className={`${shimmer} h-12 w-3/5 max-w-sm rounded-xl`} />
      </div>
      <div aria-hidden="true" className="flex items-start gap-3">
        <Skeleton className={`${shimmer} size-8 shrink-0 rounded-lg`} />
        <div className="w-4/5 max-w-md space-y-2">
          <Skeleton className={`${shimmer} h-4 w-full`} />
          <Skeleton className={`${shimmer} h-4 w-4/5`} />
          <Skeleton className={`${shimmer} h-4 w-1/2`} />
        </div>
      </div>
      <div aria-hidden="true" className="flex justify-end">
        <Skeleton className={`${shimmer} h-16 w-2/3 max-w-md rounded-xl`} />
      </div>
      <div aria-hidden="true" className="flex items-start gap-3">
        <Skeleton className={`${shimmer} size-8 shrink-0 rounded-lg`} />
        <div className="w-3/4 max-w-sm space-y-2">
          <Skeleton className={`${shimmer} h-4 w-full`} />
          <Skeleton className={`${shimmer} h-4 w-2/3`} />
        </div>
      </div>
    </div>
  );
}
