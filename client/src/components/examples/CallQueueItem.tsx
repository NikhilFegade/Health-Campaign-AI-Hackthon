import CallQueueItem from '../CallQueueItem';

export default function CallQueueItemExample() {
  return (
    <div className="space-y-4 p-4 max-w-2xl">
      <CallQueueItem
        id="1"
        facilityName="District Hospital Lucknow"
        facilityType="CHC"
        district="Lucknow"
        campaignType="Push"
        priority="High"
        expectedDuration="15 min"
        onStartCall={(id) => console.log('Start call:', id)}
      />
      <CallQueueItem
        id="2"
        facilityName="Primary Health Centre Gomti Nagar"
        facilityType="PHC"
        district="Lucknow"
        campaignType="Follow-up"
        priority="Medium"
        expectedDuration="10 min"
        onStartCall={(id) => console.log('Start call:', id)}
      />
      <CallQueueItem
        id="3"
        facilityName="Community Health Center Alambagh"
        facilityType="CHC"
        district="Lucknow"
        campaignType="Pull"
        priority="Low"
        expectedDuration="12 min"
        onStartCall={(id) => console.log('Start call:', id)}
      />
    </div>
  );
}
