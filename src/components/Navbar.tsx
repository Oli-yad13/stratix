"use client";

import { useState } from 'react';

interface NavbarProps {
  variant?: 'light' | 'dark';
}

export default function Navbar({ variant = 'light' }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  
  const isDark = variant === 'dark';
  const textColor = isDark ? 'text-white' : 'text-[#1a1a2e]';
  const bgColor = isDark ? 'bg-white' : 'bg-[#1a1a2e]';
  const underlineColor = isDark ? 'bg-white' : 'bg-[#1a1a2e]';

  return (
    <div className="w-full" style={{ paddingTop: '0.75rem' }}>
      <nav className="w-full relative">
        <div className="w-full md:px-8 lg:px-20" style={{ paddingLeft: '30px', paddingRight: '30px' }}>
          <div className="w-full pt-1 md:pt-6 lg:pt-8 pb-8 md:pb-10">
            <div className="flex justify-between items-center lg:grid lg:grid-cols-3">
              {/* Logo - Left */}
              <div className="justify-self-start z-50 relative">
                <a
                  href="/"
                  className={`text-3xl md:text-4xl lg:text-5xl font-black uppercase tracking-wide transition-colors duration-300 ${isOpen ? 'text-white' : textColor}`}
                  style={{ fontFamily: '"American Grotesk Compressed", Arial, sans-serif', fontWeight: 900 }}
                  onClick={() => setIsOpen(false)}
                >
                  STRATIX
                </a>
              </div>

              {/* Mobile Menu Button - Right */}
              <div className="lg:hidden z-50 relative">
                <button
                  onClick={() => setIsOpen(!isOpen)}
                  className="flex flex-col gap-[6px] p-2"
                  aria-label="Toggle menu"
                >
                  <span className={`block w-8 h-[3px] transition-all duration-300 ${isOpen ? 'bg-white rotate-45 translate-y-[9px]' : bgColor}`}></span>
                  <span className={`block w-8 h-[3px] transition-all duration-300 ${isOpen ? 'opacity-0' : bgColor}`}></span>
                  <span className={`block w-8 h-[3px] transition-all duration-300 ${isOpen ? 'bg-white -rotate-45 -translate-y-[9px]' : bgColor}`}></span>
                </button>
              </div>

              {/* Desktop Navigation Links - Center */}
              <div className="hidden lg:block justify-self-center">
                <div className="flex items-center gap-12">
                  <a
                    href="/"
                    className={`text-3xl ${textColor} transition-all duration-300 relative group inline-block py-2 px-1 pb-3`}
                    style={{ fontFamily: '"American Grotesk", Arial, sans-serif', fontWeight: 400, fontSize: '33px', lineHeight: '37px' }}
                  >
                    <span className="relative z-10">Home</span>
                    <span className={`absolute -bottom-0 left-0 right-0 h-[3px] ${underlineColor} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left`}></span>
                  </a>
                  <a
                    href="/about"
                    className={`text-3xl ${textColor} transition-all duration-300 relative group inline-block py-2 px-1 pb-3`}
                    style={{ fontFamily: '"American Grotesk", Arial, sans-serif', fontWeight: 400, fontSize: '33px', lineHeight: '37px' }}
                  >
                    <span className="relative z-10">About</span>
                    <span className={`absolute -bottom-0 left-0 right-0 h-[3px] ${underlineColor} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left`}></span>
                  </a>
                  <a
                    href="/what-we-do"
                    className={`text-3xl ${textColor} transition-all duration-300 relative group inline-block py-2 px-1 pb-3`}
                    style={{ fontFamily: '"American Grotesk", Arial, sans-serif', fontWeight: 400, fontSize: '33px', lineHeight: '37px' }}
                  >
                    <span className="relative z-10">What We Do</span>
                    <span className={`absolute -bottom-0 left-0 right-0 h-[3px] ${underlineColor} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left`}></span>
                  </a>
                </div>
              </div>

              {/* Desktop Email - Right */}
              <div className="hidden lg:block justify-self-end">
                <a
                  href="mailto:INFO@STRATIXSTUDIO.COM"
                  className={`text-2xl font-black ${textColor} uppercase tracking-wide hover:opacity-80 transition-opacity`}
                  style={{ fontFamily: '"American Grotesk Compressed", Arial, sans-serif', fontWeight: 900 }}
                >
                  INFO@STRATIXSTUDIO.COM
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Full Screen Menu Overlay */}
        <div
          className={`fixed inset-0 bg-[#1a1a2e] z-40 flex flex-col justify-center items-center transition-transform duration-500 ease-in-out ${isOpen ? 'translate-y-0' : '-translate-y-full'}`}
        >
          <div className="flex flex-col items-center gap-8">
            <a
              href="/"
              className="text-5xl md:text-6xl text-white font-black uppercase tracking-wide hover:text-gray-300 transition-colors"
              style={{ fontFamily: '"American Grotesk Compressed", Arial, sans-serif', fontWeight: 900 }}
              onClick={() => setIsOpen(false)}
            >
              HOME
            </a>
            <a
              href="/about"
              className="text-5xl md:text-6xl text-white font-black uppercase tracking-wide hover:text-gray-300 transition-colors"
              style={{ fontFamily: '"American Grotesk Compressed", Arial, sans-serif', fontWeight: 900 }}
              onClick={() => setIsOpen(false)}
            >
              ABOUT
            </a>
            <a
              href="/what-we-do"
              className="text-5xl md:text-6xl text-white font-black uppercase tracking-wide hover:text-gray-300 transition-colors"
              style={{ fontFamily: '"American Grotesk Compressed", Arial, sans-serif', fontWeight: 900 }}
              onClick={() => setIsOpen(false)}
            >
              WHAT WE DO
            </a>
          </div>

          <div className="absolute bottom-12 flex flex-col items-center gap-4">
            <a
              href="mailto:HELLO@STRATIXSTUDIO.COM"
              className="text-white text-lg font-bold uppercase tracking-wider hover:opacity-80"
              style={{ fontFamily: '"American Grotesk Compressed", Arial, sans-serif' }}
            >
              HELLO@STRATIXSTUDIO.COM
            </a>
            <div className="flex gap-6">
              <a href="#" className="text-white text-lg font-bold uppercase tracking-wider hover:opacity-80" style={{ fontFamily: '"American Grotesk Compressed", Arial, sans-serif' }}>INSTAGRAM</a>
              <a href="#" className="text-white text-lg font-bold uppercase tracking-wider hover:opacity-80" style={{ fontFamily: '"American Grotesk Compressed", Arial, sans-serif' }}>LINKEDIN</a>
            </div>
          </div>
        </div>
      </nav>
    </div>
  );
}
