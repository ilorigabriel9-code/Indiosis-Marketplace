import React from 'react';
import { useAtlas } from '../../context/AtlasContext';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import {
  LayoutGrid,
  Store,
  MapPin,
  ArrowLeftRight,
  User as UserIcon,
  Sun,
  Moon,
  Search,
} from 'lucide-react';
import { AtlasActiveView } from '../../data/atlasTypes';

interface NavItem {
  id: AtlasActiveView;
  label: string;
  icon: React.FC<{ className?: string }>;
}

interface IndiosisNavRailProps {
  onOpenRegistry?: () => void;
  totalRegistryCount?: number;
}

export const IndiosisNavRail: React.FC<IndiosisNavRailProps> = ({
  onOpenRegistry,
  totalRegistryCount = 112,
}) => {
  const { activeView, setActiveView } = useAtlas();
  const { profile, isAuthenticated, openAuthModal } = useAuth();
  const { theme, toggleTheme } = useTheme();

  const navItems: NavItem[] = [
    { id: 'listings', label: 'Listings', icon: LayoutGrid },
    { id: 'marketplace', label: 'Marketplace', icon: Store },
    { id: 'regional', label: 'Map', icon: MapPin },
    { id: 'trades', label: 'Trades', icon: ArrowLeftRight },
  ];

  const firstName = profile?.displayName ? profile.displayName.split(' ')[0] : null;
  const accountLabel = isAuthenticated
    ? profile?.hasBusinessProfile && profile?.orgName
      ? profile.orgName
      : firstName || 'Profile'
    : 'Sign In';

  const handleAccountClick = () => {
    if (isAuthenticated) {
      setActiveView('profile');
    } else {
      openAuthModal('signin');
    }
  };

  return (
    <>
      {/* Top Header Bar */}
      <header className="sticky top-0 z-30 w-full bg-[#F6F7F5]/90 dark:bg-[#080808]/90 backdrop-blur-md border-b border-[#080808]/[0.08] dark:border-white/[0.1] transition-colors">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-6">
          {/* Left: Brand Wordmark */}
          <button
            onClick={() => setActiveView('listings')}
            className="flex items-center gap-3 text-left whitespace-nowrap shrink-0 group focus-visible:outline-none"
            aria-label="Indiosis Listings Home"
          >
            <div className="w-9 h-9 rounded-full bg-[#387F39] dark:bg-[#A2CA71] text-white dark:text-[#080808] flex items-center justify-center font-semibold text-xs tracking-tight shadow-xs">
              {isAuthenticated && firstName ? firstName.charAt(0).toUpperCase() : 'IN'}
            </div>
            <span className="font-display font-semibold text-lg tracking-tight text-[#080808] dark:text-[#F6F7F5]">
              Indiosis
            </span>
          </button>

          {/* Center: Main Navigation */}
          <nav className="hidden md:flex items-center gap-1.5" aria-label="Main Navigation">
            {navItems.map((item) => {
              const active = activeView === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveView(item.id)}
                  aria-current={active ? 'page' : undefined}
                  className={`px-4 py-1.5 rounded-full text-sm transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#A2CA71] text-[#080808] font-semibold'
                      : 'text-[#525953] dark:text-[#9CA39D] hover:text-[#080808] dark:hover:text-white font-medium'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Right: Directory, Theme & Account */}
          <div className="flex items-center gap-2 shrink-0">
            {onOpenRegistry && (
              <button
                onClick={onOpenRegistry}
                className="h-9 px-3 rounded-full bg-white dark:bg-[#121412] border border-[#080808]/[0.1] dark:border-white/[0.12] text-[#080808] dark:text-[#F6F7F5] hover:border-[#387F39] dark:hover:border-[#A2CA71] flex items-center gap-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0"
                title={`Browse Business Directory (${totalRegistryCount})`}
                aria-label="Open Business Directory"
              >
                <Search className="w-3.5 h-3.5 text-[#525953] dark:text-[#9CA39D]" />
                <span className="hidden sm:inline">Directory</span>
                <span className="tabular-nums font-semibold text-[#387F39] dark:text-[#A2CA71]">
                  {totalRegistryCount}
                </span>
              </button>
            )}

            <button
              onClick={toggleTheme}
              className="w-9 h-9 rounded-full bg-white dark:bg-[#121412] border border-[#080808]/[0.1] dark:border-white/[0.12] text-[#525953] dark:text-[#D1D5D1] hover:text-[#080808] dark:hover:text-white flex items-center justify-center transition-colors shrink-0"
              aria-label="Toggle dark/light theme"
              title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            >
              {theme === 'dark' ? (
                <Sun className="w-4 h-4 text-[#F4CE14]" />
              ) : (
                <Moon className="w-4 h-4 text-[#080808]" />
              )}
            </button>

            <button
              onClick={handleAccountClick}
              className={`h-9 px-4 rounded-full text-xs font-semibold flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 ${
                isAuthenticated
                  ? activeView === 'profile'
                    ? 'bg-[#A2CA71] text-[#080808]'
                    : 'bg-white dark:bg-[#121412] border border-[#080808]/[0.12] dark:border-white/[0.14] text-[#080808] dark:text-[#F6F7F5] hover:border-[#387F39]'
                  : 'bg-[#080808] text-white dark:bg-[#F4CE14] dark:text-[#080808] hover:opacity-90'
              }`}
              aria-label={isAuthenticated ? 'Personal & Business Profile' : 'Sign In'}
            >
              <UserIcon className="w-3.5 h-3.5" />
              <span className="max-w-[120px] truncate">{accountLabel}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Bottom Navigation */}
      <nav
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 dark:bg-[#121412]/95 backdrop-blur-md border-t border-[#080808]/[0.1] dark:border-white/[0.12] text-[#525953] dark:text-[#9CA39D] flex items-center justify-around px-2 py-1.5 shadow-lg"
        aria-label="Mobile Navigation"
      >
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = activeView === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveView(item.id)}
              aria-label={item.label}
              className={`px-3 py-1.5 rounded-full flex flex-col items-center gap-0.5 transition-colors ${
                active
                  ? 'text-[#387F39] dark:text-[#A2CA71] font-semibold'
                  : 'text-[#525953] dark:text-[#9CA39D]'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span className="text-[10px]">{item.label}</span>
            </button>
          );
        })}

        <button
          onClick={handleAccountClick}
          aria-label="Account Profile"
          className={`px-3 py-1.5 rounded-full flex flex-col items-center gap-0.5 transition-colors ${
            activeView === 'profile'
              ? 'text-[#387F39] dark:text-[#A2CA71] font-semibold'
              : 'text-[#525953] dark:text-[#9CA39D]'
          }`}
        >
          <UserIcon className="w-4 h-4" />
          <span className="text-[10px]">{isAuthenticated ? 'Profile' : 'Sign In'}</span>
        </button>
      </nav>
    </>
  );
};
