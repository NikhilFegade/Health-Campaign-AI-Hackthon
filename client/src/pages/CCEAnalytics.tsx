import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Progress } from "@/components/ui/progress";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from "recharts";

const COLORS = ["#3b82f6", "#10b981", "#f59e0b", "#ef4444", "#8b5cf6", "#ec4899"];

export default function CCEAnalytics() {
  const [selectedCampaign, setSelectedCampaign] = useState<string>("all");

  // Fetch data
  const { data: cceAnalytics = [] } = useQuery<any[]>({ queryKey: ["/api/cce-analytics"] });
  const { data: campaigns = [] } = useQuery<any[]>({ queryKey: ["/api/campaigns"] });

  // Get campaigns with analytics
  const campaignsWithAnalytics = campaigns.filter((c: any) => 
    c.status === "Completed" && cceAnalytics.some((a: any) => a.campaignId === c.id)
  );

  // Filter analytics
  const filteredAnalytics = selectedCampaign === "all" 
    ? cceAnalytics 
    : cceAnalytics.filter((a: any) => a.campaignId === parseInt(selectedCampaign));

  // Calculate overall metrics
  const totalCalls = filteredAnalytics.reduce((sum: number, a: any) => sum + (a.totalCalls || 0), 0);
  const totalCompleted = filteredAnalytics.reduce((sum: number, a: any) => sum + (a.completedCalls || 0), 0);
  const avgResolutionRate = filteredAnalytics.length > 0
    ? Math.round(filteredAnalytics.reduce((sum: number, a: any) => sum + (a.resolutionRate || 0), 0) / filteredAnalytics.length)
    : 0;
  const avgHandleTime = filteredAnalytics.length > 0
    ? Math.round(filteredAnalytics.reduce((sum: number, a: any) => sum + (a.averageHandleTime || 0), 0) / filteredAnalytics.length)
    : 0;
  const totalEscalations = filteredAnalytics.reduce((sum: number, a: any) => sum + (a.escalationCount || 0), 0);

  // Prepare chart data
  const campaignComparisonData = filteredAnalytics.map((analytics: any) => {
    const campaign = campaigns.find((c: any) => c.id === analytics.campaignId);
    return {
      name: campaign?.title?.substring(0, 20) || `Campaign ${analytics.campaignId}`,
      completed: analytics.completedCalls,
      total: analytics.totalCalls,
      resolutionRate: analytics.resolutionRate,
    };
  });

  // District breakdown data (for selected campaign or aggregated)
  const districtData = selectedCampaign !== "all" && filteredAnalytics.length > 0
    ? Object.entries(filteredAnalytics[0].districtBreakdown || {}).map(([district, data]: [string, any]) => ({
        district,
        completed: data.completed,
        total: data.total,
        avgTime: Math.round(data.avgTime / 60), // Convert to minutes
      }))
    : [];

  // Performance distribution (for pie chart)
  const performanceData = [
    { name: "Completed", value: totalCompleted },
    { name: "Pending", value: totalCalls - totalCompleted },
  ];

  // Get AI insights from selected campaign
  const selectedAnalytics = selectedCampaign !== "all" && filteredAnalytics.length > 0
    ? filteredAnalytics[0]
    : null;
  const aiInsights = selectedAnalytics?.aiInsights;

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}m ${secs}s`;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold text-foreground">CCE Analytics</h1>
          <p className="text-muted-foreground mt-1">Campaign-wise performance and AI-powered insights</p>
        </div>
        <div className="flex gap-2">
          <Select value={selectedCampaign} onValueChange={setSelectedCampaign}>
            <SelectTrigger className="w-[280px]" data-testid="select-campaign-filter">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Completed Campaigns</SelectItem>
              {campaignsWithAnalytics.map((campaign: any) => (
                <SelectItem key={campaign.id} value={campaign.id.toString()}>
                  {campaign.title}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        <Card className="p-6" data-testid="card-total-calls">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
              <span className="material-icons text-primary">phone</span>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Total Calls</p>
              <p className="text-2xl font-bold text-foreground" data-testid="text-total-calls">{totalCalls}</p>
            </div>
          </div>
        </Card>

        <Card className="p-6" data-testid="card-completed-calls">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-green-500/10 flex items-center justify-center">
              <span className="material-icons text-green-600">check_circle</span>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Completed</p>
              <p className="text-2xl font-bold text-foreground" data-testid="text-completed-calls">{totalCompleted}</p>
            </div>
          </div>
          <div className="mt-2">
            <Progress value={totalCalls > 0 ? (totalCompleted / totalCalls) * 100 : 0} className="h-1" />
          </div>
        </Card>

        <Card className="p-6" data-testid="card-avg-handle-time">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center">
              <span className="material-icons text-blue-600">timer</span>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Avg Handle Time</p>
              <p className="text-2xl font-bold text-foreground" data-testid="text-avg-handle-time">{formatTime(avgHandleTime)}</p>
            </div>
          </div>
        </Card>

        <Card className="p-6" data-testid="card-resolution-rate">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-purple-500/10 flex items-center justify-center">
              <span className="material-icons text-purple-600">track_changes</span>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Resolution Rate</p>
              <p className="text-2xl font-bold text-foreground" data-testid="text-resolution-rate">{avgResolutionRate}%</p>
            </div>
          </div>
        </Card>

        <Card className="p-6" data-testid="card-escalations">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-orange-500/10 flex items-center justify-center">
              <span className="material-icons text-orange-600">priority_high</span>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Escalations</p>
              <p className="text-2xl font-bold text-foreground" data-testid="text-escalations">{totalEscalations}</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Campaign Comparison */}
        <Card className="p-6" data-testid="chart-campaign-performance">
          <h3 className="text-lg font-semibold text-foreground mb-4">Campaign Performance</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={campaignComparisonData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" tick={{ fontSize: 12 }} />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="completed" fill="#10b981" name="Completed Calls" />
              <Bar dataKey="total" fill="#3b82f6" name="Total Calls" />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        {/* Performance Distribution */}
        <Card className="p-6" data-testid="chart-status-distribution">
          <h3 className="text-lg font-semibold text-foreground mb-4">Call Status Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={performanceData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {performanceData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* District Breakdown (shown only for specific campaign) */}
      {selectedCampaign !== "all" && districtData.length > 0 && (
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-foreground mb-4">District-wise Breakdown</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={districtData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="district" />
              <YAxis yAxisId="left" />
              <YAxis yAxisId="right" orientation="right" />
              <Tooltip />
              <Legend />
              <Bar yAxisId="left" dataKey="completed" fill="#10b981" name="Completed Calls" />
              <Bar yAxisId="right" dataKey="avgTime" fill="#f59e0b" name="Avg Time (min)" />
            </BarChart>
          </ResponsiveContainer>
        </Card>
      )}

      {/* AI Insights Panel */}
      {aiInsights && (
        <Card className="p-6" data-testid="panel-ai-insights">
          <div className="flex items-center gap-2 mb-4">
            <span className="material-icons text-primary text-2xl">psychology</span>
            <h3 className="text-xl font-semibold text-foreground">AI-Powered Insights</h3>
            <Badge variant="outline" className="ml-auto" data-testid="badge-confidence">Confidence: {aiInsights.confidence}%</Badge>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Top Issues */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <span className="material-icons text-red-500">report_problem</span>
                <h4 className="font-semibold text-foreground">Top Issues Identified</h4>
              </div>
              <div className="space-y-2">
                {aiInsights.topIssues.map((issue: string, idx: number) => (
                  <div key={idx} className="bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-800 rounded-lg p-3" data-testid={`ai-issue-${idx}`}>
                    <p className="text-sm text-foreground">{issue}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Coaching Tips */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <span className="material-icons text-blue-500">school</span>
                <h4 className="font-semibold text-foreground">Coaching Tips</h4>
              </div>
              <div className="space-y-2">
                {aiInsights.coachingTips.map((tip: string, idx: number) => (
                  <div key={idx} className="bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-800 rounded-lg p-3" data-testid={`ai-tip-${idx}`}>
                    <p className="text-sm text-foreground">{tip}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Recommended Actions */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <span className="material-icons text-green-500">task_alt</span>
                <h4 className="font-semibold text-foreground">Recommended Actions</h4>
              </div>
              <div className="space-y-2">
                {aiInsights.recommendedActions.map((action: string, idx: number) => (
                  <div key={idx} className="bg-green-50 dark:bg-green-950/20 border border-green-200 dark:border-green-800 rounded-lg p-3 flex items-start gap-2" data-testid={`ai-action-${idx}`}>
                    <span className="material-icons text-green-600 text-sm mt-0.5">arrow_right</span>
                    <p className="text-sm text-foreground flex-1">{action}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <Separator className="my-6" />

          <div className="flex items-center justify-between">
            <p className="text-sm text-muted-foreground">
              AI insights generated based on historical call patterns and outcomes
            </p>
            <Button variant="outline" data-testid="button-export-insights">
              <span className="material-icons text-sm mr-1">download</span>
              Export Insights
            </Button>
          </div>
        </Card>
      )}

      {/* Campaign Details Table */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4">Campaign Details</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b">
                <th className="text-left p-3 text-sm font-semibold text-foreground">Campaign</th>
                <th className="text-left p-3 text-sm font-semibold text-foreground">Domain</th>
                <th className="text-center p-3 text-sm font-semibold text-foreground">Total Calls</th>
                <th className="text-center p-3 text-sm font-semibold text-foreground">Completed</th>
                <th className="text-center p-3 text-sm font-semibold text-foreground">Avg Time</th>
                <th className="text-center p-3 text-sm font-semibold text-foreground">Resolution %</th>
                <th className="text-center p-3 text-sm font-semibold text-foreground">Escalations</th>
              </tr>
            </thead>
            <tbody>
              {filteredAnalytics.map((analytics: any) => {
                const campaign = campaigns.find((c: any) => c.id === analytics.campaignId);
                return (
                  <tr key={analytics.id} className="border-b hover-elevate" data-testid={`row-analytics-${analytics.id}`}>
                    <td className="p-3">
                      <div>
                        <p className="text-sm font-medium text-foreground">{campaign?.title}</p>
                        <Badge variant="outline" className="text-xs mt-1">{campaign?.type}</Badge>
                      </div>
                    </td>
                    <td className="p-3">
                      <Badge variant="outline">{campaign?.domain}</Badge>
                    </td>
                    <td className="p-3 text-center text-foreground">{analytics.totalCalls}</td>
                    <td className="p-3 text-center">
                      <span className="text-green-600 font-medium">{analytics.completedCalls}</span>
                    </td>
                    <td className="p-3 text-center text-foreground">{formatTime(analytics.averageHandleTime)}</td>
                    <td className="p-3 text-center">
                      <div className="flex items-center justify-center gap-2">
                        <Progress value={analytics.resolutionRate} className="w-16 h-2" />
                        <span className="text-sm font-medium text-foreground">{analytics.resolutionRate}%</span>
                      </div>
                    </td>
                    <td className="p-3 text-center">
                      <Badge variant={analytics.escalationCount > 10 ? "destructive" : "outline"}>
                        {analytics.escalationCount}
                      </Badge>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
