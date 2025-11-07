import { useState } from "react";
import CampaignCard from "@/components/CampaignCard";
import FilterBar from "@/components/FilterBar";
import { Button } from "@/components/ui/button";

export default function Campaigns() {
  const [searchTerm, setSearchTerm] = useState("");

  // TODO: remove mock functionality
  const campaigns = [
    {
      id: "1",
      title: "Immunization Coverage Gap - District A",
      domain: "Routine Immunization",
      type: "Push" as const,
      status: "Active" as const,
      analyst: "Pradeep Kumar",
      startDate: "Jan 10, 2025",
      endDate: "Jan 25, 2025",
      callsCompleted: 145,
      totalCalls: 200,
    },
    {
      id: "2",
      title: "PPIUCD Service Availability",
      domain: "Family Planning",
      type: "Pull" as const,
      status: "Completed" as const,
      analyst: "Rachna Singh",
      startDate: "Dec 15, 2024",
      endDate: "Jan 5, 2025",
      callsCompleted: 320,
      totalCalls: 320,
    },
    {
      id: "3",
      title: "FRU-CHC Functionality Follow-up",
      domain: "Maternal Health",
      type: "Follow-up" as const,
      status: "Planning" as const,
      analyst: "Akhilesh Sharma",
      startDate: "Jan 20, 2025",
      endDate: "Feb 5, 2025",
    },
    {
      id: "4",
      title: "Dengue ELISA Testing",
      domain: "Communicable Disease",
      type: "Push" as const,
      status: "Active" as const,
      analyst: "Prarthana Gupta",
      startDate: "Jan 12, 2025",
      endDate: "Jan 28, 2025",
      callsCompleted: 78,
      totalCalls: 120,
    },
    {
      id: "5",
      title: "USG Service Provisioning",
      domain: "Hospital Services",
      type: "Pull" as const,
      status: "Draft" as const,
      analyst: "Pratibha Singh",
      startDate: "Jan 25, 2025",
      endDate: "Feb 10, 2025",
    },
    {
      id: "6",
      title: "Institutional Delivery Reporting",
      domain: "Maternal Health",
      type: "Push" as const,
      status: "Completed" as const,
      analyst: "Akhilesh Sharma",
      startDate: "Dec 1, 2024",
      endDate: "Dec 20, 2024",
      callsCompleted: 199,
      totalCalls: 199,
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold text-foreground">Campaigns</h1>
          <p className="text-muted-foreground mt-1">Manage and track all health campaigns</p>
        </div>
        <Button data-testid="button-create-new-campaign">
          <span className="material-icons text-sm mr-2">add</span>
          Create Campaign
        </Button>
      </div>

      <FilterBar
        onSearchChange={setSearchTerm}
        onStatusChange={(status) => console.log('Filter by status:', status)}
        onDomainChange={(domain) => console.log('Filter by domain:', domain)}
        onTypeChange={(type) => console.log('Filter by type:', type)}
        onAnalystChange={(analyst) => console.log('Filter by analyst:', analyst)}
        onReset={() => setSearchTerm("")}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {campaigns.map((campaign) => (
          <CampaignCard
            key={campaign.id}
            {...campaign}
            onView={(id) => console.log('View campaign:', id)}
            onEdit={(id) => console.log('Edit campaign:', id)}
          />
        ))}
      </div>

      {campaigns.length === 0 && (
        <div className="text-center py-12">
          <span className="material-icons text-6xl text-muted-foreground mb-4">campaign</span>
          <h3 className="text-lg font-medium text-foreground mb-2">No campaigns found</h3>
          <p className="text-muted-foreground mb-4">Create your first campaign to get started</p>
          <Button>
            <span className="material-icons text-sm mr-2">add</span>
            Create Campaign
          </Button>
        </div>
      )}
    </div>
  );
}
