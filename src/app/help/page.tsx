import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function Help() {
  return (
    <main>
      <Header />

      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-[#7c3aed] to-[#a855f7] text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-6">Help Center</h1>
          <p className="text-xl opacity-90">Get the support you need to succeed with NatAIVoice</p>
        </div>
      </section>

      {/* Help Content */}
      <section className="py-20 bg-[#0f0f1a]">
        <div className="max-w-4xl mx-auto px-4">
          <div className="bg-gradient-to-br from-[#1a1033] to-[#0f0f1a] p-8 rounded-xl border border-[#374151] mb-8">
            <p className="text-lg text-[#c7d2fe] leading-relaxed mb-8">
              Welcome to the NatAIVoice Help Center! We're here to assist you with any questions or challenges you have while using our advanced AI-powered voice agent platform. Our goal is to provide seamless support and empower you to get the most out of our cutting-edge technology.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-gradient-to-br from-[#1a1033] to-[#0f0f1a] p-6 rounded-xl border border-[#374151]">
              <h2 className="text-2xl font-bold text-[#e0e7ff] mb-4">🚀 Getting Started</h2>
              <ul className="space-y-2 text-[#c7d2fe]">
                <li>- Learn how to set up your AI voice agents quickly and effortlessly</li>
                <li>- Step-by-step guides for onboarding and scheduling calls</li>
                <li>- Integration tutorials with your existing tools</li>
                <li>- Best practices for optimal performance</li>
              </ul>
            </div>
            <div className="bg-gradient-to-br from-[#1a1033] to-[#0f0f1a] p-6 rounded-xl border border-[#374151]">
              <h2 className="text-2xl font-bold text-[#e0e7ff] mb-4">⚡ Features & Capabilities</h2>
              <ul className="space-y-2 text-[#c7d2fe]">
                <li>- Detailed explanations of persona-based training</li>
                <li>- Real-time web scraping and data integration</li>
                <li>- Industry compliance requirements (HIPAA, SOC 2)</li>
                <li>- Tips for optimizing customer engagement</li>
              </ul>
            </div>
            <div className="bg-gradient-to-br from-[#1a1033] to-[#0f0f1a] p-6 rounded-xl border border-[#374151]">
              <h2 className="text-2xl font-bold text-[#e0e7ff] mb-4">🔧 Troubleshooting</h2>
              <ul className="space-y-2 text-[#c7d2fe]">
                <li>- Common issues and how to resolve them promptly</li>
                <li>- Performance optimization guides</li>
                <li>- Integration troubleshooting steps</li>
                <li>- When to contact our support team</li>
              </ul>
            </div>
            <div className="bg-gradient-to-br from-[#1a1033] to-[#0f0f1a] p-6 rounded-xl border border-[#374151]">
              <h2 className="text-2xl font-bold text-[#e0e7ff] mb-4">❓ Frequently Asked Questions</h2>
              <ul className="space-y-2 text-[#c7d2fe]">
                <li>- How accurate are NatAIVoice agents?</li>
                <li>- What languages are supported?</li>
                <li>- How does pricing work?</li>
                <li>- Can I customize my AI agent's persona?</li>
              </ul>
            </div>
          </div>

          {/* Contact Support */}
          <div className="mt-12 text-center">
            <div className="bg-gradient-to-br from-[#1a1033] to-[#0f0f1a] p-8 rounded-xl border border-[#374151]">
              <h2 className="text-2xl font-bold text-[#e0e7ff] mb-4">📞 Need Personal Support?</h2>
              <p className="text-[#c7d2fe] mb-6">Can't find what you're looking for? Our support team is ready to help!</p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a href="mailto:upadhyay.suraj09@gmail.com" className="bg-gradient-to-r from-[#7c3aed] to-[#a855f7] text-white px-6 py-3 rounded-lg font-semibold hover:scale-105 transition-transform">Email Support</a>
                <a href="tel:+919836035788" className="border-2 border-[#7c3aed] text-[#a855f7] px-6 py-3 rounded-lg font-semibold hover:bg-[#7c3aed] hover:text-white transition-all">Call +91 9836035788</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
