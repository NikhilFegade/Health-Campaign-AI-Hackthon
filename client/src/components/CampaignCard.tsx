import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface CampaignCardProps {
  id: string;
  title: string;
  domain: string;
  type: "Push" | "Pull" | "Follow-up";
  status: "Active" | "Completed" | "Draft" | "Planning";
  analyst: string;
  startDate: string;
  endDate: string;
  callsCompleted?: number;
  totalCalls?: number;
  onView?: (id: string) => void;
  onEdit?: (id: string) => void;
}

const statusColors = {
  Active: "bg-green-50 text-green-700 border-green-200",
  Completed: "bg-blue-50 text-blue-700 border-blue-200",
  Draft: "bg-gray-50 text-gray-700 border-gray-200",
  Planning: "bg-orange-50 text-orange-700 border-orange-200",
};

const typeColors = {
  Push: "bg-purple-50 text-purple-700 border-purple-200",
  Pull: "bg-teal-50 text-teal-700 border-teal-200",
  "Follow-up": "bg-indigo-50 text-indigo-700 border-indigo-200",
};

export default function CampaignCard({
  id,
  title,
  domain,
  type,
  status,
  analyst,
  startDate,
  endDate,
  callsCompleted,
  totalCalls,
  onView,
  onEdit
}: CampaignCardProps) {
  const completionRate = callsCompleted && totalCalls ? Math.round((callsCompleted / totalCalls) * 100) : 0;

  return (
    <Card className="p-6 hover-elevate" data-testid={`card-campaign-${id}`}>
      <div className="space-y-4">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1 min-w-0">
            <h3 className="text-lg font-semibold text-foreground mb-2 truncate">{title}</h3>
            <div className="flex flex-wrap gap-2">
              <Badge variant="outline" className={cn("border", typeColors[type])}>
                {type}
              </Badge>
              <Badge variant="outline" className={cn("border", statusColors[status])}>
                {status}
              </Badge>
            </div>
          </div>
        </div>

        <div className="space-y-2 text-sm">
          <div className="flex items-center gap-2 text-muted-foreground">
            <span className="material-icons text-base">category</span>
            <span>{domain}</span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <span className="material-icons text-base">person</span>
            <span>{analyst}</span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <span className="material-icons text-base">calendar_today</span>
            <span>{startDate} - {endDate}</span>
          </div>
        </div>

        {callsCompleted !== undefined && totalCalls !== undefined && (
          <div>
            <div className="flex items-center justify-between mb-2 text-sm">
              <span className="text-muted-foreground">Calls Progress</span>
              <span className="font-medium">{callsCompleted} / {totalCalls}</span>
            </div>
            <div className="h-2 bg-muted rounded-full overflow-hidden">
              <div
                className="h-full bg-primary transition-all"
                style={{ width: `${completionRate}%` }}
              />
            </div>
          </div>
        )}

        <div className="flex gap-2 pt-2">
          <Button
            variant="outline"
            size="sm"
            className="flex-1"
            onClick={() => onView?.(id)}
            data-testid={`button-view-campaign-${id}`}
          >
            <span className="material-icons text-sm mr-1">visibility</span>
            View
          </Button>
          <Button
            variant="outline"
            size="sm"
            className="flex-1"
            onClick={() => onEdit?.(id)}
            data-testid={`button-edit-campaign-${id}`}
          >
            <span className="material-icons text-sm mr-1">edit</span>
            Edit
          </Button>
        </div>
      </div>
    </Card>
  );
}
