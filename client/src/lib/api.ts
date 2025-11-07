import { apiRequest, queryClient } from "@/lib/queryClient";
import type { Campaign, AISuggestion, Call, Report } from "@shared/schema";

// Campaigns
export async function createCampaign(data: any): Promise<Campaign> {
  const response = await apiRequest("POST", "/api/campaigns", data);
  await queryClient.invalidateQueries({ queryKey: ["/api/campaigns"] });
  return response;
}

export async function updateCampaign(id: number, data: any): Promise<Campaign> {
  const response = await apiRequest("PATCH", `/api/campaigns/${id}`, data);
  await queryClient.invalidateQueries({ queryKey: ["/api/campaigns"] });
  await queryClient.invalidateQueries({ queryKey: ["/api/campaigns", id] });
  return response;
}

export async function deleteCampaign(id: number): Promise<void> {
  await apiRequest("DELETE", `/api/campaigns/${id}`);
  await queryClient.invalidateQueries({ queryKey: ["/api/campaigns"] });
}

// AI Suggestions
export async function acceptSuggestion(id: number): Promise<Campaign> {
  const response = await apiRequest("POST", `/api/suggestions/${id}/accept`);
  await queryClient.invalidateQueries({ queryKey: ["/api/suggestions"] });
  await queryClient.invalidateQueries({ queryKey: ["/api/campaigns"] });
  return response;
}

export async function rejectSuggestion(id: number): Promise<AISuggestion> {
  const response = await apiRequest("POST", `/api/suggestions/${id}/reject`);
  await queryClient.invalidateQueries({ queryKey: ["/api/suggestions"] });
  return response;
}

// Calls
export async function startCall(id: number): Promise<Call> {
  const response = await apiRequest("POST", `/api/calls/${id}/start`);
  await queryClient.invalidateQueries({ queryKey: ["/api/calls"] });
  return response;
}

export async function completeCall(id: number, data: any): Promise<Call> {
  const response = await apiRequest("POST", `/api/calls/${id}/complete`, data);
  await queryClient.invalidateQueries({ queryKey: ["/api/calls"] });
  await queryClient.invalidateQueries({ queryKey: ["/api/campaigns"] });
  return response;
}

// Reports
export async function downloadReport(id: number): Promise<void> {
  await apiRequest("POST", `/api/reports/${id}/download`);
  await queryClient.invalidateQueries({ queryKey: ["/api/reports"] });
}

// Data Uploads
export async function uploadData(source: string, fileName: string, recordCount: number): Promise<void> {
  await apiRequest("POST", "/api/uploads", {
    source,
    fileName,
    recordCount,
    uploadedBy: "Current User",
  });
  await queryClient.invalidateQueries({ queryKey: ["/api/uploads"] });
}
