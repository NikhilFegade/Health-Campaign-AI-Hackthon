import { useMutation, useQuery } from "@tanstack/react-query";
import DataUploadCard from "@/components/DataUploadCard";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

const DATA_SOURCE_PORTALS = {
  "HMIS": "https://hmis.mohfw.gov.in/#!/login",
  "NCD": "https://ncd.nhp.gov.in/",
  "UPKSK": "https://upksk.nhp.gov.in/",
  "UDSP": "https://ncdc.gov.in/",
  "FPLMIS": "https://fplmis.gov.in/",
  "MANTRA": "https://mantra.nhp.gov.in/",
};

export default function DataIntegration() {
  const { toast } = useToast();
  const { data: uploads = [] } = useQuery<any[]>({
    queryKey: ["/api/uploads"],
  });

  const uploadMutation = useMutation({
    mutationFn: async (data: { source: string; fileName: string; recordCount: number }) => {
      return await apiRequest("POST", "/api/uploads", {
        ...data,
        uploadedBy: "Current User",
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/uploads"] });
      toast({
        title: "Data uploaded successfully",
        description: "The data has been uploaded and is ready for analysis",
      });
    },
    onError: () => {
      toast({
        title: "Error uploading data",
        description: "There was an error uploading the data. Please try again.",
        variant: "destructive",
      });
    },
  });

  const getSourceStats = (source: string) => {
    const sourceUploads = uploads.filter((u: any) => u.source === source);
    if (sourceUploads.length === 0) return { lastUpdated: undefined, recordCount: undefined, status: "inactive" };
    
    const latest = sourceUploads.sort((a: any, b: any) => 
      new Date(b.uploadedAt).getTime() - new Date(a.uploadedAt).getTime()
    )[0];
    
    const lastUpdate = new Date(latest.uploadedAt);
    const daysSinceUpdate = Math.floor((new Date().getTime() - lastUpdate.getTime()) / (1000 * 60 * 60 * 24));
    
    return {
      lastUpdated: lastUpdate.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' }),
      recordCount: latest.recordCount,
      status: daysSinceUpdate > 7 ? "warning" : "active",
    };
  };

  const dataSources = Object.keys(DATA_SOURCE_PORTALS).map(source => ({
    name: source,
    ...getSourceStats(source),
  }));

  const getStatusBadge = (status: string) => {
    const badges = {
      active: <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">Active</Badge>,
      warning: <Badge variant="outline" className="bg-orange-50 text-orange-700 border-orange-200">Update Needed</Badge>,
      inactive: <Badge variant="outline" className="bg-gray-50 text-gray-700 border-gray-200">No Data</Badge>,
    };
    return badges[status as keyof typeof badges];
  };

  const handleUpload = async (source: string, file: File) => {
    // Simulate processing the file
    const mockRecordCount = Math.floor(Math.random() * 10000) + 1000;
    uploadMutation.mutate({
      source,
      fileName: file.name,
      recordCount: mockRecordCount,
    });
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
              Last sync: {new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {dataSources.map((source) => (
            <div key={source.name} className="text-center">
              <p className="text-sm font-medium text-foreground mb-1">{source.name}</p>
              {getStatusBadge(source.status || "inactive")}
            </div>
          ))}
        </div>
      </Card>

      <Card className="p-6 bg-blue-50 border-blue-200">
        <div className="flex items-start gap-4">
          <span className="material-icons text-3xl text-blue-600">auto_awesome</span>
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-blue-900 mb-2">AI Campaign Suggestions</h3>
            <p className="text-sm text-blue-700 mb-3">
              Upload data files to generate AI-powered campaign suggestions based on identified gaps and patterns.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
              <div className="flex items-start gap-2">
                <span className="material-icons text-sm text-blue-600 mt-0.5">check</span>
                <p className="text-blue-800">AI analyzes uploaded data to identify service delivery gaps</p>
              </div>
              <div className="flex items-start gap-2">
                <span className="material-icons text-sm text-blue-600 mt-0.5">check</span>
                <p className="text-blue-800">Automatically suggests targeted campaigns for improvement</p>
              </div>
              <div className="flex items-start gap-2">
                <span className="material-icons text-sm text-blue-600 mt-0.5">check</span>
                <p className="text-blue-800">Prioritizes facilities and districts with highest impact potential</p>
              </div>
              <div className="flex items-start gap-2">
                <span className="material-icons text-sm text-blue-600 mt-0.5">check</span>
                <p className="text-blue-800">Generates pre-filled campaign templates ready for execution</p>
              </div>
            </div>
            <p className="text-sm text-blue-600 mt-3 font-medium">
              Upload data from any source above to see new AI suggestions appear in the AI Suggestions section
            </p>
          </div>
        </div>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {dataSources.map((source) => (
          <div key={source.name} className="space-y-2">
            <DataUploadCard
              source={source.name}
              lastUpdated={source.lastUpdated}
              recordCount={source.recordCount}
              onUpload={(file) => handleUpload(source.name, file)}
            />
            <div className="flex items-center justify-center">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => window.open(DATA_SOURCE_PORTALS[source.name as keyof typeof DATA_SOURCE_PORTALS], '_blank')}
                data-testid={`link-portal-${source.name.toLowerCase()}`}
              >
                <span className="material-icons text-sm mr-1">open_in_new</span>
                Open {source.name} Portal
              </Button>
            </div>
          </div>
        ))}
      </div>

      {uploads && uploads.length > 0 && (
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-lg font-semibold text-foreground">Uploaded Data Files</h3>
              <p className="text-sm text-muted-foreground">Recent uploads ready for analysis</p>
            </div>
            <Button variant="default" data-testid="button-ai-suggestions">
              <span className="material-icons text-sm mr-1">auto_awesome</span>
              Generate AI Suggestions
            </Button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="border-b">
                <tr className="text-left">
                  <th className="py-3 px-4 font-medium text-muted-foreground">Data Source</th>
                  <th className="py-3 px-4 font-medium text-muted-foreground">File Name</th>
                  <th className="py-3 px-4 font-medium text-muted-foreground">Records</th>
                  <th className="py-3 px-4 font-medium text-muted-foreground">Uploaded</th>
                  <th className="py-3 px-4 font-medium text-muted-foreground">Uploaded By</th>
                </tr>
              </thead>
              <tbody>
                {uploads.slice(0, 10).map((upload: any) => (
                  <tr key={upload.id} className="border-b hover-elevate" data-testid={`row-upload-${upload.id}`}>
                    <td className="py-3 px-4">
                      <Badge variant="outline">{upload.source}</Badge>
                    </td>
                    <td className="py-3 px-4 font-medium">{upload.fileName}</td>
                    <td className="py-3 px-4">{upload.recordCount?.toLocaleString()}</td>
                    <td className="py-3 px-4 text-muted-foreground">
                      {new Date(upload.uploadedAt).toLocaleDateString('en-US', { 
                        month: 'short', 
                        day: 'numeric', 
                        year: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit'
                      })}
                    </td>
                    <td className="py-3 px-4 text-muted-foreground">{upload.uploadedBy}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}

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
