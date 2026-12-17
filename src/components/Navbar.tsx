import React, { useState } from 'react';
import { Page } from '../types';
import { Menu, X, ArrowUpRight, Sun, Moon } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

interface NavbarProps {
  currentPage: Page;
  onNavigate: (page: Page) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentPage, onNavigate }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  const navItems: { label: string; page: Page }[] = [
    { label: 'Home', page: 'home' },
    { label: 'Projects', page: 'projects' },
    { label: 'Research & Writing', page: 'research' },
    { label: 'Journal', page: 'journal' },
    { label: 'About', page: 'about' },
    { label: 'Contact', page: 'contact' },
  ];

  const handleNavClick = (page: Page) => {
    onNavigate(page);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 bg-[#F5F3EA]/95 dark:bg-[#17211B]/95 backdrop-blur-md border-b border-[#252923]/10 dark:border-[#F5F3EA]/10 transition-colors duration-200">
      {/* 3-Zone Top Bar Contract */}
      <div className="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between gap-6 md:gap-8">
        {/* Zone 1: Brand Logo Asset (Switches between light and dark SVG) */}
        <button
          onClick={() => handleNavClick('home')}
          className="flex items-center gap-2 group transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#263B30] dark:focus-visible:ring-[#C2D77A] rounded-sm py-1"
          aria-label="Ilori Toluwa – Home"
        >
          {theme === 'dark' ? (
            <img
              src="/assets/aistudio/Logo_light_c23cd0d0.svg"
              alt="Ilori Toluwa"
              className="h-7 sm:h-8 w-auto object-contain"
            />
          ) : (
            <img
              src="/assets/aistudio/Logo_Asset_1_7c0516cf.svg"
              alt="Ilori Toluwa"
              className="h-7 sm:h-8 w-auto object-contain"
            />
          )}
        </button>

        {/* Zone 2: Single-line Text Navigation Links */}
        <nav
          className="hidden md:flex items-center gap-8 text-sm font-medium text-[#252923]/80 dark:text-[#F5F3EA]/80"
          aria-label="Primary Navigation"
        >
          {navItems.map((item) => {
            const isActive =
              currentPage === item.page ||
              (item.page === 'projects' && currentPage === 'project-detail') ||
              (item.page === 'journal' &&
                ['journal', 'journal-video', 'journal-series', 'journal-episode', 'journal-note'].includes(currentPage));

            return (
              <button
                key={item.page}
                onClick={() => handleNavClick(item.page)}
                className={`relative py-1.5 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#263B30] dark:focus-visible:ring-[#C2D77A] rounded-sm ${
                  isActive
                    ? 'text-[#263B30] dark:text-[#C2D77A] font-semibold'
                    : 'hover:text-[#263B30] dark:hover:text-[#F5F3EA]'
                }`}
              >
                <span>{item.label}</span>
                {isActive && (
                  <span
                    className="absolute bottom-0 left-0 right-0 h-[2.5px] bg-[#C2D77A] rounded-full"
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Primary Action & Theme Toggle */}
        <div className="hidden md:flex items-center gap-3 shrink-0">
          {/* Light / Dark Mode Toggle */}
          <button
            onClick={toggleTheme}
            className="p-2 rounded-sm text-[#252923]/80 dark:text-[#F5F3EA]/80 hover:text-[#263B30] dark:hover:text-[#C2D77A] bg-[#ECE9DD]/70 dark:bg-[#202C24] hover:bg-[#E2DDD0] dark:hover:bg-[#2A3A30] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#263B30] dark:focus-visible:ring-[#C2D77A]"
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {theme === 'dark' ? (
              <Sun className="w-4 h-4 text-[#C2D77A]" aria-hidden="true" />
            ) : (
              <Moon className="w-4 h-4 text-[#263B30]" aria-hidden="true" />
            )}
          </button>

          {/* Primary CTA */}
          <button
            onClick={() => handleNavClick('contact')}
            className="px-4 py-2 text-xs font-semibold tracking-wide uppercase text-[#F5F3EA] bg-[#263B30] hover:bg-[#192720] dark:bg-[#C2D77A] dark:text-[#17211B] dark:hover:bg-[#d0e38b] transition-colors rounded-sm whitespace-nowrap shrink-0 flex items-center gap-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#263B30] dark:focus-visible:ring-[#C2D77A] focus-visible:ring-offset-2 border border-[#263B30] dark:border-[#C2D77A]"
          >
            <span>Get in touch</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-[#C2D77A] dark:text-[#17211B]" aria-hidden="true" />
          </button>
        </div>

        {/* Mobile menu trigger + theme toggle */}
        <div className="flex md:hidden items-center gap-2">
          <button
            onClick={toggleTheme}
            className="p-2 rounded-sm text-[#252923] dark:text-[#F5F3EA] bg-[#ECE9DD] dark:bg-[#202C24] focus-visible:outline-none"
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {theme === 'dark' ? (
              <Sun className="w-4 h-4 text-[#C2D77A]" aria-hidden="true" />
            ) : (
              <Moon className="w-4 h-4 text-[#263B30]" aria-hidden="true" />
            )}
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-[#252923] dark:text-[#F5F3EA] hover:text-[#263B30] dark:hover:text-[#C2D77A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#263B30] dark:focus-visible:ring-[#C2D77A] rounded-sm"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-[#252923]/10 dark:border-[#F5F3EA]/10 bg-[#F5F3EA] dark:bg-[#17211B] px-6 py-6 space-y-4">
          <nav className="flex flex-col space-y-3" aria-label="Mobile Navigation">
            {navItems.map((item) => {
              const isActive =
                currentPage === item.page ||
                (item.page === 'projects' && currentPage === 'project-detail') ||
                (item.page === 'journal' &&
                  ['journal', 'journal-video', 'journal-series', 'journal-episode', 'journal-note'].includes(currentPage));

              return (
                <button
                  key={item.page}
                  onClick={() => handleNavClick(item.page)}
                  className={`text-left text-base font-medium py-2 transition-colors flex items-center justify-between ${
                    isActive
                      ? 'text-[#263B30] dark:text-[#C2D77A] font-bold border-l-2 border-[#C2D77A] pl-3'
                      : 'text-[#252923]/80 dark:text-[#F5F3EA]/80 hover:text-[#263B30] dark:hover:text-[#F5F3EA] pl-3'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span className="w-2 h-2 rounded-full bg-[#C2D77A]" aria-hidden="true" />
                  )}
                </button>
              );
            })}
          </nav>
          <div className="pt-3 border-t border-[#252923]/10 dark:border-[#F5F3EA]/10 flex flex-col gap-2">
            <button
              onClick={() => handleNavClick('contact')}
              className="w-full py-3 text-center text-xs font-semibold tracking-wide uppercase text-[#F5F3EA] bg-[#263B30] dark:bg-[#C2D77A] dark:text-[#17211B] hover:bg-[#192720] dark:hover:bg-[#d0e38b] transition-colors rounded-sm flex items-center justify-center gap-1.5"
            >
              <span>Get in touch</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#C2D77A] dark:text-[#17211B]" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
