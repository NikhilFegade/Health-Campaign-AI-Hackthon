import { useRoute, useLocation } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import CampaignStepIndicator from "@/components/CampaignStepIndicator";

export default function CampaignDetails() {
  const [, params] = useRoute("/campaigns/:id");
  const [, setLocation] = useLocation();
  const campaignId = params?.id;

  const { data: campaigns = [] } = useQuery({
    queryKey: ["/api/campaigns"],
  });

  const campaign = campaigns.find((c: any) => c.id.toString() === campaignId);

  if (!campaign) {
    return (
      <div className="space-y-6">
        <div className="text-center py-12">
          <span className="material-icons text-6xl text-muted-foreground mb-4">campaign</span>
          <h3 className="text-lg font-medium text-foreground mb-2">Campaign not found</h3>
          <Button onClick={() => setLocation("/campaigns")}>
            <span className="material-icons text-sm mr-2">arrow_back</span>
            Back to Campaigns
          </Button>
        </div>
      </div>
    );
  }

  const steps = [
    { number: 1, title: "Campaign Requisition", subtitle: "& Identification" },
    { number: 2, title: "Campaign Design", subtitle: "" },
    { number: 3, title: "Preparation", subtitle: "of Campaign Execution" },
    { number: 4, title: "Campaign Execution", subtitle: "& Calling" },
    { number: 5, title: "Campaign Analysis", subtitle: "" },
    { number: 6, title: "Campaign Reporting", subtitle: "" },
    { number: 7, title: "Report Sharing", subtitle: "" },
    { number: 8, title: "Follow-Up", subtitle: "& Impact Assessment" },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold text-foreground">{campaign.title}</h1>
          <p className="text-muted-foreground mt-1">Campaign Details</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => setLocation("/campaigns")}>
            <span className="material-icons text-sm mr-2">arrow_back</span>
            Back
          </Button>
          <Button onClick={() => setLocation(`/campaigns/${campaignId}/edit`)}>
            <span className="material-icons text-sm mr-2">edit</span>
            Edit
          </Button>
        </div>
      </div>

      <CampaignStepIndicator steps={steps} currentStep={campaign.currentStage || 1} />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="p-6">
          <h3 className="text-sm font-medium text-muted-foreground mb-2">Domain</h3>
          <p className="text-lg font-semibold text-foreground">{campaign.domain}</p>
        </Card>
        <Card className="p-6">
          <h3 className="text-sm font-medium text-muted-foreground mb-2">Type</h3>
          <Badge variant="outline">{campaign.type}</Badge>
        </Card>
        <Card className="p-6">
          <h3 className="text-sm font-medium text-muted-foreground mb-2">Status</h3>
          <Badge variant="outline" className={
            campaign.status === "Completed" ? "bg-green-50 text-green-700 border-green-200" :
            campaign.status === "Active" ? "bg-blue-50 text-blue-700 border-blue-200" :
            "bg-gray-50 text-gray-700 border-gray-200"
          }>{campaign.status}</Badge>
        </Card>
      </div>

      <Card className="p-6">
        <h2 className="text-xl font-semibold text-foreground mb-4">Campaign Information</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h3 className="text-sm font-medium text-muted-foreground mb-2">Analyst</h3>
            <p className="text-base text-foreground">{campaign.analyst}</p>
          </div>
          <div>
            <h3 className="text-sm font-medium text-muted-foreground mb-2">Data Source</h3>
            <p className="text-base text-foreground">{campaign.dataSource}</p>
          </div>
          <div>
            <h3 className="text-sm font-medium text-muted-foreground mb-2">Period</h3>
            <p className="text-base text-foreground">{campaign.period}</p>
          </div>
          <div>
            <h3 className="text-sm font-medium text-muted-foreground mb-2">Affected Facilities</h3>
            <p className="text-base text-foreground">{campaign.affectedFacilities}</p>
          </div>
          <div>
            <h3 className="text-sm font-medium text-muted-foreground mb-2">Start Date</h3>
            <p className="text-base text-foreground">{campaign.startDate}</p>
          </div>
          <div>
            <h3 className="text-sm font-medium text-muted-foreground mb-2">End Date</h3>
            <p className="text-base text-foreground">{campaign.endDate}</p>
          </div>
        </div>

        <div className="mt-6">
          <h3 className="text-sm font-medium text-muted-foreground mb-2">Problem Statement</h3>
          <p className="text-base text-foreground">{campaign.problemStatement}</p>
        </div>

        <div className="mt-4">
          <h3 className="text-sm font-medium text-muted-foreground mb-2">Suggested Action</h3>
          <p className="text-base text-foreground">{campaign.suggestedAction}</p>
        </div>
      </Card>

      <Card className="p-6">
        <h2 className="text-xl font-semibold text-foreground mb-4">Call Progress</h2>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-muted-foreground">Calls Completed</span>
            <span className="text-2xl font-bold text-foreground">{campaign.callsCompleted} / {campaign.totalCalls}</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3">
            <div
              className="bg-primary h-3 rounded-full transition-all"
              style={{ width: `${(campaign.callsCompleted / campaign.totalCalls) * 100}%` }}
            />
          </div>
          <p className="text-sm text-muted-foreground">
            {((campaign.callsCompleted / campaign.totalCalls) * 100).toFixed(1)}% completion rate
          </p>
        </div>
      </Card>
    </div>
  );
}
