import { NextResponse } from "next/server";
import Lead from "@/models/Lead.model";
import { sendEmail } from "@/lib/mail/sendEmail";
import {
  getContactLeadAdminTemplate,
  getContactLeadCustomerTemplate,
} from "@/lib/mail/templates/emailTemplates";
import dbConnect from "@/lib/db/dbConnect";

const sanitize = (str: string) =>
  str.replace(/</g, "&lt;").replace(/>/g, "&gt;").trim();

export async function POST(req: Request) {
  try {
    await dbConnect();

    const body = await req.json();

    if (body.websiteURL) {
      return NextResponse.json({ success: true }, { status: 200 });
    }

    const {
      leadType = "contact",
      sourcePage = "Unknown",
      name,
      phone,
      email,
      location,
      property,
      service,
      pest,
      urgency,
      preferredDate,
      preferredSlot,
      imageUrl,
      message,
    } = body;

    // 1. Core Base Validation
    if (!name || !phone) {
      return NextResponse.json(
        { error: "Name and phone number are required." },
        { status: 400 },
      );
    }

    if (phone.replace(/\D/g, "").length < 10) {
      return NextResponse.json(
        { error: "Invalid phone number format." },
        { status: 400 },
      );
    }

    // 2. Type-Aware Validation (Bookings need Dates & Services)
    if (leadType === "booking") {
      if (!service || !preferredDate || !preferredSlot) {
        return NextResponse.json(
          { error: "Service, date, and time slot are required for bookings." },
          { status: 400 },
        );
      }
    }

    let formattedPhone = phone.replace(/\D/g, "");
    if (formattedPhone.length === 10) formattedPhone = `91${formattedPhone}`;

    // Extracting Fallbacks safely
    const cleanLocation = location ? sanitize(location) : "Not Provided";
    const cleanProperty = property ? sanitize(property) : "Not Specified";
    const cleanService = service ? sanitize(service) : "General Inquiry";
    const cleanPest = pest ? sanitize(pest) : "Not Specified";
    const cleanUrgency = urgency ? sanitize(urgency) : "Standard";

    // Save to Mongo
    const newLead = await Lead.create({
      leadType,
      sourcePage,
      name: sanitize(name),
      phone: sanitize(phone),
      email: email ? sanitize(email) : undefined,
      location: cleanLocation,
      propertyType: cleanProperty,
      serviceNeeded: cleanService,
      pestType: cleanPest,
      urgency: cleanUrgency,
      preferredDate: preferredDate ? sanitize(preferredDate) : undefined,
      preferredSlot: preferredSlot ? sanitize(preferredSlot) : undefined,
      imageUrl, // Vercel Blob URL
      message: message ? sanitize(message).substring(0, 1000) : undefined,
    });

    const adminEmail = process.env.ADMIN_EMAIL || process.env.SMTP_USER;

    // Dynamic Subject Line based on Lead Type
    const adminSubject =
      leadType === "booking"
        ? `📅 Appointment Request: ${cleanService} from ${sanitize(name)}`
        : `📋 New Lead: ${cleanService} from ${sanitize(name)}`;

    const adminHtml = getContactLeadAdminTemplate({
      leadType,
      sourcePage,
      name: sanitize(name),
      phone: sanitize(phone),
      email: email ? sanitize(email) : "N/A",
      location: cleanLocation,
      propertyType: cleanProperty,
      serviceNeeded: cleanService,
      pestType: cleanPest,
      urgency: cleanUrgency,
      preferredDate,
      preferredSlot,
      imageUrl,
      message: message ? sanitize(message) : undefined,
      formattedPhone,
    });

    await sendEmail({
      senderText: "Nirmayah Website",
      receiver: adminEmail,
      subject: adminSubject,
      body: adminHtml,
      replyTo: email || undefined,
      purpose: `New ${leadType === "booking" ? "Booking" : "Contact"} - Admin Alert`,
    });

    // Send Customer Confirmation
    if (email) {
      const customerHtml = getContactLeadCustomerTemplate({
        leadType,
        name: sanitize(name),
        serviceNeeded: cleanService,
        preferredDate,
      });

      // FIX: We must 'await' this so Vercel doesn't kill the function before it sends!
      try {
        await sendEmail({
          senderText: "Nirmayah Solutions",
          receiver: email,
          subject:
            leadType === "booking"
              ? "Appointment Request Received"
              : "We've received your inquiry",
          body: customerHtml,
          purpose: `New ${leadType} - Customer Auto-Reply`,
        });
      } catch (err) {
        // We catch the error here so that if the customer email fails (e.g. invalid address),
        // it doesn't crash the route and the Lead is still successfully saved to your DB.
        console.error("⚠️ Customer email failed to send:", err);
      }
    }

    return NextResponse.json(
      { success: true, leadId: newLead._id },
      { status: 200 },
    );
  } catch (error: any) {
    console.error("❌ Critical Failure inside API Contact Route:", error);
    return NextResponse.json(
      { error: "Failed to submit request." },
      { status: 500 },
    );
  }
}
