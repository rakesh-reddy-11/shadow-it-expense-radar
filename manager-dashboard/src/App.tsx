import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ShadowITProvider } from "@/context/ShadowITContext";
import { AdminDashboardPage } from "./pages/AdminDashboardPage";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ShadowITProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<AdminDashboardPage />} />
            <Route path="*" element={<AdminDashboardPage />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </ShadowITProvider>
  </QueryClientProvider>
);

export default App;
