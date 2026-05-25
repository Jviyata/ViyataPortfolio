import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useAnalytics } from "@/hooks/useAnalytics";
import { useState } from "react";
import LoadingScreen from "@/components/LoadingScreen";
import SmoothScroll from "@/components/SmoothScroll";
import NotFound from "@/pages/not-found";
import Home from "@/pages/Home";
import About from "@/pages/About";
import Contact from "@/pages/Contact";
import ProjectDetail from "@/pages/ProjectDetail";
import Resume from "@/pages/Resume";
import Admin from "@/pages/Admin";
import CGT116 from "@/pages/CGT116";
import Presentation from "@/pages/Presentation";

function Router() {
  // Track all page visits for analytics
  useAnalytics();
  
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/about" component={About} />
      <Route path="/contact" component={Contact} />
      <Route path="/project/:id" component={ProjectDetail} />
      <Route path="/resume" component={Resume} />
      <Route path="/admin" component={Admin} />
      <Route path="/cgt116" component={CGT116} />
      <Route path="/presentation" component={Presentation} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  const [isLoading, setIsLoading] = useState(true);

  const handleLoadingComplete = () => {
    setIsLoading(false);
  };

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <LoadingScreen 
          isLoading={isLoading} 
          onComplete={handleLoadingComplete} 
        />
        <SmoothScroll />
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
