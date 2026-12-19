
import { useState } from "react";
import { BriefcaseBusiness, RefreshCw } from "lucide-react";

import JobsToolbar from "@/components/jobs/JobsToolbar";
import JobsTable from "@/components/jobs/JobsTable";

const Jobs = () => {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("ALL");

  return (
    <div className="space-y-7">

      {/* Page Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <BriefcaseBusiness
              size={21}
              className="text-accent-primary"
            />

            <h1 className="text-2xl font-bold tracking-tight text-text-primary">
              Jobs
            </h1>
          </div>

          <p className="mt-1 text-sm text-text-secondary">
            Manage, monitor and track your scheduled job executions.
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs text-text-secondary">
          <RefreshCw size={14} />
          Job management
        </div>
      </div>

      {/* Filters */}
      <section className="rounded-xl border border-border bg-card p-4">
        <div className="mb-4">
          <h2 className="text-sm font-semibold text-text-primary">
            Job Filters
          </h2>

          <p className="mt-1 text-xs text-text-secondary">
            Search jobs and filter by execution status.
          </p>
        </div>

        <JobsToolbar
          search={search}
          onSearchChange={setSearch}
          status={status}
          onStatusChange={setStatus}
        />
      </section>

      {/* Jobs Table */}
      <section className="overflow-hidden rounded-xl border border-border bg-card">
        <div className="border-b border-border px-5 py-4">
          <h2 className="text-sm font-semibold text-text-primary">
            All Jobs
          </h2>

          <p className="mt-1 text-xs text-text-secondary">
            View job details, execution status and history.
          </p>
        </div>

        <JobsTable
          search={search}
          status={status}
        />
      </section>

    </div>
  );
};

export default Jobs;
