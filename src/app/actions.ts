"use server";

import { Resend } from "resend";

const FROM = process.env.SMTP_FROM || '"Carvaan" <noreply@carvaan.app>';

export type WaitlistState = {
  ok: boolean;
  message: string;
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function joinWaitlist(
  _prev: WaitlistState | null,
  formData: FormData,
): Promise<WaitlistState> {
  const email = String(formData.get("email") || "").trim().toLowerCase();

  if (!email || !EMAIL_RE.test(email)) {
    return { ok: false, message: "Please enter a valid email address." };
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.warn("[waitlist] RESEND_API_KEY not set — skipping send.");
    return {
      ok: true,
      message: "You're on the list! We'll notify you at launch.",
    };
  }

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from: FROM,
      to: email,
      subject: "Welcome to the Carvaan waitlist 🚗",
      html: welcomeHtml(),
      text: welcomeText(),
    });

    if (error) {
      console.error("[waitlist] Resend error:", error);
      return {
        ok: false,
        message: "Couldn't send the email — please try again.",
      };
    }

    return {
      ok: true,
      message: "You're on the list! Check your inbox for a welcome note.",
    };
  } catch (err) {
    console.error("[waitlist] unexpected error:", err);
    return { ok: false, message: "Something went wrong. Please try again." };
  }
}

function welcomeHtml(): string {
  const year = new Date().getFullYear();
  return `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Welcome to Carvaan</title>
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; line-height: 1.6; color: #333; margin: 0; padding: 0; background-color: #f5f7fa; }
    .container { max-width: 600px; margin: 0 auto; padding: 40px 20px; }
    .card { background: #ffffff; border-radius: 16px; padding: 40px; box-shadow: 0 4px 12px rgba(0, 0, 0, 0.06); }
    .logo { text-align: center; margin-bottom: 24px; }
    .logo h1 { color: #2196F3; margin: 0; font-size: 28px; }
    h2 { color: #1a1a1a; margin: 0 0 12px; font-size: 22px; text-align: center; }
    p { margin: 0 0 16px; color: #555; font-size: 15px; }
    .hero { background: linear-gradient(135deg, #1976D2 0%, #2196F3 50%, #009688 100%); border-radius: 12px; padding: 32px 24px; text-align: center; margin: 28px 0; color: #ffffff; }
    .hero-title { font-size: 22px; font-weight: 700; margin: 0 0 8px; color: #ffffff; }
    .hero-sub { color: rgba(255, 255, 255, 0.9); margin: 0; font-size: 14px; }
    .perks { list-style: none; padding: 0; margin: 24px 0; }
    .perks li { padding: 12px 0; border-bottom: 1px solid #eef2f7; color: #444; font-size: 14px; }
    .perks li:last-child { border-bottom: none; }
    .footer { text-align: center; margin-top: 24px; padding-top: 20px; border-top: 1px solid #eee; }
    .footer p { font-size: 12px; color: #999; margin: 4px 0; }
  </style>
</head>
<body>
  <div class="container">
    <div class="card">
      <div class="logo">
        <h1>🚗 Carvaan</h1>
      </div>

      <div class="hero">
        <p class="hero-title">You're on the waitlist!</p>
        <p class="hero-sub">Thanks for hopping in early.</p>
      </div>

      <h2>Welcome aboard</h2>

      <p>We're building Carvaan: smart, student-only ride-sharing for university campuses. You'll be among the first to ride when we launch.</p>

      <ul class="perks">
        <li>🎯 <strong>Early access</strong>: get the launch invite before anyone else.</li>
        <li>💸 <strong>Founding-rider perks</strong> when we go live on your campus.</li>
        <li>🛡️ <strong>Verified-student network</strong> for safe, trusted trips.</li>
      </ul>

      <p>We'll only email you when there's something worth saying. No spam, ever.</p>

      <p style="margin-top: 24px;">The Carvaan Team</p>

      <div class="footer">
        <p>You received this email because you joined the Carvaan waitlist.</p>
        <p>© ${year} Carvaan. All rights reserved.</p>
      </div>
    </div>
  </div>
</body>
</html>`;
}

function welcomeText(): string {
  const year = new Date().getFullYear();
  return `Carvaan: You're on the waitlist!

Thanks for hopping in early. We're building Carvaan: smart, student-only ride-sharing for university campuses. You'll be among the first to ride when we launch.

What you can expect:
  - Early access at launch
  - Founding-rider perks once we go live on your campus
  - Verified-student-only network for safe trips

We'll only email you when there's something worth saying. No spam, ever.

The Carvaan Team

© ${year} Carvaan. All rights reserved.`;
}
