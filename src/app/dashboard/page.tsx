"use client";

import { useSession, signOut } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function Dashboard() {
  const { data: session, status } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login");
    }
  }, [status, router]);

  if (status === "loading") {
    return (
      <main>
        <Header />
        <div className="py-20 bg-[#0f0f1a] min-h-screen flex items-center justify-center">
          <div className="text-[#e0e7ff]">Loading...</div>
        </div>
        <Footer />
      </main>
    );
  }

  if (!session) {
    return null;
  }

  const trialEnded = (session.user as any)?.trialEnded ? new Date((session.user as any).trialEnded) : null;
  const isTrialActive = trialEnded ? new Date() < trialEnded : false;
  const daysLeft = trialEnded ? Math.ceil((trialEnded.getTime() - Date.now()) / (1000 * 60 * 60 * 24)) : 0;

  return (
    <main>
      <Header />
      <section className="py-20 bg-[#0f0f1a] min-h-screen">
        <div className="max-w-4xl mx-auto px-4">
          <div className="bg-gradient-to-br from-[#1a1033] to-[#0f0f1a] p-8 rounded-xl border border-[#374151] mb-8">
            <div className="flex justify-between items-start mb-6">
              <div>
                <h1 className="text-3xl font-bold text-[#e0e7ff] mb-2">Welcome, {session.user?.name || session.user?.email}!</h1>
                <p className="text-[#c7d2fe]">Your NatAIVoice Dashboard</p>
              </div>
              <button
                onClick={() => signOut({ callbackUrl: "/" })}
                className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700"
              >
                Sign Out
              </button>
            </div>

            {isTrialActive ? (
              <div className="bg-green-600/20 border border-green-600 text-green-400 px-4 py-3 rounded-lg mb-6">
                🎉 Your free trial is active! {daysLeft} days remaining.
              </div>
            ) : (
              <div className="bg-yellow-600/20 border border-yellow-600 text-yellow-400 px-4 py-3 rounded-lg mb-6">
                ⚠️ Your free trial has expired. Upgrade to continue using NatAIVoice.
              </div>
            )}

            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-[#0f0f1a] p-4 rounded-lg border border-[#374151]">
                <h3 className="text-[#e0e7ff] font-semibold mb-2">AI Agent Status</h3>
                <p className="text-[#c7d2fe]">{isTrialActive ? "Active" : "Suspended"}</p>
              </div>
              <div className="bg-[#0f0f1a] p-4 rounded-lg border border-[#374151]">
                <h3 className="text-[#e0e7ff] font-semibold mb-2">Plan</h3>
                <p className="text-[#c7d2fe]">{(session.user as any)?.planType || "Trial"}</p>
              </div>
              <div className="bg-[#0f0f1a] p-4 rounded-lg border border-[#374151]">
                <h3 className="text-[#e0e7ff] font-semibold mb-2">Calls This Month</h3>
                <p className="text-[#c7d2fe]">0</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
