import { AnalyticsModel } from "@/server/models/analytics.model";

export async function trackEvent(input: {
  userId: string;
  resumeId: string;
  event: "created" | "updated" | "previewed" | "exported" | "analyzed" | "ai_used";
  metadata?: Record<string, unknown>;
}) {
  await AnalyticsModel.create(input);
}
