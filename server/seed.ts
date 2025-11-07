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
    {
      title: "Routine Immunization Dropout Rate High",
      domain: "Routine Immunization",
      type: "Push",
      confidence: 81,
      problemStatement: "247 PHCs showing BCG to Measles dropout rate >20% indicating incomplete immunization schedules for children under 1 year.",
      suggestedAction: "Push campaign to identify reasons for dropout (awareness gaps, vaccine availability, cold chain issues) and strengthen follow-up mechanisms.",
      affectedFacilities: 247,
      dataSource: "HMIS",
      period: "Jul - Dec '24",
      status: "pending",
    },
    {
      title: "ANC Registration Below Target",
      domain: "Maternal Health",
      type: "Push",
      confidence: 88,
      problemStatement: "89 blocks have ANC registration rate below 85% of expected pregnancies, missing early pregnancy detection and high-risk identification.",
      suggestedAction: "Conduct calls to ASHAs and ANMs to understand community-level barriers and strengthen outreach activities.",
      affectedFacilities: 312,
      dataSource: "HMIS",
      period: "Oct - Dec '24",
      status: "pending",
    },
    {
      title: "TB Case Notification Gap",
      domain: "Communicable Disease",
      type: "Pull",
      confidence: 75,
      problemStatement: "18 districts showing significant gap between expected and notified TB cases, suggesting under-diagnosis or reporting issues.",
      suggestedAction: "Pull campaign to assess diagnostic capacity, referral linkages, and private sector engagement in TB case finding.",
      affectedFacilities: 156,
      dataSource: "NCD",
      period: "Q3 '24",
      status: "pending",
    },
    {
      title: "Blood Storage Unit Compliance",
      domain: "Hospital Services",
      type: "Follow-up",
      confidence: 83,
      problemStatement: "42 blood storage units in DHs and FRUs not maintaining proper temperature logs and stock registers as per guidelines.",
      suggestedAction: "Follow-up campaign to ensure compliance with blood bank regulations and arrange refresher training for staff.",
      affectedFacilities: 42,
      dataSource: "MANTRA",
      period: "Nov '24",
      status: "pending",
    },
    {
      title: "Anemia Screening Coverage Gap",
      domain: "Child Health",
      type: "Push",
      confidence: 86,
      problemStatement: "198 PHCs showing IFA syrup distribution below 60% of target children aged 6-59 months, indicating poor anemia screening and treatment coverage.",
      suggestedAction: "Push campaign to strengthen anemia screening protocols and ensure adequate IFA supply and counseling to caregivers.",
      affectedFacilities: 198,
      dataSource: "HMIS",
      period: "Sep - Nov '24",
      status: "pending",
    },
    {
      title: "Data Quality Issues in Reporting",
      domain: "Data Quality",
      type: "Pull",
      confidence: 79,
      problemStatement: "64 facilities showing inconsistent data patterns with missing or implausible values in key maternal and child health indicators.",
      suggestedAction: "Pull campaign to identify data entry errors, provide refresher training on reporting guidelines, and implement validation checks.",
      affectedFacilities: 64,
      dataSource: "HMIS",
      period: "Oct '24",
      status: "pending",
    },
    {
      title: "Newborn Care Corner Functionality",
      domain: "Child Health",
      type: "Follow-up",
      confidence: 82,
      problemStatement: "127 delivery points with established newborn care corners but showing zero cases of immediate newborn care in last quarter.",
      suggestedAction: "Follow-up to assess utilization barriers and ensure staff competency in essential newborn care protocols.",
      affectedFacilities: 127,
      dataSource: "HMIS",
      period: "Q4 '24",
      status: "pending",
    },
    {
      title: "Hypertension Screening Under NCD Program",
      domain: "National Program",
      type: "Push",
      confidence: 84,
      problemStatement: "89 health and wellness centers screening less than 20% of target population above 30 years for hypertension under NCD program.",
      suggestedAction: "Push campaign to strengthen community awareness and screening camps at HWCs with proper referral linkages.",
      affectedFacilities: 89,
      dataSource: "NCD",
      period: "Nov '24",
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
      status: "Active",
      currentStage: 5,
      analyst: "Rachna Singh",
      startDate: "Dec 15, 2024",
      endDate: "Jan 25, 2025",
      problemStatement: "Many facilities not providing PPIUCD services",
      suggestedAction: "Pull campaign to identify barriers",
      affectedFacilities: 320,
      dataSource: "HMIS",
      period: "Nov '24",
      callsCompleted: 265,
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
    {
      title: "NCD Screening Compliance",
      domain: "National Program",
      type: "Push",
      status: "Completed",
      currentStage: 8,
      analyst: "Pradeep Kumar",
      startDate: "Nov 5, 2024",
      endDate: "Nov 28, 2024",
      problemStatement: "Low screening rates for hypertension and diabetes at HWCs",
      suggestedAction: "Push campaign to improve screening coverage",
      affectedFacilities: 142,
      dataSource: "NCD",
      period: "Oct '24",
      callsCompleted: 142,
      totalCalls: 142,
    },
  ];

  for (const campaign of campaigns) {
    const created = await storage.campaigns.create(campaign);
    
    // Create sample calls for active campaigns
    if (campaign.status === "Active" && created.id) {
      const sampleCalls = [
        {
          campaignId: created.id,
          facilityName: `CHC Gomti Nagar`,
          facilityType: "CHC",
          district: "Lucknow",
          priority: "High",
          expectedDuration: "15 min",
          status: "pending",
          campaignType: campaign.type,
        },
        {
          campaignId: created.id,
          facilityName: `PHC Kakori`,
          facilityType: "PHC",
          district: "Lucknow",
          priority: "Medium",
          expectedDuration: "12 min",
          status: "pending",
          campaignType: campaign.type,
        },
        {
          campaignId: created.id,
          facilityName: `DH Kanpur`,
          facilityType: "DH",
          district: "Kanpur",
          priority: "High",
          expectedDuration: "18 min",
          status: "pending",
          campaignType: campaign.type,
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
    await storage.reports.create(report as any);
  }

  // Seed Call Scripts (for Active campaigns)
  const callScripts = [
    // Campaign 1: Immunization Coverage Gap
    { campaignId: 1, questionOrder: 1, questionText: "Are you currently providing immunization services at your facility?", responseType: "yes-no", required: true },
    { campaignId: 1, questionOrder: 2, questionText: "What is the main reason for immunization dropout in your catchment area?", responseType: "single-choice", options: ["Awareness Gap", "Vaccine Availability", "Cold Chain Issues", "Staff Shortage", "Other"], required: true },
    { campaignId: 1, questionOrder: 3, questionText: "How many ANMs are currently posted at your facility?", responseType: "number", required: true },
    { campaignId: 1, questionOrder: 4, questionText: "Do you conduct regular outreach sessions?", responseType: "yes-no", required: true },
    { campaignId: 1, questionOrder: 5, questionText: "Any additional support needed?", responseType: "text", required: false },
    
    // Campaign 3: USG Service Gap
    { campaignId: 3, questionOrder: 1, questionText: "Is there a USG machine available at your facility?", responseType: "yes-no", required: true },
    { campaignId: 3, questionOrder: 2, questionText: "If yes, is it currently functional?", responseType: "yes-no", required: false },
    { campaignId: 3, questionOrder: 3, questionText: "Do you have trained staff for USG operation?", responseType: "yes-no", required: true },
    { campaignId: 3, questionOrder: 4, questionText: "What is the main barrier to providing USG services?", responseType: "single-choice", options: ["No Machine", "Machine Not Working", "No Trained Staff", "High Patient Load", "Other"], required: true },
    
    // Campaign 4: Maternal Health Screening
    { campaignId: 4, questionOrder: 1, questionText: "How many ANC registrations did you have last month?", responseType: "number", required: true },
    { campaignId: 4, questionOrder: 2, questionText: "Are you conducting high-risk pregnancy screenings?", responseType: "yes-no", required: true },
    { campaignId: 4, questionOrder: 3, questionText: "What challenges do you face in ANC service delivery?", responseType: "multi-choice", options: ["Staff Shortage", "Equipment Unavailable", "Patient Compliance", "Transportation Issues", "Other"], required: true },
  ];

  for (const script of callScripts) {
    await storage.callScripts.create(script as any);
  }

  // Seed CCE Analytics (for Completed campaigns)
  const cceAnalytics = [
    {
      campaignId: 2,
      totalCalls: 320,
      completedCalls: 298,
      averageHandleTime: 840, // 14 minutes
      resolutionRate: 88,
      escalationCount: 12,
      districtBreakdown: {
        "Lucknow": { total: 65, completed: 62, avgTime: 820 },
        "Sitapur": { total: 58, completed: 54, avgTime: 900 },
        "Hardoi": { total: 52, completed: 48, avgTime: 780 },
        "Agra": { total: 48, completed: 45, avgTime: 850 },
        "Kanpur": { total: 55, completed: 52, avgTime: 860 },
        "Prayagraj": { total: 42, completed: 37, avgTime: 920 },
      },
      aiInsights: {
        topIssues: ["Training gaps identified in 45% of facilities", "Supply chain delays affecting 30% of locations", "Staff shortage reported in 25% of CHCs"],
        coachingTips: ["Emphasize importance of follow-up documentation", "Use structured questionnaire for consistency", "Schedule calls during facility low-traffic hours"],
        recommendedActions: ["Conduct targeted training for 145 facilities", "Coordinate with logistics team for supply chain improvement", "Initiate HR assessment for 80 CHCs"],
        confidence: 87
      }
    },
    {
      campaignId: 5,
      totalCalls: 245,
      completedCalls: 218,
      averageHandleTime: 720, // 12 minutes
      resolutionRate: 92,
      escalationCount: 8,
      districtBreakdown: {
        "Lucknow": { total: 52, completed: 48, avgTime: 700 },
        "Sitapur": { total: 45, completed: 41, avgTime: 750 },
        "Hardoi": { total: 38, completed: 35, avgTime: 680 },
        "Agra": { total: 42, completed: 38, avgTime: 740 },
        "Kanpur": { total: 40, completed: 36, avgTime: 710 },
        "Prayagraj": { total: 28, completed: 20, avgTime: 790 },
      },
      aiInsights: {
        topIssues: ["Data entry errors in 35% of facilities", "Reporting delays from 28% of PHCs", "System access issues for 15% of users"],
        coachingTips: ["Provide step-by-step guidance for data validation", "Follow up within 48 hours for pending actions", "Maintain call logs for quality assurance"],
        recommendedActions: ["Organize refresher training on data reporting", "Deploy IT support team for system issues", "Implement automated validation checks"],
        confidence: 92
      }
    },
    {
      campaignId: 6,
      totalCalls: 189,
      completedCalls: 165,
      averageHandleTime: 900, // 15 minutes
      resolutionRate: 85,
      escalationCount: 15,
      districtBreakdown: {
        "Lucknow": { total: 38, completed: 35, avgTime: 880 },
        "Sitapur": { total: 32, completed: 28, avgTime: 920 },
        "Hardoi": { total: 29, completed: 24, avgTime: 950 },
        "Agra": { total: 35, completed: 30, avgTime: 870 },
        "Kanpur": { total: 33, completed: 28, avgTime: 910 },
        "Prayagraj": { total: 22, completed: 20, avgTime: 860 },
      },
      aiInsights: {
        topIssues: ["Institutional delivery reporting inconsistencies in 40% of facilities", "Missing data fields in 32% of submissions", "Late reporting from 22% of facilities"],
        coachingTips: ["Clarify reporting deadlines during calls", "Use examples to explain complex metrics", "Record key action points for follow-up"],
        recommendedActions: ["Standardize reporting formats across districts", "Set up automated reminder system", "Conduct monthly review meetings with facility MOICs"],
        confidence: 85
      }
    },
    {
      campaignId: 7,
      totalCalls: 142,
      completedCalls: 128,
      averageHandleTime: 960, // 16 minutes
      resolutionRate: 78,
      escalationCount: 18,
      districtBreakdown: {
        "Lucknow": { total: 28, completed: 26, avgTime: 940 },
        "Sitapur": { total: 24, completed: 21, avgTime: 980 },
        "Hardoi": { total: 22, completed: 19, avgTime: 1020 },
        "Agra": { total: 26, completed: 23, avgTime: 950 },
        "Kanpur": { total: 25, completed: 22, avgTime: 960 },
        "Prayagraj": { total: 17, completed: 17, avgTime: 920 },
      },
      aiInsights: {
        topIssues: ["SNCU bed utilization below optimal in 48% of facilities", "Referral system gaps noted in 38% of districts", "Equipment maintenance issues in 25% of SNCUs"],
        coachingTips: ["Document specific bed occupancy patterns", "Probe for referral pathway bottlenecks", "Escalate equipment issues immediately"],
        recommendedActions: ["Strengthen referral linkages with district hospitals", "Conduct SNCU equipment audit", "Increase community awareness about SNCU services"],
        confidence: 78
      }
    },
    {
      campaignId: 8,
      totalCalls: 156,
      completedCalls: 142,
      averageHandleTime: 810, // 13.5 minutes
      resolutionRate: 90,
      escalationCount: 9,
      districtBreakdown: {
        "Lucknow": { total: 32, completed: 30, avgTime: 790 },
        "Sitapur": { total: 28, completed: 26, avgTime: 820 },
        "Hardoi": { total: 24, completed: 22, avgTime: 840 },
        "Agra": { total: 26, completed: 24, avgTime: 800 },
        "Kanpur": { total: 28, completed: 25, avgTime: 810 },
        "Prayagraj": { total: 18, completed: 15, avgTime: 850 },
      },
      aiInsights: {
        topIssues: ["IFA supply shortage in 42% of facilities", "Counseling quality needs improvement in 35% of locations", "Anemia screening gaps in 28% of PHCs"],
        coachingTips: ["Emphasize importance of caregiver counseling", "Verify IFA stock availability during calls", "Document specific barriers to screening"],
        recommendedActions: ["Expedite IFA supply to affected facilities", "Conduct counseling skill workshops for ANMs", "Implement systematic anemia screening protocol"],
        confidence: 90
      }
    },
  ];

  for (const analytics of cceAnalytics) {
    await storage.cceAnalytics.create(analytics as any);
  }

  console.log("✓ Seed data initialized");
}
