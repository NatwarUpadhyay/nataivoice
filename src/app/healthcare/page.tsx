import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function HealthcarePage() {
  return (
    <main className="min-h-screen bg-[#0f0f1a] text-[#e0e7ff]">
      <Header />
      <section className="py-16 text-center bg-gradient-to-r from-[#7c3aed] to-[#a855f7] text-white">
        <h1 className="text-4xl md:text-6xl font-bold mb-4">AI Voice Agents for Healthcare</h1>
        <p className="text-xl max-w-2xl mx-auto mb-8">Automate patient scheduling, reminders, and insurance verification with HIPAA-compliant AI agents.</p>
      </section>
      <section className="max-w-5xl mx-auto py-12 px-4 grid md:grid-cols-2 gap-8">
        <div className="bg-gradient-to-br from-[#1a1033] to-[#0f0f1a] rounded-xl shadow-2xl p-6 hover:shadow-[#7c3aed]/20 transition-all border border-[#374151]/30">
          <h2 className="text-2xl font-semibold mb-2 text-[#e0e7ff]">Patient Scheduling</h2>
          <p className="mb-2 text-[#c7d2fe]">Automate appointment booking and reminders for seamless patient experience.</p>
        </div>
        <div className="bg-gradient-to-br from-[#1a1033] to-[#0f0f1a] rounded-xl shadow-2xl p-6 hover:shadow-[#7c3aed]/20 transition-all border border-[#374151]/30">
          <h2 className="text-2xl font-semibold mb-2 text-[#e0e7ff]">HIPAA Compliance</h2>
          <p className="mb-2 text-[#c7d2fe]">All conversations and data handling are fully HIPAA-compliant for patient privacy.</p>
        </div>
        <div className="bg-gradient-to-br from-[#1a1033] to-[#0f0f1a] rounded-xl shadow-2xl p-6 hover:shadow-[#7c3aed]/20 transition-all border border-[#374151]/30">
          <h2 className="text-2xl font-semibold mb-2 text-[#e0e7ff]">Appointment Reminders</h2>
          <p className="mb-2 text-[#c7d2fe]">Reduce no-shows with automated, personalized reminders via voice and SMS.</p>
        </div>
        <div className="bg-gradient-to-br from-[#1a1033] to-[#0f0f1a] rounded-xl shadow-2xl p-6 hover:shadow-[#7c3aed]/20 transition-all border border-[#374151]/30">
          <h2 className="text-2xl font-semibold mb-2 text-[#e0e7ff]">Insurance Verification</h2>
          <p className="mb-2 text-[#c7d2fe]">Instantly verify insurance details and eligibility before appointments.</p>
        </div>
      </section>

      {/* AI Training Methods Section */}
      <section className="py-16 bg-[#1a1033]">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 bg-gradient-to-r from-[#7c3aed] to-[#a855f7] bg-clip-text text-transparent">
            How Our AI Agent is Trained for Healthcare
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-gradient-to-br from-[#0f0f1a] to-[#1a1033] rounded-2xl p-8 shadow-2xl border border-[#374151]/30">
              <div className="text-4xl mb-4">🎭</div>
              <h3 className="text-2xl font-bold mb-4 text-[#e0e7ff]">Persona-Based Training</h3>
              <ul className="space-y-3 text-[#c7d2fe]">
                <li>• Custom personas built from real healthcare customer data</li>
                <li>• Behavioral pattern analysis from successful patient interactions</li>
                <li>• Industry-specific medical terminology and language training</li>
                <li>• Cultural sensitivity and HIPAA compliance requirements</li>
              </ul>
            </div>
            <div className="bg-gradient-to-br from-[#0f0f1a] to-[#1a1033] rounded-2xl p-8 shadow-2xl border border-[#374151]/30">
              <div className="text-4xl mb-4">🔍</div>
              <h3 className="text-2xl font-bold mb-4 text-[#e0e7ff]">Web Scraping Optimization</h3>
              <ul className="space-y-3 text-[#c7d2fe]">
                <li>• Real-time scraping of your healthcare website content</li>
                <li>• Medical service and procedure database integration</li>
                <li>• FAQ and knowledge base extraction for patient education</li>
                <li>• Competitor analysis and healthcare market insights</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Fine-tuning Process Section */}
      <section className="py-16 bg-[#0f0f1a]">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 bg-gradient-to-r from-[#7c3aed] to-[#a855f7] bg-clip-text text-transparent">
            Advanced Fine-Tuning Process
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-gradient-to-br from-[#1a1033] to-[#0f0f1a] rounded-2xl p-8 shadow-2xl hover:shadow-[#7c3aed]/20 transition-all border border-[#374151]/30">
              <div className="text-4xl mb-4">🧠</div>
              <h3 className="text-xl font-bold mb-3 text-[#e0e7ff]">Reinforcement Learning</h3>
              <p className="text-[#c7d2fe]">Continuous improvement through human feedback and successful conversation analysis, specifically tailored for healthcare scenarios and patient interactions.</p>
            </div>
            <div className="bg-gradient-to-br from-[#1a1033] to-[#0f0f1a] rounded-2xl p-8 shadow-2xl hover:shadow-[#7c3aed]/20 transition-all border border-[#374151]/30">
              <div className="text-4xl mb-4">📊</div>
              <h3 className="text-xl font-bold mb-3 text-[#e0e7ff]">Data Integration</h3>
              <p className="text-[#c7d2fe]">Live integration with your EHR systems, patient portals, and healthcare calendars to provide contextual, informed responses while maintaining HIPAA compliance.</p>
            </div>
            <div className="bg-gradient-to-br from-[#1a1033] to-[#0f0f1a] rounded-2xl p-8 shadow-2xl hover:shadow-[#7c3aed]/20 transition-all border border-[#374151]/30">
              <div className="text-4xl mb-4">🎯</div>
              <h3 className="text-xl font-bold mb-3 text-[#e0e7ff]">Industry Compliance</h3>
              <p className="text-[#c7d2fe]">Specialized training for HIPAA regulations, medical privacy requirements, and healthcare professional standards to ensure complete compliance and patient data protection.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="text-center py-10">
        <a href="/signup" className="bg-gradient-to-r from-[#7c3aed] to-[#a855f7] text-white px-8 py-4 rounded-lg text-xl font-bold shadow-lg shadow-[#7c3aed]/25 transition-transform hover:scale-105 hover:from-[#6d28d9] hover:to-[#9333ea]">
          Start 3-Day Free Trial
        </a>
      </section>
      <section className="max-w-3xl mx-auto py-8 px-4">
        <div className="bg-gradient-to-br from-[#1a1033] to-[#0f0f1a] rounded-xl shadow-2xl p-6 border border-[#374151]/30">
          <blockquote className="italic text-[#c7d2fe] mb-2">"NatAIVoice reduced our missed appointments by 40% and made insurance checks effortless. Our staff and patients love it!"</blockquote>
          <div className="text-[#e0e7ff] font-semibold">— Dr. Emily Chen, Sunrise Health Clinic</div>
        </div>
      </section>
      <footer className="py-8 text-center bg-gradient-to-r from-[#7c3aed] to-[#a855f7] text-white mt-8">
        <h3 className="text-2xl font-bold mb-2">Ready to transform your healthcare operations?</h3>
        <a href="/signup" className="bg-white text-[#7c3aed] font-bold px-6 py-3 rounded-lg shadow hover:bg-[#f3f4f6] transition mt-4 inline-block">
          Get Started
        </a>
      </footer>
      <Footer />
    </main>
  );
}
