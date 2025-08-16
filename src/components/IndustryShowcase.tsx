"use client";

import { motion } from 'framer-motion';
import Link from 'next/link';
import Reveal from './Reveal';
import Tooltip from './Tooltip';

const industries = [
  {
    id: 'healthcare',
    title: 'Healthcare',
    icon: '🏥',
    description: 'AI agents that handle patient scheduling, HIPAA-compliant communications, and appointment reminders.',
    features: [
      { name: 'Patient Scheduling', tooltip: 'AI-powered scheduling system that integrates with your calendar and manages appointments automatically' },
      { name: 'Insurance Verification', tooltip: 'Instant verification of insurance details and eligibility before appointments' },
      { name: 'Appointment Reminders', tooltip: 'Automated, personalized reminders via voice and SMS to reduce no-shows' },
      { name: 'HIPAA Compliant', tooltip: 'All conversations and data handling are fully HIPAA-compliant for patient privacy' }
    ],
    image: '🔬',
    stats: '98% Reliable Patient Comms'
  },
  {
    id: 'real-estate',
    title: 'Real Estate',
    icon: '🏠',
    description: 'Automated lead qualification and property inquiry management for real estate professionals.',
    features: [
      { name: 'Lead Qualification', tooltip: 'Instantly qualify and prioritize property leads with AI-driven conversations' },
      { name: 'Property Inquiries', tooltip: 'Answer property questions and collect buyer preferences 24/7' },
      { name: 'Showing Scheduling', tooltip: 'Automate showing appointments and calendar invites for agents and clients' },
      { name: 'Follow-up Calls', tooltip: 'Never miss a lead with timely, personalized follow-up calls' }
    ],
    image: '🏘️',
    stats: '3x faster lead response times'
  },
  {
    id: 'ecommerce',
    title: 'E-commerce',
    icon: '🛒',
    description: 'Smart customer support and retention agents for online stores.',
    features: [
      { name: 'Order Support', tooltip: 'Resolve order issues and answer product questions instantly' },
      { name: 'Cart Recovery', tooltip: 'Proactively recover lost sales with timely, personalized calls' },
      { name: 'Product Recommendations', tooltip: 'Suggest relevant products based on purchase history and preferences' },
      { name: 'Customer Retention', tooltip: 'Engage customers post-purchase to increase loyalty and repeat sales' }
    ],
    image: '📦',
    stats: '25% increase in customer retention'
  },
  {
    id: 'financial',
    title: 'Financial Services',
    icon: '💰',
    description: 'Secure, compliant communication for financial consultations and client onboarding.',
    features: [
      { name: 'Client Onboarding', tooltip: 'Automate new client onboarding and document collection securely' },
      { name: 'Consultation Booking', tooltip: 'Book consultations and send reminders with AI-driven voice calls' },
      { name: 'Compliance Calls', tooltip: 'Ensure regulatory compliance with automated, auditable call flows' },
      { name: 'Account Management', tooltip: 'Guide clients through account setup and maintenance processes' }
    ],
    image: '📊',
    stats: 'SOC 2 Compliant'
  },
  {
    id: 'education',
    title: 'Education',
    icon: '🎓',
    description: 'AI agents for student enrollment, course inquiries, parent communication, and admissions support.',
    features: [
      { name: 'Student Enrollment', tooltip: 'Streamline student enrollment and admissions with automated calls' },
      { name: 'Course Inquiries', tooltip: 'Answer course and program questions 24/7 for students and parents' },
      { name: 'Parent Communication', tooltip: 'Keep parents informed with automated updates and reminders' },
      { name: 'Admissions Support', tooltip: 'Guide applicants through the admissions process with ease' }
    ],
    image: '📚',
    stats: 'Handles 1000+ student inquiries daily'
  },
  {
    id: 'saas',
    title: 'SaaS & Tech',
    icon: '💻',
    description: 'Specialized agents for demo scheduling, trial follow-ups, technical support, and feature adoption calls.',
    features: [
      { name: 'Demo Scheduling', tooltip: 'Book product demos and send reminders automatically' },
      { name: 'Trial Follow-ups', tooltip: 'Engage trial users and answer questions to boost conversions' },
      { name: 'Technical Support', tooltip: 'Provide instant, 24/7 technical support via voice automation' },
      { name: 'Feature Adoption', tooltip: 'Drive feature adoption and collect feedback from users' }
    ],
    image: '⚡',
    stats: '40% faster trial conversion rates'
  }
];

