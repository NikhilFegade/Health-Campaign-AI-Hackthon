import ChartCard from "@/components/ChartCard";
import DashboardMetricCard from "@/components/DashboardMetricCard";
import { Card } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function Analytics() {
  // TODO: remove mock functionality
  const completionData = [
    { name: 'Maternal', value: 96 },
    { name: 'Child', value: 100 },
    { name: 'Family Planning', value: 94 },
    { name: 'Communicable', value: 89 },
    { name: 'Immunization', value: 100 },
    { name: 'Hospital', value: 91 },
  ];

  const improvementData = [
    { name: 'Maternal', value: 83 },
    { name: 'Child', value: 33 },
    { name: 'Family Planning', value: 78 },
    { name: 'Communicable', value: 56 },
    { name: 'Immunization', value: 33 },
    { name: 'Hospital', value: 38 },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold text-foreground">Analytics</h1>
          <p className="text-muted-foreground mt-1">Campaign performance and insights</p>
        </div>
        <div className="flex gap-2">
          <Select defaultValue="all-time">
            <SelectTrigger className="w-[180px]" data-testid="select-time-range">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all-time">All Time</SelectItem>
              <SelectItem value="this-month">This Month</SelectItem>
              <SelectItem value="last-month">Last Month</SelectItem>
              <SelectItem value="last-quarter">Last Quarter</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <DashboardMetricCard
          title="Campaign Success Rate"
          value="97%"
          icon="check_circle"
          trend={{ value: "+5%", isPositive: true }}
        />
        <DashboardMetricCard
          title="Avg Call Completion"
          value="92.7%"
          icon="phone"
        />
        <DashboardMetricCard
          title="Facilities Improved"
          value="60"
          icon="trending_up"
          trend={{ value: "+8", isPositive: true }}
        />
        <DashboardMetricCard
          title="Response Rate"
          value="88%"
          icon="chat"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <ChartCard
          title="Campaign Completion Rate by Domain"
          type="bar"
          data={completionData}
        />
        <ChartCard
          title="Improvement Rate by Domain (%)"
          type="bar"
          data={improvementData}
        />
      </div>

      <Card className="p-6">
        <h2 className="text-xl font-semibold text-foreground mb-4">Key Insights</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div className="flex items-start gap-3 p-4 rounded-lg bg-green-50 border border-green-200">
              <span className="material-icons text-green-600">check_circle</span>
              <div>
                <p className="font-medium text-green-900">High Success Rate</p>
                <p className="text-sm text-green-700 mt-1">
                  Child Health and Routine Immunization campaigns show 100% completion rate
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-4 rounded-lg bg-blue-50 border border-blue-200">
              <span className="material-icons text-blue-600">trending_up</span>
              <div>
                <p className="font-medium text-blue-900">Significant Improvements</p>
                <p className="text-sm text-blue-700 mt-1">
                  Maternal Health campaigns led to 83% facility improvements
                </p>
              </div>
            </div>
          </div>
          <div className="space-y-4">
            <div className="flex items-start gap-3 p-4 rounded-lg bg-orange-50 border border-orange-200">
              <span className="material-icons text-orange-600">warning</span>
              <div>
                <p className="font-medium text-orange-900">Attention Needed</p>
                <p className="text-sm text-orange-700 mt-1">
                  Communicable Disease campaigns have lower completion (89%) - review call scripts
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-4 rounded-lg bg-purple-50 border border-purple-200">
              <span className="material-icons text-purple-600">auto_awesome</span>
              <div>
                <p className="font-medium text-purple-900">AI Recommendation</p>
                <p className="text-sm text-purple-700 mt-1">
                  Consider follow-up campaigns for 42 facilities with unknown status
                </p>
              </div>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}
