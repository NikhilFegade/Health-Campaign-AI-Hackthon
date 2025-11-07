import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/AppSidebar";
import ThemeToggle from "@/components/ThemeToggle";
import NotFound from "@/pages/not-found";
import Dashboard from "@/pages/Dashboard";
import AISuggestions from "@/pages/AISuggestions";
import DataIntegration from "@/pages/DataIntegration";
import Campaigns from "@/pages/Campaigns";
import CreateCampaign from "@/pages/CreateCampaign";
import CampaignDetails from "@/pages/CampaignDetails";
import CCEConsole from "@/pages/CCEConsole";
import Analytics from "@/pages/Analytics";
import CCEAnalytics from "@/pages/CCEAnalytics";
import Reports from "@/pages/Reports";
import MasterModule from "@/pages/MasterModule";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Dashboard} />
      <Route path="/suggestions" component={AISuggestions} />
      <Route path="/data-integration" component={DataIntegration} />
      <Route path="/campaigns" component={Campaigns} />
      <Route path="/campaigns/new" component={CreateCampaign} />
      <Route path="/campaigns/:id/edit" component={CreateCampaign} />
      <Route path="/campaigns/:id" component={CampaignDetails} />
      <Route path="/cce-console" component={CCEConsole} />
      <Route path="/cce-analytics" component={CCEAnalytics} />
      <Route path="/analytics" component={Analytics} />
      <Route path="/reports" component={Reports} />
      <Route path="/master" component={MasterModule} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  const style = {
    "--sidebar-width": "16rem",
    "--sidebar-width-icon": "3rem",
  };

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <SidebarProvider style={style as React.CSSProperties}>
          <div className="flex h-screen w-full">
            <AppSidebar />
            <div className="flex flex-col flex-1 overflow-hidden">
              <header className="flex items-center justify-between px-6 py-3 border-b bg-background">
                <div className="flex items-center gap-4">
                  <SidebarTrigger data-testid="button-sidebar-toggle" />
                  <div className="flex items-center gap-2">
                    <span className="material-icons text-primary">local_hospital</span>
                    <h1 className="text-lg font-semibold text-foreground">
                      HOPE
                    </h1>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <ThemeToggle />
                </div>
              </header>
              <main className="flex-1 overflow-auto p-6 bg-background">
                <div className="max-w-7xl mx-auto">
                  <Router />
                </div>
              </main>
            </div>
          </div>
        </SidebarProvider>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
