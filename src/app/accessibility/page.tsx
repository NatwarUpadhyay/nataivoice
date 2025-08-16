import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function Accessibility() {
  return (
    <main>
      <Header />
      <section className="py-20 bg-[#0f0f1a]">
        <div className="max-w-4xl mx-auto px-4">
          <h1 className="text-4xl font-bold text-[#e0e7ff] mb-8">Accessibility</h1>
          <div className="bg-gradient-to-br from-[#1a1033] to-[#0f0f1a] p-8 rounded-xl border border-[#374151]">
            <p className="text-[#c7d2fe] mb-4">
              We are committed to ensuring our website is accessible to all users. Accessibility improvements and a detailed statement are coming soon.
            </p>
            <p className="text-sm text-[#a1a1aa]">
              For accessibility assistance, email us at upadhyay.suraj09@gmail.com
            </p>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