export default function IndustryShowcase() {
  return (
    <section className="py-20 bg-[#0f0f1a]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <h2 className="text-4xl md:text-5xl font-extrabold text-center mb-4 bg-gradient-to-r from-[#7c3aed] via-[#a855f7] to-[#14b8a6] bg-clip-text text-transparent">Industry-Specific AI Solutions</h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="text-xl text-[#c7d2fe] text-center mb-16 max-w-2xl mx-auto">Tailored AI calling agents designed for your industry's unique needs and compliance requirements.</p>
        </Reveal>
        <div className="space-y-20">
          {industries.map((industry, index) => (
            <Reveal key={industry.id} delay={0.15 + index * 0.1}>
              <div className={`flex flex-col md:flex-row ${index % 2 === 1 ? 'md:flex-row-reverse' : ''} items-center gap-10 md:gap-20 bg-gradient-to-br from-[#1a1033] to-[#0f0f1a] rounded-3xl shadow-2xl p-8 md:p-12 hover:shadow-2xl hover:shadow-[#7c3aed]/20 transition-all duration-300 group border border-[#374151]/30 hover:border-[#7c3aed]/50`}>                
                {/* Content Side */}
                <div className="flex-1 min-w-[260px]">
                  <div className="flex items-center gap-3 mb-2 min-w-0">
                    <span className="text-3xl md:text-4xl">{industry.icon}</span>
                    <span className={`text-2xl ${industry.id === 'financial' ? 'whitespace-nowrap md:text-[26px]' : 'md:text-3xl'} font-bold text-[#e0e7ff]`}>{industry.title}</span>
                    <span className={`ml-2 ${industry.id === 'financial' ? 'text-base truncate max-w-[200px] md:max-w-[260px]' : 'text-base'} text-[#14b8a6] font-semibold`}>{industry.stats}</span>
                  </div>
                  <p className="text-[#c7d2fe] mb-4">{industry.description}</p>
                  <ul className="mb-4 grid grid-cols-2 gap-2">
                    {industry.features.map((feature, idx) => (
                      <li key={idx} className="bg-gradient-to-r from-[#7c3aed]/20 to-[#a855f7]/20 text-[#a855f7] px-3 py-1 rounded-full text-sm font-medium shadow-sm hover:bg-[#7c3aed]/30 transition border border-[#7c3aed]/30">
                        <Tooltip text={feature.tooltip}>
                          <span>{feature.name}</span>
                        </Tooltip>
                      </li>
                    ))}
                  </ul>
                  <div className="flex gap-3 mt-4">
                    <Link href={`/${industry.id}`} className="bg-gradient-to-r from-[#7c3aed] to-[#a855f7] text-white px-5 py-2 rounded-lg font-bold shadow-lg shadow-[#7c3aed]/25 hover:from-[#6d28d9] hover:to-[#9333ea] transition-all hover:scale-105">Try Demo</Link>
                    <Link href={`/${industry.id}`} className="border-2 border-[#7c3aed] text-[#a855f7] px-5 py-2 rounded-lg font-bold bg-transparent hover:bg-[#7c3aed] hover:text-white transition-all hover:scale-105">Learn More</Link>
                  </div>
                </div>
                {/* Visual Side */}
                <div className="flex-1 flex flex-col items-center justify-center min-w-[200px]">
                  <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.7, delay: 0.2 + index * 0.1 }}
                    viewport={{ once: true }}
                    className="w-40 h-40 md:w-56 md:h-56 flex items-center justify-center bg-gradient-to-br from-[#7c3aed]/20 via-[#a855f7]/20 to-[#14b8a6]/20 rounded-full shadow-lg mb-4 text-6xl md:text-7xl border border-[#7c3aed]/30"
                  >
                    {industry.image}
                  </motion.div>
                  <div className="text-center">
                    <div className="font-bold text-[#e0e7ff] mb-1">AI Voice Agent</div>
                    <div className="text-[#c7d2fe] text-sm mb-2">Smart conversations tailored for {industry.title.toLowerCase()} industry</div>
                    <div className="w-full h-2 bg-[#374151] rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: '90%' }}
                        transition={{ duration: 1.2, delay: 0.3 + index * 0.1 }}
                        className="h-2 bg-gradient-to-r from-[#7c3aed] to-[#a855f7] rounded-full"
                      />
                    </div>
                    <div className="text-xs text-[#a1a1aa] mt-1">Training Progress: 90%</div>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
