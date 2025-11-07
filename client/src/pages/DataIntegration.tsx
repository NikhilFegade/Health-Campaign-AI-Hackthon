import DataUploadCard from "@/components/DataUploadCard";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function DataIntegration() {
  // TODO: remove mock functionality
  const dataSources = [
    { name: "HMIS", lastUpdated: "Jan 10, 2025", recordCount: 12450, status: "active" },
    { name: "NCD", lastUpdated: "Jan 8, 2025", recordCount: 8320, status: "active" },
    { name: "UPKSK", lastUpdated: "Jan 7, 2025", recordCount: 5670, status: "active" },
    { name: "UDSP", lastUpdated: "Jan 5, 2025", recordCount: 3210, status: "warning" },
    { name: "FPLMIS", lastUpdated: "Dec 28, 2024", recordCount: 2180, status: "warning" },
    { name: "MANTRA", recordCount: 0, status: "inactive" },
  ];

  const getStatusBadge = (status: string) => {
    const badges = {
      active: <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">Active</Badge>,
      warning: <Badge variant="outline" className="bg-orange-50 text-orange-700 border-orange-200">Update Needed</Badge>,
      inactive: <Badge variant="outline" className="bg-gray-50 text-gray-700 border-gray-200">No Data</Badge>,
    };
    return badges[status as keyof typeof badges];
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-semibold text-foreground">Data Integration</h1>
        <p className="text-muted-foreground mt-1">Upload and manage data from health information systems</p>
      </div>

      <Card className="p-6">
        <div className="flex items-center gap-4 mb-6">
          <span className="material-icons text-4xl text-primary">integration_instructions</span>
          <div className="flex-1">
            <h2 className="text-lg font-semibold text-foreground">Data Source Status</h2>
            <p className="text-sm text-muted-foreground">
              {dataSources.filter(s => s.status === 'active').length} active sources • 
              Last sync: Jan 10, 2025, 10:30 AM
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {dataSources.map((source) => (
            <div key={source.name} className="text-center">
              <p className="text-sm font-medium text-foreground mb-1">{source.name}</p>
              {getStatusBadge(source.status)}
            </div>
          ))}
        </div>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {dataSources.map((source) => (
          <DataUploadCard
            key={source.name}
            source={source.name}
            lastUpdated={source.lastUpdated}
            recordCount={source.recordCount}
            onUpload={(file) => console.log(`Uploading ${file.name} to ${source.name}`)}
          />
        ))}
      </div>

      <Card className="p-6">
        <div className="flex items-start gap-4">
          <span className="material-icons text-2xl text-blue-500">info</span>
          <div>
            <h3 className="text-base font-semibold text-foreground mb-2">Upload Guidelines</h3>
            <ul className="text-sm text-muted-foreground space-y-1 list-disc list-inside">
              <li>Supported formats: CSV, Excel (.xlsx, .xls)</li>
              <li>Maximum file size: 50 MB</li>
              <li>Ensure data follows the standard schema for each system</li>
              <li>Include facility IDs, district codes, and time periods</li>
              <li>Data will be automatically validated and harmonized</li>
            </ul>
          </div>
        </div>
      </Card>
    </div>
  );
}
