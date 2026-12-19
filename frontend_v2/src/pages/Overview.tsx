import RecentJobs from "@/components/dashboard/RecentJobs";
import StatCard from "@/components/dashboard/StatCard";
import WorkerStatus from "@/components/dashboard/WorkerStatus";
import { useJobsSummary } from "@/hooks/useJobsSummary";

import { Activity, Clock3, ListTodo, XCircle, RefreshCw } from "lucide-react";

const Overview = () => {
  const { isLoading, data, error } = useJobsSummary();
  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-text-primary">
            Overview
          </h1>

          <p className="mt-1 text-sm text-text-secondary">
            Monitor your job scheduler and worker activity.
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs text-text-secondary">
          <Activity size={15} className="text-completed" />
          System monitoring
        </div>
      </div>

      {/* Statistics */}
      <section>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-sm font-semibold text-text-primary">
            Job Statistics
          </h2>

          <span className="text-xs text-text-secondary">Current overview</span>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard
            title="Total Jobs"
            value={data?.totalJobs || 0}
            icon={<ListTodo size={19} />}
          />

          <StatCard
            title="Pending"
            value={data?.pendingJobs || 0}
            icon={<Clock3 size={19} />}
          />

          <StatCard
            title="Running"
            value={data?.runningJobs || 0}
            icon={<Activity size={19} />}
          />

          <StatCard
            title="Failed"
            value={data.failedJobs || 0}
            icon={<XCircle size={19} />}
          />
        </div>
      </section>

      {/* Monitoring */}
      <section className="space-y-4">
        <div>
          <h2 className="text-sm font-semibold text-text-primary">
            System Monitoring
          </h2>

          <p className="mt-1 text-xs text-text-secondary">
            Track recent executions and worker health.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
          <RecentJobs jobs={data.recentJobs || []} />

          <WorkerStatus />
        </div>
      </section>
    </div>
  );
};

export default Overview;
