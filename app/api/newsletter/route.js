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
    const email = String(body?.email || "").trim();

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
    }

    const RESEND_API_KEY = process.env.RESEND_API_KEY;
    const OWNER_EMAIL = process.env.OWNER_ALERT_EMAIL;

    if (!RESEND_API_KEY || !OWNER_EMAIL) {
      console.warn("Missing RESEND_API_KEY or OWNER_ALERT_EMAIL. Skipping VIP newsletter email.");
      return NextResponse.json(
        { success: true, warning: "Email skipped due to missing config" },
        { status: 200 }
      );
    }

    const welcomeHtml = `
      <div style="font-family: 'Inter', Helvetica, Arial, sans-serif; max-width: 600px; margin: 0 auto; color: #3A2D27; background-color: #FDFCFB;">
        <div style="background-color: #3A2D27; padding: 28px 24px; text-align: center;">
          <h1 style="margin: 0; font-family: Georgia, serif; font-size: 26px; font-weight: 400; color: #FDFCFB; letter-spacing: 2.5px;">
            BLUSH &amp; BRILLIANCE
          </h1>
          <p style="margin: 8px 0 0; font-size: 11px; color: #CFA886; letter-spacing: 2px; text-transform: uppercase;">
            Private Circle Welcome
          </p>
        </div>

        <div style="padding: 32px 28px; background-color: #F5EFEB; margin: 20px; border-radius: 6px; text-align: center;">
          <h2 style="font-family: Georgia, serif; font-size: 26px; font-weight: 400; margin: 0 0 12px;">
            Welcome to Blush &amp; Brilliance
          </h2>
          <p style="font-size: 14.5px; line-height: 1.75; color: #4A3E38; margin: 0 0 20px;">
            Thank you for joining our private circle. You will now be the first to receive early access to limited lab-grown diamond releases, engagement styling guides, and seasonal offers.
          </p>
          <p style="font-size: 13px; color: #3A2D27; margin: 0;">
            Complimentary Insured FedEx&reg; US Shipping &bull; 30-Day Free Returns &bull; IGI &amp; GIA Certified
          </p>
        </div>

        <div style="text-align: center; padding: 12px 24px 32px; color: #888888; font-size: 12px;">
          <p style="margin: 0;">&copy; ${new Date().getFullYear()} Blush &amp; Brilliance. All rights reserved.</p>
        </div>
      </div>
    `;

    const ownerHtml = `
      <div style="font-family: 'Inter', Helvetica, Arial, sans-serif; max-width: 560px; margin: 0 auto; color: #3A2D27;">
        <h2 style="font-size: 18px; color: #3A2D27;">New VIP Newsletter Subscriber</h2>
        <p style="font-size: 14px; background: #F5EFEB; padding: 16px; border-radius: 6px;">
          <strong>Email:</strong> ${escapeHtml(email)}
        </p>
      </div>
    `;

    await Promise.all([
      fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${RESEND_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: "orders@blushandbrilliance.com",
          to: [email],
          subject: "Welcome to Blush & Brilliance — Private Circle Access",
          html: welcomeHtml,
        }),
      }).catch((err) => console.error("VIP welcome email error:", err)),
      fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${RESEND_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: "orders@blushandbrilliance.com",
          to: [OWNER_EMAIL],
          subject: `New VIP Newsletter Signup — ${email}`,
          html: ownerHtml,
        }),
      }).catch((err) => console.error("VIP owner alert error:", err)),
    ]);

    return NextResponse.json({ success: true }, { status: 200 });
  } catch (error) {
    console.error("Error in /api/newsletter:", error);
    return NextResponse.json({ error: "Unable to subscribe right now." }, { status: 500 });
  }
}
