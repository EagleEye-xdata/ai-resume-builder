import { Schema, model, models, type InferSchemaType } from "mongoose";

const templateSchema = new Schema(
  {
    key: { type: String, required: true, unique: true, index: true },
    name: { type: String, required: true },
    description: { type: String, required: true },
    accent: { type: String, required: true },
    audience: { type: String, required: true },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true },
);

export type TemplateDocument = InferSchemaType<typeof templateSchema>;

export const TemplateModel =
  models.Template || model("Template", templateSchema);
