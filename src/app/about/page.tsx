import Header from '@/components/Header';
import Link from 'next/link';
import Footer from '@/components/Footer';

export default function About() {
  return (
    <main>
      <Header />

      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-[#7c3aed] to-[#a855f7] text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <img src="/images/nataivoice-logo.png" alt="NatAIVoice Logo" className="h-16 w-auto mx-auto mb-6 rounded-lg shadow-sm ring-1 ring-white/10 bg-white/5 p-1" />
          <h1 className="text-5xl font-bold mb-6">About NatAIVoice</h1>
          <p className="text-xl opacity-90">Natural AI Voice - Revolutionizing Customer Engagement Through Intelligent Automation</p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-[#0f0f1a]">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12">
            <div className="bg-gradient-to-br from-[#1a1033] to-[#0f0f1a] p-8 rounded-xl border border-[#374151]">
              <h2 className="text-3xl font-bold text-[#e0e7ff] mb-6">Our Mission</h2>
              <p className="text-lg text-[#c7d2fe] leading-relaxed mb-4">
                To democratize intelligent customer engagement through Natural AI Voice technology. We believe every business, regardless of size, deserves access to sophisticated AI agents that can qualify leads, schedule appointments, and provide exceptional customer service.
              </p>
              <p className="text-[#c7d2fe] leading-relaxed">
                Our mission is to eliminate the barriers between businesses and their customers by creating AI voices so natural and helpful that customers prefer them for initial interactions.
              </p>
            </div>
            <div className="bg-gradient-to-br from-[#1a1033] to-[#0f0f1a] p-8 rounded-xl border border-[#374151]">
              <h2 className="text-3xl font-bold text-[#e0e7ff] mb-6">Our Vision</h2>
              <p className="text-lg text-[#c7d2fe] leading-relaxed mb-4">
                To become the global leader in AI-powered customer engagement, where every business interaction is enhanced by intelligent, natural voice technology that understands context, maintains meaningful conversations, and drives real results.
              </p>
              <p className="text-[#c7d2fe] leading-relaxed">
                We envision a world where AI agents seamlessly integrate with human teams, handling routine inquiries while humans focus on complex, high-value interactions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Company Story */}
      <section className="py-20 bg-[#1a1033]">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-[#e0e7ff] mb-8 text-center">Our Story</h2>
          <div className="bg-gradient-to-br from-[#0f0f1a] to-[#1a1033] p-8 rounded-xl border border-[#374151]">
            <div className="prose prose-lg text-[#c7d2fe] max-w-none">
              <p className="leading-relaxed mb-6">
                NatAIVoice was born from a simple observation: businesses were losing countless opportunities due to delayed response times and inconsistent customer interactions. In 2024, founder Natwar Upadhyay recognized that while AI technology had advanced dramatically, most solutions were either too complex or too generic to serve real business needs.
              </p>
              <p className="leading-relaxed mb-6">
                Starting with extensive research into natural language processing and voice synthesis, our team developed a unique approach that combines persona-based training with real-time web scraping to create AI agents that truly understand each industry's specific requirements.
              </p>
              <p className="leading-relaxed">
                Today, NatAIVoice serves businesses across healthcare, real estate, e-commerce, financial services, education, and SaaS industries, processing thousands of customer interactions daily with 98% accuracy and maintaining the highest standards of compliance and security.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Founder Story */}
      <section className="py-20 bg-[#0f0f1a]">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-[#e0e7ff] mb-12 text-center">Meet Our Founder</h2>
          <div className="bg-gradient-to-br from-[#1a1033] to-[#0f0f1a] p-8 rounded-xl border border-[#374151]">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div className="text-center">
                <div className="w-40 h-40 rounded-full mx-auto mb-6 overflow-hidden ring-2 ring-[#7c3aed]/40 shadow-lg">
                  <img src="/images/founder.jpg" alt="Natwar Upadhyay" className="w-full h-full object-cover" />
                </div>
                <h3 className="text-2xl font-bold text-[#e0e7ff] mb-2">Natwar Upadhyay</h3>
                <p className="text-[#a855f7] font-medium text-lg">Founder & CEO</p>
              </div>
              <div>
                <p className="text-[#c7d2fe] leading-relaxed mb-4">
                  With 5+ years of experience in AI research and business automation, Natwar founded NatAIVoice to solve the fundamental disconnect between technological capability and practical business applications.
                </p>
                <p className="text-[#c7d2fe] leading-relaxed mb-4">
                  His expertise in natural language processing, combined with deep understanding of customer service challenges, led to the development of our unique persona-based training methodology that makes AI agents truly industry-specific.
                </p>
                <p className="text-[#c7d2fe] leading-relaxed">
                  Natwar's vision extends beyond technology - he believes in creating AI that enhances human potential rather than replacing it, fostering genuine connections between businesses and their customers.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Technology Approach */}
      <section className="py-20 bg-[#1a1033]">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-[#e0e7ff] mb-12 text-center">Our Technology Approach</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-gradient-to-br from-[#0f0f1a] to-[#1a1033] p-6 rounded-xl border border-[#374151]">
              <div className="text-4xl mb-4">🧠</div>
              <h3 className="text-xl font-semibold text-[#e0e7ff] mb-4">Persona-Based Training</h3>
              <p className="text-[#c7d2fe]">
                Our AI agents are trained using real customer personas derived from successful interactions, ensuring industry-specific communication patterns and terminology.
              </p>
            </div>
            <div className="bg-gradient-to-br from-[#0f0f1a] to-[#1a1033] p-6 rounded-xl border border-[#374151]">
              <div className="text-4xl mb-4">🔍</div>
              <h3 className="text-xl font-semibold text-[#e0e7ff] mb-4">Dynamic Data Integration</h3>
              <p className="text-[#c7d2fe]">
                Real-time web scraping and API integration keep our AI agents updated with your latest products, services, and business information for accurate, current responses.
              </p>
            </div>
            <div className="bg-gradient-to-br from-[#0f0f1a] to-[#1a1033] p-6 rounded-xl border border-[#374151]">
              <div className="text-4xl mb-4">🛡️</div>
              <h3 className="text-xl font-semibold text-[#e0e7ff] mb-4">Compliance-First Design</h3>
              <p className="text-[#c7d2fe]">
                Built with HIPAA, SOC 2, and industry-specific compliance requirements from the ground up, ensuring your customer data is always protected.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Success Metrics */}
      <section className="py-20 bg-[#0f0f1a]">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-[#e0e7ff] mb-12">Proven Results</h2>
          <div className="grid md:grid-cols-4 gap-8 mb-12">
            <div className="bg-gradient-to-br from-[#1a1033] to-[#0f0f1a] p-6 rounded-xl border border-[#374151]">
              <div className="text-3xl font-bold text-[#a855f7] mb-2">98%</div>
              <div className="text-[#c7d2fe]">Conversation Accuracy</div>
            </div>
            <div className="bg-gradient-to-br from-[#1a1033] to-[#0f0f1a] p-6 rounded-xl border border-[#374151]">
              <div className="text-3xl font-bold text-[#a855f7] mb-2">50+</div>
              <div className="text-[#c7d2fe]">Languages Supported</div>
            </div>
            <div className="bg-gradient-to-br from-[#1a1033] to-[#0f0f1a] p-6 rounded-xl border border-[#374151]">
              <div className="text-3xl font-bold text-[#a855f7] mb-2">24/7</div>
              <div className="text-[#c7d2fe]">Availability</div>
            </div>
            <div className="bg-gradient-to-br from-[#1a1033] to-[#0f0f1a] p-6 rounded-xl border border-[#374151]">
              <div className="text-3xl font-bold text-[#a855f7] mb-2">500+</div>
              <div className="text-[#c7d2fe]">Trusted Companies</div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact & CTA */}
      <section className="py-20 bg-[#1a1033]">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-[#e0e7ff] mb-12 text-center">Connect With Us</h2>
          <div className="grid md:grid-cols-2 gap-8 mb-8">
            <div className="bg-gradient-to-br from-[#0f0f1a] to-[#1a1033] p-6 rounded-xl border border-[#374151]">
              <h3 className="text-xl font-semibold text-[#e0e7ff] mb-4">Direct Contact</h3>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <span className="text-[#14b8a6] text-xl">📧</span>
                  <div>
                    <div className="text-[#c7d2fe]">upadhyay.suraj09@gmail.com</div>
                    <div className="text-sm text-[#a1a1aa]">Business inquiries & partnerships</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-[#14b8a6] text-xl">📱</span>
                  <div>
                    <div className="text-[#c7d2fe]">+91 9836035788</div>
                    <div className="text-sm text-[#a1a1aa]">Direct line to founder</div>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-gradient-to-br from-[#0f0f1a] to-[#1a1033] p-6 rounded-xl border border-[#374151]">
              <h3 className="text-xl font-semibold text-[#e0e7ff] mb-4">Follow Our Journey</h3>
              <div className="space-y-3">
                <div className="flex items-center gap-3 text-[#c7d2fe]">
                  <span className="text-[#a855f7]">🔗</span>
                  <a href="https://www.linkedin.com/in/natwar-upadhyay" target="_blank" rel="noopener noreferrer" className="hover:text-[#a855f7] underline">LinkedIn</a>
                </div>
                <div className="flex items-center gap-3 text-[#c7d2fe]">
                  <span className="text-[#a855f7]">🐦</span>
                  <a href="https://x.com/N_at_War" target="_blank" rel="noopener noreferrer" className="hover:text-[#a855f7] underline">Twitter</a>
                </div>
                <div className="flex items-center gap-3 text-[#c7d2fe]">
                  <span className="text-[#a855f7]">📰</span>
                  <span>Company Blog (Coming Soon)</span>
                </div>
              </div>
            </div>
          </div>
          <div className="text-center">
            <Link
              href="/signup"
              className="bg-gradient-to-r from-[#7c3aed] to-[#a855f7] text-white px-8 py-4 rounded-lg text-lg font-semibold hover:scale-105 transition-transform inline-block"
            >
              Start Your Free 3-Day Trial
            </Link>
            <p className="text-[#c7d2fe] mt-4">Ready to transform your customer engagement? Let's get started!</p>
          </div>
        </div>
      </section>
    <Footer />
    </main>
  );
}

