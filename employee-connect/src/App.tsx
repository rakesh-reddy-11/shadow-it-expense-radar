import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ShadowITProvider } from "@/context/ShadowITContext";
import { EmployeeConnectPage } from "./pages/EmployeeConnectPage";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ShadowITProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<EmployeeConnectPage />} />
            <Route path="*" element={<EmployeeConnectPage />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </ShadowITProvider>
  </QueryClientProvider>
);

export default App;
