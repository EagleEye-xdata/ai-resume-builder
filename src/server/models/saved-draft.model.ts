import { Schema, model, models, type InferSchemaType } from "mongoose";

const savedDraftSchema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
    resumeId: { type: Schema.Types.ObjectId, ref: "Resume", index: true },
    clientId: { type: String, required: true, index: true },
    payload: { type: Schema.Types.Mixed, required: true },
    savedAt: { type: Date, default: Date.now, index: true },
  },
  { timestamps: true },
);

savedDraftSchema.index({ userId: 1, clientId: 1 }, { unique: true });

export type SavedDraftDocument = InferSchemaType<typeof savedDraftSchema>;

export const SavedDraftModel =
  models.SavedDraft || model("SavedDraft", savedDraftSchema);
