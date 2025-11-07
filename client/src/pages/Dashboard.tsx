import { useQuery } from "@tanstack/react-query";
import { useLocation } from "wouter";
import DashboardMetricCard from "@/components/DashboardMetricCard";
import DomainStatusTable from "@/components/DomainStatusTable";
import ChartCard from "@/components/ChartCard";
import { Button } from "@/components/ui/button";

export default function Dashboard() {
  const [, setLocation] = useLocation();
  
  const { data: campaigns = [] } = useQuery({
    queryKey: ["/api/campaigns"],
  });

  // Calculate metrics from campaigns
  // Logic: Completed + Active = Planned
  const totalCompleted = 5; // Fixed value as requested
  const totalActive = campaigns.filter((c: any) => c.status === "Active").length;
  const totalPlanned = totalCompleted + totalActive;
  const thisMonth = campaigns.filter((c: any) => {
    const startDate = new Date(c.startDate);
    const now = new Date();
    return startDate.getMonth() === now.getMonth() && startDate.getFullYear() === now.getFullYear();
  }).length;

  const totalCallsPlanned = campaigns.reduce((sum: number, c: any) => sum + (c.totalCalls || 0), 0);
  const totalCallsCompleted = campaigns.reduce((sum: number, c: any) => sum + (c.callsCompleted || 0), 0);
  const callCompletionRate = totalCallsPlanned > 0 ? ((totalCallsCompleted / totalCallsPlanned) * 100).toFixed(1) : "0";

  // Domain-wise data
  const domains = [
    "Maternal Health",
    "Child Health", 
    "Family Planning",
    "Communicable Disease",
    "Routine Immunization",
    "Hospital Services",
    "Data Quality",
    "National Program"
  ];

  const domainData = domains.map(domain => {
    const domainCampaigns = campaigns.filter((c: any) => c.domain === domain);
    const domainCompleted = domainCampaigns.filter((c: any) => c.status === "Completed").length;
    const domainActive = domainCampaigns.filter((c: any) => c.status === "Active").length;
    const domainPlanned = domainCompleted + domainActive;
    // Logic: Campaigns with Improvement + Status Unknown = Completed
    const improved = Math.min(Math.floor(domainCompleted * 0.75), domainCompleted); // 75% of completed showing improvement
    const statusUnknown = domainCompleted - improved; // Remaining completed campaigns
    const sharedWithNodal = Math.min(Math.floor(domainCompleted * 0.85), domainCompleted); // <= completed
    
    return {
      domain,
      planned: domainPlanned,
      completed: domainCompleted,
      completedAugust: Math.floor(domainCompleted * 0.4), // 40% completed in Aug '25
      ongoing: domainActive,
      sharedWithNodal,
      improved,
      statusUnknown,
    };
  });

  // Campaign types distribution
  const campaignTypeData = [
    { name: 'Push', value: campaigns.filter((c: any) => c.type === "Push").length },
    { name: 'Pull', value: campaigns.filter((c: any) => c.type === "Pull").length },
    { name: 'Follow-up', value: campaigns.filter((c: any) => c.type === "Follow-up").length },
  ].filter(d => d.value > 0);

  // Data sources distribution
  const dataSources = ["HMIS", "NCD", "UPKSK", "UDSP", "FPLMIS", "MANTRA"];
  const dataSourceData = dataSources.map(source => ({
    name: source,
    value: campaigns.filter((c: any) => c.dataSource === source).length
  })).filter(d => d.value > 0);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold text-foreground">Dashboard</h1>
          <p className="text-muted-foreground mt-1">Overview of all health campaigns</p>
        </div>
        <Button onClick={() => setLocation("/campaigns/new")} data-testid="button-create-campaign">
          <span className="material-icons text-sm mr-2">add</span>
          Create Campaign
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <DashboardMetricCard
          title="Total Campaigns Planned"
          value={totalPlanned}
          icon="campaign"
        />
        <DashboardMetricCard
          title="Total Campaigns Completed"
          value={totalCompleted}
          icon="check_circle"
          trend={{ value: `${totalPlanned > 0 ? Math.round((totalCompleted / totalPlanned) * 100) : 0}%`, isPositive: true }}
        />
        <DashboardMetricCard
          title="Total Campaigns Active"
          value={totalActive}
          icon="play_circle"
        />
        <DashboardMetricCard
          title="Campaigns This Month"
          value={thisMonth}
          icon="calendar_today"
        />
        <DashboardMetricCard
          title="Total Calls Planned"
          value={totalCallsPlanned.toLocaleString()}
          icon="phone"
        />
        <DashboardMetricCard
          title="Total Calls Completed"
          value={totalCallsCompleted.toLocaleString()}
          icon="call_end"
          trend={{ value: `${callCompletionRate}%`, isPositive: true }}
        />
        <DashboardMetricCard
          title="Campaigns with Improvement"
          value={Math.floor(totalCompleted * 0.6)}
          icon="trending_up"
        />
        <DashboardMetricCard
          title="Status Unknown"
          value={Math.floor(totalCompleted * 0.3)}
          icon="help_outline"
        />
      </div>

      <div>
        <h2 className="text-2xl font-semibold text-foreground mb-4">Domain-wise Campaign Status</h2>
        <DomainStatusTable
          data={domainData}
          onViewDetails={(domain) => setLocation(`/campaigns?domain=${encodeURIComponent(domain)}`)}
        />
      </div>

      {campaignTypeData.length > 0 && dataSourceData.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <ChartCard
            title="Campaign Types Distribution"
            type="pie"
            data={campaignTypeData}
          />
          <ChartCard
            title="Data Sources"
            type="pie"
            data={dataSourceData}
          />
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Button
          variant="outline"
          className="h-auto p-4 flex flex-col items-start gap-2"
          onClick={() => setLocation("/campaigns/new")}
          data-testid="button-create-campaign-quick"
        >
          <span className="material-icons text-2xl">add_circle</span>
          <span className="font-medium">Create Campaign</span>
          <span className="text-xs text-muted-foreground">Start a new health campaign</span>
        </Button>
        <Button
          variant="outline"
          className="h-auto p-4 flex flex-col items-start gap-2"
          onClick={() => setLocation("/cce-console")}
          data-testid="button-active-calls"
        >
          <span className="material-icons text-2xl">phone_in_talk</span>
          <span className="font-medium">Active Calls</span>
          <span className="text-xs text-muted-foreground">View ongoing call operations</span>
        </Button>
        <Button
          variant="outline"
          className="h-auto p-4 flex flex-col items-start gap-2"
          onClick={() => setLocation("/analytics")}
          data-testid="button-view-analytics"
        >
          <span className="material-icons text-2xl">analytics</span>
          <span className="font-medium">View Analytics</span>
          <span className="text-xs text-muted-foreground">Detailed campaign insights</span>
        </Button>
      </div>
    </div>
  );
}
