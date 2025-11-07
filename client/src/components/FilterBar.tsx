import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";

interface FilterBarProps {
  onStatusChange?: (status: string) => void;
  onDomainChange?: (domain: string) => void;
  onTypeChange?: (type: string) => void;
  onAnalystChange?: (analyst: string) => void;
  onSearchChange?: (search: string) => void;
  onReset?: () => void;
}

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

export default function FilterBar({
  onStatusChange,
  onDomainChange,
  onTypeChange,
  onAnalystChange,
  onSearchChange,
  onReset
}: FilterBarProps) {
  return (
    <div className="space-y-4" data-testid="filter-bar">
      <div className="flex flex-wrap gap-4 items-center">
        <div className="flex-1 min-w-[200px]">
          <Input
            placeholder="Search campaigns..."
            className="w-full"
            onChange={(e) => onSearchChange?.(e.target.value)}
            data-testid="input-search"
          />
        </div>
        
        <Select onValueChange={onStatusChange}>
          <SelectTrigger className="w-[180px]" data-testid="select-status">
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Status</SelectItem>
            <SelectItem value="active">Active</SelectItem>
            <SelectItem value="completed">Completed</SelectItem>
            <SelectItem value="draft">Draft</SelectItem>
            <SelectItem value="planning">Planning</SelectItem>
          </SelectContent>
        </Select>

        <Select onValueChange={onDomainChange}>
          <SelectTrigger className="w-[200px]" data-testid="select-domain">
            <SelectValue placeholder="Domain" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Domains</SelectItem>
            {domains.map(domain => (
              <SelectItem key={domain} value={domain.toLowerCase().replace(/\s+/g, '-')}>
                {domain}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select onValueChange={onTypeChange}>
          <SelectTrigger className="w-[180px]" data-testid="select-type">
            <SelectValue placeholder="Type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Types</SelectItem>
            <SelectItem value="push">Push</SelectItem>
            <SelectItem value="pull">Pull</SelectItem>
            <SelectItem value="follow-up">Follow-up</SelectItem>
          </SelectContent>
        </Select>

        <Select onValueChange={onAnalystChange}>
          <SelectTrigger className="w-[180px]" data-testid="select-analyst">
            <SelectValue placeholder="Data Analyst" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Analysts</SelectItem>
            {analysts.map(analyst => (
              <SelectItem key={analyst} value={analyst.toLowerCase()}>
                {analyst}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Button
          variant="outline"
          onClick={onReset}
          data-testid="button-reset-filters"
        >
          <span className="material-icons text-sm mr-1">restart_alt</span>
          Reset
        </Button>
      </div>
    </div>
  );
}
