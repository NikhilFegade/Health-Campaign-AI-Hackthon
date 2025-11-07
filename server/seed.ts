import { storage } from "./storage";

export async function seedData() {
  // Seed AI Suggestions
  const suggestions = [
    {
      title: "Low PPIUCD Insertion at Delivery Points",
      domain: "Family Planning",
      type: "Push",
      confidence: 87,
      problemStatement: "154 facilities (10 CHCs and 144 PHCs) across 117 blocks are conducting more than 3 deliveries per month but are not providing PPIUCD insertion services.",
      suggestedAction: "Conduct targeted calls to facility MOICs to identify barriers (training needs, HR issues, reporting gaps) and provide immediate remedial support.",
      affectedFacilities: 154,
      dataSource: "HMIS",
      period: "Oct '24 - Aug '25",
      status: "pending",
    },
    {
      title: "Inconsistent FRU-CHC Performance",
      domain: "Maternal Health",
      type: "Follow-up",
      confidence: 92,
      problemStatement: "180 CHC FRUs are performing C-section deliveries inconsistently (in ≤5 months out of 11 months). Out of these, 38 CHC FRUs have both required HR (Anesthetist & Gynecologist).",
      suggestedAction: "Follow-up campaign to understand operational barriers at facilities with adequate HR but inconsistent service delivery.",
      affectedFacilities: 180,
      dataSource: "HMIS",
      period: "Oct '24 - Aug '25",
      status: "pending",
    },
    {
      title: "USG Service Availability Gap",
      domain: "Hospital Services",
      type: "Push",
      confidence: 85,
      problemStatement: "467 CHCs out of 942 CHCs are not providing USG services neither in-house nor outsource. Of these, 24 CHCs have USG machines but are not operational.",
      suggestedAction: "Initiate calls to understand reasons for non-operational USG services and facilitate immediate corrective measures.",
      affectedFacilities: 467,
      dataSource: "UPKSK",
      period: "Nov '24",
      status: "pending",
    },
    {
      title: "Dengue ELISA Testing Below Average",
      domain: "Communicable Disease",
      type: "Pull",
      confidence: 78,
      problemStatement: "32 districts conducted ELISA tests less than state average during May-October 2023 when dengue cases were on rise.",
      suggestedAction: "Pull campaign to understand testing capacity constraints and data reporting gaps at district level.",
      affectedFacilities: 32,
      dataSource: "UDSP",
      period: "May - Oct '23",
      status: "pending",
    },
  ];

  for (const suggestion of suggestions) {
    await storage.aiSuggestions.create(suggestion);
  }

  // Seed Campaigns
  const campaigns = [
    {
      title: "Immunization Coverage Gap - District A",
      domain: "Routine Immunization",
      type: "Push",
      status: "Active",
      currentStage: 4,
      analyst: "Pradeep Kumar",
      startDate: "Jan 10, 2025",
      endDate: "Jan 25, 2025",
      problemStatement: "Low immunization coverage in select districts",
      suggestedAction: "Push campaign to increase awareness",
      affectedFacilities: 200,
      dataSource: "HMIS",
      period: "Dec '24",
      callsCompleted: 145,
      totalCalls: 200,
    },
    {
      title: "PPIUCD Service Availability",
      domain: "Family Planning",
      type: "Pull",
      status: "Completed",
      currentStage: 8,
      analyst: "Rachna Singh",
      startDate: "Dec 15, 2024",
      endDate: "Jan 5, 2025",
      problemStatement: "Many facilities not providing PPIUCD services",
      suggestedAction: "Pull campaign to identify barriers",
      affectedFacilities: 320,
      dataSource: "HMIS",
      period: "Nov '24",
      callsCompleted: 320,
      totalCalls: 320,
    },
    {
      title: "FRU-CHC Functionality Follow-up",
      domain: "Maternal Health",
      type: "Follow-up",
      status: "Planning",
      currentStage: 2,
      analyst: "Akhilesh Sharma",
      startDate: "Jan 20, 2025",
      endDate: "Feb 5, 2025",
      problemStatement: "Inconsistent C-section delivery performance",
      suggestedAction: "Follow-up to understand operational barriers",
      affectedFacilities: 180,
      dataSource: "HMIS",
      period: "Oct '24 - Aug '25",
      totalCalls: 180,
      callsCompleted: 0,
    },
    {
      title: "USG Service Provisioning",
      domain: "Hospital Services",
      type: "Pull",
      status: "Draft",
      currentStage: 1,
      analyst: "Pratibha Singh",
      startDate: "Jan 25, 2025",
      endDate: "Feb 10, 2025",
      problemStatement: "Many CHCs not providing USG services",
      suggestedAction: "Understand reasons for non-operational USG services",
      affectedFacilities: 467,
      dataSource: "UPKSK",
      period: "Nov '24",
      totalCalls: 467,
      callsCompleted: 0,
    },
    {
      title: "Dengue ELISA Testing",
      domain: "Communicable Disease",
      type: "Push",
      status: "Active",
      currentStage: 4,
      analyst: "Prarthana Gupta",
      startDate: "Jan 12, 2025",
      endDate: "Jan 28, 2025",
      problemStatement: "Below average ELISA testing in several districts",
      suggestedAction: "Push campaign to improve testing capacity",
      affectedFacilities: 120,
      dataSource: "UDSP",
      period: "May - Oct '23",
      callsCompleted: 78,
      totalCalls: 120,
    },
    {
      title: "Institutional Delivery Reporting",
      domain: "Maternal Health",
      type: "Push",
      status: "Completed",
      currentStage: 8,
      analyst: "Akhilesh Sharma",
      startDate: "Dec 1, 2024",
      endDate: "Dec 20, 2024",
      problemStatement: "Reporting gaps in institutional deliveries",
      suggestedAction: "Ensure accurate reporting",
      affectedFacilities: 199,
      dataSource: "HMIS",
      period: "Nov '24",
      callsCompleted: 199,
      totalCalls: 199,
    },
    {
      title: "SNCU Bed Occupancy Analysis",
      domain: "Child Health",
      type: "Pull",
      status: "Completed",
      currentStage: 8,
      analyst: "Joy Sharma",
      startDate: "Nov 15, 2024",
      endDate: "Dec 10, 2024",
      problemStatement: "Low SNCU bed occupancy in select facilities",
      suggestedAction: "Understand utilization patterns",
      affectedFacilities: 85,
      dataSource: "HMIS",
      period: "Oct '24",
      callsCompleted: 85,
      totalCalls: 85,
    },
    {
      title: "Contraceptive Distribution Review",
      domain: "Family Planning",
      type: "Follow-up",
      status: "Active",
      currentStage: 5,
      analyst: "Rachna Singh",
      startDate: "Jan 8, 2025",
      endDate: "Jan 30, 2025",
      problemStatement: "Stock-out situations at several facilities",
      suggestedAction: "Follow-up on supply chain issues",
      affectedFacilities: 156,
      dataSource: "FPLMIS",
      period: "Dec '24",
      callsCompleted: 98,
      totalCalls: 156,
    },
  ];

  for (const campaign of campaigns) {
    const created = await storage.campaigns.create(campaign);
    
    // Create sample calls for active campaigns
    if (campaign.status === "Active" && created.id) {
      const sampleCalls = [
        {
          campaignId: created.id,
          facilityName: `Facility ${created.id}-1`,
          facilityType: "CHC",
          district: "Lucknow",
          priority: "High",
          expectedDuration: "15 min",
          status: "pending",
        },
        {
          campaignId: created.id,
          facilityName: `Facility ${created.id}-2`,
          facilityType: "PHC",
          district: "Kanpur",
          priority: "Medium",
          expectedDuration: "12 min",
          status: "pending",
        },
      ];
      
      for (const call of sampleCalls) {
        await storage.calls.create(call);
      }
    }
  }

  // Seed Reports
  const reports = [
    {
      campaignId: 2,
      title: "PPIUCD Service Availability Campaign",
      domain: "Family Planning",
      generatedBy: "Rachna Singh",
      status: "published",
      downloads: 24,
      content: {
        summary: "Campaign successfully completed with 320 facilities contacted",
        improvements: 95,
        keyFindings: ["Training gaps identified", "Supply chain issues resolved"],
      },
    },
    {
      campaignId: 6,
      title: "Institutional Delivery Reporting",
      domain: "Maternal Health",
      generatedBy: "Akhilesh Sharma",
      status: "published",
      downloads: 18,
      content: {
        summary: "Reporting accuracy improved significantly",
        improvements: 78,
        keyFindings: ["Data entry errors reduced", "Monthly reporting standardized"],
      },
    },
    {
      campaignId: 7,
      title: "SNCU Bed Occupancy Analysis",
      domain: "Child Health",
      generatedBy: "Joy Sharma",
      status: "published",
      downloads: 32,
      content: {
        summary: "SNCU utilization patterns documented",
        improvements: 42,
        keyFindings: ["Referral system strengthened", "Awareness increased"],
      },
    },
  ];

  for (const report of reports) {
    await storage.reports.create(report);
  }

  console.log("✓ Seed data initialized");
}
