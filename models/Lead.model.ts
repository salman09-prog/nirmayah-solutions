import mongoose, { Schema, Document } from "mongoose";

export interface ILead extends Document {
  leadType: string; // "contact" or "booking"
  sourcePage: string;
  name: string;
  phone: string;
  email?: string;
  location?: string;
  propertyType?: string;
  serviceNeeded?: string;
  // pestType?: string;
  // urgency?: string;
  preferredDate?: string;
  preferredSlot?: string;
  imageUrl?: string; // For the Vercel Blob image
  message?: string;
  status: string;
  createdAt: Date;
}

const LeadSchema: Schema = new Schema(
  {
    leadType: { type: String, default: "contact" },
    sourcePage: { type: String, default: "Unknown" },
    name: { type: String, required: true, trim: true },
    phone: { type: String, required: true, trim: true },
    email: { type: String, trim: true },
    location: { type: String, trim: true },
    propertyType: { type: String, default: "Not Specified" },
    serviceNeeded: { type: String, default: "General Inquiry" },
    // pestType: { type: String, default: "Not Specified" },
    // urgency: { type: String, default: "Standard" },
    preferredDate: { type: String },
    preferredSlot: { type: String },
    imageUrl: { type: String },
    message: { type: String, trim: true },
    status: { type: String, default: "New" },
  },
  { timestamps: true },
);

const Lead = mongoose.models.Lead || mongoose.model<ILead>("Lead", LeadSchema);

export default Lead;