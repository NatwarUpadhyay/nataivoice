"use client";

import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useSession, signOut } from 'next-auth/react';

const industries = [
  { name: 'Healthcare', href: '/healthcare', icon: '🏥' },
  { name: 'Real Estate', href: '/real-estate', icon: '🏠' },
  { name: 'E-commerce', href: '/ecommerce', icon: '🛒' },
  { name: 'Financial Services', href: '/financial', icon: '💰' },
  { name: 'Education', href: '/education', icon: '🎓' },
  { name: 'SaaS & Tech', href: '/saas', icon: '💻' },
];

export default function Header() {
  const { data: session, status } = useSession();
  const isAuthenticated = status === 'authenticated';
  const isAdmin = Boolean((session?.user as any)?.role === 'admin');
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const dropdownTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const pathname = usePathname();

  const handleDropdownEnter = () => {
    if (dropdownTimeoutRef.current) {
      clearTimeout(dropdownTimeoutRef.current);
    }
    setDropdownOpen(true);
  };

  const handleDropdownLeave = () => {
    dropdownTimeoutRef.current = setTimeout(() => {
      setDropdownOpen(false);
    }, 150); // Small delay to prevent flicker
  };

  // Close dropdown on outside click
  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    }
    if (dropdownOpen) {
      document.addEventListener('mousedown', handleClick);
    } else {
      document.removeEventListener('mousedown', handleClick);
    }
    return () => document.removeEventListener('mousedown', handleClick);
  }, [dropdownOpen]);

  // Keyboard navigation for dropdown
  useEffect(() => {
    function handleKey(e: KeyboardEvent) {
      if (dropdownOpen && (e.key === 'Escape' || e.key === 'Tab')) {
        setDropdownOpen(false);
      }
    }
    if (dropdownOpen) {
      document.addEventListener('keydown', handleKey);
    } else {
      document.removeEventListener('keydown', handleKey);
    }
    return () => document.removeEventListener('keydown', handleKey);
  }, [dropdownOpen]);

  // Helper for active link
  const isActive = (href: string) => pathname === href;

  return (
    <header className="bg-[#0f0f1a]/90 backdrop-blur-lg shadow-lg shadow-black/20 sticky top-0 z-50 border-b border-[#374151]/30">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          {/* Logo */}
          <div className="flex items-center">
            <Link href="/" className="flex-shrink-0 flex items-center gap-3">
              <img src="/images/nataivoice-logo.png" alt="NatAIVoice Logo" className="h-10 w-auto rounded-lg shadow-sm ring-1 ring-white/10 bg-white/5 p-1" />
              <div>
                <span className="text-xl font-bold bg-gradient-to-r from-[#7c3aed] to-[#a855f7] bg-clip-text text-transparent"> NatAIVoice </span>
                <p className="text-xs text-[#c7d2fe] -mt-1">Natural AI Voice</p>
              </div>
            </Link>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/" className={`px-2 py-1 rounded transition font-medium ${isActive('/') ? 'text-[#a855f7] bg-[#7c3aed]/20' : 'text-[#e0e7ff] hover:text-[#a855f7]'}`}>Home</Link>
            <div className="relative" ref={dropdownRef} onMouseEnter={handleDropdownEnter} onMouseLeave={handleDropdownLeave}>
              <button
                className={`flex items-center px-2 py-1 rounded font-medium transition focus:outline-none ${pathname.startsWith('/healthcare') || pathname.startsWith('/real-estate') || pathname.startsWith('/ecommerce') || pathname.startsWith('/financial') || pathname.startsWith('/education') || pathname.startsWith('/saas') ? 'text-[#a855f7] bg-[#7c3aed]/20' : 'text-[#e0e7ff] hover:text-[#a855f7]'}`}
                onClick={() => setDropdownOpen((v) => !v)}
                aria-haspopup="true"
                aria-expanded={dropdownOpen}
              >
                Industries
                <svg className={`ml-1 w-4 h-4 transition-transform ${dropdownOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" /></svg>
              </button>
              {/* Dropdown */}
              {dropdownOpen && (
                <div className="absolute left-0 mt-2 w-56 rounded-xl shadow-2xl bg-[#1a1033] ring-1 ring-[#7c3aed]/20 transition-all duration-200 z-50 origin-top opacity-100 scale-y-100 pointer-events-auto border border-[#374151]/30">
                  <ul className="py-2">
                    {industries.map((item) => (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          className={`flex items-center px-4 py-2 gap-2 text-[#e0e7ff] rounded-lg transition-colors duration-200 hover:bg-[#7c3aed]/20 hover:text-[#a855f7] font-medium ${isActive(item.href) ? 'bg-[#7c3aed]/20 text-[#a855f7]' : ''}`}
                          onClick={() => setDropdownOpen(false)}
                        >
                          <span className="text-xl">{item.icon}</span> {item.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
            <Link href="/features" className={`px-2 py-1 rounded transition font-medium ${isActive('/features') ? 'text-[#a855f7] bg-[#7c3aed]/20' : 'text-[#e0e7ff] hover:text-[#a855f7]'}`}>Features</Link>
            <Link href="/pricing" className={`px-2 py-1 rounded transition font-medium ${isActive('/pricing') ? 'text-[#a855f7] bg-[#7c3aed]/20' : 'text-[#e0e7ff] hover:text-[#a855f7]'}`}>Pricing</Link>
            <Link href="/about" className={`px-2 py-1 rounded transition font-medium ${isActive('/about') ? 'text-[#a855f7] bg-[#7c3aed]/20' : 'text-[#e0e7ff] hover:text-[#a855f7]'}`}>About</Link>
            <Link href="/contact" className={`px-2 py-1 rounded transition font-medium ${isActive('/contact') ? 'text-[#a855f7] bg-[#7c3aed]/20' : 'text-[#e0e7ff] hover:text-[#a855f7]'}`}>Contact</Link>
          </div>

          {/* Right Side */}
          <div className="hidden md:flex items-center space-x-4">
            {!isAuthenticated ? (
              <>
                <Link href="/login" className={`px-2 py-1 rounded transition font-medium ${isActive('/login') ? 'text-[#a855f7] bg-[#7c3aed]/20' : 'text-[#e0e7ff] hover:text-[#a855f7]'}`}>Login</Link>
                <Link href="/signup" className="bg-gradient-to-r from-[#7c3aed] to-[#a855f7] text-white px-4 py-2 rounded-md shadow-lg shadow-[#7c3aed]/25 font-semibold hover:from-[#6d28d9] hover:to-[#9333ea] transition-all hover:scale-105">Sign Up</Link>
              </>
            ) : (
              <>
                {isAdmin ? (
                  <Link href="/admin" className={`px-2 py-1 rounded transition font-medium ${isActive('/admin') ? 'text-[#a855f7] bg-[#7c3aed]/20' : 'text-[#e0e7ff] hover:text-[#a855f7]'}`}>Admin</Link>
                ) : (
                  <Link href="/dashboard" className={`px-2 py-1 rounded transition font-medium ${isActive('/dashboard') ? 'text-[#a855f7] bg-[#7c3aed]/20' : 'text-[#e0e7ff] hover:text-[#a855f7]'}`}>Dashboard</Link>
                )}
                <button onClick={() => signOut({ callbackUrl: '/' })} className="px-3 py-1.5 rounded-md border border-[#374151] text-[#e0e7ff] hover:text-white hover:bg-[#374151] transition">Sign out</button>
              </>
            )}
          </div>

          {/* Mobile Hamburger */}
          <div className="md:hidden flex items-center">
            <button
              className="inline-flex items-center justify-center p-2 rounded-md text-[#e0e7ff] hover:text-[#a855f7] focus:outline-none"
              aria-label="Open menu"
              onClick={() => setMobileOpen((v) => !v)}
            >
              <svg className="h-6 w-6" stroke="currentColor" fill="none" viewBox="0 0 24 24">
                {mobileOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div className="md:hidden absolute left-0 right-0 bg-[#1a1033]/95 backdrop-blur-lg shadow-2xl rounded-b-xl z-40 animate-fade-in-down border border-[#374151]/30">
            <div className="flex flex-col py-4 px-6 space-y-2">
              <Link href="/" className={`py-2 px-2 rounded font-medium ${isActive('/') ? 'text-[#a855f7] bg-[#7c3aed]/20' : 'text-[#e0e7ff] hover:text-[#a855f7]'}`} onClick={() => setMobileOpen(false)}>Home</Link>
              <div className="relative">
                <button
                  className="flex items-center w-full py-2 px-2 rounded font-medium text-[#e0e7ff] hover:text-[#a855f7] focus:outline-none"
                  onClick={() => setDropdownOpen((v) => !v)}
                  aria-haspopup="true"
                  aria-expanded={dropdownOpen}
                >
                  Industries
                  <svg className={`ml-1 w-4 h-4 transition-transform ${dropdownOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" /></svg>
                </button>
                {dropdownOpen && (
                  <div className="mt-2 w-full rounded-xl shadow-2xl bg-[#0f0f1a] ring-1 ring-[#7c3aed]/20 transition-all duration-200 z-50 origin-top animate-fade-in-down border border-[#374151]/30">
                    <ul className="py-2">
                      {industries.map((item) => (
                        <li key={item.href}>
                          <Link
                            href={item.href}
                            className={`flex items-center px-4 py-2 gap-2 text-[#e0e7ff] rounded-lg transition-colors duration-200 hover:bg-[#7c3aed]/20 hover:text-[#a855f7] font-medium ${isActive(item.href) ? 'bg-[#7c3aed]/20 text-[#a855f7]' : ''}`}
                            onClick={() => { setDropdownOpen(false); setMobileOpen(false); }}
                          >
                            <span className="text-xl">{item.icon}</span> {item.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
              <Link href="/features" className={`py-2 px-2 rounded font-medium ${isActive('/features') ? 'text-[#a855f7] bg-[#7c3aed]/20' : 'text-[#e0e7ff] hover:text-[#a855f7]'}`} onClick={() => setMobileOpen(false)}>Features</Link>
              <Link href="/pricing" className={`py-2 px-2 rounded font-medium ${isActive('/pricing') ? 'text-[#a855f7] bg-[#7c3aed]/20' : 'text-[#e0e7ff] hover:text-[#a855f7]'}`} onClick={() => setMobileOpen(false)}>Pricing</Link>
              <Link href="/about" className={`py-2 px-2 rounded font-medium ${isActive('/about') ? 'text-[#a855f7] bg-[#7c3aed]/20' : 'text-[#e0e7ff] hover:text-[#a855f7]'}`} onClick={() => setMobileOpen(false)}>About</Link>
              <Link href="/contact" className={`py-2 px-2 rounded font-medium ${isActive('/contact') ? 'text-[#a855f7] bg-[#7c3aed]/20' : 'text-[#e0e7ff] hover:text-[#a855f7]'}`} onClick={() => setMobileOpen(false)}>Contact</Link>
              {!isAuthenticated ? (
                <>
                  <Link href="/login" className={`py-2 px-2 rounded font-medium ${isActive('/login') ? 'text-[#a855f7] bg-[#7c3aed]/20' : 'text-[#e0e7ff] hover:text-[#a855f7]'}`} onClick={() => setMobileOpen(false)}>Login</Link>
                  <Link href="/signup" className="bg-gradient-to-r from-[#7c3aed] to-[#a855f7] text-white px-4 py-2 rounded-md shadow-lg shadow-[#7c3aed]/25 font-semibold hover:from-[#6d28d9] hover:to-[#9333ea] transition-all hover:scale-105" onClick={() => setMobileOpen(false)}>Sign Up</Link>
                </>
              ) : (
                <>
                  {isAdmin ? (
                    <Link href="/admin" className={`py-2 px-2 rounded font-medium ${isActive('/admin') ? 'text-[#a855f7] bg-[#7c3aed]/20' : 'text-[#e0e7ff] hover:text-[#a855f7]'}`} onClick={() => setMobileOpen(false)}>Admin</Link>
                  ) : (
                    <Link href="/dashboard" className={`py-2 px-2 rounded font-medium ${isActive('/dashboard') ? 'text-[#a855f7] bg-[#7c3aed]/20' : 'text-[#e0e7ff] hover:text-[#a855f7]'}`} onClick={() => setMobileOpen(false)}>Dashboard</Link>
                  )}
                  <button onClick={() => { signOut({ callbackUrl: '/' }); setMobileOpen(false); }} className="mt-1 w-full text-left py-2 px-2 rounded font-medium text-[#e0e7ff] hover:text-[#a855f7]">Sign out</button>
                </>
              )}
            </div>
          </div>
        )}
      </nav>
      <style jsx global>{`
        @keyframes fade-in-down {
          0% { opacity: 0; transform: translateY(-10px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in-down {
          animation: fade-in-down 0.25s cubic-bezier(0.4,0,0.2,1);
        }
      `}</style>
    </header>
  );
}
