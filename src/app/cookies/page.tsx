import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function Cookies() {
  return (
    <main>
      <Header />
      <section className="py-20 bg-[#0f0f1a] min-h-screen">
        <div className="max-w-4xl mx-auto px-4">
          <h1 className="text-4xl font-bold text-[#e0e7ff] mb-8">Cookie Policy</h1>
          <div className="bg-gradient-to-br from-[#1a1033] to-[#0f0f1a] p-8 rounded-xl border border-[#374151]">
            <div className="prose prose-invert max-w-none">
              <p className="text-[#c7d2fe] mb-6">
                <strong>Effective Date:</strong> August 16, 2025
              </p>

              <p className="text-[#c7d2fe] mb-6">
                NatAIVoice uses cookies to enhance your browsing experience and provide personalized content.
              </p>

              <h2 className="text-2xl font-bold text-[#e0e7ff] mt-8 mb-4">1. What Are Cookies?</h2>
              <p className="text-[#c7d2fe] mb-6">
                Cookies are small text files stored on your device that help us recognize you and remember your preferences when you visit our website.
              </p>

              <h2 className="text-2xl font-bold text-[#e0e7ff] mt-8 mb-4">2. Types of Cookies We Use</h2>
              <div className="text-[#c7d2fe] mb-6">
                <ul className="list-disc list-inside space-y-2">
                  <li><strong>Essential Cookies:</strong> Required for core functionality like login and security</li>
                  <li><strong>Performance Cookies:</strong> Help us analyze site usage and improve performance</li>
                  <li><strong>Functional Cookies:</strong> Remember your preferences and settings</li>
                  <li><strong>Analytics Cookies:</strong> Track usage patterns to enhance user experience</li>
                </ul>
              </div>

              <h2 className="text-2xl font-bold text-[#e0e7ff] mt-8 mb-4">3. How We Use Cookies</h2>
              <div className="text-[#c7d2fe] mb-6">
                <ul className="list-disc list-inside space-y-2">
                  <li>Authenticate users and maintain login sessions</li>
                  <li>Remember user preferences and settings</li>
                  <li>Analyze website traffic and usage patterns</li>
                  <li>Improve website functionality and user experience</li>
                  <li>Provide personalized content and recommendations</li>
                </ul>
              </div>

              <h2 className="text-2xl font-bold text-[#e0e7ff] mt-8 mb-4">4. Cookie Management</h2>
              <p className="text-[#c7d2fe] mb-6">
                You can manage your cookie preferences through your browser settings. Most browsers allow you to view, manage, and delete cookies. However, blocking certain cookies may affect site functionality.
              </p>

              <h2 className="text-2xl font-bold text-[#e0e7ff] mt-8 mb-4">5. Third-Party Cookies</h2>
              <p className="text-[#c7d2fe] mb-6">
                We may use third-party services that place cookies on your device, including analytics providers and email services. These services have their own privacy policies governing their use of cookies.
              </p>

              <h2 className="text-2xl font-bold text-[#e0e7ff] mt-8 mb-4">6. Cookie Retention</h2>
              <p className="text-[#c7d2fe] mb-6">
                Cookies are stored for varying periods depending on their purpose. Session cookies are deleted when you close your browser, while persistent cookies remain until they expire or are manually deleted.
              </p>

              <h2 className="text-2xl font-bold text-[#e0e7ff] mt-8 mb-4">7. Changes to This Policy</h2>
              <p className="text-[#c7d2fe] mb-6">
                We may update this Cookie Policy periodically to reflect changes in our practices or applicable laws. Please review this page regularly for updates.
              </p>

              <h2 className="text-2xl font-bold text-[#e0e7ff] mt-8 mb-4">8. Contact Us</h2>
              <p className="text-[#c7d2fe] mb-6">
                For questions about our use of cookies, contact us at:
                <br />
                Email: <a href="mailto:privacy@nataivoice.com" className="text-[#a855f7] hover:text-[#7c3aed]">privacy@nataivoice.com</a>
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
