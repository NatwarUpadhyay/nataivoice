import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function Privacy() {
  return (
    <main>
      <Header />
      <section className="py-20 bg-[#0f0f1a] min-h-screen">
        <div className="max-w-4xl mx-auto px-4">
          <h1 className="text-4xl font-bold text-[#e0e7ff] mb-8">Privacy Policy</h1>
          <div className="bg-gradient-to-br from-[#1a1033] to-[#0f0f1a] p-8 rounded-xl border border-[#374151]">
            <div className="prose prose-invert max-w-none">
              <p className="text-[#c7d2fe] mb-6">
                <strong>Effective Date:</strong> August 16, 2025
              </p>

              <p className="text-[#c7d2fe] mb-6">
                NatAIVoice is committed to protecting your privacy. This Privacy Policy explains how we collect, use, and protect your personal information.
              </p>

              <h2 className="text-2xl font-bold text-[#e0e7ff] mt-8 mb-4">1. Information We Collect</h2>
              <div className="text-[#c7d2fe] mb-6">
                <ul className="list-disc list-inside space-y-2">
                  <li><strong>Account Information:</strong> Name, email address, password</li>
                  <li><strong>Usage Data:</strong> How you interact with our services</li>
                  <li><strong>Technical Data:</strong> IP address, browser type, device information</li>
                  <li><strong>Communication Data:</strong> Messages you send us through contact forms</li>
                </ul>
              </div>

              <h2 className="text-2xl font-bold text-[#e0e7ff] mt-8 mb-4">2. How We Use Your Information</h2>
              <div className="text-[#c7d2fe] mb-6">
                <ul className="list-disc list-inside space-y-2">
                  <li>Provide and maintain our services</li>
                  <li>Process your transactions and manage your account</li>
                  <li>Send important updates and notifications</li>
                  <li>Improve our services and user experience</li>
                  <li>Respond to your support requests</li>
                </ul>
              </div>

              <h2 className="text-2xl font-bold text-[#e0e7ff] mt-8 mb-4">3. Data Security</h2>
              <p className="text-[#c7d2fe] mb-6">
                We implement appropriate security measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction.
              </p>

              <h2 className="text-2xl font-bold text-[#e0e7ff] mt-8 mb-4">4. Your Rights</h2>
              <div className="text-[#c7d2fe] mb-6">
                <ul className="list-disc list-inside space-y-2">
                  <li>Access your personal data</li>
                  <li>Correct inaccurate information</li>
                  <li>Delete your account and data</li>
                  <li>Opt out of marketing communications</li>
                </ul>
              </div>

              <h2 className="text-2xl font-bold text-[#e0e7ff] mt-8 mb-4">5. Contact Us</h2>
              <p className="text-[#c7d2fe] mb-6">
                For privacy-related questions, contact us at:
                <br />
                Email: <a href="mailto:privacy@nataivoice.com" className="text-[#a855f7] hover:text-[#7c3aed]">privacy@nataivoice.com</a>
              </p>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
