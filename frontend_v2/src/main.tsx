import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./style.css";
import { RouterProvider } from "react-router-dom";
import { router } from "./router/router.tsx";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { AllCommunityModule } from "ag-grid-community";
import { AgGridProvider } from "ag-grid-react";

const queryClient = new QueryClient();
const modules = [AllCommunityModule];

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <AgGridProvider modules={modules}>
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
    </QueryClientProvider>
    </AgGridProvider>
  </StrictMode>,
);
