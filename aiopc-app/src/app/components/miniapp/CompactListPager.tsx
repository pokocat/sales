import { ChevronLeft, ChevronRight, LayoutGrid } from "lucide-react";
import type { ReactNode } from "react";

interface CompactListPagerProps {
  label: string;
  count: number;
  countText?: string;
  currentPage: number;
  totalPages: number;
  itemsPerPage: number;
  pageSizeOptions?: number[];
  onItemsPerPageChange: (value: number) => void;
  onPageChange: (page: number) => void;
  viewControl?: ReactNode;
}

export function CompactListPager({
  label,
  count,
  countText,
  currentPage,
  totalPages,
  itemsPerPage,
  pageSizeOptions = [5, 10, 20, 50],
  onItemsPerPageChange,
  onPageChange,
  viewControl,
}: CompactListPagerProps) {
  const setPage = (value: number) => {
    if (Number.isInteger(value) && value >= 1 && value <= totalPages) {
      onPageChange(value);
    }
  };

  return (
    <div className="sticky top-0 z-10 bg-[#F5F7F9] px-1 py-0.5">
      <div className="flex min-h-5 items-center justify-between gap-2">
        <span className="min-w-0 truncate text-[10px] font-semibold text-gray-600">
          {label} {countText ?? `(${count})`}
        </span>
        <div className="flex shrink-0 items-center gap-0.5">
          <select
            value={itemsPerPage}
            onChange={(event) => onItemsPerPageChange(Number(event.target.value))}
            aria-label="每页条数"
            className="h-5 rounded-[6px] border border-gray-200 bg-white px-1.5 text-[9px] font-bold text-black shadow-sm"
          >
            {pageSizeOptions.map((size) => (
              <option key={size} value={size}>{size}条</option>
            ))}
          </select>
          <span className="h-3.5 w-px bg-gray-200" aria-hidden="true" />
          <button
            type="button"
            aria-label="上一页"
            onClick={() => onPageChange(Math.max(1, currentPage - 1))}
            disabled={currentPage === 1}
            className="flex h-5 w-5 items-center justify-center rounded-[6px] border border-gray-200 bg-white text-gray-700 shadow-sm disabled:cursor-not-allowed disabled:border-gray-100 disabled:bg-gray-100 disabled:text-gray-300"
          >
            <ChevronLeft className="h-2.5 w-2.5" />
          </button>
          <div className="flex items-center gap-0.5 text-[9px] font-bold text-gray-700">
            <input
              type="number"
              min={1}
              max={totalPages}
              value={currentPage}
              aria-label="当前页"
              onChange={(event) => setPage(Number(event.target.value))}
              className="h-4 w-6 rounded-[5px] border border-black bg-white px-0.5 text-center text-[9px] font-bold text-black shadow-sm"
            />
            <span className="text-gray-400">/ {totalPages}</span>
          </div>
          <button
            type="button"
            aria-label="下一页"
            onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}
            disabled={currentPage === totalPages}
            className="flex h-5 w-5 items-center justify-center rounded-[6px] border border-gray-200 bg-white text-gray-700 shadow-sm disabled:cursor-not-allowed disabled:border-gray-100 disabled:bg-gray-100 disabled:text-gray-300"
          >
            <ChevronRight className="h-2.5 w-2.5" />
          </button>
          {viewControl ?? (
            <span className="flex h-5 items-center gap-1 rounded-[6px] border border-black bg-white px-1.5 text-[8px] font-black text-black shadow-sm">
              <LayoutGrid className="h-2.5 w-2.5" />
              卡片
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
