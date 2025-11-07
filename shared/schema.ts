import { pgTable, text, serial, integer, boolean, timestamp, json } from "drizzle-orm/pg-core";
import { createInsertSchema, createSelectSchema } from "drizzle-zod";
import { z } from "zod";

export const campaigns = pgTable("campaigns", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  domain: text("domain").notNull(),
  type: text("type").notNull(), // Push, Pull, Follow-up
  status: text("status").notNull(), // Active, Completed, Draft, Planning
  currentStage: integer("current_stage").notNull().default(1), // 1-8
  analyst: text("analyst").notNull(),
  startDate: text("start_date").notNull(),
  endDate: text("end_date").notNull(),
  problemStatement: text("problem_statement"),
  suggestedAction: text("suggested_action"),
  affectedFacilities: integer("affected_facilities"),
  dataSource: text("data_source"),
  period: text("period"),
  callsCompleted: integer("calls_completed").default(0),
  totalCalls: integer("total_calls").default(0),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const insertCampaignSchema = createInsertSchema(campaigns).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});
export type InsertCampaign = z.infer<typeof insertCampaignSchema>;
export type Campaign = typeof campaigns.$inferSelect;

export const aiSuggestions = pgTable("ai_suggestions", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  domain: text("domain").notNull(),
  type: text("type").notNull(),
  confidence: integer("confidence").notNull(),
  problemStatement: text("problem_statement").notNull(),
  suggestedAction: text("suggested_action").notNull(),
  affectedFacilities: integer("affected_facilities").notNull(),
  dataSource: text("data_source").notNull(),
  period: text("period").notNull(),
  status: text("status").notNull().default("pending"), // pending, accepted, rejected
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertAISuggestionSchema = createInsertSchema(aiSuggestions).omit({
  id: true,
  createdAt: true,
});
export type InsertAISuggestion = z.infer<typeof insertAISuggestionSchema>;
export type AISuggestion = typeof aiSuggestions.$inferSelect;

export const calls = pgTable("calls", {
  id: serial("id").primaryKey(),
  campaignId: integer("campaign_id").notNull(),
  facilityName: text("facility_name").notNull(),
  facilityType: text("facility_type").notNull(),
  district: text("district").notNull(),
  priority: text("priority").notNull(), // High, Medium, Low
  status: text("status").notNull().default("pending"), // pending, in-progress, completed, failed
  expectedDuration: text("expected_duration").notNull(),
  actualDuration: integer("actual_duration"), // in seconds
  startTime: timestamp("start_time"),
  endTime: timestamp("end_time"),
  outcome: text("outcome"),
  notes: text("notes"),
  responses: json("responses").$type<Record<string, any>>(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertCallSchema = createInsertSchema(calls).omit({
  id: true,
  createdAt: true,
});
export type InsertCall = z.infer<typeof insertCallSchema>;
export type Call = typeof calls.$inferSelect;

export const reports = pgTable("reports", {
  id: serial("id").primaryKey(),
  campaignId: integer("campaign_id").notNull(),
  title: text("title").notNull(),
  domain: text("domain").notNull(),
  generatedBy: text("generated_by").notNull(),
  status: text("status").notNull().default("draft"), // draft, published
  downloads: integer("downloads").default(0),
  content: json("content").$type<Record<string, any>>(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertReportSchema = createInsertSchema(reports).omit({
  id: true,
  createdAt: true,
});
export type InsertReport = z.infer<typeof insertReportSchema>;
export type Report = typeof reports.$inferSelect;

export const dataUploads = pgTable("data_uploads", {
  id: serial("id").primaryKey(),
  source: text("source").notNull(),
  fileName: text("file_name").notNull(),
  recordCount: integer("record_count").notNull(),
  uploadedBy: text("uploaded_by").notNull(),
  uploadedAt: timestamp("uploaded_at").defaultNow().notNull(),
});

export const insertDataUploadSchema = createInsertSchema(dataUploads).omit({
  id: true,
  uploadedAt: true,
});
export type InsertDataUpload = z.infer<typeof insertDataUploadSchema>;
export type DataUpload = typeof dataUploads.$inferSelect;
