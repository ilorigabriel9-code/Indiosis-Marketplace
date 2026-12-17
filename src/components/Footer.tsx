import React, { useState, useEffect } from 'react';
import { Page } from '../types';
import { ArrowUpRight, Mail } from 'lucide-react';
import { AmbientGlobeBadge } from './AmbientGlobeBadge';
import { Newsletter } from './Newsletter';

interface FooterProps {
  onNavigate: (page: Page) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const [lagosTime, setLagosTime] = useState('');

  useEffect(() => {
    const updateTime = () => {
      try {
        const timeStr = new Intl.DateTimeFormat('en-GB', {
          timeZone: 'Africa/Lagos',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false,
        }).format(new Date());
        setLagosTime(timeStr);
      } catch {
        setLagosTime('WAT (UTC+1)');
      }
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleNav = (page: Page) => {
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#263B30] text-[#F5F3EA] pt-20 pb-14 border-t border-[#252923]/20">
      <div className="max-w-6xl mx-auto px-6">
        {/* Newsletter Section */}
        <div className="mb-14">
          <Newsletter />
        </div>

        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-[#F5F3EA]/15">
          {/* Brand & Thesis Column */}
          <div className="md:col-span-5 space-y-5">
            <button
              onClick={() => handleNav('home')}
              className="block text-left transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C2D77A] rounded-sm"
              aria-label="Ilori Toluwa Home"
            >
              <img
                src="/assets/aistudio/Logo_light_c23cd0d0.svg"
                alt="Ilori Toluwa"
                className="h-8 w-auto object-contain"
              />
            </button>
            <p className="text-sm text-[#F5F3EA]/85 leading-relaxed max-w-sm">
              Sustainability researcher, systems thinker, and emerging industrial innovation practitioner exploring how industrial development can align with living systems.
            </p>
            <div className="pt-2 flex items-center gap-3">
              <AmbientGlobeBadge size={46} />
              <div className="text-xs text-[#F5F3EA]/80 space-y-0.5">
                <div className="flex items-center gap-1.5 font-medium">
                  <span className="text-[#C2D77A]">Lagos, Nigeria</span>
                  <span aria-hidden="true" className="text-[#C77B5B]">·</span>
                  <span className="font-mono tabular-nums">{lagosTime} WAT</span>
                </div>
                <div className="text-[11px] font-mono text-[#F5F3EA]/55">
                  6.5244° N, 3.3792° E · Gulf of Guinea
                </div>
              </div>
            </div>
          </div>

          {/* Navigation Links Column */}
          <div className="md:col-span-3 space-y-3">
            <span className="text-xs font-semibold tracking-wider uppercase text-[#C2D77A] block">
              Navigation
            </span>
            <ul className="space-y-2.5 text-sm text-[#F5F3EA]/80">
              <li>
                <button
                  onClick={() => handleNav('home')}
                  className="hover:text-[#C2D77A] transition-colors"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('projects')}
                  className="hover:text-[#C2D77A] transition-colors"
                >
                  Projects & Frameworks
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('research')}
                  className="hover:text-[#C2D77A] transition-colors"
                >
                  Research & Writing
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('journal')}
                  className="hover:text-[#C2D77A] transition-colors"
                >
                  Journal & Films
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('about')}
                  className="hover:text-[#C2D77A] transition-colors"
                >
                  About & Background
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('contact')}
                  className="hover:text-[#C2D77A] transition-colors"
                >
                  Contact & Enquiries
                </button>
              </li>
            </ul>
          </div>

          {/* Contact & External Links */}
          <div className="md:col-span-4 space-y-4">
            <span className="text-xs font-semibold tracking-wider uppercase text-[#C2D77A] block">
              Connect & Dialogue
            </span>
            <div className="space-y-2.5 text-sm">
              <a
                href="mailto:iloritolulope02@gmail.com"
                className="flex items-center gap-2 text-[#F5F3EA] hover:text-[#C2D77A] transition-colors"
              >
                <Mail className="w-4 h-4 text-[#C2D77A]" aria-hidden="true" />
                <span>iloritolulope02@gmail.com</span>
              </a>
              <a
                href="https://www.instagram.com/ilori.is.nature/"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1.5 text-[#F5F3EA]/80 hover:text-white transition-colors"
              >
                <span>Instagram: @ilori.is.nature</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#C77B5B]" aria-hidden="true" />
              </a>
              <div className="flex items-center gap-1.5 text-[#F5F3EA]/60">
                <span>LinkedIn: Profile in development</span>
                <span className="text-xs text-[#C77B5B]">(launching soon)</span>
              </div>
            </div>
            <p className="text-xs text-[#F5F3EA]/70 leading-relaxed pt-2">
              Welcoming research collaborations, circular economy initiatives, and opportunities across Africa and globally.
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs text-[#F5F3EA]/60">
          <p>© {new Date().getFullYear()} Ilori Toluwa. Independent Research & Systems Innovation.</p>
          <div className="flex items-center gap-3">
            <span>Systems Thinking</span>
            <span aria-hidden="true" className="text-[#C77B5B]">·</span>
            <span>Industrial Ecology</span>
            <span aria-hidden="true" className="text-[#C77B5B]">·</span>
            <span>Circular Economy</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
