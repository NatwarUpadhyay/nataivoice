"use client";

import Link from 'next/link';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0f0f1a] border-t border-[#374151] py-12">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Brand & Copyright */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <img src="/images/nataivoice-logo.png" alt="NatAIVoice Logo" className="h-8 w-auto rounded-md ring-1 ring-white/10 bg-white/5 p-0.5" />
              <div>
                <span className="text-lg font-bold text-[#e0e7ff]">NatAIVoice</span>
                <p className="text-xs text-[#c7d2fe]">Natural AI Voice</p>
              </div>
            </div>
            <p className="text-sm text-[#c7d2fe] mb-4">
              Empowering businesses with intelligent AI voice agents.
            </p>
            <p className="text-sm text-[#a1a1aa]">
              ©{currentYear} NatAIVoice. All rights reserved.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-[#e0e7ff] font-semibold mb-4">Product</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/features" className="text-[#c7d2fe] hover:text-[#a855f7]">Features</Link></li>
              <li><Link href="/pricing" className="text-[#c7d2fe] hover:text-[#a855f7]">Pricing</Link></li>
              <li><Link href="/healthcare" className="text-[#c7d2fe] hover:text-[#a855f7]">Industries</Link></li>
              <li><Link href="/signup" className="text-[#c7d2fe] hover:text-[#a855f7]">Free Trial</Link></li>
              <li><Link href="/contact" className="text-[#c7d2fe] hover:text-[#a855f7]">Contact Us</Link></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-[#e0e7ff] font-semibold mb-4">Support</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/about" className="text-[#c7d2fe] hover:text-[#a855f7]">About Us</Link></li>
              <li><a href="mailto:upadhyay.suraj09@gmail.com" className="text-[#c7d2fe] hover:text-[#a855f7]">Contact Mail</a></li>
              <li><a href="tel:+919836035788" className="text-[#c7d2fe] hover:text-[#a855f7]">Contact Phone</a></li>
              <li><Link href="/help" className="text-[#c7d2fe] hover:text-[#a855f7]">Help Center</Link></li>
            </ul>
          </div>

          {/* Legal & Social */}
          <div>
            <h3 className="text-[#e0e7ff] font-semibold mb-4">Legal</h3>
            <ul className="space-y-2 text-sm mb-6">
              <li><Link href="/privacy" className="text-[#c7d2fe] hover:text-[#a855f7]">Privacy Policy</Link></li>
              <li><Link href="/terms" className="text-[#c7d2fe] hover:text-[#a855f7]">Terms of Service</Link></li>
              <li><Link href="/cookies" className="text-[#c7d2fe] hover:text-[#a855f7]">Cookie Policy</Link></li>
            </ul>
            <h4 className="text-[#e0e7ff] font-semibold mb-3">Follow Us</h4>
            <div className="flex gap-3">
              <a href="https://www.linkedin.com/in/natwar-upadhyay" target="_blank" rel="noopener noreferrer" className="text-[#e0e7ff] font-semibold hover:text-[#a855f7]">🔗 LinkedIn</a>
              <a href="https://x.com/N_at_War" target="_blank" rel="noopener noreferrer" className="text-[#e0e7ff] font-semibold hover:text-[#a855f7]">🐦 Twitter</a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-[#374151] mt-8 pt-6 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-[#a1a1aa] mb-4 md:mb-0">
            Made with ❤️ by Natwar Upadhyay | Powered by Natural AI Voice Technology
          </p>
          <div className="flex gap-4 text-sm">
            <Link href="/sitemap" className="text-[#c7d2fe] hover:text-[#a855f7]">Sitemap</Link>
            <Link href="/accessibility" className="text-[#c7d2fe] hover:text-[#a855f7]">Accessibility</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
