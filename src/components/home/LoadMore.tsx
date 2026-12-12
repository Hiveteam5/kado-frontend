interface LoadMoreProps {
  shown: number;
  total: number;
  onLoadMore: () => void;
}

export function LoadMore({ shown, total, onLoadMore }: LoadMoreProps) {
  if (total === 0) return null;

  const percent = Math.round((shown / total) * 100);
  const hasMore = shown < total;

  return (
    <div className="flex flex-col items-center gap-3 pt-2">
      <p className="text-sm text-soft">
        عرض {shown} من {total}
      </p>

      <div
        role="progressbar"
        aria-label="عدد الهدايا المعروضة"
        aria-valuemin={0}
        aria-valuemax={total}
        aria-valuenow={shown}
        className="h-1.5 w-48 overflow-hidden rounded-full bg-blush"
      >
        <div
          className="h-full rounded-full bg-ribbon"
          style={{ width: `${percent}%` }}
        />
      </div>

      {hasMore && (
        <button
          type="button"
          onClick={onLoadMore}
          className="h-12 rounded-full border-2 border-ribbon px-8 font-bold text-ribbon"
        >
          حمّل هدايا أكثر
        </button>
      )}
    </div>
  );
}