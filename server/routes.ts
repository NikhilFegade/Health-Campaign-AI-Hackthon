import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertCampaignSchema, insertAISuggestionSchema, insertCallSchema, insertReportSchema, insertDataUploadSchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // Campaigns
  app.get("/api/campaigns", async (_req, res) => {
    const campaigns = await storage.campaigns.list();
    res.json(campaigns);
  });

  app.get("/api/campaigns/:id", async (req, res) => {
    const campaign = await storage.campaigns.get(parseInt(req.params.id));
    if (!campaign) {
      return res.status(404).json({ message: "Campaign not found" });
    }
    res.json(campaign);
  });

  app.post("/api/campaigns", async (req, res) => {
    try {
      const data = insertCampaignSchema.parse(req.body);
      const campaign = await storage.campaigns.create(data);
      res.status(201).json(campaign);
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  });

  app.patch("/api/campaigns/:id", async (req, res) => {
    try {
      const campaign = await storage.campaigns.update(parseInt(req.params.id), req.body);
      if (!campaign) {
        return res.status(404).json({ message: "Campaign not found" });
      }
      res.json(campaign);
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  });

  app.delete("/api/campaigns/:id", async (req, res) => {
    const success = await storage.campaigns.delete(parseInt(req.params.id));
    if (!success) {
      return res.status(404).json({ message: "Campaign not found" });
    }
    res.status(204).send();
  });

  // AI Suggestions
  app.get("/api/suggestions", async (_req, res) => {
    const suggestions = await storage.aiSuggestions.list();
    res.json(suggestions);
  });

  app.get("/api/suggestions/:id", async (req, res) => {
    const suggestion = await storage.aiSuggestions.get(parseInt(req.params.id));
    if (!suggestion) {
      return res.status(404).json({ message: "Suggestion not found" });
    }
    res.json(suggestion);
  });

  app.post("/api/suggestions", async (req, res) => {
    try {
      const data = insertAISuggestionSchema.parse(req.body);
      const suggestion = await storage.aiSuggestions.create(data);
      res.status(201).json(suggestion);
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  });

  app.post("/api/suggestions/:id/accept", async (req, res) => {
    try {
      const suggestion = await storage.aiSuggestions.get(parseInt(req.params.id));
      if (!suggestion) {
        return res.status(404).json({ message: "Suggestion not found" });
      }

      // Update suggestion status
      await storage.aiSuggestions.update(suggestion.id, { status: "accepted" });

      // Create campaign from suggestion
      const campaign = await storage.campaigns.create({
        title: suggestion.title,
        domain: suggestion.domain,
        type: suggestion.type,
        status: "Draft",
        currentStage: 1,
        analyst: "Pradeep Kumar", // TODO: get from session
        startDate: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' }),
        endDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' }),
        problemStatement: suggestion.problemStatement,
        suggestedAction: suggestion.suggestedAction,
        affectedFacilities: suggestion.affectedFacilities,
        dataSource: suggestion.dataSource,
        period: suggestion.period,
        totalCalls: suggestion.affectedFacilities,
        callsCompleted: 0,
      });

      res.json(campaign);
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  });

  app.post("/api/suggestions/:id/reject", async (req, res) => {
    try {
      const suggestion = await storage.aiSuggestions.update(parseInt(req.params.id), { status: "rejected" });
      if (!suggestion) {
        return res.status(404).json({ message: "Suggestion not found" });
      }
      res.json(suggestion);
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  });

  // Calls
  app.get("/api/calls", async (req, res) => {
    const campaignId = req.query.campaignId ? parseInt(req.query.campaignId as string) : undefined;
    const calls = await storage.calls.list(campaignId);
    res.json(calls);
  });

  app.get("/api/calls/:id", async (req, res) => {
    const call = await storage.calls.get(parseInt(req.params.id));
    if (!call) {
      return res.status(404).json({ message: "Call not found" });
    }
    res.json(call);
  });

  app.post("/api/calls", async (req, res) => {
    try {
      const data = insertCallSchema.parse(req.body);
      const call = await storage.calls.create(data);
      res.status(201).json(call);
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  });

  app.patch("/api/calls/:id", async (req, res) => {
    try {
      const call = await storage.calls.update(parseInt(req.params.id), req.body);
      if (!call) {
        return res.status(404).json({ message: "Call not found" });
      }
      res.json(call);
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  });

  app.post("/api/calls/:id/start", async (req, res) => {
    try {
      const call = await storage.calls.update(parseInt(req.params.id), {
        status: "in-progress",
        startTime: new Date(),
      });
      if (!call) {
        return res.status(404).json({ message: "Call not found" });
      }
      res.json(call);
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  });

  app.post("/api/calls/:id/complete", async (req, res) => {
    try {
      const call = await storage.calls.get(parseInt(req.params.id));
      if (!call) {
        return res.status(404).json({ message: "Call not found" });
      }

      const duration = call.startTime 
        ? Math.floor((new Date().getTime() - new Date(call.startTime).getTime()) / 1000)
        : 0;

      const updatedCall = await storage.calls.update(call.id, {
        status: "completed",
        endTime: new Date(),
        actualDuration: duration,
        outcome: req.body.outcome,
        notes: req.body.notes,
        responses: req.body.responses,
      });

      // Update campaign call count
      const campaign = await storage.campaigns.get(call.campaignId);
      if (campaign) {
        await storage.campaigns.update(campaign.id, {
          callsCompleted: (campaign.callsCompleted || 0) + 1,
        });
      }

      res.json(updatedCall);
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  });

  // Reports
  app.get("/api/reports", async (_req, res) => {
    const reports = await storage.reports.list();
    res.json(reports);
  });

  app.get("/api/reports/:id", async (req, res) => {
    const report = await storage.reports.get(parseInt(req.params.id));
    if (!report) {
      return res.status(404).json({ message: "Report not found" });
    }
    res.json(report);
  });

  app.post("/api/reports", async (req, res) => {
    try {
      const data = insertReportSchema.parse(req.body);
      const report = await storage.reports.create(data);
      res.status(201).json(report);
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  });

  app.patch("/api/reports/:id", async (req, res) => {
    try {
      const report = await storage.reports.update(parseInt(req.params.id), req.body);
      if (!report) {
        return res.status(404).json({ message: "Report not found" });
      }
      res.json(report);
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  });

  app.post("/api/reports/:id/download", async (req, res) => {
    try {
      const report = await storage.reports.get(parseInt(req.params.id));
      if (!report) {
        return res.status(404).json({ message: "Report not found" });
      }

      await storage.reports.update(report.id, {
        downloads: (report.downloads || 0) + 1,
      });

      res.json({ message: "Download initiated", report });
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  });

  // Data Uploads
  app.get("/api/uploads", async (_req, res) => {
    const uploads = await storage.dataUploads.list();
    res.json(uploads);
  });

  app.post("/api/uploads", async (req, res) => {
    try {
      const data = insertDataUploadSchema.parse(req.body);
      const upload = await storage.dataUploads.create(data);
      res.status(201).json(upload);
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  });

  // Call Scripts
  app.get("/api/call-scripts/:campaignId", async (req, res) => {
    try {
      const scripts = await storage.callScripts.list(parseInt(req.params.campaignId));
      res.json(scripts);
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  });

  app.post("/api/call-scripts", async (req, res) => {
    try {
      const script = await storage.callScripts.create(req.body);
      res.status(201).json(script);
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  });

  // CCE Analytics
  app.get("/api/cce-analytics", async (_req, res) => {
    try {
      const analytics = await storage.cceAnalytics.list();
      res.json(analytics);
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  });

  app.get("/api/cce-analytics/:campaignId", async (req, res) => {
    try {
      const analytics = await storage.cceAnalytics.getByCampaign(parseInt(req.params.campaignId));
      if (!analytics) {
        return res.status(404).json({ message: "Analytics not found for this campaign" });
      }
      res.json(analytics);
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  });

  app.post("/api/cce-analytics", async (req, res) => {
    try {
      const analytics = await storage.cceAnalytics.create(req.body);
      res.status(201).json(analytics);
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  });

  app.patch("/api/cce-analytics/:campaignId", async (req, res) => {
    try {
      const analytics = await storage.cceAnalytics.update(parseInt(req.params.campaignId), req.body);
      if (!analytics) {
        return res.status(404).json({ message: "Analytics not found" });
      }
      res.json(analytics);
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
