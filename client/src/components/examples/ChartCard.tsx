import ChartCard from '../ChartCard';

export default function ChartCardExample() {
  const campaignTypeData = [
    { name: 'Push', value: 58 },
    { name: 'Pull', value: 32 },
    { name: 'Follow-up', value: 15 },
  ];

  const dataSourceData = [
    { name: 'HMIS', value: 65 },
    { name: 'NCD', value: 20 },
    { name: 'FPLMIS', value: 10 },
    { name: 'MANTRA', value: 5 },
  ];

  const domainData = [
    { name: 'Maternal', value: 24 },
    { name: 'Hospital', value: 36 },
    { name: 'Family Planning', value: 18 },
    { name: 'Communicable', value: 19 },
    { name: 'Other', value: 8 },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-4">
      <ChartCard
        title="Campaign Types"
        type="pie"
        data={campaignTypeData}
      />
      <ChartCard
        title="Data Sources"
        type="pie"
        data={dataSourceData}
      />
      <ChartCard
        title="Campaigns by Domain"
        type="bar"
        data={domainData}
      />
    </div>
  );
}
