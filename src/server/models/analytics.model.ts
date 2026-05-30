import { Schema, model, models, type InferSchemaType } from "mongoose";

const analyticsSchema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
    resumeId: { type: Schema.Types.ObjectId, ref: "Resume", required: true, index: true },
    event: {
      type: String,
      enum: ["created", "updated", "previewed", "exported", "analyzed", "ai_used"],
      required: true,
    },
    metadata: { type: Schema.Types.Mixed },
  },
  { timestamps: true },
);

analyticsSchema.index({ userId: 1, createdAt: -1 });

export type AnalyticsDocument = InferSchemaType<typeof analyticsSchema>;

export const AnalyticsModel =
  models.Analytics || model("Analytics", analyticsSchema);
