import { Schema, model, models, type InferSchemaType } from "mongoose";

const personalInfoSchema = new Schema(
  {
    fullName: { type: String, default: "" },
    headline: { type: String, default: "" },
    email: { type: String, default: "" },
    phone: { type: String, default: "" },
    location: { type: String, default: "" },
    website: { type: String, default: "" },
  },
  { _id: false },
);

const itemOptions = { _id: false };

const resumeSchema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
    title: { type: String, required: true, trim: true, default: "Untitled Resume" },
    targetRole: { type: String, trim: true, default: "" },
    targetKeywords: [{ type: String, trim: true }],
    templateId: {
      type: String,
      enum: [
        "modern-tech",
        "minimal-professional",
        "corporate",
        "student-fresher",
        "startup-style",
      ],
      default: "modern-tech",
      index: true,
    },
    personalInfo: { type: personalInfoSchema, default: {} },
    summary: { type: String, default: "" },
    careerObjective: { type: String, default: "" },
    education: [
      new Schema(
        {
          id: String,
          institution: String,
          degree: String,
          field: String,
          startDate: String,
          endDate: String,
          grade: String,
          description: String,
        },
        itemOptions,
      ),
    ],
    skills: [{ type: String, trim: true }],
    experience: [
      new Schema(
        {
          id: String,
          company: String,
          role: String,
          location: String,
          startDate: String,
          endDate: String,
          current: Boolean,
          bullets: [String],
        },
        itemOptions,
      ),
    ],
    certifications: [
      new Schema(
        { id: String, name: String, issuer: String, date: String, url: String },
        itemOptions,
      ),
    ],
    projects: [
      new Schema(
        {
          id: String,
          name: String,
          role: String,
          url: String,
          startDate: String,
          endDate: String,
          bullets: [String],
          technologies: [String],
        },
        itemOptions,
      ),
    ],
    achievements: [
      new Schema({ id: String, title: String, description: String }, itemOptions),
    ],
    languages: [
      new Schema(
        {
          id: String,
          name: String,
          proficiency: {
            type: String,
            enum: ["Basic", "Conversational", "Professional", "Native"],
          },
        },
        itemOptions,
      ),
    ],
    socialLinks: [
      new Schema({ id: String, label: String, url: String }, itemOptions),
    ],
    sectionOrder: [{ type: String }],
    ats: {
      score: { type: Number, default: 0 },
      completenessScore: { type: Number, default: 0 },
      keywordScore: { type: Number, default: 0 },
      foundKeywords: [String],
      missingKeywords: [String],
      suggestions: [String],
      updatedAt: String,
    },
    versions: [
      new Schema(
        {
          id: String,
          label: String,
          createdAt: String,
          snapshot: Schema.Types.Mixed,
        },
        itemOptions,
      ),
    ],
    lastEditedAt: { type: Date, default: Date.now, index: true },
  },
  { timestamps: true },
);

resumeSchema.index({ userId: 1, updatedAt: -1 });

export type ResumeDocument = InferSchemaType<typeof resumeSchema> & {
  _id: string;
  createdAt: Date;
  updatedAt: Date;
};

export const ResumeModel =
  models.Resume || model("Resume", resumeSchema);
