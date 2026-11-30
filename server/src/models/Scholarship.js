import mongoose from "mongoose";

const scholarshipSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    provider: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    educationLevels: [{ type: String, enum: ["School", "Undergraduate", "Postgraduate", "Doctoral", "Other"] }],
    states: [{ type: String }],
    categories: [{ type: String }],
    minimumPercentage: { type: Number, min: 0, max: 100, default: null },
    maximumFamilyIncome: { type: Number, min: 0, default: null },
    benefits: { type: String, default: "Refer to the official scheme guidelines." },
    requiredDocuments: [{ type: String }],
    deadline: { type: Date, default: null },
    officialUrl: { type: String, default: "" },
    sourceName: { type: String, default: "" },
    lastVerified: { type: Date, default: null },
    isActive: { type: Boolean, default: true }
  },
  { timestamps: true }
);

scholarshipSchema.index({ name: "text", provider: "text", description: "text" });

export default mongoose.model("Scholarship", scholarshipSchema);
