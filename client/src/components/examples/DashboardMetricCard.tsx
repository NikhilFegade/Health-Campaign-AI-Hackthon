import DashboardMetricCard from '../DashboardMetricCard';

export default function DashboardMetricCardExample() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 p-4">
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
    </div>
  );
}
