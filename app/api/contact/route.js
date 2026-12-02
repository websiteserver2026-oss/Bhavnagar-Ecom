import { NextResponse } from "next/server";

function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function POST(request) {
  try {
    const body = await request.json();
    const { name, email, phone, topic, orderNumber, message } = body;

    if (!name?.trim() || !email?.trim() || !message?.trim()) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const RESEND_API_KEY = process.env.RESEND_API_KEY;
    const OWNER_EMAIL = process.env.OWNER_ALERT_EMAIL;

    if (!RESEND_API_KEY || !OWNER_EMAIL) {
      console.warn("Missing RESEND_API_KEY or OWNER_ALERT_EMAIL. Skipping contact email send.");
      return NextResponse.json(
        { success: true, warning: "Email skipped due to missing config" },
        { status: 200 }
      );
    }

    const safeTopic = topic || "General Inquiry";

    // 1. Owner Notification Email
    const ownerHtml = `
      <div style="font-family: 'Inter', Helvetica, Arial, sans-serif; max-width: 600px; margin: 0 auto; color: #3A2D27; background-color: #FDFCFB;">
        <div style="background-color: #3A2D27; padding: 24px; text-align: center;">
          <h2 style="margin: 0; font-family: Georgia, serif; font-size: 24px; font-weight: 400; color: #FDFCFB; letter-spacing: 2px;">
            BLUSH &amp; BRILLIANCE
          </h2>
          <p style="margin: 6px 0 0; font-size: 12px; color: #CFA886; letter-spacing: 1.5px; text-transform: uppercase;">
            New Customer Concierge Inquiry
          </p>
        </div>

        <div style="padding: 28px; background-color: #F5EFEB; margin: 20px; border-radius: 6px;">
          <h3 style="font-size: 13px; letter-spacing: 1px; text-transform: uppercase; font-weight: 600; margin-top: 0;">Contact Information</h3>
          <p style="font-size: 14px; margin: 0; line-height: 1.7;">
            <strong>Topic:</strong> ${escapeHtml(safeTopic)}<br>
            ${orderNumber ? `<strong>Order Number:</strong> ${escapeHtml(orderNumber)}<br>` : ""}
            <strong>Name:</strong> ${escapeHtml(name)}<br>
            <strong>Email:</strong> ${escapeHtml(email)}<br>
            <strong>Phone:</strong> ${escapeHtml(phone || "N/A")}
          </p>

          <h3 style="font-size: 13px; letter-spacing: 1px; text-transform: uppercase; font-weight: 600; margin-top: 24px;">Message</h3>
          <p style="font-size: 14px; margin: 0; line-height: 1.7; white-space: pre-wrap;">${escapeHtml(message)}</p>
        </div>
      </div>
    `;

    // 2. Customer Confirmation Auto-Reply
    const customerHtml = `
      <div style="font-family: 'Inter', Helvetica, Arial, sans-serif; max-width: 600px; margin: 0 auto; color: #3A2D27; background-color: #FDFCFB;">
        <div style="background-color: #3A2D27; padding: 28px 24px; text-align: center;">
          <h1 style="margin: 0; font-family: Georgia, serif; font-size: 26px; font-weight: 400; color: #FDFCFB; letter-spacing: 2.5px;">
            BLUSH &amp; BRILLIANCE
          </h1>
          <p style="margin: 8px 0 0; font-size: 12px; color: #CFA886; letter-spacing: 1.5px; text-transform: uppercase;">
            Client Concierge
          </p>
        </div>

        <div style="padding: 32px 28px; background-color: #F5EFEB; margin: 20px; border-radius: 6px;">
          <h2 style="font-family: Georgia, serif; font-size: 24px; font-weight: 400; margin: 0 0 12px;">
            Thank you for reaching out, ${escapeHtml(name)}
          </h2>
          <p style="font-size: 14.5px; line-height: 1.7; color: #4A3E38; margin: 0 0 18px;">
            We have received your message regarding <strong>${escapeHtml(safeTopic)}</strong>${
              orderNumber ? ` (Order <strong>${escapeHtml(orderNumber)}</strong>)` : ""
            }. Our specialist will reply within <strong>24 hours</strong>.
          </p>
          <p style="font-size: 13.5px; line-height: 1.7; color: #4A3E38; margin: 0; padding: 14px; background: #FDFCFB; border: 1px solid #E8DFD8;">
            <strong>Your Message:</strong><br>
            <span style="white-space: pre-wrap;">${escapeHtml(message)}</span>
          </p>
        </div>

        <div style="text-align: center; padding: 12px 24px 32px; color: #888888; font-size: 12px;">
          <p style="margin: 0;">&copy; ${new Date().getFullYear()} Blush &amp; Brilliance. All rights reserved.</p>
        </div>
      </div>
    `;

    const ownerReqBody = {
      from: "orders@blushandbrilliance.com",
      to: [OWNER_EMAIL],
      subject: `Contact Inquiry (${safeTopic}) — ${name}`,
      html: ownerHtml,
    };

    const customerReqBody = {
      from: "orders@blushandbrilliance.com",
      to: [email.trim()],
      subject: "We Received Your Message — Blush & Brilliance Concierge",
      html: customerHtml,
    };

    const [ownerRes, customerRes] = await Promise.all([
      fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${RESEND_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(ownerReqBody),
      }).then((r) => r.json()),
      fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${RESEND_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(customerReqBody),
      }).then((r) => r.json()),
    ]);

    if (ownerRes.error) {
      console.error("Contact owner email sending failed:", ownerRes.error);
    }
    if (customerRes.error) {
      console.error("Contact customer email sending failed:", customerRes.error);
    }

    return NextResponse.json({ success: true }, { status: 200 });
  } catch (error) {
    console.error("Error in /api/contact route:", error);
    return NextResponse.json({ success: false, error: "Failed to send email" }, { status: 500 });
  }
}
