import { NextRequest, NextResponse } from "next/server";
import Redis from "ioredis";

export const runtime = "nodejs";

const redis = new Redis(process.env.REDIS_URL || "redis://localhost:6379");
const memoryStore = new Map<string, { otp: string; expires: number }>();

export async function POST(request: NextRequest) {
  try {
    const { email, otp } = await request.json();
    if (!email || !otp) {
      return NextResponse.json({ error: "Email and OTP are required" }, { status: 400 });
    }
    const key = `otp:${email}`;
    let storedOTP: string | null = null;
    try {
      storedOTP = await redis.get(key);
    } catch (e) {
      const record = memoryStore.get(email);
      if (record && record.expires > Date.now()) storedOTP = record.otp;
    }

    if (!storedOTP || storedOTP !== otp) {
      return NextResponse.json({ error: "Invalid or expired OTP" }, { status: 400 });
    }

    try {
      await redis.del(key);
    } catch (e) {
      memoryStore.delete(email);
    }

    return NextResponse.json({ message: "OTP verified successfully" });
  } catch (error) {
    console.error("Verify OTP error:", error);
    return NextResponse.json({ error: "Failed to verify OTP" }, { status: 500 });
  }
}
