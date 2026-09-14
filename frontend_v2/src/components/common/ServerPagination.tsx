import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "../ui/select";
import {
  Pagination,
  PaginationContent,
  PaginationLink,
  PaginationItem,
  PaginationPrevious,
  PaginationNext,
} from "../ui/pagination";

type ServerPaginationProps = {
  currentPage: number;
  pageSize: number;
  totalRows: number;
  onPageChange?: (page: number) => void;
  onPageSizeChange?: (size: number) => void;
};
const ServerPagination = ({
  currentPage,
  pageSize,
  totalRows,
  onPageChange,
  onPageSizeChange,
}: ServerPaginationProps) => {
  const totalPages = Math.ceil(totalRows / pageSize);

  if (totalPages <= 1 && totalRows <= pageSize) {
    return null;
  }

  const startRow = (currentPage - 1) * pageSize + 1;

  const endRow = Math.min(currentPage * pageSize, totalRows);

  return (
    <div className="flex w-full items-center justify-between border-t border-border bg-card px-4 py-3">
      {/* Results info */}
      <div className="shrink-0 text-sm text-muted-foreground">
        Showing <span className="font-medium text-foreground">{startRow}</span>{" "}
        to <span className="font-medium text-foreground">{endRow}</span> of{" "}
        <span className="font-medium text-foreground">{totalRows}</span>
      </div>

      {/* Controls */}
      <div className="flex items-center gap-6">
        {/* Page size */}
        <div className="flex items-center gap-2">
          <span className="whitespace-nowrap text-sm text-muted-foreground">
            Rows per page
          </span>

          <Select
            value={String(pageSize)}
            onValueChange={(value) => onPageSizeChange?.(Number(value))}
          >
            <SelectTrigger className="h-8 w-17.5">
              <SelectValue />
            </SelectTrigger>

            <SelectContent>
              <SelectItem value="10">10</SelectItem>
              <SelectItem value="25">25</SelectItem>
              <SelectItem value="50">50</SelectItem>
              <SelectItem value="100">100</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Page information */}
        <div className="whitespace-nowrap text-sm text-muted-foreground">
          Page{" "}
          <span className="font-medium text-foreground">{currentPage}</span> of{" "}
          <span className="font-medium text-foreground">{totalPages}</span>
        </div>

        {/* Pagination */}
        <Pagination className="w-auto">
          <PaginationContent>
            <PaginationItem>
              <PaginationPrevious
                onClick={() => {
                  if (currentPage > 1) {
                    onPageChange?.(currentPage - 1);
                  }
                }}
                className={
                  currentPage === 1
                    ? "pointer-events-none opacity-40"
                    : "cursor-pointer"
                }
              />
            </PaginationItem>

            {currentPage > 1 && (
              <PaginationItem>
                <PaginationLink
                  onClick={() => onPageChange?.(currentPage - 1)}
                  className="cursor-pointer"
                >
                  {currentPage - 1}
                </PaginationLink>
              </PaginationItem>
            )}

            <PaginationItem>
              <PaginationLink isActive>{currentPage}</PaginationLink>
            </PaginationItem>

            {currentPage < totalPages && (
              <PaginationItem>
                <PaginationLink
                  onClick={() => onPageChange?.(currentPage + 1)}
                  className="cursor-pointer"
                >
                  {currentPage + 1}
                </PaginationLink>
              </PaginationItem>
            )}

            <PaginationItem>
              <PaginationNext
                onClick={() => {
                  if (currentPage < totalPages) {
                    onPageChange?.(currentPage + 1);
                  }
                }}
                className={
                  currentPage === totalPages
                    ? "pointer-events-none opacity-40"
                    : "cursor-pointer"
                }
              />
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      </div>
    </div>
  );
};

export default ServerPagination;
