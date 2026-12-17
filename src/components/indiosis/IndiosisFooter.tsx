import React from 'react';
import { useAtlas } from '../../context/AtlasContext';
import { LayoutGrid, Store, MapPin, ArrowLeftRight, Globe2 } from 'lucide-react';

export const IndiosisFooter: React.FC = () => {
  const { setActiveView } = useAtlas();

  const navigate = (view: 'listings' | 'marketplace' | 'regional' | 'trades') => {
    setActiveView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-white dark:bg-[#121412] text-[#080808] dark:text-[#F6F7F5] pt-10 pb-8 border-t border-[#080808]/[0.08] dark:border-white/[0.1] font-sans transition-colors mt-8">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-[#080808]/[0.08] dark:border-white/[0.1]">
          {/* Brand Description */}
          <div className="md:col-span-5 space-y-3">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-[#387F39] dark:bg-[#A2CA71] text-white dark:text-[#080808] flex items-center justify-center font-semibold text-xs">
                IN
              </div>
              <span className="font-display font-semibold text-lg tracking-tight">
                Indiosis
              </span>
            </div>

            <p className="text-xs text-[#525953] dark:text-[#9CA39D] leading-relaxed max-w-sm">
              Browse resource listings, discover local businesses on the regional map, and trade supply and demand directly in the marketplace.
            </p>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-xs font-semibold text-[#080808] dark:text-[#F6F7F5]">
              Explore
            </h4>
            <ul className="space-y-2 text-xs text-[#525953] dark:text-[#9CA39D]">
              <li>
                <button
                  onClick={() => navigate('listings')}
                  className="hover:text-[#387F39] dark:hover:text-[#A2CA71] transition-colors flex items-center gap-2"
                >
                  <LayoutGrid className="w-3.5 h-3.5" />
                  <span>Listings</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigate('marketplace')}
                  className="hover:text-[#387F39] dark:hover:text-[#A2CA71] transition-colors flex items-center gap-2"
                >
                  <Store className="w-3.5 h-3.5" />
                  <span>Marketplace</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigate('regional')}
                  className="hover:text-[#387F39] dark:hover:text-[#A2CA71] transition-colors flex items-center gap-2"
                >
                  <MapPin className="w-3.5 h-3.5" />
                  <span>Regional Map</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigate('trades')}
                  className="hover:text-[#387F39] dark:hover:text-[#A2CA71] transition-colors flex items-center gap-2"
                >
                  <ArrowLeftRight className="w-3.5 h-3.5" />
                  <span>Trades</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Maps Attribution */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="text-xs font-semibold text-[#080808] dark:text-[#F6F7F5]">
              Map Services
            </h4>
            <div className="flex items-start gap-2 text-xs text-[#525953] dark:text-[#9CA39D]">
              <Globe2 className="w-4 h-4 text-[#387F39] dark:text-[#A2CA71] shrink-0 mt-0.5" />
              <span>
                Regional map & business discovery powered by Google Maps Platform (
                <a
                  href="https://cloud.google.com/maps-platform/terms?utm_campaign=gmp_mcp_codeassist_v1_aistudio"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline hover:text-[#080808] dark:hover:text-white"
                >
                  Terms of Service
                </a>
                ).
              </span>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#525953] dark:text-[#9CA39D]">
          <div>© {new Date().getFullYear()} Indiosis.</div>
        </div>
      </div>
    </footer>
  );
};
