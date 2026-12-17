import React, { useState, useEffect } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import { AuthProvider } from './context/AuthContext';
import { AtlasProvider, useAtlas } from './context/AtlasContext';
import { IndiosisNavRail } from './components/navigation/IndiosisNavRail';
import { AccountAuthModal } from './components/auth/AccountAuthModal';
import { ProfileView } from './components/auth/ProfileView';
import { IndiosisFooter } from './components/indiosis/IndiosisFooter';
import { RegionalGoogleMap } from './components/atlas/RegionalGoogleMap';
import { ResourceMarketplace } from './components/marketplace/ResourceMarketplace';
import { TradesView } from './components/marketplace/TradesView';
import { SeedDatabaseExplorer } from './components/directory/SeedDatabaseExplorer';
import { AtlasActiveView } from './data/atlasTypes';
import { getAllDiscoveredBusinesses } from './services/businessImportService';
import { HeroVectorScene } from './components/common/HeroVectorScene';
import { ArrowRight } from 'lucide-react';

function IndiosisAppContent() {
  const { activeView, setActiveView, focusOnCoordinates } = useAtlas();
  const [quotaExceeded, setQuotaExceeded] = useState<boolean>(false);
  const [isDirectoryModalOpen, setIsDirectoryModalOpen] = useState<boolean>(false);

  const totalBusinessesCount = getAllDiscoveredBusinesses().length;

  useEffect(() => {
    const handleQuota = () => setQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', handleQuota);
    return () => window.removeEventListener('gmp-quota-exceeded', handleQuota);
  }, []);

  // Sync hash routing cleanly
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '').trim();
      if (!hash) return;

      if (['listings', 'marketplace', 'regional', 'trades', 'profile'].includes(hash)) {
        setActiveView(hash as AtlasActiveView);
      } else if (['globe', 'lagos', 'atlas'].includes(hash)) {
        setActiveView('regional');
      } else {
        setActiveView('listings');
      }
    };

    handleHashChange();
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, [setActiveView]);

  useEffect(() => {
    if (window.location.hash.replace('#', '') !== activeView) {
      window.location.hash = activeView;
    }
  }, [activeView]);

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F7F5] dark:bg-[#080808] text-[#080808] dark:text-[#F6F7F5] transition-colors duration-200 pb-16 md:pb-0">
      <IndiosisNavRail
        onOpenRegistry={() => setIsDirectoryModalOpen(true)}
        totalRegistryCount={totalBusinessesCount}
      />

      {quotaExceeded && (
        <div className="bg-[#F4CE14]/20 dark:bg-[#F4CE14]/15 border-b border-[#F4CE14]/40 text-[#080808] dark:text-[#F4CE14] px-4 py-2 text-xs text-center">
          <span>
            Google Maps Platform quota reached. Visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold hover:opacity-80"
            >
              maps developer site
            </a>{' '}
            to update your quota settings.
          </span>
        </div>
      )}

      <main className="flex-1 w-full max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        {activeView === 'listings' && <ResourceMarketplace mode="listings" />}

        {activeView === 'marketplace' && <ResourceMarketplace mode="marketplace" />}

        {activeView === 'regional' && (
          <div className="space-y-5">
            <HeroVectorScene
              variant="regional"
              title="Regional Business Discovery Map"
              description="Find businesses, farms, recyclers, and markets near you, focus industrial corridors, or scan Google Places."
              onAction={(action, payload) => {
                if (action === 'focus' && payload) {
                  focusOnCoordinates(payload.lat, payload.lng, payload.zoom);
                }
              }}
            />

            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  onClick={() => setActiveView('marketplace')}
                  className="px-5 py-2.5 rounded-full bg-[#F4CE14] text-[#080808] text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap shrink-0 hover:brightness-95 transition-all"
                >
                  <span>Enter Marketplace</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => setIsDirectoryModalOpen(true)}
                  className="px-4 py-2.5 rounded-full border border-[#080808]/[0.14] dark:border-white/[0.14] text-xs font-medium text-[#080808] dark:text-[#D1D5D1] hover:border-[#387F39] dark:hover:border-[#A2CA71] whitespace-nowrap shrink-0"
                >
                  Browse Directory
                </button>
              </div>
            </div>

            <RegionalGoogleMap />
          </div>
        )}

        {activeView === 'trades' && <TradesView />}

        {activeView === 'profile' && <ProfileView />}
      </main>

      <IndiosisFooter />

      <AccountAuthModal />

      {isDirectoryModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/50 backdrop-blur-sm overflow-y-auto">
          <div className="relative w-full max-w-6xl my-6">
            <SeedDatabaseExplorer
              onClose={() => setIsDirectoryModalOpen(false)}
              onSelectBusinessOnMap={(biz) => {
                setIsDirectoryModalOpen(false);
                if (biz.lat && biz.lng) {
                  focusOnCoordinates(biz.lat, biz.lng, biz.territory === 'nigeria_national' ? 10 : 14);
                } else {
                  focusOnCoordinates(9.082, 8.6753, 6);
                }
                setActiveView('regional');
              }}
            />
          </div>
        </div>
      )}
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <AtlasProvider>
          <IndiosisAppContent />
        </AtlasProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}
