import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import Redis from "ioredis";

export const runtime = "nodejs";

const resendClient = process.env.RESEND_API_KEY ? new Resend(process.env.RESEND_API_KEY) : null;
const redis = new Redis(process.env.REDIS_URL || "redis://localhost:6379");
// Dev-safe in-memory fallback (expires in 10 minutes)
const memoryStore = new Map<string, { otp: string; expires: number }>();

function generateOTP(): string {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

export async function POST(request: NextRequest) {
  try {
    const { email, type } = await request.json(); // type: 'signup' | 'login'
    if (!email) {
      return NextResponse.json({ error: "Email is required" }, { status: 400 });
    }

    const otp = generateOTP();

    // Try Redis, otherwise fallback to in-memory store
    try {
      await redis.setex(`otp:${email}`, 600, otp);
    } catch (e) {
      memoryStore.set(email, { otp, expires: Date.now() + 10 * 60 * 1000 });
    }

    const subject = `Your NatAIVoice ${type === 'signup' ? 'Verification' : 'Login'} Code`;
    const html = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background: linear-gradient(135deg, #7c3aed, #a855f7); padding: 20px; border-radius: 10px;">
        <div style="background: white; padding: 30px; border-radius: 10px; text-align: center;">
          <h1 style="color: #7c3aed; margin-bottom: 20px;">NatAIVoice</h1>
          <p style="color: #666; font-size: 16px; margin-bottom: 20px;">
            Your ${type === 'signup' ? 'account verification' : 'login'} code is:
          </p>
          <div style="background: #f8f9fa; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <h2 style="color: #7c3aed; font-size: 32px; margin: 0; letter-spacing: 5px;">${otp}</h2>
          </div>
          <p style="color: #666; font-size: 14px;">
            This code expires in 10 minutes. If you didn't request this code, please ignore this email.
          </p>
        </div>
      </div>
    `;

    // Send email if configured; in dev without key, log to server
    if (resendClient) {
      await resendClient.emails.send({
        from: 'NatAIVoice <noreply@nataivoice.com>',
        to: [email],
        subject,
        html,
      });
    } else {
      console.log(`[DEV] RESEND_API_KEY not set. OTP for ${email}: ${otp}`);
    }

    if (process.env.NODE_ENV !== 'production') {
      console.log(`[DEV] OTP for ${email}: ${otp}`);
    }

    const payload: any = { message: "OTP sent successfully" };
    if (!resendClient) {
      payload.devOtp = otp;
    }
    return NextResponse.json(payload);
  } catch (error: any) {
    console.error("Send OTP error:", error?.message || error);
    return NextResponse.json({ error: error?.message || "Failed to send OTP" }, { status: 500 });
  }
}
