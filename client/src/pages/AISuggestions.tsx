import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useLocation } from "wouter";
import AIInsightCard from "@/components/AIInsightCard";
import FilterBar from "@/components/FilterBar";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

export default function AISuggestions() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [filters, setFilters] = useState({
    domain: "all",
    type: "all",
    search: "",
  });

  const { data: suggestions = [] } = useQuery({
    queryKey: ["/api/suggestions"],
  });

  const acceptMutation = useMutation({
    mutationFn: async (id: number) => {
      return await apiRequest("POST", `/api/suggestions/${id}/accept`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/suggestions"] });
      queryClient.invalidateQueries({ queryKey: ["/api/campaigns"] });
      toast({
        title: "Suggestion accepted",
        description: "Campaign created successfully from AI suggestion",
      });
      setLocation("/campaigns");
    },
  });

  const rejectMutation = useMutation({
    mutationFn: async (id: number) => {
      return await apiRequest("POST", `/api/suggestions/${id}/reject`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/suggestions"] });
      toast({
        title: "Suggestion rejected",
        description: "The suggestion has been marked as rejected",
      });
    },
  });

  const handleReset = () => {
    setFilters({
      domain: "all",
      type: "all",
      search: "",
    });
  };

  const handleModify = (suggestion: any) => {
    const queryParams = new URLSearchParams({
      title: suggestion.title,
      domain: suggestion.domain,
      type: suggestion.type,
      problemStatement: suggestion.problemStatement,
      suggestedAction: suggestion.suggestedAction,
      affectedFacilities: suggestion.affectedFacilities.toString(),
      dataSource: suggestion.dataSource,
      period: suggestion.period,
    });
    setLocation(`/campaigns/new?${queryParams.toString()}`);
  };

  const filteredSuggestions = suggestions.filter((s: any) => {
    if (s.status !== "pending") return false;
    
    // Domain filter - convert domain to lowercase with hyphens for comparison
    const domainFilterValue = filters.domain;
    if (domainFilterValue !== "all") {
      const campaignDomainNormalized = s.domain.toLowerCase().replace(/\s+/g, '-');
      if (campaignDomainNormalized !== domainFilterValue) return false;
    }
    
    // Type filter
    if (filters.type !== "all") {
      const typeFilterValue = filters.type.toLowerCase();
      const campaignTypeNormalized = s.type.toLowerCase().replace(/-/g, '');
      const filterTypeNormalized = typeFilterValue.replace(/-/g, '');
      if (campaignTypeNormalized !== filterTypeNormalized) return false;
    }
    
    // Search filter
    if (filters.search && !s.title.toLowerCase().includes(filters.search.toLowerCase())) return false;
    
    return true;
  });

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
            {filteredSuggestions.length} New Suggestions
          </Badge>
        </div>
      </div>

      <FilterBar
        onDomainChange={(domain) => setFilters({ ...filters, domain })}
        onTypeChange={(type) => setFilters({ ...filters, type })}
        onSearchChange={(search) => setFilters({ ...filters, search })}
        onReset={handleReset}
      />

      <div className="space-y-6">
        {filteredSuggestions.map((suggestion: any) => (
          <AIInsightCard
            key={suggestion.id}
            title={suggestion.title}
            domain={suggestion.domain}
            type={suggestion.type}
            confidence={suggestion.confidence}
            problemStatement={suggestion.problemStatement}
            suggestedAction={suggestion.suggestedAction}
            affectedFacilities={suggestion.affectedFacilities}
            dataSource={suggestion.dataSource}
            period={suggestion.period}
            onAccept={() => acceptMutation.mutate(suggestion.id)}
            onModify={() => handleModify(suggestion)}
            onReject={() => rejectMutation.mutate(suggestion.id)}
          />
        ))}
      </div>

      {filteredSuggestions.length === 0 && (
        <div className="text-center py-12">
          <span className="material-icons text-6xl text-muted-foreground mb-4">auto_awesome</span>
          <h3 className="text-lg font-medium text-foreground mb-2">No suggestions available</h3>
          <p className="text-muted-foreground mb-4">
            {filters.domain !== "all" || filters.type !== "all" || filters.search 
              ? "No suggestions match your filters. Try adjusting them."
              : "Upload data to get AI-powered campaign suggestions"}
          </p>
          {(filters.domain !== "all" || filters.type !== "all" || filters.search) ? (
            <Button onClick={handleReset} data-testid="button-reset-filters-empty">
              <span className="material-icons text-sm mr-2">restart_alt</span>
              Reset Filters
            </Button>
          ) : (
            <Button onClick={() => setLocation("/data-integration")} data-testid="button-upload-data">
              <span className="material-icons text-sm mr-2">upload</span>
              Upload Data
            </Button>
          )}
        </div>
      )}
    </div>
  );
}
