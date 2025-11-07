import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface CallQueueItemProps {
  id: string;
  facilityName: string;
  facilityType: string;
  district: string;
  campaignType: "Push" | "Pull" | "Follow-up";
  priority: "High" | "Medium" | "Low";
  expectedDuration: string;
  onStartCall?: (id: string) => void;
}

const priorityColors = {
  High: "bg-red-50 text-red-700 border-red-200",
  Medium: "bg-orange-50 text-orange-700 border-orange-200",
  Low: "bg-green-50 text-green-700 border-green-200",
};

export default function CallQueueItem({
  id,
  facilityName,
  facilityType,
  district,
  campaignType,
  priority,
  expectedDuration,
  onStartCall
}: CallQueueItemProps) {
  return (
    <Card className="p-4 hover-elevate" data-testid={`card-call-${id}`}>
      <div className="flex items-start gap-4">
        <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-primary/10">
          <span className="material-icons text-primary">phone</span>
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-4 mb-2">
            <div className="flex-1 min-w-0">
              <h4 className="text-base font-semibold text-foreground truncate">{facilityName}</h4>
              <p className="text-sm text-muted-foreground">{facilityType} • {district}</p>
            </div>
            <Badge variant="outline" className={priorityColors[priority]}>
              {priority}
            </Badge>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-3">
            <div className="flex items-center gap-1">
              <span className="material-icons text-sm">campaign</span>
              <span>{campaignType} Campaign</span>
            </div>
            <div className="flex items-center gap-1">
              <span className="material-icons text-sm">schedule</span>
              <span>~{expectedDuration}</span>
            </div>
          </div>

          <div className="flex gap-2">
            <Button
              size="sm"
              onClick={() => onStartCall?.(id)}
              data-testid={`button-start-call-${id}`}
            >
              <span className="material-icons text-sm mr-1">call</span>
              Start Call
            </Button>
            <Button
              variant="outline"
              size="sm"
              data-testid={`button-view-script-${id}`}
            >
              <span className="material-icons text-sm mr-1">description</span>
              View Script
            </Button>
          </div>
        </div>
      </div>
    </Card>
  );
}
