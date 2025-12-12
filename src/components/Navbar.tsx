"use client";

import { useState, useEffect } from 'react';

interface NavbarProps {
  variant?: 'light' | 'dark';
  backgroundColor?: string;
}

export default function Navbar({ variant = 'light', backgroundColor }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  const isDark = variant === 'dark';
  const textColor = isDark ? 'text-white' : 'text-[#1a1a2e]';
  const bgColor = isDark ? 'bg-white' : 'bg-[#1a1a2e]';
  const underlineColor = isDark ? 'bg-white' : 'bg-[#1a1a2e]';
  const navbarBg = backgroundColor || (isDark ? '#0E1623' : '#FAFAFA');

  // Handle scroll
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (isOpen) return;

      if (currentScrollY < lastScrollY) {
        setIsVisible(true);
      } else if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setIsVisible(false);
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY, isOpen]);

  // Keep navbar visible when menu is open
  useEffect(() => {
    if (isOpen) setIsVisible(true);
  }, [isOpen]);

  // Lock body scroll when menu is open
  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  // ESC key to close
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isOpen]);

  const menuLinks = [
    { href: '/', label: 'Home' },
    { href: '/about', label: 'About' },
    { href: '/what-we-do', label: 'Works' },
    { href: '/services', label: 'Services' },
    { href: '/blog', label: 'Blog' },
  ];

  const handleCloseMenu = () => {
    setIsOpen(false);
  };

  const handleToggleMenu = () => {
    setIsOpen(prev => !prev);
  };

  return (
    <>
      {/* Mobile Menu Overlay - Rendered at root level */}
      {isOpen && (
        <div
          className="lg:hidden fixed inset-0"
          style={{ zIndex: 99999, backgroundColor: '#1a1a1a' }}
        >
          {/* Header with Logo and Hamburger */}
          <div className="flex justify-between items-center px-6 pt-4">
            {/* Logo */}
            <a
              href="/"
              className="text-2xl font-black uppercase tracking-wide"
              style={{ fontFamily: '"American Grotesk Compressed", Arial, sans-serif', fontWeight: 900, color: '#ffffff' }}
              onClick={handleCloseMenu}
            >
              STRATIX
            </a>

            {/* Hamburger (to close) */}
            <button
              onClick={handleCloseMenu}
              className="flex flex-col gap-[5px] p-2"
              aria-label="Close menu"
            >
              <span className="block w-8 h-[2px] bg-white" />
              <span className="block w-8 h-[2px] bg-white" />
              <span className="block w-8 h-[2px] bg-white" />
            </button>
          </div>

          {/* Menu Content - Centered */}
          <div className="h-full flex flex-col justify-center items-center" style={{ marginTop: '-60px' }}>
            <nav className="flex flex-col items-center gap-6">
              {menuLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-4xl md:text-5xl uppercase tracking-tight hover:opacity-70 transition-opacity"
                  style={{ fontFamily: '"American Grotesk Compressed", Arial, sans-serif', fontWeight: 900, color: '#ffffff' }}
                  onClick={handleCloseMenu}
                >
                  {link.label}
                </a>
              ))}
            </nav>

            {/* Email below menu */}
            <a
              href="mailto:INFO@STRATIXSTUDIO.COM"
              className="mt-24 text-lg uppercase tracking-wider hover:opacity-70 transition-opacity"
              style={{ fontFamily: '"American Grotesk Compressed", Arial, sans-serif', fontWeight: 700, color: '#ffffff' }}
            >
              INFO@STRATIXSTUDIO.COM
            </a>
          </div>
        </div>
      )}

      {/* Navbar Header */}
      <div
        className={`fixed top-0 left-0 right-0 z-[100] transition-transform duration-300 ${isVisible ? 'translate-y-0' : '-translate-y-full'}`}
        style={{
          paddingTop: '0.75rem',
          backgroundColor: navbarBg,
          boxShadow: '0 2px 4px rgba(0,0,0,0.02)',
        }}
      >
        <nav className="w-full">
          <div className="w-full md:px-8 lg:px-20" style={{ paddingLeft: '30px', paddingRight: '30px' }}>
            <div className="w-full pt-1 md:pt-6 lg:pt-8 pb-8 md:pb-10">
              <div className="flex justify-between items-center lg:grid lg:grid-cols-3">
                {/* Logo */}
                <div className="justify-self-start">
                  <a
                    href="/"
                    className={`text-3xl md:text-4xl lg:text-5xl font-black uppercase tracking-wide transition-colors duration-300 ${textColor}`}
                    style={{ fontFamily: '"American Grotesk Compressed", Arial, sans-serif', fontWeight: 900 }}
                  >
                    STRATIX
                  </a>
                </div>

                {/* Mobile Menu Button */}
                <div className="lg:hidden">
                  <button
                    onClick={handleToggleMenu}
                    className="flex flex-col gap-[6px] p-2"
                    aria-label="Open menu"
                  >
                    <span className={`block w-8 h-[3px] ${bgColor}`} />
                    <span className={`block w-8 h-[3px] ${bgColor}`} />
                    <span className={`block w-8 h-[3px] ${bgColor}`} />
                  </button>
                </div>

                {/* Desktop Navigation Links */}
                <div className="hidden lg:block justify-self-center">
                  <div className="flex items-center gap-8 xl:gap-12">
                    {menuLinks.map((link) => (
                      <a
                        key={link.href}
                        href={link.href}
                        className={`text-xl ${textColor} transition-all duration-300 relative group inline-block py-2 px-1 pb-3 ${link.label === 'Works' ? 'whitespace-nowrap' : ''}`}
                        style={{ fontFamily: '"American Grotesk", Arial, sans-serif', fontWeight: 400, fontSize: 'clamp(16px, 1.5vw, 24px)', lineHeight: '1.2' }}
                      >
                        <span className="relative z-10">{link.label}</span>
                        <span className={`absolute -bottom-0 left-0 right-0 h-[3px] ${underlineColor} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left`}></span>
                      </a>
                    ))}
                  </div>
                </div>

                {/* Desktop Email */}
                <div className="hidden lg:block justify-self-end">
                  <a
                    href="mailto:INFO@STRATIXSTUDIO.COM"
                    className={`text-lg font-black ${textColor} uppercase tracking-wide hover:opacity-80 transition-opacity`}
                    style={{ fontFamily: '"American Grotesk Compressed", Arial, sans-serif', fontWeight: 900, fontSize: 'clamp(14px, 1.3vw, 20px)' }}
                  >
                    INFO@STRATIXSTUDIO.COM
                  </a>
                </div>
              </div>
            </div>
          </div>
        </nav>
      </div>
    </>
  );
}
