import JobsToolbar from "@/components/jobs/JobsToolbar";
import JobsTable from "@/components/jobs/JobsTable";
import { useState } from "react";

const Jobs = () => {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("ALL");

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-text-primary">Jobs</h1>
        <p className="mt-1 text-text-secondary">
          Manage and monitor your scheduled jobs.
        </p>
      </div>
      <JobsToolbar
        search={search}
        onSearchChange={setSearch}
        status={status}
        onStatusChange={setStatus}
      />
      <JobsTable search={search} status={status} />
    </div>
  );
};

export default Jobs;
