import CampaignCard from '../CampaignCard';

export default function CampaignCardExample() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-4">
      <CampaignCard
        id="1"
        title="Immunization Coverage Gap - District A"
        domain="Routine Immunization"
        type="Push"
        status="Active"
        analyst="Pradeep Kumar"
        startDate="Jan 10, 2025"
        endDate="Jan 25, 2025"
        callsCompleted={145}
        totalCalls={200}
        onView={(id) => console.log('View campaign:', id)}
        onEdit={(id) => console.log('Edit campaign:', id)}
      />
      <CampaignCard
        id="2"
        title="PPIUCD Service Availability"
        domain="Maternal Health"
        type="Pull"
        status="Completed"
        analyst="Rachna Singh"
        startDate="Dec 15, 2024"
        endDate="Jan 5, 2025"
        callsCompleted={320}
        totalCalls={320}
        onView={(id) => console.log('View campaign:', id)}
        onEdit={(id) => console.log('Edit campaign:', id)}
      />
      <CampaignCard
        id="3"
        title="FRU-CHC Functionality Follow-up"
        domain="Hospital Services"
        type="Follow-up"
        status="Planning"
        analyst="Akhilesh Sharma"
        startDate="Jan 20, 2025"
        endDate="Feb 5, 2025"
        onView={(id) => console.log('View campaign:', id)}
        onEdit={(id) => console.log('Edit campaign:', id)}
      />
    </div>
  );
}
