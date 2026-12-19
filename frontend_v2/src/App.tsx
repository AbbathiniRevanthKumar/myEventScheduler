import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import { useJobWebSocket } from "./hooks/useJobWebSocket";


function App() {
  const {status} = useJobWebSocket();
  return (
    <div className="bg-surface h-screen text-white ">
      <div className="flex gap-2">
        <Sidebar />
        <Header status={status}/>
        <main className="ml-64 pt-16 p-6 ">{/* page content */}
        </main>
      </div>
    </div>
  );
}

export default App;
