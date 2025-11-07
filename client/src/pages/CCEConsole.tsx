import { useState, useEffect } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

export default function CCEConsole() {
  const { toast } = useToast();
  
  // State management
  const [selectedCampaign, setSelectedCampaign] = useState<number | null>(null);
  const [selectedDistrict, setSelectedDistrict] = useState<string>("all");
  const [activeCall, setActiveCall] = useState<any>(null);
  const [callScript, setCallScript] = useState<any[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [responses, setResponses] = useState<Record<number, any>>({});
  const [callTimer, setCallTimer] = useState(0);
  const [timerInterval, setTimerInterval] = useState<any>(null);
  const [callNotes, setCallNotes] = useState("");

  // Fetch data
  const { data: campaigns = [] } = useQuery<any[]>({ queryKey: ["/api/campaigns"] });
  const { data: calls = [] } = useQuery<any[]>({ queryKey: ["/api/calls"] });

  const activeCampaigns = campaigns.filter((c: any) => c.status === "Active");
  const selectedCampaignData = campaigns.find((c: any) => c.id === selectedCampaign);

  // Filter calls by campaign and district
  const filteredCalls = calls.filter((c: any) => {
    if (!selectedCampaign) return false;
    if (c.campaignId !== selectedCampaign) return false;
    if (selectedDistrict !== "all" && c.district !== selectedDistrict) return false;
    return c.status === "pending";
  });

  // Get unique districts from calls
  const districts = Array.from(new Set(calls.filter((c: any) => c.campaignId === selectedCampaign).map((c: any) => c.district)));

  // Calculate metrics
  const completedCalls = calls.filter((c: any) => c.status === "completed");
  const todayCompletedCalls = completedCalls.filter((c: any) => {
    const callDate = new Date(c.endTime);
    const today = new Date();
    return callDate.toDateString() === today.toDateString();
  });
  const avgHandleTime = completedCalls.length > 0
    ? Math.floor(completedCalls.reduce((sum: number, c: any) => sum + (c.actualDuration || 0), 0) / completedCalls.length)
    : 0;

  // Fetch call script when a call is started
  useEffect(() => {
    if (activeCall && selectedCampaign) {
      fetch(`/api/call-scripts/${selectedCampaign}`)
        .then(res => res.json())
        .then(scripts => {
          const sortedScripts = scripts.sort((a: any, b: any) => a.questionOrder - b.questionOrder);
          setCallScript(sortedScripts);
        });
    }
  }, [activeCall, selectedCampaign]);

  // Timer effect
  useEffect(() => {
    return () => {
      if (timerInterval) clearInterval(timerInterval);
    };
  }, [timerInterval]);

  const startCall = (call: any) => {
    setActiveCall(call);
    setCallTimer(0);
    setCurrentQuestionIndex(0);
    setResponses({});
    setCallNotes("");

    const interval = setInterval(() => {
      setCallTimer(prev => prev + 1);
    }, 1000);
    setTimerInterval(interval);

    // Update call status to in-progress
    apiRequest("PATCH", `/api/calls/${call.id}`, {
      status: "in-progress",
      startTime: new Date().toISOString(),
    }).then(() => {
      queryClient.invalidateQueries({ queryKey: ["/api/calls"] });
    });
  };

  const saveResponse = (questionId: number, value: any) => {
    setResponses(prev => ({ ...prev, [questionId]: value }));
  };

  const nextQuestion = () => {
    if (currentQuestionIndex < callScript.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    }
  };

  const previousQuestion = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(prev => prev - 1);
    }
  };

  const completeCall = async (outcome: string, resolutionCode: string) => {
    if (!activeCall) return;

    if (timerInterval) clearInterval(timerInterval);

    await apiRequest("PATCH", `/api/calls/${activeCall.id}`, {
      status: "completed",
      outcome,
      resolutionCode,
      endTime: new Date().toISOString(),
      actualDuration: callTimer,
      responses,
      notes: callNotes,
    });

    await queryClient.invalidateQueries({ queryKey: ["/api/calls"] });
    await queryClient.invalidateQueries({ queryKey: ["/api/campaigns"] });

    toast({
      title: "Call Completed",
      description: `Call logged successfully with outcome: ${outcome}`,
    });

    setActiveCall(null);
    setCallScript([]);
    setCurrentQuestionIndex(0);
    setResponses({});
    setCallTimer(0);
    setCallNotes("");
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const currentQuestion = callScript[currentQuestionIndex];
  const progress = callScript.length > 0 ? ((currentQuestionIndex + 1) / callScript.length) * 100 : 0;

  return (
    <div className="flex gap-6 h-[calc(100vh-120px)]">
      {/* Left Column - Campaign Selection & Call Queue */}
      <div className="w-80 space-y-4 overflow-y-auto">
        <Card className="p-4">
          <h3 className="text-lg font-semibold mb-3 text-foreground">Campaign Selection</h3>
          <div className="space-y-3">
            <div>
              <Label className="text-sm mb-2">Select Campaign</Label>
              <Select value={selectedCampaign?.toString()} onValueChange={(v) => setSelectedCampaign(parseInt(v))}>
                <SelectTrigger data-testid="select-campaign">
                  <SelectValue placeholder="Choose a campaign" />
                </SelectTrigger>
                <SelectContent>
                  {activeCampaigns.map((campaign: any) => (
                    <SelectItem key={campaign.id} value={campaign.id.toString()}>
                      {campaign.title}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {selectedCampaign && (
              <div>
                <Label className="text-sm mb-2">Filter by District</Label>
                <Select value={selectedDistrict} onValueChange={setSelectedDistrict}>
                  <SelectTrigger data-testid="select-district">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Districts</SelectItem>
                    {districts.map((district: any) => (
                      <SelectItem key={district} value={district}>{district}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            )}
          </div>
        </Card>

        {selectedCampaign && (
          <Card className="p-4">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-lg font-semibold text-foreground">Call Queue</h3>
              <Badge variant="outline">{filteredCalls.length} Pending</Badge>
            </div>
            <div className="space-y-2 max-h-96 overflow-y-auto">
              {filteredCalls.length === 0 ? (
                <p className="text-sm text-muted-foreground text-center py-4">No pending calls</p>
              ) : (
                filteredCalls.map((call: any) => (
                  <Card key={call.id} className="p-3 hover-elevate cursor-pointer" data-testid={`call-card-${call.id}`}>
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex-1">
                        <h4 className="text-sm font-medium text-foreground">{call.facilityName}</h4>
                        <p className="text-xs text-muted-foreground mt-1">{call.facilityType} • {call.district}</p>
                      </div>
                      <Badge variant={call.priority === "High" ? "destructive" : "outline"} className="text-xs">
                        {call.priority}
                      </Badge>
                    </div>
                    <div className="flex items-center justify-between mt-2">
                      <span className="text-xs text-muted-foreground">Est. {call.expectedDuration}</span>
                      <Button 
                        size="sm"
                        onClick={() => startCall(call)}
                        disabled={!!activeCall}
                        data-testid={`button-start-call-${call.id}`}
                      >
                        <span className="material-icons text-sm mr-1">phone</span>
                        Start Call
                      </Button>
                    </div>
                  </Card>
                ))
              )}
            </div>
          </Card>
        )}
      </div>

      {/* Middle Column - Active Call Workspace */}
      <div className="flex-1 overflow-y-auto">
        {!activeCall ? (
          <Card className="p-12 text-center">
            <span className="material-icons text-6xl text-muted-foreground mb-4">phone_disabled</span>
            <h3 className="text-xl font-semibold text-foreground mb-2">No Active Call</h3>
            <p className="text-muted-foreground">Select a campaign and start a call to begin</p>
          </Card>
        ) : (
          <Card className="p-6">
            {/* Call Header */}
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-semibold text-foreground">{activeCall.facilityName}</h2>
                <p className="text-sm text-muted-foreground mt-1">{activeCall.facilityType} • {activeCall.district}</p>
              </div>
              <div className="text-right">
                <div className="text-3xl font-mono font-bold text-primary">{formatTime(callTimer)}</div>
                <p className="text-xs text-muted-foreground mt-1">Call Duration</p>
              </div>
            </div>

            <Separator className="mb-6" />

            {/* Campaign Info */}
            {selectedCampaignData && (
              <div className="bg-muted/50 rounded-lg p-4 mb-6">
                <h3 className="text-sm font-semibold text-foreground mb-2">{selectedCampaignData.title}</h3>
                <p className="text-xs text-muted-foreground mb-2">{selectedCampaignData.problemStatement}</p>
                <Badge variant="outline" className="text-xs">{selectedCampaignData.type} Campaign</Badge>
              </div>
            )}

            {/* Progress */}
            {callScript.length > 0 && (
              <div className="mb-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-foreground">Question {currentQuestionIndex + 1} of {callScript.length}</span>
                  <span className="text-sm text-muted-foreground">{Math.round(progress)}%</span>
                </div>
                <Progress value={progress} className="h-2" />
              </div>
            )}

            {/* Current Question */}
            {currentQuestion && (
              <div className="space-y-4 mb-6">
                <div className="bg-background border rounded-lg p-4">
                  <div className="flex items-start gap-3">
                    <span className="material-icons text-primary mt-1">help_outline</span>
                    <div className="flex-1">
                      <p className="text-base font-medium text-foreground mb-1">{currentQuestion.questionText}</p>
                      {currentQuestion.helpText && (
                        <p className="text-sm text-muted-foreground">{currentQuestion.helpText}</p>
                      )}
                      {currentQuestion.required && (
                        <Badge variant="outline" className="text-xs mt-2">Required</Badge>
                      )}
                    </div>
                  </div>
                </div>

                {/* Response Input */}
                <div className="bg-muted/30 rounded-lg p-4">
                  <Label className="text-sm font-medium mb-3 block">Response</Label>
                  
                  {currentQuestion.responseType === "yes-no" && (
                    <RadioGroup value={responses[currentQuestion.id]?.toString()} onValueChange={(v) => saveResponse(currentQuestion.id, v)}>
                      <div className="flex gap-4">
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="yes" id="yes" data-testid="radio-yes" />
                          <Label htmlFor="yes">Yes</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="no" id="no" data-testid="radio-no" />
                          <Label htmlFor="no">No</Label>
                        </div>
                      </div>
                    </RadioGroup>
                  )}

                  {currentQuestion.responseType === "single-choice" && currentQuestion.options && (
                    <RadioGroup value={responses[currentQuestion.id]?.toString()} onValueChange={(v) => saveResponse(currentQuestion.id, v)}>
                      <div className="space-y-2">
                        {currentQuestion.options.map((option: string, idx: number) => (
                          <div key={idx} className="flex items-center space-x-2">
                            <RadioGroupItem value={option} id={`option-${idx}`} data-testid={`radio-option-${idx}`} />
                            <Label htmlFor={`option-${idx}`}>{option}</Label>
                          </div>
                        ))}
                      </div>
                    </RadioGroup>
                  )}

                  {currentQuestion.responseType === "multi-choice" && currentQuestion.options && (
                    <div className="space-y-2">
                      {currentQuestion.options.map((option: string, idx: number) => (
                        <div key={idx} className="flex items-center space-x-2">
                          <Checkbox
                            id={`checkbox-${idx}`}
                            checked={responses[currentQuestion.id]?.includes(option)}
                            onCheckedChange={(checked) => {
                              const current = responses[currentQuestion.id] || [];
                              if (checked) {
                                saveResponse(currentQuestion.id, [...current, option]);
                              } else {
                                saveResponse(currentQuestion.id, current.filter((v: string) => v !== option));
                              }
                            }}
                            data-testid={`checkbox-option-${idx}`}
                          />
                          <Label htmlFor={`checkbox-${idx}`}>{option}</Label>
                        </div>
                      ))}
                    </div>
                  )}

                  {currentQuestion.responseType === "number" && (
                    <Input
                      type="number"
                      value={responses[currentQuestion.id] || ""}
                      onChange={(e) => saveResponse(currentQuestion.id, e.target.value)}
                      placeholder="Enter number"
                      data-testid="input-number"
                    />
                  )}

                  {currentQuestion.responseType === "text" && (
                    <Textarea
                      value={responses[currentQuestion.id] || ""}
                      onChange={(e) => saveResponse(currentQuestion.id, e.target.value)}
                      placeholder="Enter response"
                      rows={3}
                      data-testid="textarea-response"
                    />
                  )}
                </div>

                {/* Navigation */}
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    onClick={previousQuestion}
                    disabled={currentQuestionIndex === 0}
                    data-testid="button-previous"
                  >
                    <span className="material-icons text-sm mr-1">arrow_back</span>
                    Previous
                  </Button>
                  <Button
                    onClick={nextQuestion}
                    disabled={currentQuestionIndex === callScript.length - 1}
                    className="flex-1"
                    data-testid="button-next"
                  >
                    Next Question
                    <span className="material-icons text-sm ml-1">arrow_forward</span>
                  </Button>
                </div>
              </div>
            )}

            {/* Call Notes */}
            <div className="mb-6">
              <Label className="text-sm font-medium mb-2 block">Call Notes</Label>
              <Textarea
                value={callNotes}
                onChange={(e) => setCallNotes(e.target.value)}
                placeholder="Add any additional notes about this call..."
                rows={4}
                data-testid="textarea-notes"
              />
            </div>

            {/* Complete Call Actions */}
            <Separator className="mb-6" />
            <div>
              <h3 className="text-sm font-semibold text-foreground mb-3">Complete Call</h3>
              <div className="grid grid-cols-2 gap-3">
                <Button
                  onClick={() => completeCall("Completed", "Issue Resolved")}
                  className="bg-green-600 hover:bg-green-700"
                  data-testid="button-complete-resolved"
                >
                  <span className="material-icons text-sm mr-1">check_circle</span>
                  Issue Resolved
                </Button>
                <Button
                  onClick={() => completeCall("Completed", "Information Provided")}
                  data-testid="button-complete-info"
                >
                  <span className="material-icons text-sm mr-1">info</span>
                  Info Provided
                </Button>
                <Button
                  onClick={() => completeCall("Pending", "Callback Required")}
                  variant="outline"
                  data-testid="button-complete-callback"
                >
                  <span className="material-icons text-sm mr-1">phone_callback</span>
                  Callback Required
                </Button>
                <Button
                  onClick={() => completeCall("Failed", "No Answer")}
                  variant="outline"
                  data-testid="button-complete-no-answer"
                >
                  <span className="material-icons text-sm mr-1">phone_missed</span>
                  No Answer
                </Button>
              </div>
            </div>
          </Card>
        )}
      </div>

      {/* Right Column - Metrics & AI Insights */}
      <div className="w-80 space-y-4 overflow-y-auto">
        <Card className="p-4" data-testid="card-todays-metrics">
          <h3 className="text-lg font-semibold mb-4 text-foreground">Today's Metrics</h3>
          <div className="space-y-4">
            <div>
              <div className="flex items-center justify-between mb-1">
                <span className="text-sm text-muted-foreground">Calls Completed</span>
                <span className="text-2xl font-bold text-foreground" data-testid="text-calls-completed-today">{todayCompletedCalls.length}</span>
              </div>
            </div>
            <Separator />
            <div>
              <div className="flex items-center justify-between mb-1">
                <span className="text-sm text-muted-foreground">Pending Calls</span>
                <span className="text-2xl font-bold text-primary" data-testid="text-pending-calls">{filteredCalls.length}</span>
              </div>
            </div>
            <Separator />
            <div>
              <div className="flex items-center justify-between mb-1">
                <span className="text-sm text-muted-foreground">Avg Handle Time</span>
                <span className="text-2xl font-bold text-foreground" data-testid="text-avg-handle-time">{Math.floor(avgHandleTime / 60)}m</span>
              </div>
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center gap-2 mb-3">
            <span className="material-icons text-primary">lightbulb</span>
            <h3 className="text-lg font-semibold text-foreground">AI Coaching Tips</h3>
          </div>
          <div className="space-y-2">
            <div className="bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-800 rounded-lg p-3">
              <p className="text-sm text-foreground">Follow the script sequentially for better data quality and consistency.</p>
            </div>
            <div className="bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-800 rounded-lg p-3">
              <p className="text-sm text-foreground">Use the notes section to capture facility-specific insights for follow-up.</p>
            </div>
            <div className="bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-800 rounded-lg p-3">
              <p className="text-sm text-foreground">For complex issues, escalate using "Callback Required" outcome.</p>
            </div>
          </div>
        </Card>

        {selectedCampaignData && (
          <Card className="p-4">
            <h3 className="text-sm font-semibold text-foreground mb-2">Campaign Info</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Domain:</span>
                <Badge variant="outline">{selectedCampaignData.domain}</Badge>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Type:</span>
                <Badge variant="outline">{selectedCampaignData.type}</Badge>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Progress:</span>
                <span className="font-medium">{selectedCampaignData.callsCompleted || 0}/{selectedCampaignData.totalCalls || 0}</span>
              </div>
            </div>
          </Card>
        )}
      </div>
    </div>
  );
}
