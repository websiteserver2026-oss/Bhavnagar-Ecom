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
    const {
      fullName,
      phone,
      email,
      jewelryType,
      preferredMetal,
      karat,
      diamondShape,
      caratTarget,
      ringSize,
      preferredStone,
      budget,
      occasion,
      inspirationUrl,
      vision,
      heardAboutUs,
      imageUrl,
      imageUrls,
    } = body;

    if (!fullName?.trim() || !email?.trim() || !phone?.trim() || !vision?.trim()) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const RESEND_API_KEY = process.env.RESEND_API_KEY;
    const OWNER_EMAIL = process.env.OWNER_ALERT_EMAIL;

    if (!RESEND_API_KEY || !OWNER_EMAIL) {
      console.warn("Missing RESEND_API_KEY or OWNER_ALERT_EMAIL. Skipping custom order email send.");
      return NextResponse.json(
        { success: true, warning: "Email skipped due to missing config" },
        { status: 200 }
      );
    }

    const normalizedImages = Array.isArray(imageUrls) && imageUrls.length > 0
      ? imageUrls.filter(Boolean)
      : imageUrl
        ? [imageUrl]
        : [];

    const imageSection =
      normalizedImages.length > 0
        ? `
          <h3 style="font-size: 13px; letter-spacing: 1px; text-transform: uppercase; font-weight: 600; margin-top: 24px; color: #3A2D27;">
            Reference Images (${normalizedImages.length})
          </h3>
          <ul style="padding-left: 18px; margin: 8px 0 0; font-size: 14px; line-height: 1.8;">
            ${normalizedImages
              .map(
                (url, i) => `
                  <li>
                    <a href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer" style="color: #CFA886; text-decoration: underline;">
                      View Reference Photo ${i + 1}
                    </a>
                  </li>`
              )
              .join("")}
          </ul>`
        : "";

    const specsRows = `
      <strong>Jewelry Type:</strong> ${escapeHtml(jewelryType || "N/A")}<br>
      <strong>Preferred Metal:</strong> ${escapeHtml(preferredMetal || "Not decided yet")}<br>
      <strong>Metal Purity:</strong> ${escapeHtml(karat || "Not decided yet")}<br>
      <strong>Diamond Cut:</strong> ${escapeHtml(diamondShape || "Undecided")}<br>
      <strong>Target Carat:</strong> ${escapeHtml(caratTarget || "Undecided")}<br>
      ${ringSize ? `<strong>US Ring Size:</strong> US ${escapeHtml(ringSize)}<br>` : ""}
      <strong>Preferred Stone:</strong> ${escapeHtml(preferredStone || "Lab-Grown Diamond")}<br>
      <strong>Budget Range:</strong> ${escapeHtml(budget || "N/A")}<br>
      <strong>Occasion / Target Date:</strong> ${escapeHtml(occasion || "N/A")}<br>
      ${
        inspirationUrl
          ? `<strong>Inspiration Link:</strong> <a href="${escapeHtml(inspirationUrl)}" target="_blank" rel="noopener noreferrer" style="color: #CFA886;">${escapeHtml(inspirationUrl)}</a><br>`
          : ""
      }
    `;

    // 1. Owner Notification Email
    const ownerHtml = `
      <div style="font-family: 'Inter', Helvetica, Arial, sans-serif; max-width: 600px; margin: 0 auto; color: #3A2D27; background-color: #FDFCFB;">
        <div style="background-color: #3A2D27; padding: 24px; text-align: center;">
          <h2 style="margin: 0; font-family: Georgia, serif; font-size: 24px; font-weight: 400; color: #FDFCFB; letter-spacing: 2px;">
            BLUSH &amp; BRILLIANCE
          </h2>
          <p style="margin: 6px 0 0; font-size: 12px; color: #CFA886; letter-spacing: 1.5px; text-transform: uppercase;">
            New Bespoke Design Inquiry
          </p>
        </div>

        <div style="padding: 28px; background-color: #F5EFEB; margin: 20px; border-radius: 6px;">
          <h3 style="font-size: 13px; letter-spacing: 1px; text-transform: uppercase; font-weight: 600; margin-top: 0;">Customer Information</h3>
          <p style="font-size: 14px; margin: 0; line-height: 1.7;">
            <strong>Name:</strong> ${escapeHtml(fullName)}<br>
            <strong>Email:</strong> ${escapeHtml(email)}<br>
            <strong>Phone:</strong> ${escapeHtml(phone)}<br>
            <strong>Source:</strong> ${escapeHtml(heardAboutUs || "N/A")}
          </p>

          <h3 style="font-size: 13px; letter-spacing: 1px; text-transform: uppercase; font-weight: 600; margin-top: 24px;">Bespoke Specifications</h3>
          <p style="font-size: 14px; margin: 0; line-height: 1.7;">
            ${specsRows}
          </p>

          <h3 style="font-size: 13px; letter-spacing: 1px; text-transform: uppercase; font-weight: 600; margin-top: 24px;">Customer Vision</h3>
          <p style="font-size: 14px; margin: 0; line-height: 1.7; white-space: pre-wrap;">${escapeHtml(vision)}</p>

          ${imageSection}
        </div>
      </div>
    `;

    // 2. Customer Confirmation Email
    const customerHtml = `
      <div style="font-family: 'Inter', Helvetica, Arial, sans-serif; max-width: 600px; margin: 0 auto; color: #3A2D27; background-color: #FDFCFB;">
        <div style="background-color: #3A2D27; padding: 28px 24px; text-align: center;">
          <h1 style="margin: 0; font-family: Georgia, serif; font-size: 26px; font-weight: 400; color: #FDFCFB; letter-spacing: 2.5px;">
            BLUSH &amp; BRILLIANCE
          </h1>
          <p style="margin: 8px 0 0; font-size: 12px; color: #CFA886; letter-spacing: 1.5px; text-transform: uppercase;">
            Bespoke Design Concierge
          </p>
        </div>

        <div style="padding: 32px 28px; background-color: #F5EFEB; margin: 20px; border-radius: 6px;">
          <h2 style="font-family: Georgia, serif; font-size: 24px; font-weight: 400; margin: 0 0 12px;">
            Thank you, ${escapeHtml(fullName)}
          </h2>
          <p style="font-size: 14.5px; line-height: 1.7; color: #4A3E38; margin: 0 0 20px;">
            We have received your custom jewelry inquiry. A dedicated design specialist will review your notes and reach out within <strong>24 hours</strong> to begin preparing your complimentary <strong>3D CAD design preview</strong>—with zero payment commitment required until you approve your design.
          </p>

          <h3 style="font-size: 12px; letter-spacing: 1.5px; text-transform: uppercase; border-bottom: 1px solid #E8DFD8; padding-bottom: 8px; margin-bottom: 12px;">
            Your Request Summary
          </h3>
          <p style="font-size: 14px; margin: 0 0 18px; line-height: 1.75; color: #4A3E38;">
            ${specsRows}
          </p>

          <p style="font-size: 13.5px; line-height: 1.7; color: #4A3E38; margin: 0;">
            <strong>Your Notes:</strong><br>
            <span style="white-space: pre-wrap;">${escapeHtml(vision)}</span>
          </p>
        </div>

        <div style="text-align: center; padding: 12px 24px 32px; color: #888888; font-size: 12px;">
          <p style="margin: 0 0 6px;">Complimentary 3D CAD Rendering &bull; IGI &amp; GIA Certified Diamonds &bull; Insured US FedEx&reg; Delivery</p>
          <p style="margin: 0;">&copy; ${new Date().getFullYear()} Blush &amp; Brilliance. All rights reserved.</p>
        </div>
      </div>
    `;

    const ownerReqBody = {
      from: "orders@blushandbrilliance.com",
      to: [OWNER_EMAIL],
      subject: `New Bespoke Request from ${fullName} (${jewelryType || "Custom"})`,
      html: ownerHtml,
    };

    const customerReqBody = {
      from: "orders@blushandbrilliance.com",
      to: [email.trim()],
      subject: "We Received Your Bespoke Design Inquiry — Blush & Brilliance",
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
      console.error("Custom Order owner email error:", ownerRes.error);
    }
    if (customerRes.error) {
      console.error("Custom Order customer email error:", customerRes.error);
    }

    return NextResponse.json({ success: true }, { status: 200 });
  } catch (error) {
    console.error("Error in /api/custom-order route:", error);
    return NextResponse.json(
      { success: false, error: "Failed to send custom order email" },
      { status: 200 }
    );
  }
}
