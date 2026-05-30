import { mutateFileDb, shouldUseFileDb } from "@/server/db/file-db";
import { AnalyticsModel } from "@/server/models/analytics.model";

export async function trackEvent(input: {
  userId: string;
  resumeId: string;
  event: "created" | "updated" | "previewed" | "exported" | "analyzed" | "ai_used";
  metadata?: Record<string, unknown>;
}) {
  if (shouldUseFileDb()) {
    await mutateFileDb((db) => {
      db.analytics.push({
        id: crypto.randomUUID(),
        userId: input.userId,
        resumeId: input.resumeId,
        event: input.event,
        metadata: input.metadata,
        createdAt: new Date().toISOString(),
      });
    });
    return;
  }

  await AnalyticsModel.create(input);
}
