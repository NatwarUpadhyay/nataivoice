import Header from '@/components/Header';
import Hero from '@/components/Hero';
import IndustryShowcase from '@/components/IndustryShowcase';
import AboutUs from '@/components/AboutUs';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="bg-[#0f0f1a]">
      <Header />
      <Hero />
      <IndustryShowcase />
      <AboutUs />
      <Footer />
    </main>
  );
}
