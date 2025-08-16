"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function Signup() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({ name: "", email: "", password: "" });
  const [otp, setOtp] = useState("");
  const [devHint, setDevHint] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");
    try {
      const otpRes = await fetch("/api/send-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: formData.email, type: "signup" }),
      });
      if (otpRes.ok) {
        const data = await otpRes.json().catch(() => ({} as any));
        setStep(2);
        if ((data as any)?.devOtp) {
          setDevHint(`DEV: Your code is ${(data as any).devOtp}`);
        } else {
          setDevHint("");
        }
      } else {
        const err = await otpRes.json().catch(() => null as any);
        setError((err as any)?.error || "Failed to send verification code");
      }
    } catch (err) {
      setError("Network error occurred");
    } finally {
      setIsLoading(false);
    }
  };

  const handleOTPVerification = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");
    try {
      const verifyRes = await fetch("/api/verify-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: formData.email, otp }),
      });
      if (verifyRes.ok) {
        const signupRes = await fetch("/api/signup", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ...formData, emailVerified: true }),
        });
        if (signupRes.ok) {
          const result = await signIn("credentials", {
            email: formData.email,
            password: formData.password,
            redirect: false,
          });
          if (result?.ok) {
            router.push("/dashboard");
          }
        } else {
          const data = await signupRes.json();
          setError(data.error || "Signup failed");
        }
      } else {
        const data = await verifyRes.json();
        setError(data.error || "Verification failed");
      }
    } catch (err) {
      setError("Verification failed");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main>
      <Header />
      <section className="py-20 bg-[#0f0f1a] min-h-screen">
        <div className="max-w-md mx-auto px-4">
          <div className="bg-gradient-to-br from-[#1a1033] to-[#0f0f1a] p-8 rounded-xl border border-[#374151]">
            {step === 1 ? (
              <>
                <div className="text-center mb-8">
                  <h1 className="text-3xl font-bold text-[#e0e7ff] mb-2">Start Your Free Trial</h1>
                  <p className="text-[#c7d2fe]">3 days of full access to NatAIVoice</p>
                </div>
                {error && (
                  <div className="bg-red-600/20 border border-red-600 text-red-400 px-4 py-2 rounded-lg mb-4">{error}</div>
                )}
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-[#e0e7ff] mb-2">Full Name</label>
                    <input
                      type="text"
                      required
                      className="w-full px-4 py-3 bg-[#0f0f1a] border border-[#374151] rounded-lg text-[#e0e7ff] focus:border-[#7c3aed] focus:outline-none"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="block text-[#e0e7ff] mb-2">Email Address</label>
                    <input
                      type="email"
                      required
                      className="w-full px-4 py-3 bg-[#0f0f1a] border border-[#374151] rounded-lg text-[#e0e7ff] focus:border-[#7c3aed] focus:outline-none"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="block text-[#e0e7ff] mb-2">Password</label>
                    <input
                      type="password"
                      required
                      minLength={6}
                      className="w-full px-4 py-3 bg-[#0f0f1a] border border-[#374151] rounded-lg text-[#e0e7ff] focus:border-[#7c3aed] focus:outline-none"
                      value={formData.password}
                      onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full bg-gradient-to-r from-[#7c3aed] to-[#a855f7] text-white py-3 rounded-lg font-semibold hover:scale-105 transition-transform disabled:opacity-50"
                  >
                    {isLoading ? "Sending Code..." : "Send Verification Code"}
                  </button>
                </form>
              </>
            ) : (
              <>
                <div className="text-center mb-8">
                  <h1 className="text-3xl font-bold text-[#e0e7ff] mb-2">Verify Your Email</h1>
                  <p className="text-[#c7d2fe]">Enter the 6-digit code sent to {formData.email}</p>
                  {devHint && <p className="text-xs text-[#a1a1aa] mt-2">{devHint}</p>}
                </div>
                {error && (
                  <div className="bg-red-600/20 border border-red-600 text-red-400 px-4 py-2 rounded-lg mb-4">{error}</div>
                )}
                <form onSubmit={handleOTPVerification} className="space-y-4">
                  <div>
                    <label className="block text-[#e0e7ff] mb-2">Verification Code</label>
                    <input
                      type="text"
                      required
                      maxLength={6}
                      className="w-full px-4 py-3 bg-[#0f0f1a] border border-[#374151] rounded-lg text-[#e0e7ff] focus:border-[#7c3aed] focus:outline-none text-center text-2xl tracking-widest"
                      value={otp}
                      onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
                      placeholder="123456"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={isLoading || otp.length !== 6}
                    className="w-full bg-gradient-to-r from-[#7c3aed] to-[#a855f7] text-white py-3 rounded-lg font-semibold hover:scale-105 transition-transform disabled:opacity-50"
                  >
                    {isLoading ? "Verifying..." : "Verify & Create Account"}
                  </button>
                  <div className="text-center">
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="text-[#a855f7] hover:text-[#7c3aed] text-sm"
                    >
                      ← Back to signup
                    </button>
                  </div>
                </form>
              </>
            )}
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
