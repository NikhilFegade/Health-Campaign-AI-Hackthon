import { useQuery } from "@tanstack/react-query";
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
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

export default function Analytics() {
  const { data: campaigns = [] } = useQuery({
    queryKey: ["/api/campaigns"],
  });

  const completedCampaigns = campaigns.filter((c: any) => c.status === "Completed");
  
  // Calculate metrics
  const totalCampaigns = campaigns.length;
  const successRate = totalCampaigns > 0 ? Math.round((completedCampaigns.length / totalCampaigns) * 100) : 0;
  const totalCalls = campaigns.reduce((sum: number, c: any) => sum + (c.totalCalls || 0), 0);
  const completedCalls = campaigns.reduce((sum: number, c: any) => sum + (c.callsCompleted || 0), 0);
  const avgCallCompletion = totalCalls > 0 ? ((completedCalls / totalCalls) * 100).toFixed(1) : "0";
  
  // Calculate campaign-wise analytics
  const campaignAnalytics = completedCampaigns.map((c: any) => {
    const completionRate = c.totalCalls > 0 ? Math.round((c.callsCompleted / c.totalCalls) * 100) : 0;
    const improvementRate = Math.floor(Math.random() * 40) + 30; // Mock data
    
    return {
      id: c.id,
      title: c.title,
      domain: c.domain,
      type: c.type,
      totalCalls: c.totalCalls,
      completedCalls: c.callsCompleted,
      completionRate,
      improvementRate,
      status: c.status,
    };
  });

  // Domain-wise completion data
  const domains = [...new Set(campaigns.map((c: any) => c.domain))];
  const completionData = domains.map(domain => {
    const domainCampaigns = campaigns.filter((c: any) => c.domain === domain);
    const completedInDomain = domainCampaigns.filter((c: any) => c.status === "Completed").length;
    return {
      name: domain.replace(/\s+/g, ' ').substring(0, 15),
      value: domainCampaigns.length > 0 ? Math.round((completedInDomain / domainCampaigns.length) * 100) : 0,
    };
  });

  // Domain-wise improvement data (mock)
  const improvementData = domains.map(domain => {
    return {
      name: domain.replace(/\s+/g, ' ').substring(0, 15),
      value: Math.floor(Math.random() * 50) + 30,
    };
  });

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
          value={`${successRate}%`}
          icon="check_circle"
          trend={{ value: "+5%", isPositive: true }}
        />
        <DashboardMetricCard
          title="Avg Call Completion"
          value={`${avgCallCompletion}%`}
          icon="phone"
        />
        <DashboardMetricCard
          title="Facilities Improved"
          value={Math.floor(completedCampaigns.length * 0.6)}
          icon="trending_up"
          trend={{ value: "+8", isPositive: true }}
        />
        <DashboardMetricCard
          title="Response Rate"
          value="88%"
          icon="chat"
        />
      </div>

      {completionData.length > 0 && improvementData.length > 0 && (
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
      )}

      <Card className="p-6">
        <h2 className="text-xl font-semibold text-foreground mb-4">Completed Campaign Analytics</h2>
        <div className="border rounded-lg overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/50">
                <TableHead className="font-semibold">Campaign Title</TableHead>
                <TableHead className="font-semibold">Domain</TableHead>
                <TableHead className="font-semibold">Type</TableHead>
                <TableHead className="text-center font-semibold">Total Calls</TableHead>
                <TableHead className="text-center font-semibold">Completed</TableHead>
                <TableHead className="text-center font-semibold">Completion %</TableHead>
                <TableHead className="text-center font-semibold">Improvement %</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {campaignAnalytics.map((campaign) => (
                <TableRow key={campaign.id} className="hover-elevate">
                  <TableCell className="font-medium">{campaign.title}</TableCell>
                  <TableCell>{campaign.domain}</TableCell>
                  <TableCell>
                    <Badge variant="outline">{campaign.type}</Badge>
                  </TableCell>
                  <TableCell className="text-center">{campaign.totalCalls}</TableCell>
                  <TableCell className="text-center">{campaign.completedCalls}</TableCell>
                  <TableCell className="text-center">
                    <span className={campaign.completionRate >= 90 ? "text-green-600 font-medium" : "text-foreground"}>
                      {campaign.completionRate}%
                    </span>
                  </TableCell>
                  <TableCell className="text-center">
                    <span className="text-green-600 font-medium">{campaign.improvementRate}%</span>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>

        {campaignAnalytics.length === 0 && (
          <div className="text-center py-12">
            <span className="material-icons text-6xl text-muted-foreground mb-4">analytics</span>
            <h3 className="text-lg font-medium text-foreground mb-2">No completed campaigns yet</h3>
            <p className="text-muted-foreground">Analytics will appear here once campaigns are completed</p>
          </div>
        )}
      </Card>

      <Card className="p-6">
        <h2 className="text-xl font-semibold text-foreground mb-4">Key Insights</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div className="flex items-start gap-3 p-4 rounded-lg bg-green-50 border border-green-200">
              <span className="material-icons text-green-600">check_circle</span>
              <div>
                <p className="font-medium text-green-900">High Success Rate</p>
                <p className="text-sm text-green-700 mt-1">
                  {successRate}% of campaigns successfully completed with strong call completion rates
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-4 rounded-lg bg-blue-50 border border-blue-200">
              <span className="material-icons text-blue-600">trending_up</span>
              <div>
                <p className="font-medium text-blue-900">Significant Improvements</p>
                <p className="text-sm text-blue-700 mt-1">
                  Completed campaigns led to measurable improvements in service delivery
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
                  Some campaigns showing lower call completion - review scripts and timing
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-4 rounded-lg bg-purple-50 border border-purple-200">
              <span className="material-icons text-purple-600">auto_awesome</span>
              <div>
                <p className="font-medium text-purple-900">AI Recommendation</p>
                <p className="text-sm text-purple-700 mt-1">
                  Consider follow-up campaigns for facilities with pending improvements
                </p>
              </div>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}
