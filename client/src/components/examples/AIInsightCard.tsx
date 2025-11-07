import AIInsightCard from '../AIInsightCard';

export default function AIInsightCardExample() {
  return (
    <div className="space-y-6 p-4 max-w-3xl">
      <AIInsightCard
        title="Low PPIUCD Insertion at Delivery Points"
        domain="Family Planning"
        type="Push"
        confidence={87}
        problemStatement="154 facilities (10 CHCs and 144 PHCs) across 117 blocks are conducting more than 3 deliveries per month but are not providing PPIUCD insertion services."
        suggestedAction="Conduct targeted calls to facility MOICs to identify barriers (training needs, HR issues, reporting gaps) and provide immediate remedial support."
        affectedFacilities={154}
        dataSource="HMIS"
        period="Oct '24 - Aug '25"
        onAccept={() => console.log('Accept clicked')}
        onModify={() => console.log('Modify clicked')}
        onReject={() => console.log('Reject clicked')}
      />

      <AIInsightCard
        title="Inconsistent FRU-CHC Performance"
        domain="Maternal Health"
        type="Follow-up"
        confidence={92}
        problemStatement="180 CHC FRUs are performing C-section deliveries inconsistently (in ≤5 months out of 11 months). Out of these, 38 CHC FRUs have both required HR (Anesthetist & Gynecologist)."
        suggestedAction="Follow-up campaign to understand operational barriers at facilities with adequate HR but inconsistent service delivery."
        affectedFacilities={180}
        dataSource="HMIS"
        period="Oct '24 - Aug '25"
        onAccept={() => console.log('Accept clicked')}
        onModify={() => console.log('Modify clicked')}
        onReject={() => console.log('Reject clicked')}
      />
    </div>
  );
}
