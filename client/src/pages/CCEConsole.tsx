import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import CallQueueItem from "@/components/CallQueueItem";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import DashboardMetricCard from "@/components/DashboardMetricCard";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

export default function CCEConsole() {
  const { toast } = useToast();
  const [activeCall, setActiveCall] = useState<any>(null);
  const [callDuration, setCallDuration] = useState(0);
  const [notes, setNotes] = useState("");
  const [viewingScript, setViewingScript] = useState<any>(null);

  const { data: calls = [] } = useQuery<any[]>({
    queryKey: ["/api/calls"],
  });

  const pendingCalls = calls.filter((c: any) => c.status === "pending");
  const completedCalls = calls.filter((c: any) => c.status === "completed");
  const avgDuration = completedCalls.length > 0
    ? Math.round(completedCalls.reduce((sum: number, c: any) => sum + (c.actualDuration || 0), 0) / completedCalls.length / 60)
    : 0;

  const { data: campaigns = [] } = useQuery<any[]>({
    queryKey: ["/api/campaigns"],
  });

  const startCallMutation = useMutation({
    mutationFn: async (id: number) => {
      return await apiRequest("POST", `/api/calls/${id}/start`);
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["/api/calls"] });
      setActiveCall(data);
      setCallDuration(0);
      
      const interval = setInterval(() => {
        setCallDuration(prev => prev + 1);
      }, 1000);
      
      (data as any).timerInterval = interval;
    },
  });

  const getCampaignForCall = (call: any) => {
    return campaigns.find((c: any) => c.id === call.campaignId);
  };

  const getSuggestedQuestions = (campaignType: string, campaign: any) => {
    const baseQuestions = [
      "Is your facility currently providing the service mentioned?",
      "What are the main challenges you're facing in service delivery?",
      "Do you have adequate staff and resources?",
    ];

    if (campaignType === "Push") {
      return [
        ...baseQuestions,
        "Are you aware of the performance indicators for this service?",
        "What support do you need to improve service delivery?",
        "When can you start implementing improvements?",
      ];
    } else if (campaignType === "Pull") {
      return [
        ...baseQuestions,
        "What specific data or reporting issues are you facing?",
        "How can we help address the identified gaps?",
        "Do you need additional training or resources?",
      ];
    } else {
      return [
        ...baseQuestions,
        "What improvements have been made since last contact?",
        "Are there any remaining challenges?",
        "What additional support is needed for sustained improvement?",
      ];
    }
  };

  const completeCallMutation = useMutation({
    mutationFn: async ({ id, outcome, notes }: { id: number; outcome: string; notes: string }) => {
      return await apiRequest("POST", `/api/calls/${id}/complete`, { outcome, notes, responses: {} });
    },
    onSuccess: () => {
      if (activeCall?.timerInterval) {
        clearInterval(activeCall.timerInterval);
      }
      queryClient.invalidateQueries({ queryKey: ["/api/calls"] });
      queryClient.invalidateQueries({ queryKey: ["/api/campaigns"] });
      setActiveCall(null);
      setCallDuration(0);
      setNotes("");
      toast({
        title: "Call completed",
        description: "Call has been logged successfully",
      });
    },
  });

  const handleStartCall = (id: string) => {
    startCallMutation.mutate(parseInt(id));
  };

  const handleCompleteCall = (outcome: string) => {
    if (activeCall) {
      completeCallMutation.mutate({
        id: activeCall.id,
        outcome,
        notes,
      });
    }
  };

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-semibold text-foreground">CCE Console</h1>
        <p className="text-muted-foreground mt-1">Call execution and response capture</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <DashboardMetricCard
          title="Today's Calls"
          value={calls.length}
          icon="phone"
        />
        <DashboardMetricCard
          title="Completed"
          value={completedCalls.length}
          icon="check_circle"
          trend={{ value: `${calls.length > 0 ? Math.round((completedCalls.length / calls.length) * 100) : 0}%`, isPositive: true }}
        />
        <DashboardMetricCard
          title="In Queue"
          value={pendingCalls.length}
          icon="pending"
        />
        <DashboardMetricCard
          title="Avg Duration"
          value={`${avgDuration}m`}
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
              {pendingCalls.filter((c: any) => c.priority === "High").length} High Priority
            </Badge>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {pendingCalls.map((call: any) => (
            <Card key={call.id} className="p-4 hover-elevate" data-testid={`card-call-${call.id}`}>
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex-1">
                    <h3 className="font-semibold text-foreground">{call.facilityName}</h3>
                    <p className="text-xs text-muted-foreground mt-0.5">{call.district} • {call.facilityType}</p>
                  </div>
                  <Badge variant="outline" className={
                    call.priority === "High" ? "bg-red-50 text-red-700 border-red-200" :
                    call.priority === "Medium" ? "bg-orange-50 text-orange-700 border-orange-200" :
                    "bg-blue-50 text-blue-700 border-blue-200"
                  }>
                    {call.priority}
                  </Badge>
                </div>
                
                <div className="flex items-center gap-3 text-xs text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <span className="material-icons text-sm">campaign</span>
                    <span>{call.campaignType}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <span className="material-icons text-sm">schedule</span>
                    <span>{call.expectedDuration}m</span>
                  </div>
                </div>

                <div className="flex gap-2">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => setViewingScript(call)}
                    data-testid={`button-view-script-${call.id}`}
                  >
                    <span className="material-icons text-sm mr-1">description</span>
                    View Script
                  </Button>
                  <Button
                    size="sm"
                    variant="default"
                    onClick={() => handleStartCall(call.id.toString())}
                    data-testid={`button-start-${call.id}`}
                  >
                    <span className="material-icons text-sm mr-1">phone</span>
                    Start Call
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {pendingCalls.length === 0 && (
          <div className="text-center py-12">
            <span className="material-icons text-6xl text-muted-foreground mb-4">check_circle</span>
            <h3 className="text-lg font-medium text-foreground mb-2">All calls completed!</h3>
            <p className="text-muted-foreground">Great work! No pending calls in the queue.</p>
          </div>
        )}
      </Card>

      <Dialog open={!!activeCall} onOpenChange={(open) => !open && setActiveCall(null)}>
        <DialogContent className="max-w-3xl">
          <DialogHeader>
            <DialogTitle>Active Call</DialogTitle>
            <DialogDescription>
              {activeCall?.facilityName} • {formatDuration(callDuration)}
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            {activeCall && (
              <>
                <Card className="p-4 bg-purple-50 border-purple-200">
                  <h3 className="font-semibold mb-1 text-purple-900">Campaign Context</h3>
                  <p className="text-sm font-medium text-purple-800">
                    {getCampaignForCall(activeCall)?.title || "Campaign"}
                  </p>
                  <p className="text-xs text-purple-600 mt-1">
                    Type: {activeCall.campaignType} • Domain: {getCampaignForCall(activeCall)?.domain}
                  </p>
                </Card>

                <Card className="p-4 bg-blue-50 border-blue-200">
                  <h3 className="font-semibold mb-2">Call Script</h3>
                  <p className="text-sm text-muted-foreground">
                    "Hello, this is calling from the State Health Office regarding your facility's service delivery. 
                    We would like to understand the current status and any challenges you might be facing..."
                  </p>
                </Card>

                <Card className="p-4 bg-green-50 border-green-200">
                  <h3 className="font-semibold mb-2 text-green-900">Suggested Questions</h3>
                  <ul className="text-sm text-green-800 space-y-1 list-decimal list-inside">
                    {getSuggestedQuestions(activeCall.campaignType, getCampaignForCall(activeCall)).map((q, idx) => (
                      <li key={idx}>{q}</li>
                    ))}
                  </ul>
                </Card>

                <Card className="p-4 bg-yellow-50 border-yellow-200">
                  <h3 className="font-semibold mb-3 text-yellow-900">Quick Response Options</h3>
                  <div className="space-y-3">
                    <div>
                      <p className="text-sm font-medium text-yellow-800 mb-2">Service Status:</p>
                      <div className="flex flex-wrap gap-2">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => setNotes(notes + "Service Currently Active. ")}
                          data-testid="option-service-active"
                        >
                          ✓ Active
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => setNotes(notes + "Service Not Available. ")}
                          data-testid="option-service-not-available"
                        >
                          ✗ Not Available
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => setNotes(notes + "Service Temporarily Suspended. ")}
                          data-testid="option-service-suspended"
                        >
                          ⏸ Suspended
                        </Button>
                      </div>
                    </div>
                    
                    <div>
                      <p className="text-sm font-medium text-yellow-800 mb-2">Primary Barrier:</p>
                      <div className="flex flex-wrap gap-2">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => setNotes(notes + "HR Shortage. ")}
                          data-testid="option-hr-shortage"
                        >
                          HR Shortage
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => setNotes(notes + "Equipment Issues. ")}
                          data-testid="option-equipment"
                        >
                          Equipment
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => setNotes(notes + "Training Needed. ")}
                          data-testid="option-training"
                        >
                          Training
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => setNotes(notes + "Supply Constraints. ")}
                          data-testid="option-supply"
                        >
                          Supply
                        </Button>
                      </div>
                    </div>

                    <div>
                      <p className="text-sm font-medium text-yellow-800 mb-2">Facility Commitment:</p>
                      <div className="flex flex-wrap gap-2">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => setNotes(notes + "Facility Committed to Improvement. ")}
                          data-testid="option-committed"
                        >
                          ✓ Committed
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => setNotes(notes + "Facility Needs Support. ")}
                          data-testid="option-needs-support"
                        >
                          ⚠ Needs Support
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => setNotes(notes + "Follow-up Required. ")}
                          data-testid="option-followup"
                        >
                          → Follow-up
                        </Button>
                      </div>
                    </div>
                  </div>
                </Card>
              </>
            )}

            <div>
              <label className="text-sm font-medium mb-2 block">Call Notes</label>
              <Textarea
                placeholder="Enter call notes and responses..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                rows={4}
              />
            </div>
          </div>

          <DialogFooter className="flex gap-2">
            <Button
              variant="outline"
              onClick={() => handleCompleteCall("No Answer")}
            >
              No Answer
            </Button>
            <Button
              variant="outline"
              onClick={() => handleCompleteCall("Busy")}
            >
              Busy
            </Button>
            <Button
              onClick={() => handleCompleteCall("Completed")}
            >
              Complete Call
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={!!viewingScript} onOpenChange={(open) => !open && setViewingScript(null)}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Call Script</DialogTitle>
            <DialogDescription>
              {viewingScript?.facilityName} • {viewingScript?.campaignType} Campaign
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            <Card className="p-4 bg-blue-50 border-blue-200">
              <h3 className="font-semibold mb-2 text-blue-900">Introduction Script</h3>
              <p className="text-sm text-blue-800">
                "Hello, this is calling from the State Health Office regarding your facility's service delivery. 
                We would like to understand the current status and any challenges you might be facing with {getCampaignForCall(viewingScript)?.domain || 'healthcare'} services."
              </p>
            </Card>

            <Card className="p-4 bg-green-50 border-green-200">
              <h3 className="font-semibold mb-2 text-green-900">Suggested Questions ({viewingScript?.campaignType})</h3>
              <ul className="text-sm text-green-800 space-y-2 list-decimal list-inside">
                {viewingScript && getSuggestedQuestions(viewingScript.campaignType, getCampaignForCall(viewingScript)).map((q: string, idx: number) => (
                  <li key={idx}>{q}</li>
                ))}
              </ul>
            </Card>

            <Card className="p-4 bg-purple-50 border-purple-200">
              <h3 className="font-semibold mb-2 text-purple-900">Key Points to Cover</h3>
              <ul className="text-sm text-purple-800 space-y-1 list-disc list-inside">
                <li>Current service availability and delivery status</li>
                <li>Primary challenges or barriers faced</li>
                <li>Resource gaps (HR, equipment, supplies)</li>
                <li>Facility's commitment to improvement</li>
                <li>Timeline for addressing identified issues</li>
              </ul>
            </Card>

            <Card className="p-4 bg-orange-50 border-orange-200">
              <h3 className="font-semibold mb-2 text-orange-900">Closing Script</h3>
              <p className="text-sm text-orange-800">
                "Thank you for your time and cooperation. We will follow up on the issues discussed and provide necessary support. 
                Please feel free to reach out if you need immediate assistance."
              </p>
            </Card>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setViewingScript(null)}>
              Close
            </Button>
            <Button onClick={() => {
              setViewingScript(null);
              handleStartCall(viewingScript?.id.toString());
            }}>
              Start Call Now
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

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
