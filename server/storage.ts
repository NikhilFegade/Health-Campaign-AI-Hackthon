import type {
  Campaign,
  InsertCampaign,
  AISuggestion,
  InsertAISuggestion,
  Call,
  InsertCall,
  CallScript,
  InsertCallScript,
  CCEAnalytics,
  InsertCCEAnalytics,
  Report,
  InsertReport,
  DataUpload,
  InsertDataUpload,
} from "@shared/schema";

export interface IStorage {
  campaigns: {
    list(): Promise<Campaign[]>;
    get(id: number): Promise<Campaign | undefined>;
    create(data: InsertCampaign): Promise<Campaign>;
    update(id: number, data: Partial<InsertCampaign>): Promise<Campaign | undefined>;
    delete(id: number): Promise<boolean>;
  };
  aiSuggestions: {
    list(): Promise<AISuggestion[]>;
    get(id: number): Promise<AISuggestion | undefined>;
    create(data: InsertAISuggestion): Promise<AISuggestion>;
    update(id: number, data: Partial<InsertAISuggestion>): Promise<AISuggestion | undefined>;
  };
  calls: {
    list(campaignId?: number): Promise<Call[]>;
    get(id: number): Promise<Call | undefined>;
    create(data: InsertCall): Promise<Call>;
    update(id: number, data: Partial<InsertCall>): Promise<Call | undefined>;
  };
  callScripts: {
    list(campaignId: number): Promise<CallScript[]>;
    get(id: number): Promise<CallScript | undefined>;
    create(data: InsertCallScript): Promise<CallScript>;
    update(id: number, data: Partial<InsertCallScript>): Promise<CallScript | undefined>;
  };
  cceAnalytics: {
    list(): Promise<CCEAnalytics[]>;
    getByCampaign(campaignId: number): Promise<CCEAnalytics | undefined>;
    create(data: InsertCCEAnalytics): Promise<CCEAnalytics>;
    update(campaignId: number, data: Partial<InsertCCEAnalytics>): Promise<CCEAnalytics | undefined>;
  };
  reports: {
    list(): Promise<Report[]>;
    get(id: number): Promise<Report | undefined>;
    create(data: InsertReport): Promise<Report>;
    update(id: number, data: Partial<InsertReport>): Promise<Report | undefined>;
  };
  dataUploads: {
    list(): Promise<DataUpload[]>;
    create(data: InsertDataUpload): Promise<DataUpload>;
  };
}

class MemStorage implements IStorage {
  private campaignsData: Campaign[] = [];
  private aiSuggestionsData: AISuggestion[] = [];
  private callsData: Call[] = [];
  private callScriptsData: CallScript[] = [];
  private cceAnalyticsData: CCEAnalytics[] = [];
  private reportsData: Report[] = [];
  private dataUploadsData: DataUpload[] = [];
  
  private campaignIdCounter = 1;
  private suggestionIdCounter = 1;
  private callIdCounter = 1;
  private scriptIdCounter = 1;
  private analyticsIdCounter = 1;
  private reportIdCounter = 1;
  private uploadIdCounter = 1;

  campaigns = {
    list: async (): Promise<Campaign[]> => this.campaignsData,
    
    get: async (id: number): Promise<Campaign | undefined> => 
      this.campaignsData.find(c => c.id === id),
    
    create: async (data: InsertCampaign): Promise<Campaign> => {
      const campaign: Campaign = {
        ...data,
        id: this.campaignIdCounter++,
        currentStage: data.currentStage ?? 1,
        callsCompleted: data.callsCompleted ?? 0,
        totalCalls: data.totalCalls ?? 0,
        problemStatement: data.problemStatement ?? null,
        suggestedAction: data.suggestedAction ?? null,
        affectedFacilities: data.affectedFacilities ?? null,
        dataSource: data.dataSource ?? null,
        period: data.period ?? null,
        createdAt: new Date(),
        updatedAt: new Date(),
      };
      this.campaignsData.push(campaign);
      return campaign;
    },
    
    update: async (id: number, data: Partial<InsertCampaign>): Promise<Campaign | undefined> => {
      const index = this.campaignsData.findIndex(c => c.id === id);
      if (index === -1) return undefined;
      
      this.campaignsData[index] = {
        ...this.campaignsData[index],
        ...data,
        updatedAt: new Date(),
      };
      return this.campaignsData[index];
    },
    
    delete: async (id: number): Promise<boolean> => {
      const index = this.campaignsData.findIndex(c => c.id === id);
      if (index === -1) return false;
      
      this.campaignsData.splice(index, 1);
      return true;
    },
  };

  aiSuggestions = {
    list: async (): Promise<AISuggestion[]> => this.aiSuggestionsData,
    
    get: async (id: number): Promise<AISuggestion | undefined> =>
      this.aiSuggestionsData.find(s => s.id === id),
    
    create: async (data: InsertAISuggestion): Promise<AISuggestion> => {
      const suggestion: AISuggestion = {
        ...data,
        status: data.status ?? "pending",
        id: this.suggestionIdCounter++,
        createdAt: new Date(),
      };
      this.aiSuggestionsData.push(suggestion);
      return suggestion;
    },
    
    update: async (id: number, data: Partial<InsertAISuggestion>): Promise<AISuggestion | undefined> => {
      const index = this.aiSuggestionsData.findIndex(s => s.id === id);
      if (index === -1) return undefined;
      
      this.aiSuggestionsData[index] = {
        ...this.aiSuggestionsData[index],
        ...data,
      };
      return this.aiSuggestionsData[index];
    },
  };

