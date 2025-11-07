import { useState } from "react";
import AIInsightCard from "@/components/AIInsightCard";
import FilterBar from "@/components/FilterBar";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export default function AISuggestions() {
  const [filter, setFilter] = useState("all");

  // TODO: remove mock functionality
  const suggestions = [
    {
      id: "1",
      title: "Low PPIUCD Insertion at Delivery Points",
      domain: "Family Planning",
      type: "Push" as const,
      confidence: 87,
      problemStatement: "154 facilities (10 CHCs and 144 PHCs) across 117 blocks are conducting more than 3 deliveries per month but are not providing PPIUCD insertion services.",
      suggestedAction: "Conduct targeted calls to facility MOICs to identify barriers (training needs, HR issues, reporting gaps) and provide immediate remedial support.",
      affectedFacilities: 154,
      dataSource: "HMIS",
      period: "Oct '24 - Aug '25"
    },
    {
      id: "2",
      title: "Inconsistent FRU-CHC Performance",
      domain: "Maternal Health",
      type: "Follow-up" as const,
      confidence: 92,
      problemStatement: "180 CHC FRUs are performing C-section deliveries inconsistently (in ≤5 months out of 11 months). Out of these, 38 CHC FRUs have both required HR (Anesthetist & Gynecologist).",
      suggestedAction: "Follow-up campaign to understand operational barriers at facilities with adequate HR but inconsistent service delivery.",
      affectedFacilities: 180,
      dataSource: "HMIS",
      period: "Oct '24 - Aug '25"
    },
    {
      id: "3",
      title: "USG Service Availability Gap",
      domain: "Hospital Services",
      type: "Push" as const,
      confidence: 85,
      problemStatement: "467 CHCs out of 942 CHCs are not providing USG services neither in-house nor outsource. Of these, 24 CHCs have USG machines but are not operational.",
      suggestedAction: "Initiate calls to understand reasons for non-operational USG services and facilitate immediate corrective measures.",
      affectedFacilities: 467,
      dataSource: "UPKSK",
      period: "Nov '24"
    },
    {
      id: "4",
      title: "Dengue ELISA Testing Below Average",
      domain: "Communicable Disease",
      type: "Pull" as const,
      confidence: 78,
      problemStatement: "32 districts conducted ELISA tests less than state average during May-October 2023 when dengue cases were on rise.",
      suggestedAction: "Pull campaign to understand testing capacity constraints and data reporting gaps at district level.",
      affectedFacilities: 32,
      dataSource: "UDSP",
      period: "May - Oct '23"
    }
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold text-foreground">AI Campaign Suggestions</h1>
          <p className="text-muted-foreground mt-1">AI-powered campaign recommendations based on data analysis</p>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
            <span className="material-icons text-sm mr-1">check_circle</span>
            {suggestions.length} New Suggestions
          </Badge>
        </div>
      </div>

      <FilterBar
        onDomainChange={(domain) => setFilter(domain)}
        onReset={() => setFilter("all")}
      />

      <div className="space-y-6">
        {suggestions.map((suggestion) => (
          <AIInsightCard
            key={suggestion.id}
            {...suggestion}
            onAccept={() => console.log('Accept:', suggestion.id)}
            onModify={() => console.log('Modify:', suggestion.id)}
            onReject={() => console.log('Reject:', suggestion.id)}
          />
        ))}
      </div>

      {suggestions.length === 0 && (
        <div className="text-center py-12">
          <span className="material-icons text-6xl text-muted-foreground mb-4">auto_awesome</span>
          <h3 className="text-lg font-medium text-foreground mb-2">No suggestions available</h3>
          <p className="text-muted-foreground mb-4">Upload data to get AI-powered campaign suggestions</p>
          <Button data-testid="button-upload-data">
            <span className="material-icons text-sm mr-2">upload</span>
            Upload Data
          </Button>
        </div>
      )}
    </div>
  );
}
