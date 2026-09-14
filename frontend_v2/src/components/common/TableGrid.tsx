import { useMemo } from "react";
import { AgGridReact } from "ag-grid-react";
import { themeQuartz, type ColDef } from "ag-grid-community";

import ServerPagination from "./ServerPagination";

type PaginationMode = "client" | "server";

type TableGridProps<T> = {
  rowData?: T[];
  colDef: ColDef<T>[];

  search?: string;

  mode?: PaginationMode;

  loading?: boolean;

  pageSize?: number;
  totalRows?: number;

  currentPage?: number;

  onPageChange?: (page: number) => void;
  onPageSizeChange?: (size: number) => void;
};

const TableGrid = <T,>({
  rowData = [],
  colDef,
  search = "",
  mode = "client",

  loading = false,

  pageSize = 10,
  totalRows = 0,

  currentPage = 1,

  onPageChange,
  onPageSizeChange,
}: TableGridProps<T>) => {
  const defaultColDef = useMemo<ColDef<T>>(
    () => ({
      sortable: true,
      resizable: true,
      flex: 1,
      minWidth: 120,
    }),
    [],
  );

  const gridTheme = useMemo(
    () =>
      themeQuartz.withParams({
        backgroundColor: "#18181b",
        foregroundColor: "#fafafa",
        borderColor: "#27272a",

        headerBackgroundColor: "#111113",
        headerTextColor: "#fafafa",

        rowHoverColor: "#27272a",
      }),
    [],
  );

  return (
    <div className="flex flex-col overflow-hidden rounded-lg border border-border scrollbar-thumb-accent">
      <div className="ag-theme-quartz h-96 w-full">
        <AgGridReact<T>
          theme={gridTheme}
          rowData={rowData}
          columnDefs={colDef}
          defaultColDef={defaultColDef}
          loading={loading}
          animateRows
          suppressCellFocus
          pagination={mode === "client"}
          paginationPageSize={pageSize}
          paginationPageSizeSelector={
            mode === "client"
              ? [10, 25, 50, 100]
              : false
          }
          quickFilterText={
            mode === "client" ? search : undefined
          }
        />
      </div>

      {mode === "server" && (
        <ServerPagination
          currentPage={currentPage}
          pageSize={pageSize}
          totalRows={totalRows}
          onPageChange={onPageChange}
          onPageSizeChange={onPageSizeChange}
        />
      )}
    </div>
  );
};

export default TableGrid;