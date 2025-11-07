import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useLocation } from "wouter";
import CampaignCard from "@/components/CampaignCard";
import FilterBar from "@/components/FilterBar";
import { Button } from "@/components/ui/button";

export default function Campaigns() {
  const [, setLocation] = useLocation();
  const [filters, setFilters] = useState({
    status: "all",
    domain: "all",
    type: "all",
    analyst: "all",
    search: "",
  });

  const { data: campaigns = [] } = useQuery({
    queryKey: ["/api/campaigns"],
  });

  const handleReset = () => {
    setFilters({
      status: "all",
      domain: "all",
      type: "all",
      analyst: "all",
      search: "",
    });
  };

  const filteredCampaigns = campaigns.filter((c: any) => {
    if (filters.status !== "all" && c.status.toLowerCase() !== filters.status) return false;
    if (filters.domain !== "all" && c.domain.toLowerCase().replace(/\s+/g, '-') !== filters.domain) return false;
    if (filters.type !== "all" && c.type.toLowerCase() !== filters.type) return false;
    if (filters.analyst !== "all" && c.analyst.toLowerCase() !== filters.analyst) return false;
    if (filters.search && !c.title.toLowerCase().includes(filters.search.toLowerCase())) return false;
    return true;
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold text-foreground">Campaigns</h1>
          <p className="text-muted-foreground mt-1">Manage and track all health campaigns</p>
        </div>
        <Button onClick={() => setLocation("/campaigns/new")} data-testid="button-create-new-campaign">
          <span className="material-icons text-sm mr-2">add</span>
          Create Campaign
        </Button>
      </div>

      <FilterBar
        onSearchChange={(search) => setFilters({ ...filters, search })}
        onStatusChange={(status) => setFilters({ ...filters, status })}
        onDomainChange={(domain) => setFilters({ ...filters, domain })}
        onTypeChange={(type) => setFilters({ ...filters, type })}
        onAnalystChange={(analyst) => setFilters({ ...filters, analyst })}
        onReset={handleReset}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCampaigns.map((campaign: any) => (
          <CampaignCard
            key={campaign.id}
            id={campaign.id.toString()}
            title={campaign.title}
            domain={campaign.domain}
            type={campaign.type}
            status={campaign.status}
            analyst={campaign.analyst}
            startDate={campaign.startDate}
            endDate={campaign.endDate}
            callsCompleted={campaign.callsCompleted}
            totalCalls={campaign.totalCalls}
            onView={(id) => setLocation(`/campaigns/${id}`)}
            onEdit={(id) => setLocation(`/campaigns/${id}/edit`)}
          />
        ))}
      </div>

      {filteredCampaigns.length === 0 && (
        <div className="text-center py-12">
          <span className="material-icons text-6xl text-muted-foreground mb-4">campaign</span>
          <h3 className="text-lg font-medium text-foreground mb-2">No campaigns found</h3>
          <p className="text-muted-foreground mb-4">
            {filters.status !== "all" || filters.domain !== "all" || filters.type !== "all" || filters.analyst !== "all" || filters.search
              ? "No campaigns match your filters. Try adjusting them."
              : "Create your first campaign to get started"}
          </p>
          {(filters.status !== "all" || filters.domain !== "all" || filters.type !== "all" || filters.analyst !== "all" || filters.search) ? (
            <Button onClick={handleReset}>
              <span className="material-icons text-sm mr-2">restart_alt</span>
              Reset Filters
            </Button>
          ) : (
            <Button onClick={() => setLocation("/campaigns/new")}>
              <span className="material-icons text-sm mr-2">add</span>
              Create Campaign
            </Button>
          )}
        </div>
      )}
    </div>
  );
}
