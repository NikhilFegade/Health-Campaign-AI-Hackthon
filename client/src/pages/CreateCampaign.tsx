import { useState } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card } from "@/components/ui/card";
import CampaignStepIndicator from "@/components/CampaignStepIndicator";
import { useMutation } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

const domains = [
  "Maternal Health",
  "Child Health",
  "Family Planning",
  "Communicable Disease",
  "Routine Immunization",
  "Hospital Services",
  "Data Quality",
  "National Program"
];

const analysts = ["Joy", "Pradeep", "Rachna", "Akhilesh", "Pratibha"];

export default function CreateCampaign() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [currentStage, setCurrentStage] = useState(1);
  const [formData, setFormData] = useState({
    title: "",
    domain: "",
    type: "Push",
    analyst: "",
    problemStatement: "",
    suggestedAction: "",
    affectedFacilities: "",
    dataSource: "HMIS",
    period: "",
    totalCalls: "",
  });

  const createMutation = useMutation({
    mutationFn: async (data: any) => {
      return await apiRequest("POST", "/api/campaigns", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/campaigns"] });
      toast({
        title: "Campaign created successfully",
        description: "The campaign has been created and is ready for execution.",
      });
      setLocation("/campaigns");
    },
    onError: () => {
      toast({
        title: "Error creating campaign",
        description: "There was an error creating the campaign. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleNext = () => {
    if (currentStage < 8) {
      setCurrentStage(currentStage + 1);
    }
  };

  const handleBack = () => {
    if (currentStage > 1) {
      setCurrentStage(currentStage - 1);
    } else {
      setLocation("/campaigns");
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const today = new Date();
    const endDate = new Date(today.getTime() + 30 * 24 * 60 * 60 * 1000);
    
    createMutation.mutate({
      ...formData,
      status: currentStage === 8 ? "Active" : "Draft",
      currentStage,
      affectedFacilities: parseInt(formData.affectedFacilities) || 0,
      totalCalls: parseInt(formData.totalCalls) || parseInt(formData.affectedFacilities) || 0,
      callsCompleted: 0,
      startDate: today.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' }),
      endDate: endDate.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' }),
    });
  };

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
          <h1 className="text-3xl font-semibold text-foreground">Create Campaign</h1>
          <p className="text-muted-foreground mt-1">Define a new health campaign</p>
        </div>
        <Button
          variant="outline"
          onClick={handleBack}
          data-testid="button-back"
        >
          <span className="material-icons text-sm mr-1">arrow_back</span>
          Back to Campaigns
        </Button>
      </div>

      <CampaignStepIndicator currentStage={currentStage} steps={steps} />

      <Card className="p-8">
        <form onSubmit={handleSubmit} className="space-y-6">
          {currentStage === 1 && (
            <>
              <h2 className="text-xl font-semibold mb-4">Campaign Requisition & Identification</h2>
              
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium mb-2 block">Campaign Title *</label>
                  <Input
                    required
                    placeholder="Enter campaign title"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    data-testid="input-title"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium mb-2 block">Domain *</label>
                    <Select
                      required
                      value={formData.domain}
                      onValueChange={(value) => setFormData({ ...formData, domain: value })}
                    >
                      <SelectTrigger data-testid="select-domain">
                        <SelectValue placeholder="Select domain" />
                      </SelectTrigger>
                      <SelectContent>
                        {domains.map(domain => (
                          <SelectItem key={domain} value={domain}>{domain}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <label className="text-sm font-medium mb-2 block">Campaign Type *</label>
                    <Select
                      value={formData.type}
                      onValueChange={(value) => setFormData({ ...formData, type: value })}
                    >
                      <SelectTrigger data-testid="select-type">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Push">Push</SelectItem>
                        <SelectItem value="Pull">Pull</SelectItem>
                        <SelectItem value="Follow-up">Follow-up</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div>
                  <label className="text-sm font-medium mb-2 block">Problem Statement *</label>
                  <Textarea
                    required
                    placeholder="Describe the problem this campaign addresses"
                    value={formData.problemStatement}
                    onChange={(e) => setFormData({ ...formData, problemStatement: e.target.value })}
                    rows={3}
                    data-testid="input-problem"
                  />
                </div>
              </div>
            </>
          )}

          {currentStage === 2 && (
            <>
              <h2 className="text-xl font-semibold mb-4">Campaign Design</h2>
              
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium mb-2 block">Suggested Action *</label>
                  <Textarea
                    required
                    placeholder="Describe the action plan for this campaign"
                    value={formData.suggestedAction}
                    onChange={(e) => setFormData({ ...formData, suggestedAction: e.target.value })}
                    rows={3}
                    data-testid="input-action"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium mb-2 block">Data Analyst *</label>
                    <Select
                      required
                      value={formData.analyst}
                      onValueChange={(value) => setFormData({ ...formData, analyst: value })}
                    >
                      <SelectTrigger data-testid="select-analyst">
                        <SelectValue placeholder="Select analyst" />
                      </SelectTrigger>
                      <SelectContent>
                        {analysts.map(analyst => (
                          <SelectItem key={analyst} value={analyst}>{analyst}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <label className="text-sm font-medium mb-2 block">Data Source *</label>
                    <Select
                      value={formData.dataSource}
                      onValueChange={(value) => setFormData({ ...formData, dataSource: value })}
                    >
                      <SelectTrigger data-testid="select-source">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="HMIS">HMIS</SelectItem>
                        <SelectItem value="NCD">NCD</SelectItem>
                        <SelectItem value="UPKSK">UPKSK</SelectItem>
                        <SelectItem value="UDSP">UDSP</SelectItem>
                        <SelectItem value="FPLMIS">FPLMIS</SelectItem>
                        <SelectItem value="MANTRA">MANTRA</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium mb-2 block">Affected Facilities *</label>
                    <Input
                      required
                      type="number"
                      placeholder="Number of facilities"
                      value={formData.affectedFacilities}
                      onChange={(e) => setFormData({ ...formData, affectedFacilities: e.target.value })}
                      data-testid="input-facilities"
                    />
                  </div>

                  <div>
                    <label className="text-sm font-medium mb-2 block">Data Period *</label>
                    <Input
                      required
                      placeholder="e.g., Oct '24 - Dec '24"
                      value={formData.period}
                      onChange={(e) => setFormData({ ...formData, period: e.target.value })}
                      data-testid="input-period"
                    />
                  </div>
                </div>
              </div>
            </>
          )}

          {currentStage >= 3 && (
            <div className="text-center py-8">
              <span className="material-icons text-6xl text-primary mb-4">check_circle</span>
              <h3 className="text-lg font-semibold mb-2">Stage {currentStage}: {steps[currentStage - 1].title}</h3>
              <p className="text-muted-foreground">
                {currentStage === 3 && "Prepare resources and assign call operators"}
                {currentStage === 4 && "Execute campaign and make calls to facilities"}
                {currentStage === 5 && "Analyze call responses and identify patterns"}
                {currentStage === 6 && "Generate comprehensive campaign report"}
                {currentStage === 7 && "Share report with nodal officers"}
                {currentStage === 8 && "Follow-up on improvements and impact"}
              </p>
            </div>
          )}

          <div className="flex justify-between pt-6 border-t">
            <Button
              type="button"
              variant="outline"
              onClick={handleBack}
              data-testid="button-previous"
            >
              <span className="material-icons text-sm mr-1">arrow_back</span>
              {currentStage === 1 ? "Cancel" : "Previous"}
            </Button>
            
            <div className="flex gap-2">
              {currentStage < 8 ? (
                <Button
                  type="button"
                  onClick={handleNext}
                  data-testid="button-next"
                >
                  Next Stage
                  <span className="material-icons text-sm ml-1">arrow_forward</span>
                </Button>
              ) : (
                <Button
                  type="submit"
                  disabled={createMutation.isPending}
                  data-testid="button-create"
                >
                  {createMutation.isPending ? "Creating..." : "Create Campaign"}
                </Button>
              )}
            </div>
          </div>
        </form>
      </Card>
    </div>
  );
}
