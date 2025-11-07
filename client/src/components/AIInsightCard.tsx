import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface AIInsightCardProps {
  title: string;
  domain: string;
  type: "Push" | "Pull" | "Follow-up";
  confidence: number;
  problemStatement: string;
  suggestedAction: string;
  affectedFacilities: number;
  dataSource: string;
  period: string;
  onAccept?: () => void;
  onReject?: () => void;
  onModify?: () => void;
}

export default function AIInsightCard({
  title,
  domain,
  type,
  confidence,
  problemStatement,
  suggestedAction,
  affectedFacilities,
  dataSource,
  period,
  onAccept,
  onReject,
  onModify
}: AIInsightCardProps) {
  const getConfidenceColor = (conf: number) => {
    if (conf >= 80) return "text-green-600";
    if (conf >= 60) return "text-orange-600";
    return "text-red-600";
  };

  return (
    <Card className="p-6 border-l-4 border-l-primary" data-testid="card-ai-insight">
      <div className="space-y-4">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <span className="material-icons text-primary">auto_awesome</span>
              <h3 className="text-lg font-semibold text-foreground">AI Suggested Campaign</h3>
            </div>
            <h4 className="text-base font-medium text-foreground mb-2">{title}</h4>
            <div className="flex flex-wrap gap-2">
              <Badge variant="outline" className="bg-purple-50 text-purple-700 border-purple-200">
                {type}
              </Badge>
              <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
                {domain}
              </Badge>
            </div>
          </div>
          <div className="text-right">
            <p className="text-sm text-muted-foreground mb-1">Confidence</p>
            <p className={`text-2xl font-bold ${getConfidenceColor(confidence)}`}>
              {confidence}%
            </p>
          </div>
        </div>

        <div className="space-y-3">
          <div>
            <p className="text-sm font-medium text-foreground mb-1">Problem Statement</p>
            <p className="text-sm text-muted-foreground leading-relaxed">{problemStatement}</p>
          </div>

          <div>
            <p className="text-sm font-medium text-foreground mb-1">Suggested Action</p>
            <p className="text-sm text-muted-foreground leading-relaxed">{suggestedAction}</p>
          </div>

          <div className="grid grid-cols-3 gap-4 pt-2">
            <div>
              <p className="text-xs text-muted-foreground mb-1">Affected Facilities</p>
              <p className="text-base font-semibold text-foreground">{affectedFacilities}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground mb-1">Data Source</p>
              <p className="text-base font-medium text-foreground">{dataSource}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground mb-1">Period</p>
              <p className="text-base font-medium text-foreground">{period}</p>
            </div>
          </div>
        </div>

        <div className="flex gap-2 pt-4 border-t">
          <Button
            size="sm"
            onClick={onAccept}
            data-testid="button-accept-suggestion"
          >
            <span className="material-icons text-sm mr-1">check</span>
            Accept & Create
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={onModify}
            data-testid="button-modify-suggestion"
          >
            <span className="material-icons text-sm mr-1">edit</span>
            Modify
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={onReject}
            data-testid="button-reject-suggestion"
          >
            <span className="material-icons text-sm mr-1">close</span>
            Reject
          </Button>
        </div>
      </div>
    </Card>
  );
}
