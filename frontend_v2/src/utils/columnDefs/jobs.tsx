import JobActions from "@/components/jobs/JobActions";
import JobStatusBadge from "@/components/jobs/JobStatusBadge";
import type { Job } from "@/types/job.types";
import type { ColDef, ICellRendererParams } from "ag-grid-community";

export const jobColumnDefs: ColDef<Job>[] = [
  {
    field: "name",
    headerName: "Name",
    flex: 1.5,
  },
  {
    field: "type",
    headerName: "Type",
    flex: 1.2,
  },
  {
    field: "status",
    headerName: "Status",
    flex: 1,
    cellRenderer: (params: ICellRendererParams<Job, Job["status"]>) => (
      <JobStatusBadge status={params.value!} />
    ),
  },
  {
    field: "runAt",
    headerName: "Run At",
    flex: 1.3,
    valueFormatter: (row:any) => {
      return row.value ?  new Date(row.value).toLocaleString() : "-";
    },
  },
  {
    field: "attempts",
    headerName: "Attempts",
    width: 110,
  },
  {
    headerName: "Actions",
    width: 100,
    sortable: false,
    filter: false,
    cellRenderer: (params: ICellRendererParams<Job>) => (
      <JobActions jobId={params.data!.id} jobStatus={params.data!.status} />
    ),
  },
];
