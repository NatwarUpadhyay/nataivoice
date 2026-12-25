"use client";

import React, { useEffect, useRef } from 'react';

export default function Hero() {
  // Animate floating particles
  const particlesRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    // Simple floating animation for demo (can be replaced with a library for more complex effects)
    const particles = particlesRef.current
      ? Array.from(particlesRef.current.querySelectorAll<HTMLElement>('.particle'))
      : [];
    if (particles.length === 0) return;
    let frame = 0;
    let raf: number;
    function animate() {
      frame += 1;
      particles.forEach((el, i) => {
        const angle = (frame / 60 + i) * 0.7;
        const x = Math.sin(angle) * 10;
        const y = Math.cos(angle) * 8;
        el.style.transform = `translate(${x}px, ${y}px)`;
      });
      raf = requestAnimationFrame(animate);
    }
    animate();
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#1e40af] via-[#8b5cf6] to-[#06b6d4] animate-gradient-move">
      {/* Animated floating particles */}
      <div ref={particlesRef} className="absolute inset-0 pointer-events-none z-0">
        {[...Array(7)].map((_, i) => (
          <div
            key={i}
            className={`particle absolute rounded-full opacity-40 blur-2xl`}
            style={{
              width: `${60 + i * 15}px`,
              height: `${60 + i * 15}px`,
              left: `${10 + i * 12}%`,
              top: `${15 + i * 10}%`,
              background: `linear-gradient(135deg, #8b5cf6 60%, #06b6d4 100%)`,
              filter: `blur(${8 + i * 2}px)`
            }}
          />
        ))}
      </div>
      {/* Semi-transparent overlay for text readability */}
      <div className="absolute inset-0 bg-black/20 backdrop-blur-sm z-10" />
      {/* Content */}
      <div className="relative z-20 w-full max-w-3xl mx-auto px-4 text-center flex flex-col items-center animate-fade-in">
        {/* Badge/Label */}
        <div className="inline-block mb-6 px-4 py-1 rounded-full bg-gradient-to-r from-[#7c3aed] to-[#a855f7] text-white font-semibold text-sm shadow-lg animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
          🚀 Now Available: Voice AI 2.0
        </div>
        {/* Main Headline */}
        <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold mb-6 text-white animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
          Transform Customer Engagement with NatAIVoice AI Agents
        </h1>
        {/* Subheadline */}
        <p className="text-xl sm:text-2xl text-white/90 font-medium mb-8 max-w-2xl mx-auto animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
          Automate lead qualification, schedule meetings, and capture responses across industries. Experience the future of customer service with 98% accuracy and seamless integrations.
        </p>
        {/* Key Metrics Row */}
        <div className="flex flex-wrap justify-center gap-6 mb-10 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
          <div className="flex items-center gap-2 text-lg font-semibold text-white bg-white/20 px-4 py-2 rounded-full shadow backdrop-blur-sm">
            <span className="text-2xl">🎯</span> 98% Accuracy
          </div>
          <div className="flex items-center gap-2 text-lg font-semibold text-white bg-white/20 px-4 py-2 rounded-full shadow backdrop-blur-sm">
            <span className="text-2xl">🌐</span> 50+ Languages
          </div>
          <div className="flex items-center gap-2 text-lg font-semibold text-white bg-white/20 px-4 py-2 rounded-full shadow backdrop-blur-sm">
            <span className="text-2xl">⏰</span> 24/7 Availability
          </div>
        </div>
        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8 animate-fade-in-up" style={{ animationDelay: '0.5s' }}>
          <a href="/signup" className="bg-gradient-to-r from-[#7c3aed] to-[#a855f7] text-white px-8 py-4 rounded-lg text-xl font-bold shadow-lg transition-transform duration-200 hover:scale-105 hover:shadow-2xl hover:from-[#6d28d9] hover:to-[#9333ea] focus:outline-none">
            Start Free 3-Day Trial
          </a>
          <button className="flex items-center justify-center border-2 border-white text-white bg-white/10 backdrop-blur-sm px-8 py-4 rounded-lg text-xl font-bold shadow-lg transition-transform duration-200 hover:scale-105 hover:bg-white/20 focus:outline-none">
            <svg className="w-6 h-6 mr-2" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M14.752 11.168l-5.197-3.027A1 1 0 008 9.027v5.946a1 1 0 001.555.832l5.197-3.027a1 1 0 000-1.664z" /></svg>
            Watch Live Demo
          </button>
        </div>
        {/* Social Proof */}
        <div className="text-white/80 text-lg font-medium animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
          <span className="font-bold text-white">Trusted by 500+ companies</span>
        </div>
        {/* Optional Scroll Indicator */}
        <div className="mt-12 animate-bounce-slow">
          <svg className="mx-auto w-8 h-8 text-white" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" /></svg>
        </div>
      </div>
      {/* Animations */}
      <style jsx global>{`
        @keyframes gradient-move {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        .animate-gradient-move {
          background-size: 200% 200%;
          animation: gradient-move 8s ease-in-out infinite;
        }
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .animate-fade-in {
          animation: fade-in 0.8s cubic-bezier(0.4,0,0.2,1) both;
        }
        @keyframes fade-in-up {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in-up {
          animation: fade-in-up 0.8s cubic-bezier(0.4,0,0.2,1) both;
        }
        .animate-fade-in-up[style*="animation-delay: 0.1s"] { animation-delay: 0.1s; }
        .animate-fade-in-up[style*="animation-delay: 0.2s"] { animation-delay: 0.2s; }
        .animate-fade-in-up[style*="animation-delay: 0.3s"] { animation-delay: 0.3s; }
        .animate-fade-in-up[style*="animation-delay: 0.4s"] { animation-delay: 0.4s; }
        .animate-fade-in-up[style*="animation-delay: 0.5s"] { animation-delay: 0.5s; }
        .animate-fade-in-up[style*="animation-delay: 0.6s"] { animation-delay: 0.6s; }
        @keyframes bounce-slow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(12px); }
        }
        .animate-bounce-slow {
          animation: bounce-slow 2.2s infinite;
        }
      `}</style>
    </section>
  );
}
