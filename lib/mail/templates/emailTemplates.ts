const LOGO_URL =
  "https://cb75nkws13cjufyy.public.blob.vercel-storage.com/nirmayah-logo.jpeg";
const ADMIN_PHONE = "+910000000000";

const generateEmailLayout = (contentStyles: string, contentHtml: string) => `
<!DOCTYPE html>
<html>
<head>
  <style>
    body { font-family: 'Inter', system-ui, sans-serif; background-color: #f8fafc; margin: 0; padding: 40px 20px; }
    .container { max-width: 600px; margin: 0 auto; background-color: #ffffff; border-radius: 24px; overflow: hidden; box-shadow: 0 8px 30px rgba(0,0,0,0.04); border: 1px solid #e2e8f0; }
    .header { background-color: #2A3B2A; padding: 35px 20px; text-align: center; border-bottom: 4px solid #D97706; }
    .footer { background-color: #f8fafc; padding: 25px; text-align: center; font-size: 12px; color: #64748b; border-top: 1px solid #e2e8f0; line-height: 1.6; }
    ${contentStyles}
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <table width="100%" cellpadding="0" cellspacing="0" border="0" role="presentation">
        <tr>
          <td align="center">
            <img src="${LOGO_URL}" alt="Nirmayah Solutions Logo" width="70" style="width: 70px; max-width: 70px; height: auto; border-radius: 50%; border: 3px solid #ffffff; margin-bottom: 15px; display: block;" />
            <h1 style="margin: 0; font-size: 24px; color: #ffffff; letter-spacing: 2px; text-transform: uppercase;">NIRMAYAH <span style="color: #D97706;">SOLUTIONS</span></h1>
          </td>
        </tr>
      </table>
    </div>
    ${contentHtml}
    <div class="footer">
      <p style="margin: 0 0 4px 0;">© ${new Date().getFullYear()} Nirmayah Solutions. All Rights Reserved.</p>
    </div>
  </div>
</body>
</html>
`;

// 1. DYNAMIC ADMIN ALERT TEMPLATE (Handles both Contact & Booking)
export const getContactLeadAdminTemplate = (data: any) => {
  const mapLink =
    data.location && data.location !== "Not Provided"
      ? `https://www.google.com/maps/search/?api=1&query=$${encodeURIComponent(data.location)}`
      : "#";
  const waLink = `https://wa.me/${data.formattedPhone}`;
  const isBooking = data.leadType === "booking";

  const styles = `
    .content { padding: 35px; color: #334155; }
    .badge { display: inline-block; padding: 6px 12px; border-radius: 6px; font-size: 12px; font-weight: bold; text-transform: uppercase; margin-bottom: 20px; }
    .badge-urgent { background-color: #fee2e2; color: #991b1b; border: 1px solid #fecaca; }
    .badge-normal { background-color: #e0e7ff; color: #4338ca; border: 1px solid #c7d2fe; }
    .badge-booking { background-color: #fef3c7; color: #b45309; border: 1px solid #fde68a; }
    .data-table { width: 100%; border-collapse: collapse; margin-top: 20px; }
    .data-table td { padding: 12px; border-bottom: 1px solid #e2e8f0; font-size: 14px; }
    .data-label { font-weight: 600; color: #64748b; width: 35%; }
    .data-value { font-weight: 700; color: #0f172a; }
    .btn { display: inline-block; padding: 10px 20px; border-radius: 8px; text-decoration: none; font-size: 13px; font-weight: bold; margin-top: 10px; }
    .btn-wa { background-color: #25D366; color: white; }
    .btn-map { background-color: #f1f5f9; color: #475569; border: 1px solid #cbd5e1; }
    .uploaded-img { width: 100%; max-width: 400px; border-radius: 12px; margin-top: 10px; border: 1px solid #e2e8f0; }
  `;

  const isUrgent =
    data.urgency.toLowerCase().includes("immediate") ||
    data.urgency.toLowerCase().includes("today");

  const html = `
    <div class="content">
      <span class="badge ${isBooking ? "badge-booking" : isUrgent ? "badge-urgent" : "badge-normal"}">
        ${isBooking ? "📅 APPOINTMENT REQUEST" : "Urgency: " + data.urgency}
      </span>
      
      <h2 style="margin: 0 0 10px 0; color: #0f172a; font-size: 22px;">
        ${isBooking ? "New Appointment Request" : "New Pest Inquiry"}
      </h2>
      <p style="margin: 0; font-size: 14px; color: #475569;">
        ${isBooking ? "Action required: Please confirm the slot and call the customer shortly." : "Action required: Please contact this lead within 2 hours."}
      </p>
      
      <table class="data-table">
        <tr><td class="data-label">Source</td><td class="data-value">${data.sourcePage}</td></tr>
        <tr><td class="data-label">Name</td><td class="data-value">${data.name}</td></tr>
        <tr><td class="data-label">Phone</td><td class="data-value">${data.phone} <br/><a href="${waLink}" class="btn btn-wa">Chat on WhatsApp</a></td></tr>
        ${data.email && data.email !== "N/A" ? `<tr><td class="data-label">Email</td><td class="data-value">${data.email}</td></tr>` : ""}
        ${
          isBooking
            ? `
          <tr><td class="data-label" style="color: #D97706;">Pref. Date</td><td class="data-value" style="color: #D97706;">${data.preferredDate || "ASAP"}</td></tr>
          <tr><td class="data-label" style="color: #D97706;">Pref. Slot</td><td class="data-value" style="color: #D97706;">${data.preferredSlot || "Any Time"}</td></tr>
        `
            : ""
        }
        <tr><td class="data-label">Service</td><td class="data-value">${data.serviceNeeded}</td></tr>
        ${data.location !== "Not Provided" ? `<tr><td class="data-label">Location</td><td class="data-value">${data.location} <br/><a href="${mapLink}" target="_blank" class="btn btn-map">📍 Open Maps</a></td></tr>` : ""}
        ${data.propertyType !== "Not Specified" ? `<tr><td class="data-label">Property</td><td class="data-value">${data.propertyType}</td></tr>` : ""}
        ${data.pestType !== "Not Specified" ? `<tr><td class="data-label">Pest</td><td class="data-value">${data.pestType}</td></tr>` : ""}
      </table>
      
      ${
        data.imageUrl
          ? `
        <div style="margin-top: 20px;">
          <strong style="font-size: 12px; color: #64748b; text-transform: uppercase;">Customer Uploaded Photo:</strong><br/>
          <a href="${data.imageUrl}" target="_blank">
            <img src="${data.imageUrl}" alt="Pest Issue" class="uploaded-img" />
          </a>
        </div>
      `
          : ""
      }

      ${
        data.message
          ? `
        <div style="background-color: #f8fafc; padding: 15px; border-radius: 8px; margin-top: 20px; border: 1px solid #e2e8f0;">
          <strong style="font-size: 12px; color: #64748b; text-transform: uppercase;">Message from customer:</strong>
          <p style="margin: 8px 0 0 0; font-size: 14px; color: #0f172a; white-space: pre-wrap;">${data.message}</p>
        </div>
      `
          : ""
      }
    </div>
  `;

  return generateEmailLayout(styles, html);
};

