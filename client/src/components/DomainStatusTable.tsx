import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface DomainData {
  domain: string;
  planned: number;
  completed: number;
  completedAugust: number;
  ongoing: number;
  sharedWithNodal: number;
  improved: number;
  statusUnknown: number;
}

interface DomainStatusTableProps {
  data: DomainData[];
  onViewDetails?: (domain: string) => void;
}

export default function DomainStatusTable({ data, onViewDetails }: DomainStatusTableProps) {
  return (
    <div className="border rounded-lg overflow-hidden" data-testid="table-domain-status">
      <Table>
        <TableHeader>
          <TableRow className="bg-muted/50">
            <TableHead className="font-semibold">Domain</TableHead>
            <TableHead className="text-center font-semibold">Planned</TableHead>
            <TableHead className="text-center font-semibold">Completed</TableHead>
            <TableHead className="text-center font-semibold">Aug '25</TableHead>
            <TableHead className="text-center font-semibold">Ongoing</TableHead>
            <TableHead className="text-center font-semibold">Shared with Nodal</TableHead>
            <TableHead className="text-center font-semibold">Improved</TableHead>
            <TableHead className="text-center font-semibold">Unknown</TableHead>
            <TableHead className="text-right font-semibold">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {data.map((row, index) => (
            <TableRow key={index} className="hover-elevate">
              <TableCell className="font-medium">{row.domain}</TableCell>
              <TableCell className="text-center">{row.planned}</TableCell>
              <TableCell className="text-center">
                <Badge variant="secondary">{row.completed}</Badge>
              </TableCell>
              <TableCell className="text-center">{row.completedAugust}</TableCell>
              <TableCell className="text-center">
                {row.ongoing > 0 ? (
                  <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
                    {row.ongoing}
                  </Badge>
                ) : (
                  <span className="text-muted-foreground">{row.ongoing}</span>
                )}
              </TableCell>
              <TableCell className="text-center">{row.sharedWithNodal}</TableCell>
              <TableCell className="text-center">
                <span className="text-green-600 font-medium">{row.improved}</span>
              </TableCell>
              <TableCell className="text-center">
                {row.statusUnknown > 0 ? (
                  <span className="text-orange-600">{row.statusUnknown}</span>
                ) : (
                  <span className="text-muted-foreground">{row.statusUnknown}</span>
                )}
              </TableCell>
              <TableCell className="text-right">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onViewDetails?.(row.domain)}
                  data-testid={`button-view-${row.domain.toLowerCase().replace(/\s+/g, '-')}`}
                >
                  View
                </Button>
              </TableCell>
            </TableRow>
          ))}
          <TableRow className="bg-muted/50 font-semibold">
            <TableCell>Total</TableCell>
            <TableCell className="text-center">{data.reduce((sum, row) => sum + row.planned, 0)}</TableCell>
            <TableCell className="text-center">
              <Badge variant="secondary">{data.reduce((sum, row) => sum + row.completed, 0)}</Badge>
            </TableCell>
            <TableCell className="text-center">{data.reduce((sum, row) => sum + row.completedAugust, 0)}</TableCell>
            <TableCell className="text-center">
              {data.reduce((sum, row) => sum + row.ongoing, 0) > 0 ? (
                <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
                  {data.reduce((sum, row) => sum + row.ongoing, 0)}
                </Badge>
              ) : (
                <span className="text-muted-foreground">{data.reduce((sum, row) => sum + row.ongoing, 0)}</span>
              )}
            </TableCell>
            <TableCell className="text-center">{data.reduce((sum, row) => sum + row.sharedWithNodal, 0)}</TableCell>
            <TableCell className="text-center">
              <span className="text-green-600 font-medium">{data.reduce((sum, row) => sum + row.improved, 0)}</span>
            </TableCell>
            <TableCell className="text-center">
              {data.reduce((sum, row) => sum + row.statusUnknown, 0) > 0 ? (
                <span className="text-orange-600">{data.reduce((sum, row) => sum + row.statusUnknown, 0)}</span>
              ) : (
                <span className="text-muted-foreground">{data.reduce((sum, row) => sum + row.statusUnknown, 0)}</span>
              )}
            </TableCell>
            <TableCell></TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </div>
  );
}
