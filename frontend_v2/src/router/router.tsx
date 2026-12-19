import { createBrowserRouter } from "react-router-dom";


import Overview from "../pages/Overview";
import Jobs from "../pages/Jobs";
import ApiKeys from "../pages/ApiKeys";
import Webhooks from "../pages/Webhooks";
import Users from "../pages/Users";
import Workers from "../pages/Workers";
import Queues from "../pages/Queues";
import Events from "../pages/Events";
import System from "../pages/System";
import AppLayout from "@/layout/AppLayout";
import Job from "@/components/jobs/Job";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    children: [
      {
        index: true,
        element: <Overview />,
      },
      {
        path: "jobs",
        element: <Jobs />,
      },
      {
        path: "jobs/:id",
        element: <Job />,
      },
      {
        path: "api-keys",
        element: <ApiKeys />,
      },
      {
        path: "webhooks",
        element: <Webhooks />,
      },
      {
        path: "users",
        element: <Users />,
      },
      {
        path: "workers",
        element: <Workers />,
      },
      {
        path: "queues",
        element: <Queues />,
      },
      {
        path: "events",
        element: <Events />,
      },
      {
        path: "system",
        element: <System />,
      },
      {
        path : "settings",
        element : <></>
      }
    ],
  },
]);