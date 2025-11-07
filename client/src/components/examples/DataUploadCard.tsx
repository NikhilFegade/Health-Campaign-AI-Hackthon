import DataUploadCard from '../DataUploadCard';

export default function DataUploadCardExample() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-4">
      <DataUploadCard
        source="HMIS"
        lastUpdated="Jan 10, 2025"
        recordCount={12450}
        onUpload={(file) => console.log('Uploading:', file.name)}
      />
      <DataUploadCard
        source="NCD"
        lastUpdated="Jan 8, 2025"
        recordCount={8320}
        onUpload={(file) => console.log('Uploading:', file.name)}
      />
      <DataUploadCard
        source="UPKSK"
        onUpload={(file) => console.log('Uploading:', file.name)}
      />
      <DataUploadCard
        source="MANTRA"
        lastUpdated="Jan 5, 2025"
        recordCount={5670}
        onUpload={(file) => console.log('Uploading:', file.name)}
      />
    </div>
  );
}
