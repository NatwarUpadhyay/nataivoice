import { NextRequest, NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";
import { Resend } from "resend";

const prisma = new PrismaClient();
const resendClient = process.env.RESEND_API_KEY ? new Resend(process.env.RESEND_API_KEY) : null;

export async function POST(request: NextRequest) {
  try {
    const { name, email, subject, message } = await request.json();

    if (!name || !email || !subject || !message) {
      return NextResponse.json({ error: "All fields are required" }, { status: 400 });
    }

    const ticket = await prisma.supportTicket.create({
      data: {
        name,
        email,
        subject,
        message,
        status: "open",
      },
    });

    // Send confirmation email (dev-safe)
    const html = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background: linear-gradient(135deg, #7c3aed, #a855f7); padding: 20px; border-radius: 10px;">
        <div style="background: white; padding: 30px; border-radius: 10px;">
          <h1 style="color: #7c3aed;">NatAIVoice Support</h1>
          <p style="color: #374151;">Hi ${name || 'there'},</p>
          <p style="color: #374151;">We received your query and created a support ticket.</p>
          <p style="color: #374151;"><strong>Ticket ID:</strong> ${ticket.id}</p>
          <p style="color: #374151;"><strong>Subject:</strong> ${subject}</p>
          <p style="color: #374151;">Our team will get back to you within 24 hours.</p>
          <p style="color: #6b7280; font-size: 12px; margin-top: 24px;">If you did not raise this, please ignore this email.</p>
        </div>
      </div>
    `;

    if (resendClient) {
      await resendClient.emails.send({
        from: 'NatAIVoice Support <noreply@nataivoice.com>',
        to: [email],
        subject: `Support Ticket Confirmation - ${ticket.id}`,
        html,
      });
    } else {
      console.log(`[DEV] Confirmation email for ${email} (ticket ${ticket.id})`);
    }

    return NextResponse.json({ message: "Query submitted successfully", id: ticket.id });
  } catch (error) {
    console.error("Contact form error:", error);
    return NextResponse.json({ error: "Failed to submit query" }, { status: 500 });
  }
}
