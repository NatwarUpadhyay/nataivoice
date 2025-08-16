import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!(session as any)?.user?.role || (session as any).user.role !== "admin") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
    }

    const [
      totalUsers,
      activeTrials,
      totalPurchases,
      openTickets,
      recentUsers,
      recentPurchases,
      recentTickets,
    ] = await Promise.all([
      prisma.user.count(),
      prisma.user.count({ where: { planType: "trial", trialEnded: { gte: new Date() } } }),
      prisma.purchase.count({ where: { status: "completed" } }),
      prisma.supportTicket.count({ where: { status: "open" } }),
      prisma.user.findMany({
        take: 5,
        orderBy: { createdAt: "desc" },
        select: { id: true, name: true, email: true, planType: true, createdAt: true },
      }),
      prisma.purchase.findMany({
        take: 5,
        orderBy: { createdAt: "desc" },
        include: { user: { select: { name: true, email: true } } },
      }),
      prisma.supportTicket.findMany({
        take: 5,
        orderBy: { createdAt: "desc" },
        include: { user: { select: { name: true, email: true } } },
      }),
    ]);

    return NextResponse.json({
      totalUsers,
      activeTrials,
      totalPurchases,
      openTickets,
      recentUsers,
      recentPurchases,
      recentTickets,
    });
  } catch (error) {
    console.error("Admin stats error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
