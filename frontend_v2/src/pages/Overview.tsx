import RecentJobs from "@/components/dashboard/RecentJobs";
import StatCard from "@/components/dashboard/StatCard";
import WorkerStatus from "@/components/dashboard/WorkerStatus";
import { ActivityIcon, Clock3, ListTodo, XCircle } from "lucide-react";

const Overview = () => {
  return (
    <div className="space-y-6 ">
      <div>
        <h1 className="text-2xl font-bold text-text-primary">Overview</h1>

        <p className="mt-1 text-text-secondary">
          Monitor your job scheduler and workers.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Total Jobs"
          value={128}
          icon={<ListTodo size={18} />}
        />

        <StatCard title="Pending" value={42} icon={<Clock3 size={18} />} />

        <StatCard title="Running" value={8} icon={<ActivityIcon size={18} />} />

        <StatCard title="Failed" value={3} icon={<XCircle size={18} />} />
      </div>

       {/* Recent jobs */}
      <div className="grid gap-6 lg:grid-cols-2">
        <RecentJobs />

        <WorkerStatus/>
      </div>
    </div>
  );
};

export default Overview;
