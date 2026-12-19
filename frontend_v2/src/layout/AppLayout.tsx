import { Outlet } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import { Toaster } from "@/components/ui/sonner";
import { useJobWebSocket } from "@/hooks/useJobWebSocket";

const AppLayout = () => {
  const {status} = useJobWebSocket();
  return (
    <div className="min-h-screen bg-bg scrollbar-thumb-accent scrollbar-thin">
      <Sidebar />
      <Header status={status}/>
      <main className="ml-64 pt-18 p-6">
        <Outlet />
      </main>
      <Toaster/>
    </div>
  );
};

export default AppLayout;
