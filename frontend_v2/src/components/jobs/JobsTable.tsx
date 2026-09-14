import { useEffect, useMemo, useState } from "react";
import type { ColDef } from "ag-grid-community";

import { useJobs } from "@/hooks/useJobs";
import TableGrid from "../common/TableGrid";
import { jobColumnDefs } from "@/utils/columnDefs/jobs";
import type { Job } from "@/types/job.types";
import { useDebounce } from "@/hooks/useDebounce";

const CLIENT_DATA_THRESHOLD = 100;

type JobsTableProps = {
  search: string;
  status: string;
};

const JobsTable = ({ search, status }: JobsTableProps) => {
  const jobsColDef = useMemo<ColDef<Job>[]>(() => jobColumnDefs, []);

  const debouncedSearch = useDebounce(search, 500);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const { data, isLoading, isError, error } = useJobs({
    search: debouncedSearch,
    status,
    // Initially request pageSize
    limit: pageSize,
    page: page,
  });

  const jobs = data?.rows ?? [];
  const totalRows = data?.total ?? 0;

  const mode =
    jobs.length === totalRows && totalRows <= CLIENT_DATA_THRESHOLD
      ? "client"
      : "server";

  useEffect(() => {
    setPage(1);
  }, [search, status, pageSize]);

  if (isError) {
    return (
      <div className="p-6 text-destructive">
        Failed to load jobs: {error.message}
      </div>
    );
  }

  return (
    <TableGrid<Job>
      mode={mode}
      rowData={jobs}
      colDef={jobsColDef}
      search={debouncedSearch}
      pageSize={pageSize}
      totalRows={totalRows}
      currentPage={page}
      onPageChange={setPage}
      loading={isLoading}
      onPageSizeChange={setPageSize}
    />
  );
};

export default JobsTable;
