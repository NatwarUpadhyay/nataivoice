"use client";

import { useSession } from "next-auth/react";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

interface AdminStats {
  totalUsers: number;
  activeTrials: number;
  totalPurchases: number;
  openTickets: number;
  recentUsers: any[];
  recentPurchases: any[];
  recentTickets: any[];
}

interface AdminData {
  users: Array<{ id: string; name: string; email: string; planType: string; role: string; createdAt: string; emailVerified: boolean; trialEnded: string }>;
  purchases: Array<{ id: string; planType: string; amount: number; status: string; createdAt: string; user: { name: string; email: string } }>;
  supportTickets: Array<{ id: string; name: string; email: string; subject: string; status: string; createdAt: string }>;
}

export default function AdminDashboard() {
  const { data: session, status } = useSession();
  const [data, setData] = useState<AdminData | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("users");
  const router = useRouter();

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login");
      return;
    }
    if ((session?.user as any)?.role !== "admin") {
      router.push("/dashboard");
      return;
    }
    fetchAdminData();
  }, [session, status, router]);

  const fetchAdminData = async () => {
    try {
      const res = await fetch("/api/admin/dashboard-data");
      if (res.ok) {
        const adminData = await res.json();
        setData(adminData);
      }
    } catch (error) {
      console.error("Failed to fetch admin data:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <main>
        <Header />
        <div className="py-20 bg-[#0f0f1a] min-h-screen flex items-center justify-center">
          <div className="text-[#e0e7ff]">Loading admin dashboard...</div>
        </div>
        <Footer />
      </main>
    );
  }

  return (
    <main>
      <Header />
      <section className="py-20 bg-[#0f0f1a] min-h-screen">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-center mb-8">
            <h1 className="text-4xl font-bold text-[#e0e7ff]">Admin Dashboard</h1>
            <div className="text-[#c7d2fe]">Welcome, {session?.user?.name || session?.user?.email}</div>
          </div>

          {/* Stats Cards */}
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <div className="bg-gradient-to-br from-[#1a1033] to-[#0f0f1a] p-6 rounded-xl border border-[#374151]">
              <h3 className="text-[#e0e7ff] font-semibold mb-2">Total Users</h3>
              <p className="text-3xl font-bold text-[#a855f7]">{data?.users.length || 0}</p>
            </div>
            <div className="bg-gradient-to-br from-[#1a1033] to-[#0f0f1a] p-6 rounded-xl border border-[#374151]">
              <h3 className="text-[#e0e7ff] font-semibold mb-2">Total Purchases</h3>
              <p className="text-3xl font-bold text-[#14b8a6]">{data?.purchases.length || 0}</p>
            </div>
            <div className="bg-gradient-to-br from-[#1a1033] to-[#0f0f1a] p-6 rounded-xl border border-[#374151]">
              <h3 className="text-[#e0e7ff] font-semibold mb-2">Support Tickets</h3>
              <p className="text-3xl font-bold text-[#f59e0b]">{data?.supportTickets.length || 0}</p>
            </div>
          </div>

          {/* Tab Navigation */}
          <div className="flex gap-4 mb-6">
            {["users", "purchases", "tickets"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-2 rounded-lg font-semibold capitalize ${
                  activeTab === tab ? "bg-[#7c3aed] text-white" : "bg-[#1a1033] text-[#c7d2fe] hover:bg-[#374151]"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <div className="bg-gradient-to-br from-[#1a1033] to-[#0f0f1a] p-8 rounded-xl border border-[#374151]">
            {activeTab === "users" && (
              <div>
                <h3 className="text-xl font-semibold text-[#e0e7ff] mb-4">User Signups ({data?.users.length})</h3>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-[#374151]">
                        <th className="text-left text-[#c7d2fe] py-3">Name</th>
                        <th className="text-left text-[#c7d2fe] py-3">Email</th>
                        <th className="text-left text-[#c7d2fe] py-3">Plan</th>
                        <th className="text-left text-[#c7d2fe] py-3">Verified</th>
                        <th className="text-left text-[#c7d2fe] py-3">Role</th>
                        <th className="text-left text-[#c7d2fe] py-3">Signup Date</th>
                        <th className="text-left text-[#c7d2fe] py-3">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {data?.users.map((user) => (
                        <tr key={user.id} className="border-b border-[#374151]/50">
                          <td className="text-[#e0e7ff] py-3">{user.name}</td>
                          <td className="text-[#c7d2fe] py-3">{user.email}</td>
                          <td className="py-3">
                            <select
                              defaultValue={user.planType}
                              className="bg-[#0f0f1a] border border-[#374151] text-[#e0e7ff] rounded px-2 py-1"
                              onChange={async (e) => {
                                await fetch(`/api/admin/users/${user.id}`, { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ planType: e.target.value }) });
                                fetchAdminData();
                              }}
                            >
                              <option value="trial">trial</option>
                              <option value="pro">pro</option>
                              <option value="enterprise">enterprise</option>
                            </select>
                          </td>
                          <td className="py-3">
                            <input
                              type="checkbox"
                              defaultChecked={user.emailVerified}
                              onChange={async (e) => {
                                await fetch(`/api/admin/users/${user.id}`, { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ emailVerified: e.target.checked }) });
                                fetchAdminData();
                              }}
                            />
                          </td>
                          <td className="py-3">
                            <select
                              defaultValue={user.role}
                              className="bg-[#0f0f1a] border border-[#374151] text-[#e0e7ff] rounded px-2 py-1"
                              onChange={async (e) => {
                                await fetch(`/api/admin/users/${user.id}`, { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ role: e.target.value }) });
                                fetchAdminData();
                              }}
                            >
                              <option value="user">user</option>
                              <option value="admin">admin</option>
                            </select>
                          </td>
                          <td className="text-[#c7d2fe] py-3">{new Date(user.createdAt).toLocaleDateString()}</td>
                          <td className="py-3">
                            <button
                              className="px-2 py-1 rounded border border-[#374151] text-[#e0e7ff] hover:bg-[#374151] mr-2"
                              onClick={async () => {
                                if (confirm('Delete this user?')) {
                                  await fetch(`/api/admin/users/${user.id}`, { method: 'DELETE' });
                                  fetchAdminData();
                                }
                              }}
                            >
                              Delete
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
            {activeTab === "purchases" && (
              <div>
                <h3 className="text-xl font-semibold text-[#e0e7ff] mb-4">Purchase History ({data?.purchases.length})</h3>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-[#374151]">
                        <th className="text-left text-[#c7d2fe] py-3">Customer</th>
                        <th className="text-left text-[#c7d2fe] py-3">Plan</th>
                        <th className="text-left text-[#c7d2fe] py-3">Amount</th>
                        <th className="text-left text-[#c7d2fe] py-3">Status</th>
                        <th className="text-left text-[#c7d2fe] py-3">Date</th>
                      </tr>
                    </thead>
                    <tbody>
                      {data?.purchases.map((purchase) => (
                        <tr key={purchase.id} className="border-b border-[#374151]/50">
                          <td className="py-3">
                            <div>
                              <div className="text-[#e0e7ff]">{purchase.user.name}</div>
                              <div className="text-[#c7d2fe] text-sm">{purchase.user.email}</div>
                            </div>
                          </td>
                          <td className="text-[#a855f7] py-3">{purchase.planType}</td>
                          <td className="text-[#14b8a6] py-3">${purchase.amount}</td>
                          <td className="py-3">
                            <span className={`px-2 py-1 rounded text-xs font-medium ${
                              purchase.status === 'completed' ? 'bg-green-600/20 text-green-400' : purchase.status === 'pending' ? 'bg-yellow-600/20 text-yellow-400' : 'bg-red-600/20 text-red-400'
                            }`}>
                              {purchase.status}
                            </span>
                          </td>
                          <td className="text-[#c7d2fe] py-3">{new Date(purchase.createdAt).toLocaleDateString()}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
            {activeTab === "tickets" && (
              <div>
                <h3 className="text-xl font-semibold text-[#e0e7ff] mb-4">Support Tickets ({data?.supportTickets.length})</h3>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-[#374151]">
                        <th className="text-left text-[#c7d2fe] py-3">Name</th>
                        <th className="text-left text-[#c7d2fe] py-3">Email</th>
                        <th className="text-left text-[#c7d2fe] py-3">Subject</th>
                        <th className="text-left text-[#c7d2fe] py-3">Status</th>
                        <th className="text-left text-[#c7d2fe] py-3">Date</th>
                        <th className="text-left text-[#c7d2fe] py-3">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {data?.supportTickets.map((ticket) => (
                        <tr key={ticket.id} className="border-b border-[#374151]/50">
                          <td className="text-[#e0e7ff] py-3">{ticket.name || '-'}</td>
                          <td className="text-[#c7d2fe] py-3">{ticket.email || '-'}</td>
                          <td className="text-[#e0e7ff] py-3">{ticket.subject}</td>
                          <td className="py-3">
                            <span className={`px-2 py-1 rounded text-xs font-medium ${
                              ticket.status === 'open' ? 'bg-red-600/20 text-red-400' : ticket.status === 'in_progress' ? 'bg-yellow-600/20 text-yellow-400' : 'bg-green-600/20 text-green-400'
                            }`}>
                              {ticket.status.replace('_', ' ')}
                            </span>
                          </td>
                          <td className="text-[#c7d2fe] py-3">{new Date(ticket.createdAt).toLocaleDateString()}</td>
                          <td className="py-3">
                            <button
                              className="px-2 py-1 rounded border border-[#374151] text-[#e0e7ff] hover:bg-[#374151] mr-2"
                              onClick={async () => {
                                await fetch(`/api/admin/tickets/${ticket.id}`, { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ status: 'closed' }) });
                                fetchAdminData();
                              }}
                            >
                              Resolve
                            </button>
                            <button
                              className="px-2 py-1 rounded border border-[#374151] text-[#e0e7ff] hover:bg-[#374151]"
                              onClick={async () => {
                                if (confirm('Delete this ticket?')) {
                                  await fetch(`/api/admin/tickets/${ticket.id}`, { method: 'DELETE' });
                                  fetchAdminData();
                                }
                              }}
                            >
                              Delete
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
