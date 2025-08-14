import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Sidebar from "@/components/layout/sidebar";
import POS from "@/pages/pos";
import Products from "@/pages/products";
import Tables from "@/pages/tables";
import Reports from "@/pages/reports";
import History from "@/pages/history";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar />
      <div className="flex-1">
        <Switch>
          <Route path="/" component={POS} />
          <Route path="/pos" component={POS} />
          <Route path="/products" component={Products} />
          <Route path="/tables" component={Tables} />
          <Route path="/reports" component={Reports} />
          <Route path="/history" component={History} />
          <Route component={NotFound} />
        </Switch>
      </div>
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
