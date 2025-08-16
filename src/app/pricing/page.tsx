import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function Pricing() {
  return (
    <main className="bg-[#0f0f1a] min-h-screen">
      <Header />
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-4">
          <h1 className="text-4xl font-bold text-center mb-12 text-[#e0e7ff]">Simple, Transparent Pricing</h1>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="border border-[#374151]/30 rounded-lg p-8 text-center bg-gradient-to-br from-[#1a1033] to-[#0f0f1a] shadow-2xl h-full flex flex-col">
              <h3 className="text-2xl font-bold mb-4 text-[#e0e7ff]">Starter</h3>
              <div className="text-4xl font-bold mb-4 text-[#e0e7ff]">Free</div>
              <p className="text-[#c7d2fe] mb-6">3-day trial</p>
              <ul className="text-left space-y-3 mb-8 text-[#c7d2fe]">
                <li>• 100 calls per month</li>
                <li>• Basic AI training</li>
                <li>• Email support</li>
                <li>• Standard integrations</li>
              </ul>
              <a href="/signup" className="mt-auto w-full bg-gradient-to-r from-[#7c3aed] to-[#a855f7] text-white py-3 rounded-lg block hover:from-[#6d28d9] hover:to-[#9333ea] transition-all shadow-lg shadow-[#7c3aed]/25">Start Free Trial</a>
            </div>
            
            <div className="border-2 border-[#7c3aed] rounded-lg p-8 text-center relative bg-gradient-to-br from-[#1a1033] to-[#0f0f1a] shadow-2xl shadow-[#7c3aed]/20 h-full flex flex-col">
              <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-[#7c3aed] to-[#a855f7] text-white px-4 py-1 rounded-full text-sm">Popular</div>
              <h3 className="text-2xl font-bold mb-4 text-[#e0e7ff]">Professional</h3>
              <div className="text-4xl font-bold mb-4 text-[#e0e7ff]">$99<span className="text-lg">/month</span></div>
              <p className="text-[#c7d2fe] mb-6">Up to 1,000 calls</p>
              <ul className="text-left space-y-3 mb-8 text-[#c7d2fe]">
                <li>• 1,000 calls per month</li>
                <li>• Advanced AI training</li>
                <li>• Priority support</li>
                <li>• All integrations</li>
                <li>• Analytics dashboard</li>
                <li>• Custom voice agents</li>
              </ul>
              <a href="/signup" className="mt-auto w-full bg-gradient-to-r from-[#7c3aed] to-[#a855f7] text-white py-3 rounded-lg block hover:from-[#6d28d9] hover:to-[#9333ea] transition-all shadow-lg shadow-[#7c3aed]/25">Get Started</a>
            </div>
            
            <div className="border border-[#374151]/30 rounded-lg p-8 text-center bg-gradient-to-br from-[#1a1033] to-[#0f0f1a] shadow-2xl h-full flex flex-col">
              <h3 className="text-2xl font-bold mb-4 text-[#e0e7ff]">Enterprise</h3>
              <div className="text-4xl font-bold mb-4 text-[#e0e7ff]">Custom</div>
              <p className="text-[#c7d2fe] mb-6">Unlimited calls</p>
              <ul className="text-left space-y-3 mb-8 text-[#c7d2fe]">
                <li>• Unlimited calls</li>
                <li>• Custom AI training</li>
                <li>• Dedicated support</li>
                <li>• White-label options</li>
                <li>• Advanced analytics</li>
                <li>• API access</li>
                <li>• SLA guarantees</li>
              </ul>
              <a href="tel:+919836035788" className="mt-auto w-full border-2 border-[#7c3aed] text-[#a855f7] py-3 rounded-lg block hover:bg-[#7c3aed] hover:text-white transition-all">Contact Sales</a>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-[#1a1033]">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-8 text-[#e0e7ff]">Frequently Asked Questions</h2>
          <div className="grid md:grid-cols-2 gap-8 text-left">
            <div>
              <h3 className="font-semibold mb-2 text-[#e0e7ff]">What's included in the free trial?</h3>
              <p className="text-[#c7d2fe]">Full access to all features for 3 days, including 100 test calls and basic AI training.</p>
            </div>
            <div>
              <h3 className="font-semibold mb-2 text-[#e0e7ff]">Can I cancel anytime?</h3>
              <p className="text-[#c7d2fe]">Yes, you can cancel your subscription at any time with no hidden fees or penalties.</p>
            </div>
            <div>
              <h3 className="font-semibold mb-2 text-[#e0e7ff]">Do you offer custom pricing?</h3>
              <p className="text-[#c7d2fe]">Yes, our Enterprise plan includes custom pricing based on your specific needs and volume.</p>
            </div>
            <div>
              <h3 className="font-semibold mb-2 text-[#e0e7ff]">What integrations are available?</h3>
              <p className="text-[#c7d2fe]">We integrate with popular CRMs, calendars, payment processors, and more. Contact us for specific requirements.</p>
            </div>
          </div>
        </div>
      </section>
    <Footer />
    </main>
  );
}
