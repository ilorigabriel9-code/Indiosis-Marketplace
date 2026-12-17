import React, { useState, useMemo } from 'react';
import {
  Search,
  MapPin,
  ExternalLink,
  X,
  Phone,
  Store,
} from 'lucide-react';
import { getAllDiscoveredBusinesses } from '../../services/businessImportService';
import { useAtlas } from '../../context/AtlasContext';
import { DiscoveredBusiness } from '../../types/symbiosisRegistry';

interface BusinessImportManagerProps {
  onClose?: () => void;
  onSelectBusinessOnMap?: (business: DiscoveredBusiness) => void;
}

export const BusinessImportManager: React.FC<BusinessImportManagerProps> = ({
  onClose,
  onSelectBusinessOnMap,
}) => {
  const { setActiveView } = useAtlas();

  const [searchFilter, setSearchFilter] = useState('');
  const [territoryFilter, setTerritoryFilter] = useState<
    'all' | 'lagos_state' | 'ogun_state_belt' | 'nigeria_national'
  >('all');

  const existingBusinesses = useMemo(() => getAllDiscoveredBusinesses(), []);

  const filteredDatabase = useMemo(() => {
    return existingBusinesses.filter((b) => {
      if (territoryFilter !== 'all' && b.territory !== territoryFilter) return false;
      if (searchFilter.trim()) {
        const q = searchFilter.toLowerCase();
        const matchName = b.name.toLowerCase().includes(q);
        const matchAddr = b.address.toLowerCase().includes(q);
        const matchCategory = b.categoryLabel.toLowerCase().includes(q);
        const matchState = (b.stateName || '').toLowerCase().includes(q);
        if (!matchName && !matchAddr && !matchCategory && !matchState) return false;
      }
      return true;
    });
  }, [existingBusinesses, territoryFilter, searchFilter]);

  return (
    <div className="w-full bg-white dark:bg-[#121412] border border-[#080808]/[0.08] dark:border-white/[0.1] rounded-3xl shadow-2xl p-6 sm:p-8 space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#080808]/[0.08] dark:border-white/[0.1]">
        <div>
          <h2 className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-[#080808] dark:text-white">
            Business Directory
          </h2>
          <p className="text-xs sm:text-sm text-[#525953] dark:text-[#9CA39D] mt-0.5 tabular-nums">
            {existingBusinesses.length} discovered businesses and market clusters across Lagos, Ogun, and Nigeria.
          </p>
        </div>

        {onClose && (
          <button
            onClick={onClose}
            aria-label="Close Directory"
            className="w-9 h-9 rounded-full bg-[#EEF1EC] dark:bg-[#1B1F1B] hover:bg-[#E2E7E0] dark:hover:bg-[#252B25] text-[#080808] dark:text-white flex items-center justify-center self-end sm:self-auto shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Search & Territory Filter */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div className="relative w-full lg:w-80">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#525953] dark:text-[#9CA39D]" />
          <input
            type="text"
            placeholder="Search business name, address, category..."
            value={searchFilter}
            onChange={(e) => setSearchFilter(e.target.value)}
            className="w-full pl-10 pr-4 py-2 text-xs bg-[#EEF1EC] dark:bg-[#1B1F1B] rounded-full text-[#080808] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#387F39] dark:focus:ring-[#A2CA71]"
          />
        </div>

        <div className="flex flex-wrap items-center gap-1.5 text-xs">
          {[
            { id: 'all', label: `All (${existingBusinesses.length})` },
            { id: 'lagos_state', label: 'Lagos' },
            { id: 'ogun_state_belt', label: 'Ogun Belt' },
            { id: 'nigeria_national', label: 'National' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setTerritoryFilter(tab.id as any)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                territoryFilter === tab.id
                  ? 'bg-[#A2CA71] text-[#080808] font-semibold'
                  : 'bg-[#EEF1EC] dark:bg-[#1B1F1B] text-[#525953] dark:text-[#9CA39D] hover:text-[#080808] dark:hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Directory Grid */}
      <div className="max-h-[60vh] overflow-y-auto pr-1">
        {filteredDatabase.length === 0 ? (
          <div className="p-10 text-center text-xs text-[#525953] dark:text-[#9CA39D] bg-[#EEF1EC] dark:bg-[#1B1F1B] rounded-2xl">
            No businesses match your search.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {filteredDatabase.map((biz) => {
              const hasCoords = Boolean(biz.lat && biz.lng && !(biz.lat === 0 && biz.lng === 0));
              const locationLabel =
                biz.territory === 'ogun_state_belt'
                  ? 'Ogun Belt'
                  : biz.territory === 'nigeria_national'
                  ? biz.stateName || 'Nigeria'
                  : 'Lagos State';

              return (
                <div
                  key={biz.id}
                  className="p-4 bg-[#EEF1EC] dark:bg-[#1B1F1B] rounded-2xl space-y-2.5 flex flex-col justify-between"
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2 text-[11px] text-[#525953] dark:text-[#9CA39D]">
                      <span className="font-semibold text-[#387F39] dark:text-[#A2CA71] flex items-center gap-1">
                        {biz.isMarketCluster && <Store className="w-3 h-3" />}
                        <span>{locationLabel}</span>
                      </span>
                      {biz.rating && (
                        <span className="text-[#8A6D00] dark:text-[#F4CE14] font-semibold tabular-nums">
                          ★ {biz.rating}
                        </span>
                      )}
                    </div>

                    <h4 className="font-display font-semibold text-sm text-[#080808] dark:text-white leading-snug">
                      {biz.name}
                    </h4>

                    <p className="text-xs text-[#525953] dark:text-[#9CA39D] line-clamp-2">
                      {biz.address}
                    </p>

                    <div className="text-[11px] text-[#525953] dark:text-[#9CA39D]">
                      {biz.categoryLabel}
                    </div>

                    {biz.phoneNumber && (
                      <div className="flex items-center gap-1 text-[11px] text-[#333833] dark:text-[#D1D5D1] font-mono">
                        <Phone className="w-3 h-3 text-[#387F39] dark:text-[#A2CA71]" />
                        <span>{biz.phoneNumber}</span>
                      </div>
                    )}
                  </div>

                  <div className="pt-2.5 border-t border-[#080808]/[0.08] dark:border-white/[0.1] flex items-center justify-between gap-2 text-xs">
                    {biz.googleMapsUrl ? (
                      <a
                        href={biz.googleMapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#387F39] dark:text-[#A2CA71] hover:underline flex items-center gap-1 font-medium"
                      >
                        <span>Google Maps</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    ) : (
                      <span className="text-[11px] text-[#868D87]">Directory listing</span>
                    )}

                    <button
                      disabled={!hasCoords}
                      onClick={() => {
                        if (!hasCoords) return;
                        if (onSelectBusinessOnMap) {
                          onSelectBusinessOnMap(biz);
                        } else {
                          setActiveView('regional');
                        }
                      }}
                      className="px-3 py-1.5 bg-[#387F39] text-white dark:bg-[#A2CA71] dark:text-[#080808] text-xs font-medium rounded-full disabled:opacity-40 disabled:cursor-not-allowed flex items-center gap-1 whitespace-nowrap shrink-0"
                    >
                      <MapPin className="w-3 h-3" />
                      <span>{hasCoords ? 'View on Map' : 'No Map Pin'}</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export const SeedDatabaseExplorer = BusinessImportManager;
