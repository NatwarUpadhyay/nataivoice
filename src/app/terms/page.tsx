import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function Terms() {
  return (
    <main>
      <Header />
      <section className="py-20 bg-[#0f0f1a] min-h-screen">
        <div className="max-w-4xl mx-auto px-4">
          <h1 className="text-4xl font-bold text-[#e0e7ff] mb-8">Terms of Service</h1>
          <div className="bg-gradient-to-br from-[#1a1033] to-[#0f0f1a] p-8 rounded-xl border border-[#374151]">
            <div className="prose prose-invert max-w-none">
              <p className="text-[#c7d2fe] mb-6">
                <strong>Effective Date:</strong> August 16, 2025
              </p>

              <p className="text-[#c7d2fe] mb-6">
                Welcome to NatAIVoice. These Terms of Service govern your use of our website and services.
              </p>

              <h2 className="text-2xl font-bold text-[#e0e7ff] mt-8 mb-4">1. Acceptance of Terms</h2>
              <p className="text-[#c7d2fe] mb-6">
                By accessing or using the NatAIVoice website, you agree to be bound by these Terms. If you do not agree, please do not use our services.
              </p>

              <h2 className="text-2xl font-bold text-[#e0e7ff] mt-8 mb-4">2. Use of Services</h2>
              <p className="text-[#c7d2fe] mb-6">
                You agree to use the services only for lawful purposes and in accordance with all applicable laws. Unauthorized use is prohibited.
              </p>

              <h2 className="text-2xl font-bold text-[#e0e7ff] mt-8 mb-4">3. User Accounts</h2>
              <p className="text-[#c7d2fe] mb-6">
                You are responsible for maintaining the confidentiality of your account credentials and for all activities that occur under your account.
              </p>

              <h2 className="text-2xl font-bold text-[#e0e7ff] mt-8 mb-4">4. Subscription and Payment</h2>
              <p className="text-[#c7d2fe] mb-6">
                Details of subscription plans, payment terms, and renewal policies apply based on your purchased plan. All fees are non-refundable unless otherwise stated.
              </p>

              <h2 className="text-2xl font-bold text-[#e0e7ff] mt-8 mb-4">5. Intellectual Property</h2>
              <p className="text-[#c7d2fe] mb-6">
                All content and materials on NatAIVoice are owned by or licensed to us and are protected by intellectual property laws.
              </p>

              <h2 className="text-2xl font-bold text-[#e0e7ff] mt-8 mb-4">6. Data Privacy</h2>
              <p className="text-[#c7d2fe] mb-6">
                Your privacy is important to us. Please review our Privacy Policy to understand how we collect, use, and protect your information.
              </p>

              <h2 className="text-2xl font-bold text-[#e0e7ff] mt-8 mb-4">7. Limitation of Liability</h2>
              <p className="text-[#c7d2fe] mb-6">
                NatAIVoice is not liable for any damages arising from the use or inability to use our services, except as required by law.
              </p>

              <h2 className="text-2xl font-bold text-[#e0e7ff] mt-8 mb-4">8. Termination</h2>
              <p className="text-[#c7d2fe] mb-6">
                We reserve the right to suspend or terminate your access for any violation of these Terms or for any other reason at our discretion.
              </p>

              <h2 className="text-2xl font-bold text-[#e0e7ff] mt-8 mb-4">9. Changes to Terms</h2>
              <p className="text-[#c7d2fe] mb-6">
                We may update these Terms at any time. Continued use of the service after changes constitutes acceptance of the new Terms.
              </p>

              <h2 className="text-2xl font-bold text-[#e0e7ff] mt-8 mb-4">10. Contact Us</h2>
              <p className="text-[#c7d2fe] mb-6">
                For questions about these Terms, contact us at:
                <br />
                Email: <a href="mailto:legal@nataivoice.com" className="text-[#a855f7] hover:text-[#7c3aed]">legal@nataivoice.com</a>
                <br />
                Phone: <a href="tel:+919836035788" className="text-[#a855f7] hover:text-[#7c3aed]">+91 9836035788</a>
              </p>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
