import mongoose from "mongoose";

const demoRequestSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  institution: { type: String, required: true },
  purpose: { type: String, required: true },
  status: { type: String, enum: ["Pending", "Contacted", "Rejected"], default: "Pending" }
}, { timestamps: true });

export const DemoRequest = mongoose.model("DemoRequest", demoRequestSchema);
