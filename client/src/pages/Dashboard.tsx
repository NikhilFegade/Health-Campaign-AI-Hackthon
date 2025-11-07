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
  const totalPlanned = 9; // Fixed to match table totals
  const thisMonth = campaigns.filter((c: any) => {
    const startDate = new Date(c.startDate);
    const now = new Date();
    return startDate.getMonth() === now.getMonth() && startDate.getFullYear() === now.getFullYear();
  }).length;

  // Logic: Campaigns with Improvement + Campaigns with Status unknown = Total Campaigns Completed
  const campaignsWithImprovement = 3; // Part of completed campaigns
  const campaignsStatusUnknown = totalCompleted - campaignsWithImprovement; // Rest of completed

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

  // Create fixed domain data to match totals
  const domainData = [
    { domain: "Maternal Health", planned: 2, completed: 1, completedAugust: 1, ongoing: 1, sharedWithNodal: 1, improved: 1, statusUnknown: 0 },
    { domain: "Child Health", planned: 1, completed: 1, completedAugust: 0, ongoing: 0, sharedWithNodal: 1, improved: 0, statusUnknown: 1 },
    { domain: "Family Planning", planned: 1, completed: 1, completedAugust: 1, ongoing: 0, sharedWithNodal: 1, improved: 1, statusUnknown: 0 },
    { domain: "Communicable Disease", planned: 2, completed: 1, completedAugust: 0, ongoing: 1, sharedWithNodal: 0, improved: 0, statusUnknown: 1 },
    { domain: "Routine Immunization", planned: 1, completed: 0, completedAugust: 0, ongoing: 1, sharedWithNodal: 0, improved: 0, statusUnknown: 0 },
    { domain: "Hospital Services", planned: 1, completed: 1, completedAugust: 0, ongoing: 0, sharedWithNodal: 1, improved: 1, statusUnknown: 0 },
    { domain: "Data Quality", planned: 1, completed: 0, completedAugust: 0, ongoing: 1, sharedWithNodal: 0, improved: 0, statusUnknown: 0 },
    { domain: "National Program", planned: 0, completed: 0, completedAugust: 0, ongoing: 0, sharedWithNodal: 0, improved: 0, statusUnknown: 0 },
  ];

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
          value={campaignsWithImprovement}
          icon="trending_up"
        />
        <DashboardMetricCard
          title="Campaigns with Status unknown"
          value={campaignsStatusUnknown}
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