// 2. DYNAMIC CUSTOMER AUTO-REPLY TEMPLATE
export const getContactLeadCustomerTemplate = (data: any) => {
  const isBooking = data.leadType === "booking";
  const styles = `
    .content { padding: 40px 35px; text-align: center; color: #334155; }
    .btn { display: inline-block; padding: 14px 28px; background-color: #D97706; color: #ffffff !important; text-decoration: none; border-radius: 12px; font-weight: bold; font-size: 15px; margin-top: 20px; box-shadow: 0 4px 6px -1px rgba(217, 119, 6, 0.2); }
  `;

  const html = `
    <div class="content">
      <h2 style="color: #4A7C4A; margin-top: 0; font-size: 26px;">
        ${isBooking ? "Inspection Request Received!" : "We received your inquiry!"}
      </h2>
      <p style="font-size: 16px; line-height: 1.6;">
        Hi <strong>${data.name}</strong>,<br><br>
        Thank you for reaching out to Nirmayah Solutions. We have received your request and our team is reviewing your details right now.
      </p>
      
      <div style="font-size: 16px; line-height: 1.6; background-color: #f1f5f9; padding: 15px; border-radius: 12px; margin-top: 20px;">
        ${
          isBooking
            ? `
          We are confirming your preferred slot for <strong>${data.serviceNeeded}</strong> on <strong>${data.preferredDate || "the requested date"}</strong>.<br/><br/>
          A pest expert will call you shortly to lock in the appointment.
        `
            : `
          A pest expert will contact you within the next <strong>2-4 working hours</strong> to confirm your inspection slot and next steps.
        `
        }
      </div>

      <p style="font-size: 14px; color: #64748b; margin-top: 25px;">
        <strong>Is this an absolute emergency?</strong><br>
        Don't wait for our call. Tap the button below to message our priority WhatsApp line immediately.
      </p>
      <a href="https://wa.me/${ADMIN_PHONE}?text=Hi%20Nirmayah!%20I%20just%20submitted%20a%20request%20online%20and%20need%20urgent%20help." class="btn">Priority WhatsApp Support</a>
    </div>
  `;

  return generateEmailLayout(styles, html);
};
