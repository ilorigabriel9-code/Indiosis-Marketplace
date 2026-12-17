import React, { useState, useEffect, useMemo } from 'react';
import {
  APIProvider,
  Map,
  AdvancedMarker,
  InfoWindow,
  useMap,
} from '@vis.gl/react-google-maps';
import { useAtlas } from '../../context/AtlasContext';
import { useAuth } from '../../context/AuthContext';
import {
  Factory,
  Layers,
  MapPin,
  ExternalLink,
  Search,
  PackageSearch,
  Wrench,
  Tractor,
  Fish,
  Recycle,
  Phone,
  Store,
  FileSpreadsheet,
} from 'lucide-react';

import {
  LAGOS_FACILITIES,
  LAGOS_ESTATES,
} from '../../data/lagosAtlasData';
import { GLOBAL_NODES } from '../../data/atlasGlobalData';
import {
  DiscoveredBusiness,
  EnterpriseCategory,
} from '../../types/symbiosisRegistry';
import {
  searchBusinessesViaPlaces,
  claimDiscoveredBusiness,
} from '../../services/placesDiscoveryService';
import {
  getAllDiscoveredBusinesses,
  associateTraderWithCluster,
} from '../../services/businessImportService';
import { SeedDatabaseExplorer as BusinessImportManager } from '../directory/SeedDatabaseExplorer';

const GOOGLE_MAPS_API_KEY =
  import.meta.env.VITE_GOOGLE_MAPS_API_KEY || 'AIzaSyC06pQFKGuOdrDcjnT3y10SME5HvM_rTu8';

const BRAND_MAP_STYLES: any[] = [
  { elementType: 'geometry', stylers: [{ color: '#141914' }] },
  { elementType: 'labels.text.stroke', stylers: [{ color: '#080808' }] },
  { elementType: 'labels.text.fill', stylers: [{ color: '#EEF1EC' }] },
  {
    featureType: 'administrative.locality',
    elementType: 'labels.text.fill',
    stylers: [{ color: '#A2CA71' }],
  },
  {
    featureType: 'poi',
    elementType: 'labels.text.fill',
    stylers: [{ color: '#D4DCD4' }],
  },
  {
    featureType: 'poi.park',
    elementType: 'geometry',
    stylers: [{ color: '#213821' }],
  },
  {
    featureType: 'poi.park',
    elementType: 'labels.text.fill',
    stylers: [{ color: '#A2CA71' }],
  },
  {
    featureType: 'road',
    elementType: 'geometry',
    stylers: [{ color: '#232B23' }],
  },
  {
    featureType: 'road',
    elementType: 'geometry.stroke',
    stylers: [{ color: '#080808' }],
  },
  {
    featureType: 'road',
    elementType: 'labels.text.fill',
    stylers: [{ color: '#9CA39D' }],
  },
  {
    featureType: 'road.highway',
    elementType: 'geometry',
    stylers: [{ color: '#387F39' }, { weight: 1.3 }],
  },
  {
    featureType: 'road.highway',
    elementType: 'labels.text.fill',
    stylers: [{ color: '#F4CE14' }],
  },
  {
    featureType: 'transit',
    elementType: 'geometry',
    stylers: [{ color: '#263326' }],
  },
  {
    featureType: 'transit.station',
    elementType: 'labels.text.fill',
    stylers: [{ color: '#A2CA71' }],
  },
  {
    featureType: 'water',
    elementType: 'geometry',
    stylers: [{ color: '#080808' }],
  },
  {
    featureType: 'water',
    elementType: 'labels.text.fill',
    stylers: [{ color: '#387F39' }],
  },
];

const MapViewController: React.FC<{
  onMapReady: (map: any) => void;
}> = ({ onMapReady }) => {
  const map = useMap();
  const { flyToTarget } = useAtlas();

  useEffect(() => {
    if (map) {
      onMapReady(map);
    }
  }, [map, onMapReady]);

  useEffect(() => {
    if (!map || !flyToTarget) return;
    map.panTo({ lat: flyToTarget.lat, lng: flyToTarget.lng });
    if (flyToTarget.zoom) {
      map.setZoom(flyToTarget.zoom);
    } else {
      const currentZoom = map.getZoom() || 11;
      if (currentZoom < 11) {
        map.setZoom(12);
      }
    }
  }, [map, flyToTarget]);

  return null;
};

