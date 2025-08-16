import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function Features() {
  return (
    <main className="bg-[#0f0f1a] min-h-screen">
      <Header />
      <section className="py-20 bg-gradient-to-br from-[#7c3aed] to-[#a855f7] text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-6">Powerful AI Features</h1>
          <p className="text-xl">Advanced capabilities that make your customer service extraordinary</p>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="text-4xl mb-4">🎯</div>
              <h3 className="text-xl font-semibold mb-3 text-[#e0e7ff]">98% Accuracy</h3>
              <p className="text-[#c7d2fe]">Industry-leading speech recognition and natural language understanding</p>
            </div>
            <div className="text-center p-6">
              <div className="text-4xl mb-4">🌍</div>
              <h3 className="text-xl font-semibold mb-3 text-[#e0e7ff]">50+ Languages</h3>
              <p className="text-[#c7d2fe]">Multilingual support for global customer communications</p>
            </div>
            <div className="text-center p-6">
              <div className="text-4xl mb-4">⚡</div>
              <h3 className="text-xl font-semibold mb-3 text-[#e0e7ff]">Real-time Processing</h3>
              <p className="text-[#c7d2fe]">Instant responses with sub-second latency</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-[#1a1033]">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12 text-[#e0e7ff]">Advanced AI Capabilities</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-gradient-to-br from-[#0f0f1a] to-[#1a1033] p-8 rounded-xl shadow-2xl border border-[#374151]/30">
              <h3 className="text-xl font-semibold mb-4 text-[#e0e7ff]">Voice Recognition</h3>
              <ul className="space-y-2 text-[#c7d2fe]">
                <li>• 98%+ accuracy in speech recognition</li>
                <li>• Noise cancellation and echo suppression</li>
                <li>• Speaker identification and verification</li>
                <li>• Real-time transcription and analysis</li>
              </ul>
            </div>
            <div className="bg-gradient-to-br from-[#0f0f1a] to-[#1a1033] p-8 rounded-xl shadow-2xl border border-[#374151]/30">
              <h3 className="text-xl font-semibold mb-4 text-[#e0e7ff]">Natural Language Processing</h3>
              <ul className="space-y-2 text-[#c7d2fe]">
                <li>• Context-aware conversations</li>
                <li>• Intent recognition and classification</li>
                <li>• Sentiment analysis and emotion detection</li>
                <li>• Multi-turn dialogue management</li>
              </ul>
            </div>
            <div className="bg-gradient-to-br from-[#0f0f1a] to-[#1a1033] p-8 rounded-xl shadow-2xl border border-[#374151]/30">
              <h3 className="text-xl font-semibold mb-4 text-[#e0e7ff]">Integration Capabilities</h3>
              <ul className="space-y-2 text-[#c7d2fe]">
                <li>• CRM and calendar integration</li>
                <li>• Payment processing systems</li>
                <li>• Email and SMS automation</li>
                <li>• API-first architecture</li>
              </ul>
            </div>
            <div className="bg-gradient-to-br from-[#0f0f1a] to-[#1a1033] p-8 rounded-xl shadow-2xl border border-[#374151]/30">
              <h3 className="text-xl font-semibold mb-4 text-[#e0e7ff]">Analytics & Insights</h3>
              <ul className="space-y-2 text-[#c7d2fe]">
                <li>• Call performance metrics</li>
                <li>• Customer satisfaction scoring</li>
                <li>• Conversion rate tracking</li>
                <li>• Real-time dashboards</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-8 text-[#e0e7ff]">Ready to Transform Your Customer Service?</h2>
          <p className="text-xl text-[#c7d2fe] mb-8">Experience the power of AI-driven voice agents today</p>
          <a href="/signup" className="bg-gradient-to-r from-[#7c3aed] to-[#a855f7] text-white px-8 py-4 rounded-lg text-xl font-bold shadow-lg shadow-[#7c3aed]/25 transition-transform hover:scale-105 inline-block hover:from-[#6d28d9] hover:to-[#9333ea]">
            Start Free 3-Day Trial
          </a>
        </div>
      </section>
    <Footer />
    </main>
  );
}
