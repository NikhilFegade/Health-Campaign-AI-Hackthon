import DashboardMetricCard from "@/components/DashboardMetricCard";
import DomainStatusTable from "@/components/DomainStatusTable";
import ChartCard from "@/components/ChartCard";
import { Button } from "@/components/ui/button";

export default function Dashboard() {
  // TODO: remove mock functionality
  const domainData = [
    { domain: "Maternal Health", planned: 24, completed: 24, completedAugust: 1, ongoing: 0, sharedWithNodal: 18, improved: 20, statusUnknown: 4 },
    { domain: "Child Health", planned: 3, completed: 3, completedAugust: 0, ongoing: 0, sharedWithNodal: 3, improved: 1, statusUnknown: 2 },
    { domain: "Family Planning", planned: 18, completed: 18, completedAugust: 1, ongoing: 0, sharedWithNodal: 16, improved: 14, statusUnknown: 4 },
    { domain: "Communicable Disease", planned: 19, completed: 18, completedAugust: 2, ongoing: 1, sharedWithNodal: 14, improved: 10, statusUnknown: 8 },
    { domain: "Routine Immunization", planned: 3, completed: 3, completedAugust: 0, ongoing: 0, sharedWithNodal: 2, improved: 1, statusUnknown: 2 },
    { domain: "Hospital Services", planned: 36, completed: 34, completedAugust: 2, ongoing: 2, sharedWithNodal: 23, improved: 13, statusUnknown: 21 },
    { domain: "Data Quality", planned: 1, completed: 1, completedAugust: 0, ongoing: 0, sharedWithNodal: 1, improved: 1, statusUnknown: 0 },
    { domain: "National Program", planned: 1, completed: 1, completedAugust: 0, ongoing: 0, sharedWithNodal: 1, improved: 0, statusUnknown: 1 },
  ];

  const campaignTypeData = [
    { name: 'Push', value: 58 },
    { name: 'Pull', value: 32 },
    { name: 'Follow-up', value: 15 },
  ];

  const dataSourceData = [
    { name: 'HMIS', value: 65 },
    { name: 'NCD', value: 20 },
    { name: 'FPLMIS', value: 10 },
    { name: 'MANTRA', value: 5 },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold text-foreground">Dashboard</h1>
          <p className="text-muted-foreground mt-1">Overview of all health campaigns</p>
        </div>
        <Button data-testid="button-create-campaign">
          <span className="material-icons text-sm mr-2">add</span>
          Create Campaign
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <DashboardMetricCard
          title="Total Campaigns Planned"
          value="105"
          icon="campaign"
        />
        <DashboardMetricCard
          title="Total Campaigns Completed"
          value="102"
          icon="check_circle"
          trend={{ value: "+12%", isPositive: true }}
        />
        <DashboardMetricCard
          title="Total Campaigns Active"
          value="3"
          icon="play_circle"
        />
        <DashboardMetricCard
          title="Campaigns This Month"
          value="6"
          icon="calendar_today"
          trend={{ value: "+5%", isPositive: true }}
        />
        <DashboardMetricCard
          title="Total Calls Planned"
          value="8,450"
          icon="phone"
        />
        <DashboardMetricCard
          title="Total Calls Completed"
          value="7,832"
          icon="call_end"
          trend={{ value: "92.7%", isPositive: true }}
        />
        <DashboardMetricCard
          title="Campaigns with Improvement"
          value="60"
          icon="trending_up"
        />
        <DashboardMetricCard
          title="Status Unknown"
          value="42"
          icon="help_outline"
        />
      </div>

      <div>
        <h2 className="text-2xl font-semibold text-foreground mb-4">Domain-wise Campaign Status</h2>
        <DomainStatusTable
          data={domainData}
          onViewDetails={(domain) => console.log('View details for:', domain)}
        />
      </div>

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

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Button variant="outline" className="h-auto p-4 flex flex-col items-start gap-2" data-testid="button-create-campaign-quick">
          <span className="material-icons text-2xl">add_circle</span>
          <span className="font-medium">Create Campaign</span>
          <span className="text-xs text-muted-foreground">Start a new health campaign</span>
        </Button>
        <Button variant="outline" className="h-auto p-4 flex flex-col items-start gap-2" data-testid="button-active-calls">
          <span className="material-icons text-2xl">phone_in_talk</span>
          <span className="font-medium">Active Calls</span>
          <span className="text-xs text-muted-foreground">View ongoing call operations</span>
        </Button>
        <Button variant="outline" className="h-auto p-4 flex flex-col items-start gap-2" data-testid="button-view-analytics">
          <span className="material-icons text-2xl">analytics</span>
          <span className="font-medium">View Analytics</span>
          <span className="text-xs text-muted-foreground">Detailed campaign insights</span>
        </Button>
      </div>
    </div>
  );
}
