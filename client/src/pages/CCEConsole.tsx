import CallQueueItem from "@/components/CallQueueItem";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import DashboardMetricCard from "@/components/DashboardMetricCard";

export default function CCEConsole() {
  // TODO: remove mock functionality
  const callQueue = [
    {
      id: "1",
      facilityName: "District Hospital Lucknow",
      facilityType: "CHC",
      district: "Lucknow",
      campaignType: "Push" as const,
      priority: "High" as const,
      expectedDuration: "15 min",
    },
    {
      id: "2",
      facilityName: "Primary Health Centre Gomti Nagar",
      facilityType: "PHC",
      district: "Lucknow",
      campaignType: "Follow-up" as const,
      priority: "Medium" as const,
      expectedDuration: "10 min",
    },
    {
      id: "3",
      facilityName: "Community Health Center Alambagh",
      facilityType: "CHC",
      district: "Lucknow",
      campaignType: "Pull" as const,
      priority: "Low" as const,
      expectedDuration: "12 min",
    },
    {
      id: "4",
      facilityName: "PHC Hazratganj",
      facilityType: "PHC",
      district: "Lucknow",
      campaignType: "Push" as const,
      priority: "High" as const,
      expectedDuration: "14 min",
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-semibold text-foreground">CCE Console</h1>
        <p className="text-muted-foreground mt-1">Call execution and response capture</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <DashboardMetricCard
          title="Today's Calls"
          value="24"
          icon="phone"
        />
        <DashboardMetricCard
          title="Completed"
          value="12"
          icon="check_circle"
          trend={{ value: "50%", isPositive: true }}
        />
        <DashboardMetricCard
          title="In Queue"
          value="12"
          icon="pending"
        />
        <DashboardMetricCard
          title="Avg Duration"
          value="13m"
          icon="schedule"
        />
      </div>

      <Card className="p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-semibold text-foreground">Call Queue</h2>
            <p className="text-sm text-muted-foreground mt-1">Assigned calls for today</p>
          </div>
          <div className="flex gap-2">
            <Badge variant="outline" className="bg-red-50 text-red-700 border-red-200">
              <span className="material-icons text-sm mr-1">priority_high</span>
              2 High Priority
            </Badge>
          </div>
        </div>

        <div className="space-y-4">
          {callQueue.map((call) => (
            <CallQueueItem
              key={call.id}
              {...call}
              onStartCall={(id) => console.log('Start call:', id)}
            />
          ))}
        </div>
      </Card>

      <Card className="p-6">
        <div className="flex items-start gap-4">
          <span className="material-icons text-2xl text-blue-500">info</span>
          <div>
            <h3 className="text-base font-semibold text-foreground mb-2">Call Guidelines</h3>
            <ul className="text-sm text-muted-foreground space-y-1 list-disc list-inside">
              <li>Review the campaign script before starting each call</li>
              <li>Log call outcomes accurately (Connected, Not Answered, Busy, etc.)</li>
              <li>Capture detailed notes about facility responses and issues</li>
              <li>Upload supporting documents or photos when relevant</li>
              <li>Mark priority calls within 2 hours of assignment</li>
            </ul>
          </div>
        </div>
      </Card>
    </div>
  );
}
