import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function Sitemap() {
  return (
    <main>
      <Header />
      <section className="py-20 bg-[#0f0f1a]">
        <div className="max-w-4xl mx-auto px-4">
          <h1 className="text-4xl font-bold text-[#e0e7ff] mb-8">Sitemap</h1>
          <div className="bg-gradient-to-br from-[#1a1033] to-[#0f0f1a] p-8 rounded-xl border border-[#374151]">
            <ul className="text-[#c7d2fe] space-y-2">
              <li><Link className="hover:text-[#a855f7]" href="/">Home</Link></li>
              <li><a className="hover:text-[#a855f7]" href="/features">Features</a></li>
              <li><a className="hover:text-[#a855f7]" href="/pricing">Pricing</a></li>
              <li><a className="hover:text-[#a855f7]" href="/about">About</a></li>
              <li><a className="hover:text-[#a855f7]" href="/healthcare">Healthcare</a></li>
              <li><a className="hover:text-[#a855f7]" href="/real-estate">Real Estate</a></li>
              <li><a className="hover:text-[#a855f7]" href="/ecommerce">E-commerce</a></li>
              <li><a className="hover:text-[#a855f7]" href="/financial">Financial</a></li>
              <li><a className="hover:text-[#a855f7]" href="/education">Education</a></li>
              <li><a className="hover:text-[#a855f7]" href="/saas">SaaS & Tech</a></li>
              <li><a className="hover:text-[#a855f7]" href="/privacy">Privacy Policy</a></li>
              <li><a className="hover:text-[#a855f7]" href="/terms">Terms of Service</a></li>
              <li><a className="hover:text-[#a855f7]" href="/cookies">Cookie Policy</a></li>
            </ul>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