export const RegionalGoogleMap: React.FC = () => {
  const {
    selectedEntity,
    selectEntity,
    setActiveView,
    focusOnCoordinates,
  } = useAtlas();

  const { isAuthenticated, profile, openAuthModal } = useAuth();

  const [mapInstance, setMapInstance] = useState<any | null>(null);
  const [activeInfoWindow, setActiveInfoWindow] = useState<any | null>(null);

  // Filters
  const [selectedCategory, setSelectedCategory] = useState<EnterpriseCategory | 'all'>('all');
  const [selectedTerritory, setSelectedTerritory] = useState<'all' | 'lagos_state' | 'ogun_state_belt' | 'nigeria_national'>('all');
  const [selectedClassification, setSelectedClassification] = useState<'all' | 'market_cluster' | 'recycling_centre' | 'industrial_facility'>('all');

  // Business Discovery
  const [discoveredBusinesses, setDiscoveredBusinesses] = useState<DiscoveredBusiness[]>(() => getAllDiscoveredBusinesses());
  const [isSearchingPlaces, setIsSearchingPlaces] = useState<boolean>(false);
  const [placesQuery, setPlacesQuery] = useState<string>('');
  const [isImportModalOpen, setIsImportModalOpen] = useState<boolean>(false);
  const [registerStallName, setRegisterStallName] = useState<string>('');
  const [isRegisteringStall, setIsRegisteringStall] = useState<boolean>(false);

  const defaultCenter = { lat: 6.5244, lng: 3.3792 };

  const visibleFacilities = useMemo(() => {
    if (selectedTerritory === 'nigeria_national') return [];
    return LAGOS_FACILITIES.filter((facility) => {
      if (selectedTerritory === 'ogun_state_belt' && facility.lat < 6.7) return false;
      if (selectedTerritory === 'lagos_state' && facility.lat >= 6.75) return false;
      if (selectedCategory !== 'all') {
        if (selectedCategory === 'food_processing' && !facility.sector.includes('food') && !facility.sector.includes('brew')) return false;
        if (selectedCategory === 'factory_heavy' && facility.sector.includes('food')) return false;
      }
      return true;
    });
  }, [selectedTerritory, selectedCategory]);

  const visibleDiscovered = useMemo(() => {
    return discoveredBusinesses.filter((b) => {
      if (!b.lat || !b.lng || (b.lat === 0 && b.lng === 0)) return false;
      if (selectedCategory !== 'all' && b.category !== selectedCategory) return false;
      if (selectedTerritory !== 'all' && b.territory !== selectedTerritory) return false;
      if (selectedClassification !== 'all') {
        if (selectedClassification === 'market_cluster' && !b.isMarketCluster) return false;
        if (selectedClassification === 'recycling_centre' && b.classification !== 'recycling_centre') return false;
        if (selectedClassification === 'industrial_facility' && b.classification !== 'industrial_facility') return false;
      }
      return true;
    });
  }, [discoveredBusinesses, selectedCategory, selectedTerritory, selectedClassification]);

  const marketClustersTotal = useMemo(() => {
    return discoveredBusinesses.filter((b) => b.isMarketCluster).length;
  }, [discoveredBusinesses]);

  const handleTriggerPlacesDiscovery = async () => {
    if (!mapInstance) return;
    setIsSearchingPlaces(true);
    const center = mapInstance.getCenter()?.toJSON() || defaultCenter;

    const results = await searchBusinessesViaPlaces({
      map: mapInstance,
      center,
      radiusMeters: 25000,
      category: selectedCategory,
      territory: selectedTerritory === 'nigeria_national' ? 'all' : selectedTerritory,
      query: placesQuery || undefined,
    });

    setDiscoveredBusinesses([...results]);
    setIsSearchingPlaces(false);
  };

  const handleClaimProfile = async (business: DiscoveredBusiness) => {
    if (!isAuthenticated || !profile) {
      openAuthModal('signin');
      return;
    }

    const claimed = await claimDiscoveredBusiness(business.id, profile.orgId, profile.uid);
    if (claimed) {
      setDiscoveredBusinesses((prev) =>
        prev.map((b) => (b.id === business.id ? claimed : b))
      );
      setActiveInfoWindow({ ...claimed, entityKind: 'discovered_business' });
    }
  };

  const handleRegisterStallInCluster = async (cluster: DiscoveredBusiness) => {
    if (!registerStallName.trim()) return;
    setIsRegisteringStall(true);
    const traderId = `trader-${Date.now()}`;
    const res = await associateTraderWithCluster(traderId, cluster.id);
    if (res.success && res.cluster) {
      setDiscoveredBusinesses(getAllDiscoveredBusinesses());
      setActiveInfoWindow({ ...res.cluster, entityKind: 'discovered_business' });
      setRegisterStallName('');
    }
    setIsRegisteringStall(false);
  };

  return (
    <div className="relative w-full h-[640px] lg:h-[720px] bg-[#080808] overflow-hidden rounded-3xl border border-[#080808]/[0.1] dark:border-white/[0.1] shadow-[0_2px_16px_rgba(8,8,8,0.06)]">
      <APIProvider apiKey={GOOGLE_MAPS_API_KEY}>
        <Map
          internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
          defaultCenter={defaultCenter}
          defaultZoom={11}
          mapId="DEMO_MAP_ID"
          styles={BRAND_MAP_STYLES}
          disableDefaultUI={false}
          gestureHandling="greedy"
          className="w-full h-full"
        >
          <MapViewController onMapReady={(m) => setMapInstance(m)} />

          {/* Regional Hubs */}
          {GLOBAL_NODES.map((node) => {
            const isSelected = selectedEntity?.id === node.id;
            const isLagos = node.id === 'lagos';

            return (
              <AdvancedMarker
                key={node.id}
                position={{ lat: node.lat, lng: node.lng }}
                title={node.name}
                onClick={() => {
                  selectEntity({
                    type: 'node',
                    id: node.id,
                    data: node,
                  });
                  setActiveInfoWindow(node);
                }}
              >
                <div
                  className={`relative cursor-pointer transition-transform duration-200 ${
                    isSelected ? 'scale-125 z-30' : 'hover:scale-110'
                  }`}
                >
                  <div
                    className={`w-6 h-6 rounded-full flex items-center justify-center shadow-lg border-2 ${
                      isLagos
                        ? 'bg-[#F4CE14] text-[#080808] border-white ring-4 ring-[#F4CE14]/35'
                        : 'bg-[#387F39] text-white border-[#A2CA71]'
                    }`}
                  >
                    <Factory className="w-3 h-3" />
                  </div>
                  {isLagos && (
                    <span className="absolute -bottom-5 left-1/2 -translate-x-1/2 text-[10px] font-mono font-bold bg-[#080808] text-[#F4CE14] px-1.5 py-0.5 rounded-xs whitespace-nowrap shadow-md">
                      LAGOS
                    </span>
                  )}
                </div>
              </AdvancedMarker>
            );
          })}

          {/* Facilities */}
          {visibleFacilities.map((facility) => {
            const isSelected = selectedEntity?.id === facility.id;

            return (
              <AdvancedMarker
                key={facility.id}
                position={{ lat: facility.lat, lng: facility.lng }}
                title={facility.name}
                onClick={() => {
                  selectEntity({
                    type: 'facility',
                    id: facility.id,
                    data: facility,
                  });
                  setActiveInfoWindow({ ...facility, entityKind: 'facility' });
                }}
              >
                <div
                  className={`cursor-pointer transition-transform duration-200 ${
                    isSelected ? 'scale-125 z-30' : 'hover:scale-110'
                  }`}
                >
                  <div className="px-2 py-1 rounded-xs flex items-center gap-1.5 shadow-md border bg-[#121412] text-[#A2CA71] border-[#387F39] text-[10px] font-mono">
                    <Factory className="w-3 h-3 text-[#F4CE14]" />
                    <span className="truncate max-w-[100px]">{facility.name.split(' ')[0]}</span>
                  </div>
                </div>
              </AdvancedMarker>
            );
          })}

          {/* Discovered Businesses */}
          {visibleDiscovered.map((biz) => {
            const isSelected = selectedEntity?.id === biz.id;
            const isCluster = biz.isMarketCluster;

            return (
              <AdvancedMarker
                key={biz.id}
                position={{ lat: biz.lat, lng: biz.lng }}
                title={`${biz.name} (${biz.categoryLabel})`}
                onClick={() => {
                  selectEntity({
                    type: 'facility',
                    id: biz.id,
                    data: biz,
                  });
                  setActiveInfoWindow({ ...biz, entityKind: 'discovered_business' });
                }}
              >
                <div
                  className={`cursor-pointer transition-transform duration-200 ${
                    isSelected ? 'scale-125 z-40' : 'hover:scale-110'
                  }`}
                >
                  {isCluster ? (
                    <div className="px-2 py-1 rounded-xs flex items-center gap-1.5 shadow-xl border-2 border-[#F4CE14] bg-[#080808] text-[#F4CE14] text-[10px] font-mono">
                      <Store className="w-3.5 h-3.5 text-[#F4CE14]" />
                      <span className="font-bold truncate max-w-[120px]">{biz.name}</span>
                    </div>
                  ) : (
                    <div
                      className={`px-2 py-1 rounded-xs flex items-center gap-1.5 shadow-md border text-[10px] font-mono ${
                        biz.isClaimed
                          ? 'border-[#A2CA71] bg-[#387F39] text-white'
                          : 'border-[#A2CA71]/60 bg-[#121412] text-[#F6F7F5]'
                      }`}
                    >
                      {biz.category === 'poultry_fish_farming' ? (
                        <Fish className="w-3 h-3 text-[#A2CA71]" />
                      ) : biz.category === 'farm_agriculture' ? (
                        <Tractor className="w-3 h-3 text-[#F4CE14]" />
                      ) : biz.category === 'recycler_mrf' ? (
                        <Recycle className="w-3 h-3 text-[#A2CA71]" />
                      ) : biz.category === 'scrap_dealer' ? (
                        <Layers className="w-3 h-3 text-[#F4CE14]" />
                      ) : (
                        <Wrench className="w-3 h-3 text-[#A2CA71]" />
                      )}
                      <span className="truncate max-w-[105px]">{biz.name.split(' ')[0]}</span>
                    </div>
                  )}
                </div>
              </AdvancedMarker>
            );
          })}

          {/* Industrial Estates */}
          {LAGOS_ESTATES.map((estate) => (
            <AdvancedMarker
              key={estate.id}
              position={{ lat: estate.lat, lng: estate.lng }}
              title={estate.name}
              onClick={() => {
                selectEntity({
                  type: 'estate',
                  id: estate.id,
                  data: estate,
                });
                setActiveInfoWindow({ ...estate, entityKind: 'estate' });
              }}
            >
              <div className="cursor-pointer group">
                <div className="w-5 h-5 rounded-xs bg-[#121412]/90 border border-[#A2CA71] flex items-center justify-center text-[#A2CA71] group-hover:bg-[#A2CA71] group-hover:text-[#080808] transition-colors shadow-sm">
                  <Layers className="w-3 h-3" />
                </div>
              </div>
            </AdvancedMarker>
          ))}

          {/* Clean Business InfoWindow */}
          {activeInfoWindow && (
            <InfoWindow
              position={{ lat: activeInfoWindow.lat, lng: activeInfoWindow.lng }}
              onCloseClick={() => setActiveInfoWindow(null)}
            >
              <div className="p-3 max-w-xs space-y-2.5 font-sans text-xs text-[#080808]">
                <div className="flex items-center justify-between gap-2 text-[11px] border-b border-[#080808]/[0.08] pb-1.5 text-[#387F39] font-semibold">
                  <span>{activeInfoWindow.categoryLabel || activeInfoWindow.level || 'Business'}</span>
                  {activeInfoWindow.rating && (
                    <span className="text-[#8A6D00] font-semibold tabular-nums">
                      ★ {activeInfoWindow.rating}
                    </span>
                  )}
                </div>

                <div>
                  <h4 className="font-display font-semibold text-sm text-[#080808] leading-snug">
                    {activeInfoWindow.name || activeInfoWindow.title}
                  </h4>
                  {activeInfoWindow.address && (
                    <p className="text-[11px] text-[#525953] leading-tight mt-1 flex items-start gap-1">
                      <MapPin className="w-3 h-3 shrink-0 text-[#387F39] mt-0.5" />
                      <span>{activeInfoWindow.address}</span>
                    </p>
                  )}
                  {activeInfoWindow.phoneNumber && (
                    <p className="text-[11px] text-[#333833] leading-tight mt-1 flex items-center gap-1 font-mono">
                      <Phone className="w-3 h-3 text-[#387F39]" />
                      <a href={`tel:${activeInfoWindow.phoneNumber}`} className="text-[#387F39] hover:underline">
                        {activeInfoWindow.phoneNumber}
                      </a>
                    </p>
                  )}
                </div>

                {activeInfoWindow.isMarketCluster && (
                  <div className="p-2.5 bg-[#EEF1EC] border border-[#080808]/[0.08] rounded-xl space-y-2 text-[11px]">
                    <div className="flex items-center gap-1.5 text-[#080808] font-semibold">
                      <Store className="w-3.5 h-3.5 shrink-0 text-[#387F39]" />
                      <span>Market Cluster</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <input
                        type="text"
                        placeholder="Add your stall name..."
                        value={registerStallName}
                        onChange={(e) => setRegisterStallName(e.target.value)}
                        className="flex-1 px-2.5 py-1 text-[10px] border border-[#080808]/[0.12] rounded-full bg-white focus:outline-none"
                      />
                      <button
                        onClick={() => handleRegisterStallInCluster(activeInfoWindow)}
                        disabled={isRegisteringStall || !registerStallName.trim()}
                        className="px-2.5 py-1 bg-[#387F39] text-white text-[10px] font-semibold rounded-full disabled:opacity-50"
                      >
                        {isRegisteringStall ? 'Saving...' : 'Add Stall'}
                      </button>
                    </div>
                  </div>
                )}

                <div className="pt-2 flex flex-wrap items-center justify-between gap-1.5 border-t border-[#080808]/[0.08] text-[10px]">
                  {activeInfoWindow.entityKind === 'discovered_business' && !activeInfoWindow.isClaimed && (
                    <button
                      onClick={() => handleClaimProfile(activeInfoWindow)}
                      className="px-3 py-1 bg-[#A2CA71] text-[#080808] rounded-full font-semibold transition-opacity hover:opacity-90"
                    >
                      Claim Business
                    </button>
                  )}

                  {activeInfoWindow.googleMapsUrl && (
                    <a
                      href={activeInfoWindow.googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#080808] hover:underline flex items-center gap-1 text-[10px] font-semibold"
                    >
                      <span>Google Maps</span>
                      <ExternalLink className="w-2.5 h-2.5" />
                    </a>
                  )}

                  <button
                    onClick={() => setActiveView('marketplace')}
                    className="px-3 py-1 bg-[#387F39] text-white rounded-full font-semibold flex items-center gap-1"
                  >
                    <PackageSearch className="w-3 h-3 text-[#F4CE14]" />
                    <span>Marketplace</span>
                  </button>
                </div>
              </div>
            </InfoWindow>
          )}
        </Map>
      </APIProvider>

      {/* Top Filter & Discovery Controls */}
      <div className="absolute top-3.5 left-3.5 right-3.5 z-20 flex flex-col md:flex-row items-start md:items-center justify-between gap-2 pointer-events-none">
        <div className="flex flex-wrap items-center gap-1.5 pointer-events-auto bg-white/95 dark:bg-[#121412]/95 backdrop-blur-md p-1.5 rounded-2xl border border-[#080808]/[0.1] dark:border-white/[0.12] shadow-lg text-xs">
          {/* Territory Filter */}
          <div className="flex items-center gap-1 pr-2 border-r border-[#080808]/[0.1] dark:border-white/[0.12]">
            <button
              onClick={() => setSelectedTerritory('all')}
              className={`px-2.5 py-1 rounded-full text-[11px] font-medium whitespace-nowrap shrink-0 transition-colors ${
                selectedTerritory === 'all' ? 'bg-[#A2CA71] text-[#080808] font-semibold' : 'text-[#525953] dark:text-[#D1D5D1] hover:bg-black/5 dark:hover:bg-white/10'
              }`}
            >
              All
            </button>
            <button
              onClick={() => {
                setSelectedTerritory('lagos_state');
                focusOnCoordinates(6.5244, 3.3792, 11);
              }}
              className={`px-2.5 py-1 rounded-full text-[11px] font-medium whitespace-nowrap shrink-0 transition-colors ${
                selectedTerritory === 'lagos_state' ? 'bg-[#A2CA71] text-[#080808] font-semibold' : 'text-[#525953] dark:text-[#D1D5D1] hover:bg-black/5 dark:hover:bg-white/10'
              }`}
            >
              Lagos
            </button>
            <button
              onClick={() => {
                setSelectedTerritory('ogun_state_belt');
                focusOnCoordinates(6.65, 3.22, 10);
              }}
              className={`px-2.5 py-1 rounded-full text-[11px] font-medium whitespace-nowrap shrink-0 transition-colors ${
                selectedTerritory === 'ogun_state_belt' ? 'bg-[#A2CA71] text-[#080808] font-semibold' : 'text-[#525953] dark:text-[#D1D5D1] hover:bg-black/5 dark:hover:bg-white/10'
              }`}
            >
              Ogun Belt
            </button>
            <button
              onClick={() => {
                setSelectedTerritory('nigeria_national');
                focusOnCoordinates(9.082, 8.6753, 6);
              }}
              className={`px-2.5 py-1 rounded-full text-[11px] font-medium whitespace-nowrap shrink-0 transition-colors ${
                selectedTerritory === 'nigeria_national' ? 'bg-[#387F39] text-white dark:bg-[#A2CA71] dark:text-[#080808] font-semibold' : 'text-[#525953] dark:text-[#D1D5D1] hover:bg-black/5 dark:hover:bg-white/10'
              }`}
            >
              National
            </button>
          </div>

          {/* Classification Filter */}
          <div className="flex items-center gap-1 pr-2 border-r border-[#080808]/[0.1] dark:border-white/[0.12]">
            <button
              onClick={() => setSelectedClassification('all')}
              className={`px-2.5 py-1 rounded-full text-[11px] font-medium whitespace-nowrap shrink-0 transition-colors ${
                selectedClassification === 'all' ? 'bg-[#387F39] text-white dark:bg-[#A2CA71] dark:text-[#080808] font-semibold' : 'text-[#525953] dark:text-[#D1D5D1] hover:bg-black/5 dark:hover:bg-white/10'
              }`}
            >
              All Types
            </button>
            <button
              onClick={() => setSelectedClassification('market_cluster')}
              className={`px-2.5 py-1 rounded-full text-[11px] font-medium whitespace-nowrap shrink-0 tabular-nums transition-colors ${
                selectedClassification === 'market_cluster' ? 'bg-[#387F39] text-white dark:bg-[#A2CA71] dark:text-[#080808] font-semibold' : 'text-[#525953] dark:text-[#D1D5D1] hover:bg-black/5 dark:hover:bg-white/10'
              }`}
            >
              Clusters ({marketClustersTotal})
            </button>
            <button
              onClick={() => setSelectedClassification('recycling_centre')}
              className={`px-2.5 py-1 rounded-full text-[11px] font-medium whitespace-nowrap shrink-0 transition-colors ${
                selectedClassification === 'recycling_centre' ? 'bg-[#387F39] text-white dark:bg-[#A2CA71] dark:text-[#080808] font-semibold' : 'text-[#525953] dark:text-[#D1D5D1] hover:bg-black/5 dark:hover:bg-white/10'
              }`}
            >
              Recyclers
            </button>
          </div>

          {/* Sector Selector */}
          {[
            { id: 'all', label: 'All Sectors' },
            { id: 'factory_heavy', label: 'Factories' },
            { id: 'poultry_fish_farming', label: 'Poultry & Fish' },
            { id: 'food_processing', label: 'Agro & Food' },
            { id: 'recycler_mrf', label: 'Recyclers' },
            { id: 'scrap_dealer', label: 'Scrap' },
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id as any)}
              className={`px-2.5 py-1 rounded-full text-[11px] transition-colors whitespace-nowrap shrink-0 ${
                selectedCategory === cat.id
                  ? 'bg-[#387F39] text-white dark:bg-[#A2CA71] dark:text-[#080808] font-semibold'
                  : 'text-[#525953] dark:text-[#D1D5D1] hover:bg-black/5 dark:hover:bg-white/10'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Directory & Google Places Discovery */}
        <div className="flex items-center gap-2 pointer-events-auto">
          <div className="hidden lg:flex items-center bg-white/95 dark:bg-[#121412]/95 backdrop-blur-md rounded-full border border-[#080808]/[0.1] dark:border-white/[0.12] px-3 py-1.5 shadow-lg">
            <input
              type="text"
              value={placesQuery}
              onChange={(e) => setPlacesQuery(e.target.value)}
              placeholder="Find businesses nearby..."
              className="bg-transparent text-xs text-[#080808] dark:text-white placeholder-[#868D87] focus:outline-none w-36"
            />
          </div>

          <button
            onClick={() => setIsImportModalOpen(true)}
            className="px-3.5 py-2 bg-white/95 dark:bg-[#121412]/95 backdrop-blur-md text-[#080808] dark:text-[#F6F7F5] border border-[#080808]/[0.1] dark:border-white/[0.12] text-xs font-semibold rounded-full flex items-center gap-1.5 shadow-lg hover:border-[#387F39] transition-all whitespace-nowrap shrink-0 tabular-nums"
          >
            <FileSpreadsheet className="w-3.5 h-3.5 text-[#387F39] dark:text-[#A2CA71]" />
            <span>Directory ({discoveredBusinesses.length})</span>
          </button>

          <button
            onClick={handleTriggerPlacesDiscovery}
            disabled={isSearchingPlaces}
            className="px-4 py-2 bg-[#F4CE14] hover:brightness-95 text-[#080808] text-xs font-semibold rounded-full flex items-center gap-1.5 shadow-lg transition-all disabled:opacity-50 whitespace-nowrap shrink-0"
          >
            <Search className="w-3.5 h-3.5" />
            <span>{isSearchingPlaces ? 'Scanning...' : 'Scan Places'}</span>
          </button>
        </div>
      </div>

      {/* Business Directory Modal */}
      {isImportModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm overflow-y-auto">
          <div className="relative w-full max-w-6xl my-8">
            <BusinessImportManager
              onClose={() => setIsImportModalOpen(false)}
              onSelectBusinessOnMap={(biz) => {
                setIsImportModalOpen(false);
                if (biz.lat && biz.lng) {
                  focusOnCoordinates(biz.lat, biz.lng, biz.territory === 'nigeria_national' ? 10 : 14);
                  setActiveInfoWindow({ ...biz, entityKind: 'discovered_business' });
                } else {
                  focusOnCoordinates(9.082, 8.6753, 6);
                }
              }}
            />
          </div>
        </div>
      )}

      {/* Quick Corridor Focus */}
      <div className="absolute bottom-3.5 right-3.5 z-20 hidden md:flex items-center gap-1 bg-white/95 dark:bg-[#121412]/95 backdrop-blur-md p-1.5 rounded-2xl border border-[#080808]/[0.1] dark:border-white/[0.12] text-xs shadow-lg">
        <span className="text-[11px] text-[#525953] dark:text-[#9CA39D] font-medium px-2">Focus:</span>
        <button
          onClick={() => {
            setSelectedTerritory('all');
            focusOnCoordinates(6.6012, 3.344, 13);
          }}
          className="px-2.5 py-1 rounded-full text-[11px] font-medium text-[#080808] dark:text-[#F6F7F5] hover:bg-[#EEF1EC] dark:hover:bg-white/10 transition-colors whitespace-nowrap shrink-0"
        >
          Ikeja
        </button>
        <button
          onClick={() => {
            setSelectedTerritory('all');
            focusOnCoordinates(6.535, 3.355, 13);
          }}
          className="px-2.5 py-1 rounded-full text-[11px] font-medium text-[#080808] dark:text-[#F6F7F5] hover:bg-[#EEF1EC] dark:hover:bg-white/10 transition-colors whitespace-nowrap shrink-0"
        >
          Ladipo
        </button>
        <button
          onClick={() => {
            setSelectedTerritory('all');
            focusOnCoordinates(6.6025, 3.4095, 13);
          }}
          className="px-2.5 py-1 rounded-full text-[11px] font-medium text-[#080808] dark:text-[#F6F7F5] hover:bg-[#EEF1EC] dark:hover:bg-white/10 transition-colors whitespace-nowrap shrink-0"
        >
          Owode Scrap
        </button>
        <button
          onClick={() => {
            setSelectedTerritory('all');
            focusOnCoordinates(6.582, 3.125, 12);
          }}
          className="px-2.5 py-1 rounded-full text-[11px] font-medium text-[#080808] dark:text-[#F6F7F5] hover:bg-[#EEF1EC] dark:hover:bg-white/10 transition-colors whitespace-nowrap shrink-0"
        >
          Agbara
        </button>
        <button
          onClick={() => {
            setSelectedTerritory('nigeria_national');
            focusOnCoordinates(9.082, 8.6753, 6);
          }}
          className="px-3 py-1 rounded-full bg-[#A2CA71] text-[#080808] font-semibold text-[11px] hover:opacity-90 transition-opacity whitespace-nowrap shrink-0"
        >
          Nigeria Overview
        </button>
      </div>
    </div>
  );
};