  calls = {
    list: async (campaignId?: number): Promise<Call[]> => {
      if (campaignId !== undefined) {
        return this.callsData.filter(c => c.campaignId === campaignId);
      }
      return this.callsData;
    },
    
    get: async (id: number): Promise<Call | undefined> =>
      this.callsData.find(c => c.id === id),
    
    create: async (data: InsertCall): Promise<Call> => {
      const call: Call = {
        ...data,
        status: data.status ?? "pending",
        assignedTo: data.assignedTo ?? null,
        actualDuration: data.actualDuration ?? null,
        startTime: data.startTime ?? null,
        endTime: data.endTime ?? null,
        outcome: data.outcome ?? null,
        resolutionCode: data.resolutionCode ?? null,
        notes: data.notes ?? null,
        responses: data.responses ?? null,
        id: this.callIdCounter++,
        createdAt: new Date(),
      };
      this.callsData.push(call);
      return call;
    },
    
    update: async (id: number, data: Partial<InsertCall>): Promise<Call | undefined> => {
      const index = this.callsData.findIndex(c => c.id === id);
      if (index === -1) return undefined;
      
      this.callsData[index] = {
        ...this.callsData[index],
        ...data,
      };
      return this.callsData[index];
    },
  };

  callScripts = {
    list: async (campaignId: number): Promise<CallScript[]> =>
      this.callScriptsData.filter(s => s.campaignId === campaignId),
    
    get: async (id: number): Promise<CallScript | undefined> =>
      this.callScriptsData.find(s => s.id === id),
    
    create: async (data: InsertCallScript): Promise<CallScript> => {
      const script: CallScript = {
        ...data,
        required: data.required ?? true,
        options: (data.options ?? null) as string[] | null,
        helpText: data.helpText ?? null,
        id: this.scriptIdCounter++,
        createdAt: new Date(),
      };
      this.callScriptsData.push(script);
      return script;
    },
    
    update: async (id: number, data: Partial<InsertCallScript>): Promise<CallScript | undefined> => {
      const index = this.callScriptsData.findIndex(s => s.id === id);
      if (index === -1) return undefined;
      
      this.callScriptsData[index] = {
        ...this.callScriptsData[index],
        ...data,
      } as CallScript;
      return this.callScriptsData[index];
    },
  };

  cceAnalytics = {
    list: async (): Promise<CCEAnalytics[]> => this.cceAnalyticsData,
    
    getByCampaign: async (campaignId: number): Promise<CCEAnalytics | undefined> =>
      this.cceAnalyticsData.find(a => a.campaignId === campaignId),
    
    create: async (data: InsertCCEAnalytics): Promise<CCEAnalytics> => {
      const analytics: CCEAnalytics = {
        ...data,
        totalCalls: data.totalCalls ?? 0,
        completedCalls: data.completedCalls ?? 0,
        averageHandleTime: data.averageHandleTime ?? 0,
        resolutionRate: data.resolutionRate ?? 0,
        escalationCount: data.escalationCount ?? 0,
        districtBreakdown: data.districtBreakdown ?? null,
        aiInsights: (data.aiInsights ?? null) as { topIssues: string[]; coachingTips: string[]; recommendedActions: string[]; confidence: number; } | null,
        id: this.analyticsIdCounter++,
        lastUpdated: new Date(),
      };
      this.cceAnalyticsData.push(analytics);
      return analytics;
    },
    
    update: async (campaignId: number, data: Partial<InsertCCEAnalytics>): Promise<CCEAnalytics | undefined> => {
      const index = this.cceAnalyticsData.findIndex(a => a.campaignId === campaignId);
      if (index === -1) return undefined;
      
      this.cceAnalyticsData[index] = {
        ...this.cceAnalyticsData[index],
        ...data,
        lastUpdated: new Date(),
      } as CCEAnalytics;
      return this.cceAnalyticsData[index];
    },
  };

  reports = {
    list: async (): Promise<Report[]> => this.reportsData,
    
    get: async (id: number): Promise<Report | undefined> =>
      this.reportsData.find(r => r.id === id),
    
    create: async (data: InsertReport): Promise<Report> => {
      const report: Report = {
        ...data,
        status: data.status ?? "draft",
        downloads: data.downloads ?? 0,
        content: data.content ?? null,
        id: this.reportIdCounter++,
        createdAt: new Date(),
      };
      this.reportsData.push(report);
      return report;
    },
    
    update: async (id: number, data: Partial<InsertReport>): Promise<Report | undefined> => {
      const index = this.reportsData.findIndex(r => r.id === id);
      if (index === -1) return undefined;
      
      this.reportsData[index] = {
        ...this.reportsData[index],
        ...data,
      };
      return this.reportsData[index];
    },
  };

  dataUploads = {
    list: async (): Promise<DataUpload[]> => this.dataUploadsData,
    
    create: async (data: InsertDataUpload): Promise<DataUpload> => {
      const upload: DataUpload = {
        ...data,
        id: this.uploadIdCounter++,
        uploadedAt: new Date(),
      };
      this.dataUploadsData.push(upload);
      return upload;
    },
  };
}

export const storage = new MemStorage();
