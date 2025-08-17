"use client";

import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "", preferredDemo: "" });
  const [isLoading, setIsLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");
    try {
      const payload = {
        name: formData.name,
        email: formData.email,
        subject: formData.subject,
        message:
          formData.message +
          (formData.preferredDemo
            ? `\n\n---\nPreferred Demo Time: ${new Date(formData.preferredDemo).toLocaleString()}`
            : ""),
      };

      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (res.ok) {
        setSuccess(true);
        setFormData({ name: "", email: "", subject: "", message: "", preferredDemo: "" });
      } else {
        const data = await res.json();
        setError(data.error || "Something went wrong");
      }
    } catch (error) {
      setError("Network error occurred");
    } finally {
      setIsLoading(false);
    }
  };

  if (success) {
    return (
      <main>
        <Header />
        <section className="py-20 bg-[#0f0f1a] min-h-screen">
          <div className="max-w-md mx-auto px-4 text-center">
            <div className="bg-gradient-to-br from-[#1a1033] to-[#0f0f1a] p-8 rounded-xl border border-[#374151]">
              <div className="text-6xl mb-6">✅</div>
              <h1 className="text-3xl font-bold text-[#e0e7ff] mb-4">Thank You!</h1>
              <p className="text-[#c7d2fe] mb-6">
                Your query has been submitted successfully. We'll get back to you within 24 hours.
              </p>
              <button
                onClick={() => setSuccess(false)}
                className="bg-gradient-to-r from-[#7c3aed] to-[#a855f7] text-white px-6 py-3 rounded-lg font-semibold hover:scale-105 transition-transform"
              >
                Submit Another Query
              </button>
            </div>
          </div>
        </section>
        <Footer />
      </main>
    );
  }

  return (
    <main>
      <Header />
      <section className="py-20 bg-[#0f0f1a] min-h-screen">
        <div className="max-w-2xl mx-auto px-4">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-[#e0e7ff] mb-4">Contact Us</h1>
            <p className="text-[#c7d2fe] text-lg">
              Have a question or need support? We're here to help!
            </p>
          </div>

          <div className="bg-gradient-to-br from-[#1a1033] to-[#0f0f1a] p-8 rounded-xl border border-[#374151]">
            {error && (
              <div className="bg-red-600/20 border border-red-600 text-red-400 px-4 py-2 rounded-lg mb-6">{error}</div>
            )}
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[#e0e7ff] mb-2">Full Name *</label>
                  <input
                    type="text"
                    required
                    className="w-full px-4 py-3 bg-[#0f0f1a] border border-[#374151] rounded-lg text-[#e0e7ff] focus:border-[#7c3aed] focus:outline-none"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>
                <div>
                  <label className="block text-[#e0e7ff] mb-2">Email Address *</label>
                  <input
                    type="email"
                    required
                    className="w-full px-4 py-3 bg-[#0f0f1a] border border-[#374151] rounded-lg text-[#e0e7ff] focus:border-[#7c3aed] focus:outline-none"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                </div>
              </div>
              <div>
                <label className="block text-[#e0e7ff] mb-2">Subject *</label>
                <select
                  required
                  className="w-full px-4 py-3 bg-[#0f0f1a] border border-[#374151] rounded-lg text-[#e0e7ff] focus:border-[#7c3aed] focus:outline-none"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                >
                  <option value="">Select a subject</option>
                  <option value="Sales / Quick Demo">Sales / Quick Demo</option>
                  <option value="Technical Support">Technical Support</option>
                  <option value="Billing">Billing</option>
                  <option value="Partnerships">Partnerships</option>
                  <option value="General Inquiry">General Inquiry</option>
                  <option value="Other">Other</option>
                </select>
              </div>
              <div>
                <label className="block text-[#e0e7ff] mb-2">Preferred Demo Time</label>
                <input
                  type="datetime-local"
                  className="w-full px-4 py-3 bg-[#0f0f1a] border border-[#374151] rounded-lg text-[#e0e7ff] focus:border-[#7c3aed] focus:outline-none"
                  value={formData.preferredDemo}
                  onChange={(e) => setFormData({ ...formData, preferredDemo: e.target.value })}
                />
                <p className="text-xs text-[#9aa2b1] mt-1">Optional. Pick when you're available for a quick demo. We'll try to accommodate.</p>
              </div>
              <div>
                <label className="block text-[#e0e7ff] mb-2">Message *</label>
                <textarea
                  required
                  rows={5}
                  className="w-full px-4 py-3 bg-[#0f0f1a] border border-[#374151] rounded-lg text-[#e0e7ff] focus:border-[#7c3aed] focus:outline-none resize-y"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Please describe your query or issue in detail..."
                />
              </div>
              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-gradient-to-r from-[#7c3aed] to-[#a855f7] text-white py-3 rounded-lg font-semibold hover:scale-105 transition-transform disabled:opacity-50"
              >
                {isLoading ? "Submitting..." : "Submit Query"}
              </button>
            </form>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
