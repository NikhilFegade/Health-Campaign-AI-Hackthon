import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface DataUploadCardProps {
  source: string;
  lastUpdated?: string;
  recordCount?: number;
  onUpload?: (file: File) => void;
}

export default function DataUploadCard({
  source,
  lastUpdated,
  recordCount,
  onUpload
}: DataUploadCardProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file && (file.name.endsWith('.csv') || file.name.endsWith('.xlsx') || file.name.endsWith('.xls'))) {
      setSelectedFile(file);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
    }
  };

  const handleUpload = () => {
    if (selectedFile) {
      onUpload?.(selectedFile);
      console.log('Uploading file:', selectedFile.name);
      setSelectedFile(null);
    }
  };

  return (
    <Card className="p-6" data-testid={`card-upload-${source.toLowerCase().replace(/\s+/g, '-')}`}>
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold text-foreground">{source}</h3>
            {lastUpdated && (
              <p className="text-sm text-muted-foreground mt-1">
                Last updated: {lastUpdated}
              </p>
            )}
          </div>
          {recordCount !== undefined && (
            <Badge variant="secondary">
              {recordCount.toLocaleString()} records
            </Badge>
          )}
        </div>

        <div
          className={cn(
            "border-2 border-dashed rounded-lg p-8 text-center transition-colors",
            isDragging ? "border-primary bg-primary/5" : "border-border",
            "hover:border-primary hover:bg-primary/5"
          )}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
        >
          <span className="material-icons text-4xl text-muted-foreground mb-2">
            upload_file
          </span>
          <p className="text-sm font-medium text-foreground mb-1">
            {selectedFile ? selectedFile.name : "Drop file here or click to browse"}
          </p>
          <p className="text-xs text-muted-foreground mb-4">
            Supports CSV, Excel (.xlsx, .xls)
          </p>
          <input
            type="file"
            accept=".csv,.xlsx,.xls"
            onChange={handleFileSelect}
            className="hidden"
            id={`file-${source}`}
            data-testid={`input-file-${source.toLowerCase().replace(/\s+/g, '-')}`}
          />
          <label htmlFor={`file-${source}`}>
            <Button variant="outline" size="sm" asChild>
              <span>Browse Files</span>
            </Button>
          </label>
        </div>

        {selectedFile && (
          <div className="flex gap-2">
            <Button
              size="sm"
              className="flex-1"
              onClick={handleUpload}
              data-testid="button-upload-file"
            >
              <span className="material-icons text-sm mr-1">cloud_upload</span>
              Upload
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setSelectedFile(null)}
              data-testid="button-cancel-upload"
            >
              Cancel
            </Button>
          </div>
        )}
      </div>
    </Card>
  );
}
