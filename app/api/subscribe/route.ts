import { Resend } from "resend";
import { NextRequest, NextResponse } from "next/server";

const FOUNDER_EMAIL = "haidar@crumbhq.app";
const FROM_EMAIL = "Crumb <hello@crumbhq.app>";

export async function POST(req: NextRequest) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return NextResponse.json({ error: "Email service not configured." }, { status: 503 });
  }

  const resend = new Resend(apiKey);

  try {
    const { email } = await req.json();

    if (!email || !email.includes("@")) {
      return NextResponse.json({ error: "Invalid email." }, { status: 400 });
    }

    // Send welcome email to subscriber
    await resend.emails.send({
      from: FROM_EMAIL,
      to: email,
      subject: "You're on the Crumb waitlist",
      html: `
        <div style="font-family: 'Outfit', Arial, sans-serif; max-width: 480px; margin: 0 auto; padding: 40px 24px; background: #000; color: #fff;">
          <h1 style="font-size: 24px; font-weight: 700; margin: 0 0 16px;">You're in.</h1>
          <p style="font-size: 16px; color: #888; line-height: 1.6; margin: 0 0 24px;">
            We're building Crumb — AI that executes your processes. Your team's scattered knowledge,
            turned into skills your AI agents can actually act on.
          </p>
          <p style="font-size: 16px; color: #888; line-height: 1.6; margin: 0 0 24px;">
            We'll reach out personally when we're ready for early teams.
          </p>
          <p style="font-size: 14px; color: #555; margin: 0;">
            — Haidar, Crumb
          </p>
        </div>
      `,
    });

    // Notify founder
    await resend.emails.send({
      from: FROM_EMAIL,
      to: FOUNDER_EMAIL,
      subject: `New waitlist signup: ${email}`,
      html: `<p>${email} just joined the Crumb waitlist.</p>`,
    });

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Subscribe error:", err);
    return NextResponse.json({ error: "Failed to subscribe." }, { status: 500 });
  }
}
