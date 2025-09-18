import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import ScrollToTop from "@/components/ScrollToTop";
import Index from "./pages/Index";
import Memorial from "./pages/Memorial";
import Jazigos from "./pages/Jazigos";
import Crematorio from "./pages/Crematorio";
import Floricultura from "./pages/Floricultura";
import Cartas from "./pages/Cartas";
import FaleConosco from "./pages/FaleConosco";
import VelorioDiario from "./pages/VelorioDiario";
import VelorioOnline from "./pages/VelorioOnline";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <ScrollToTop>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/memorial" element={<Memorial />} />
            <Route path="/jazigos" element={<Jazigos />} />
            <Route path="/crematorio" element={<Crematorio />} />
            <Route path="/floricultura" element={<Floricultura />} />
            <Route path="/cartas" element={<Cartas />} />
            <Route path="/fale-conosco" element={<FaleConosco />} />
            <Route path="/velorio-diario" element={<VelorioDiario />} />
            <Route path="/velorio-online" element={<VelorioOnline />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </ScrollToTop>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
