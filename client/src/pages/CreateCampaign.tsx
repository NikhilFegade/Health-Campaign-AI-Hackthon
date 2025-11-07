import { useState, useEffect } from "react";
import { useLocation, useRoute } from "wouter";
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
import { useMutation, useQuery } from "@tanstack/react-query";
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
  const [, params] = useRoute("/campaigns/:id/edit");
  const { toast } = useToast();
  const isEditMode = !!params?.id;
  
  // Get URL parameters for pre-population
  const urlParams = new URLSearchParams(window.location.search);
  const initialFormData = {
    title: urlParams.get('title') || "",
    domain: urlParams.get('domain') || "",
    type: urlParams.get('type') || "Push",
    analyst: urlParams.get('analyst') || "",
    problemStatement: urlParams.get('problemStatement') || "",
    suggestedAction: urlParams.get('suggestedAction') || "",
    affectedFacilities: urlParams.get('affectedFacilities') || "",
    dataSource: urlParams.get('dataSource') || "HMIS",
    period: urlParams.get('period') || "",
    totalCalls: urlParams.get('totalCalls') || "",
  };
  
  const [currentStage, setCurrentStage] = useState(1);
  const [formData, setFormData] = useState(initialFormData);
  const [existingCampaign, setExistingCampaign] = useState<any>(null);

  // Fetch existing campaign data in edit mode
  const { data: campaigns = [] } = useQuery({
    queryKey: ["/api/campaigns"],
    enabled: isEditMode,
  });

  // Load campaign data into form when in edit mode
  useEffect(() => {
    if (isEditMode && campaigns.length > 0) {
      const campaign = campaigns.find((c: any) => c.id.toString() === params?.id);
      if (campaign) {
        setExistingCampaign(campaign);
        setFormData({
          title: campaign.title || "",
          domain: campaign.domain || "",
          type: campaign.type || "Push",
          analyst: campaign.analyst || "",
          problemStatement: campaign.problemStatement || "",
          suggestedAction: campaign.suggestedAction || "",
          affectedFacilities: campaign.affectedFacilities?.toString() || "",
          dataSource: campaign.dataSource || "HMIS",
          period: campaign.period || "",
          totalCalls: campaign.totalCalls?.toString() || "",
        });
        setCurrentStage(campaign.currentStage || 1);
      }
    }
  }, [isEditMode, campaigns, params?.id]);

  const createMutation = useMutation({
    mutationFn: async (data: any) => {
      if (isEditMode) {
        return await apiRequest("PUT", `/api/campaigns/${params?.id}`, data);
      }
      return await apiRequest("POST", "/api/campaigns", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/campaigns"] });
      toast({
        title: isEditMode ? "Campaign updated successfully" : "Campaign created successfully",
        description: isEditMode ? "The campaign has been updated." : "The campaign has been created and is ready for execution.",
      });
      setLocation("/campaigns");
    },
    onError: () => {
      toast({
        title: `Error ${isEditMode ? 'updating' : 'creating'} campaign`,
        description: `There was an error ${isEditMode ? 'updating' : 'creating'} the campaign. Please try again.`,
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
    
    if (isEditMode && existingCampaign) {
      // When editing, preserve existing data and only update editable fields
      createMutation.mutate({
        ...existingCampaign,
        ...formData,
        currentStage,
        affectedFacilities: parseInt(formData.affectedFacilities) || 0,
        totalCalls: parseInt(formData.totalCalls) || parseInt(formData.affectedFacilities) || 0,
      });
    } else {
      // When creating, set all new fields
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
    }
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
          <h1 className="text-3xl font-semibold text-foreground">{isEditMode ? 'Edit Campaign' : 'Create Campaign'}</h1>
          <p className="text-muted-foreground mt-1">{isEditMode ? 'Update campaign details' : 'Define a new health campaign'}</p>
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

          {currentStage === 3 && (
            <>
              <h2 className="text-xl font-semibold mb-4">Preparation of Campaign Execution</h2>
              <div className="space-y-4">
                <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                  <h3 className="font-semibold text-blue-900 mb-2">Preparation Checklist</h3>
                  <ul className="text-sm text-blue-700 space-y-1 list-disc list-inside">
                    <li>Assign call operators based on campaign type ({formData.type})</li>
                    <li>Prepare call scripts and question templates</li>
                    <li>Upload facility list ({formData.affectedFacilities} facilities)</li>
                    <li>Schedule call execution timeline</li>
                    <li>Set up data collection forms</li>
                  </ul>
                </div>
                <div>
                  <label className="text-sm font-medium mb-2 block">Total Calls to Execute *</label>
                  <Input
                    required
                    type="number"
                    placeholder="Number of calls"
                    value={formData.totalCalls}
                    onChange={(e) => setFormData({ ...formData, totalCalls: e.target.value })}
                    data-testid="input-total-calls"
                  />
                </div>
              </div>
            </>
          )}

          {currentStage === 4 && (
            <>
              <h2 className="text-xl font-semibold mb-4">Campaign Execution & Calling</h2>
              <div className="text-center py-6">
                <span className="material-icons text-6xl text-primary mb-4">phone_in_talk</span>
                <h3 className="text-lg font-semibold mb-2">Ready for Call Execution</h3>
                <p className="text-muted-foreground mb-4">
                  Campaign will be activated for CCE operators to execute {formData.totalCalls || formData.affectedFacilities} calls.
                  <br/>Monitor progress in CCE Console once campaign is created.
                </p>
              </div>
            </>
          )}

          {currentStage === 5 && (
            <>
              <h2 className="text-xl font-semibold mb-4">Campaign Analysis</h2>
              <div className="space-y-4">
                <div className="p-4 bg-purple-50 border border-purple-200 rounded-lg">
                  <h3 className="font-semibold text-purple-900 mb-2">Analysis Steps</h3>
                  <ul className="text-sm text-purple-700 space-y-1 list-disc list-inside">
                    <li>Review call outcomes and response patterns</li>
                    <li>Classify root causes using AI/NLP</li>
                    <li>Identify facilities showing improvement</li>
                    <li>Calculate success metrics and completion rates</li>
                    <li>Generate insights for reporting</li>
                  </ul>
                </div>

                <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                  <h3 className="font-semibold text-blue-900 mb-3">AI-Suggested Analysis for {formData.domain}</h3>
                  <div className="space-y-2 text-sm text-blue-700">
                    <div className="flex items-start gap-2">
                      <span className="material-icons text-sm mt-0.5">auto_awesome</span>
                      <div>
                        <p className="font-medium">Root Cause Patterns Detected:</p>
                        <p className="text-blue-600 mt-1">
                          {formData.domain === "Maternal Health" && "HR shortage (38%), Infrastructure gaps (25%), Awareness issues (22%), Equipment unavailability (15%)"}
                          {formData.domain === "Child Health" && "Vaccine supply chain (32%), Cold chain issues (28%), Staff training gaps (23%), Community resistance (17%)"}
                          {formData.domain === "Family Planning" && "Training needs (42%), Reporting gaps (31%), HR issues (18%), Supply constraints (9%)"}
                          {formData.domain === "Hospital Services" && "Equipment malfunction (35%), Staff shortage (30%), Outsourcing issues (20%), Budget constraints (15%)"}
                          {formData.domain === "Communicable Disease" && "Testing capacity (40%), Reporting delays (28%), Diagnostic equipment (18%), Awareness gaps (14%)"}
                          {formData.domain === "Routine Immunization" && "Vaccine availability (35%), Cold chain failures (30%), Dropout tracking (20%), Community mobilization (15%)"}
                          {formData.domain === "Data Quality" && "Data entry errors (45%), System training (25%), Validation gaps (18%), Connectivity issues (12%)"}
                          {formData.domain === "National Program" && "Program awareness (38%), Screening protocols (27%), Referral linkages (20%), Community engagement (15%)"}
                          {!formData.domain && "Select a domain to view AI-suggested root cause patterns"}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-2 mt-3">
                      <span className="material-icons text-sm mt-0.5">trending_up</span>
                      <div>
                        <p className="font-medium">Expected Improvement Areas:</p>
                        <p className="text-blue-600 mt-1">
                          Facilities with adequate resources show 60-75% improvement rate. Priority actions should focus on facilities with solvable barriers.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}

          {currentStage === 6 && (
            <>
              <h2 className="text-xl font-semibold mb-4">Campaign Reporting</h2>
              <div className="space-y-4">
                <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                  <h3 className="font-semibold text-green-900 mb-2">Report Components</h3>
                  <ul className="text-sm text-green-700 space-y-2 list-disc list-inside">
                    <li><strong>Executive Summary with Key Findings:</strong> High-level overview of campaign outcomes, call completion rate, and primary insights for leadership review</li>
                    <li><strong>Before-After Comparison Visualizations:</strong> Charts showing service delivery metrics before intervention vs. current status across affected facilities</li>
                    <li><strong>Root Cause Analysis with Evidence:</strong> Categorized barriers identified through calls with supporting data and facility-specific examples</li>
                    <li><strong>Facility-wise Improvement Status:</strong> Detailed table listing each facility's progress, challenges addressed, and remaining gaps</li>
                    <li><strong>Recommendations for Nodal Officers:</strong> Actionable next steps, resource allocation suggestions, and timeline for follow-up interventions</li>
                  </ul>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-3 bg-white border rounded-md">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="material-icons text-sm text-green-600">assessment</span>
                      <p className="text-sm font-medium">Report Format</p>
                    </div>
                    <p className="text-xs text-muted-foreground">PDF report with interactive dashboards</p>
                  </div>
                  <div className="p-3 bg-white border rounded-md">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="material-icons text-sm text-green-600">schedule</span>
                      <p className="text-sm font-medium">Generation Time</p>
                    </div>
                    <p className="text-xs text-muted-foreground">Auto-generated within 24 hours of completion</p>
                  </div>
                </div>
              </div>
            </>
          )}

          {currentStage === 7 && (
            <>
              <h2 className="text-xl font-semibold mb-4">Report Sharing</h2>
              <div className="space-y-4">
                <div className="p-4 bg-orange-50 border border-orange-200 rounded-lg">
                  <h3 className="font-semibold text-orange-900 mb-2">Sharing Actions</h3>
                  <div className="space-y-3 text-sm text-orange-700">
                    <div className="flex items-start gap-2">
                      <span className="material-icons text-sm mt-0.5">share</span>
                      <div>
                        <p className="font-medium">Share report with district nodal officers</p>
                        <p className="text-orange-600 text-xs mt-0.5">Email distribution with executive summary to all {formData.affectedFacilities || "affected"} facility nodal officers</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-2">
                      <span className="material-icons text-sm mt-0.5">send</span>
                      <div>
                        <p className="font-medium">Circulate to state program managers</p>
                        <p className="text-orange-600 text-xs mt-0.5">Share comprehensive report with state-level program managers for {formData.domain} domain</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-2">
                      <span className="material-icons text-sm mt-0.5">dashboard</span>
                      <div>
                        <p className="font-medium">Update mission dashboard</p>
                        <p className="text-orange-600 text-xs mt-0.5">Publish key metrics and insights to state health mission monitoring dashboard</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-2">
                      <span className="material-icons text-sm mt-0.5">archive</span>
                      <div>
                        <p className="font-medium">Archive for future reference</p>
                        <p className="text-orange-600 text-xs mt-0.5">Store campaign data and reports in central repository for future analysis and benchmarking</p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-3">
                  <div className="p-3 bg-white border rounded-md text-center">
                    <p className="text-2xl font-bold text-orange-600">3-5</p>
                    <p className="text-xs text-muted-foreground mt-1">Business days for distribution</p>
                  </div>
                  <div className="p-3 bg-white border rounded-md text-center">
                    <p className="text-2xl font-bold text-orange-600">100%</p>
                    <p className="text-xs text-muted-foreground mt-1">Stakeholder coverage</p>
                  </div>
                  <div className="p-3 bg-white border rounded-md text-center">
                    <p className="text-2xl font-bold text-orange-600">24/7</p>
                    <p className="text-xs text-muted-foreground mt-1">Dashboard availability</p>
                  </div>
                </div>
              </div>
            </>
          )}

          {currentStage === 8 && (
            <>
              <h2 className="text-xl font-semibold mb-4">Follow-Up & Impact Assessment</h2>
              <div className="p-4 bg-indigo-50 border border-indigo-200 rounded-lg">
                <h3 className="font-semibold text-indigo-900 mb-2">Follow-Up Activities</h3>
                <ul className="text-sm text-indigo-700 space-y-1 list-disc list-inside">
                  <li>Schedule follow-up calls (if needed)</li>
                  <li>Track improvements over next reporting period</li>
                  <li>Measure campaign impact against KPIs</li>
                  <li>Document lessons learned</li>
                  <li>Plan next steps or repeat campaigns</li>
                </ul>
              </div>
            </>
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
                  {createMutation.isPending ? (isEditMode ? "Updating..." : "Creating...") : (isEditMode ? "Update Campaign" : "Create Campaign")}
                </Button>
              )}
            </div>
          </div>
        </form>
      </Card>
    </div>
  );
}
