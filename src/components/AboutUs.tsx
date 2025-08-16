"use client";

import Link from 'next/link';

export default function AboutUs() {
  return (
    <section className="py-16 bg-[#1a1033]">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          {/* Left Side - Mission & Brand */}
          <div>
            <div className="mb-6">
              <h2 className="text-3xl font-bold text-[#e0e7ff] mb-2">NatAIVoice</h2>
              <p className="text-[#a855f7] text-lg font-medium">Natural AI Voice</p>
            </div>
            <p className="text-[#c7d2fe] text-lg leading-relaxed mb-6">
              Empowering businesses with intelligent AI voice agents for seamless customer engagement.
              Founded by Natwar Upadhyay to revolutionize how companies connect with their customers.
            </p>
            <Link href="/about" className="text-[#14b8a6] hover:text-[#10b981] font-medium">
              Learn More About Us →
            </Link>
          </div>

          {/* Right Side - Contact & Stats */}
          <div className="bg-gradient-to-br from-[#0f0f1a] to-[#1a1033] p-6 rounded-xl border border-[#374151]">
            <h3 className="text-xl font-semibold text-[#e0e7ff] mb-4">Get In Touch</h3>
            <div className="space-y-3 mb-6">
              <div className="flex items-center gap-3">
                <span className="text-[#14b8a6]">📧</span>
                <span className="text-[#c7d2fe]">upadhyay.suraj09@gmail.com</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-[#14b8a6]">📱</span>
                <span className="text-[#c7d2fe]">+91 9836035788</span>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <div className="text-2xl font-bold text-[#a855f7]">98%</div>
                <div className="text-xs text-[#c7d2fe]">Accuracy</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-[#a855f7]">50+</div>
                <div className="text-xs text-[#c7d2fe]">Languages</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-[#a855f7]">24/7</div>
                <div className="text-xs text-[#c7d2fe]">Available</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
