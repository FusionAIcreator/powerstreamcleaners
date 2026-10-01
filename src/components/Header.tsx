import React, { useEffect, useState } from 'react';
import { Menu, X, Droplets, Phone, ArrowRight } from 'lucide-react';

interface HeaderProps {
  currentSection: string;
  onNavigate: (section: string) => void;
}

const PHONE_DISPLAY = '(555) 123-WASH';
const PHONE_HREF = 'tel:+15551239274';

export const Header: React.FC<HeaderProps> = ({ currentSection, onNavigate }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'services', label: 'Services' },
    { id: 'gallery', label: 'Our Work' },
    { id: 'contact', label: 'Contact' },
  ];

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 8);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavigate = (section: string) => {
    onNavigate(section);
    setIsMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 border-b transition-all duration-300 ${
        isScrolled || isMenuOpen
          ? 'bg-slate-950/95 backdrop-blur-md border-slate-800 shadow-lg shadow-black/20'
          : 'bg-slate-900/80 backdrop-blur-sm border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <button
            type="button"
            className="flex items-center gap-3 group focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded-lg"
            onClick={() => handleNavigate('home')}
            aria-label="PowerStream Cleaners home"
          >
            <span className="flex items-center justify-center w-10 h-10 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-600 shadow-md shadow-cyan-500/20 group-hover:shadow-cyan-500/40 transition-shadow duration-300">
              <Droplets className="w-5 h-5 text-white" />
            </span>
            <span className="flex flex-col items-start leading-none">
              <span className="text-lg font-bold tracking-tight text-white">PowerStream</span>
              <span className="mt-1 text-[10px] font-semibold uppercase tracking-[0.3em] text-cyan-400">
                Cleaners
              </span>
            </span>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1" aria-label="Main navigation">
            {navItems.map((item) => {
              const isActive = currentSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavigate(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative px-4 py-2 text-sm font-medium rounded-md transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                    isActive ? 'text-white' : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {item.label}
                  <span
                    className={`absolute left-4 right-4 -bottom-0.5 h-0.5 rounded-full bg-cyan-400 transition-transform duration-300 origin-left ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </button>
              );
            })}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center gap-5">
            <a
              href={PHONE_HREF}
              className="hidden lg:flex items-center gap-2 text-sm font-medium text-slate-300 hover:text-white transition-colors duration-200"
            >
              <Phone className="w-4 h-4 text-cyan-400" />
              {PHONE_DISPLAY}
            </a>
            <button
              type="button"
              onClick={() => handleNavigate('submit-project')}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white rounded-lg bg-gradient-to-r from-cyan-500 to-blue-600 shadow-md shadow-cyan-500/20 hover:shadow-cyan-500/40 hover:brightness-110 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900"
            >
              Free Quote
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Mobile menu button */}
          <button
            type="button"
            className="md:hidden p-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div id="mobile-menu" className="md:hidden border-t border-slate-800 bg-slate-950/95">
          <nav className="px-4 py-3 flex flex-col" aria-label="Mobile navigation">
            {navItems.map((item) => {
              const isActive = currentSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavigate(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`text-left px-3 py-3 rounded-lg text-base font-medium transition-colors duration-200 ${
                    isActive
                      ? 'bg-slate-800 text-white border-l-2 border-cyan-400'
                      : 'text-slate-300 hover:bg-slate-800/60 hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>
          <div className="px-4 pb-5 pt-2 grid grid-cols-2 gap-3 border-t border-slate-800">
            <a
              href={PHONE_HREF}
              className="mt-3 flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-white rounded-lg border border-slate-700 hover:border-cyan-400 transition-colors duration-200"
            >
              <Phone className="w-4 h-4 text-cyan-400" />
              Call Us
            </a>
            <button
              type="button"
              onClick={() => handleNavigate('submit-project')}
              className="mt-3 flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-white rounded-lg bg-gradient-to-r from-cyan-500 to-blue-600"
            >
              Free Quote
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
