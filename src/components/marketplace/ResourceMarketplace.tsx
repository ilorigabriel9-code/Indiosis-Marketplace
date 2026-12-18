import React, { useState, useEffect, useMemo } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useAtlas } from '../../context/AtlasContext';
import { formatNaira } from '../../utils/currency';
import { HeroVectorScene } from '../common/HeroVectorScene';
import {
  Search,
  Plus,
  MapPin,
  CheckCircle2,
  ArrowRight,
  Send,
  Trash2,
  X,
  Building2,
  User as UserIcon,
} from 'lucide-react';
import {
  SupplyListing,
  DemandListing,
} from '../../types/symbiosisRegistry';
import {
  syncMarketplaceFromFirestore,
  getFilteredSupplyListings,
  getFilteredDemandListings,
  publishSupplyListing,
  publishDemandListing,
  removeUserListing,
  createMarketplaceTrade,
} from '../../services/marketplaceService';

interface ResourceMarketplaceProps {
  mode?: 'listings' | 'marketplace';
}

export const ResourceMarketplace: React.FC<ResourceMarketplaceProps> = ({ mode = 'marketplace' }) => {
  const { isAuthenticated, profile, openAuthModal } = useAuth();
  const { setActiveView } = useAtlas();

  const [activeTab, setActiveTab] = useState<'all' | 'supply' | 'demand' | 'mine'>(
    mode === 'listings' ? 'all' : 'supply'
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [refreshTick, setRefreshTick] = useState(0);

  // Sync Firestore listings on mount
  useEffect(() => {
    syncMarketplaceFromFirestore().then(() => setRefreshTick((t) => t + 1));
  }, []);

  // Reset tab when switching between prominent listings and full marketplace
  useEffect(() => {
    if (mode === 'listings') {
      setActiveTab('all');
    } else if (activeTab === 'all') {
      setActiveTab('supply');
    }
  }, [mode]);

  // Create Listing Modal state
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [listingType, setListingType] = useState<'supply' | 'demand'>('supply');
  const [postAs, setPostAs] = useState<'business' | 'personal'>('business');
  const [materialName, setMaterialName] = useState('');
  const [materialGrade, setMaterialGrade] = useState('');
  const [quantity, setQuantity] = useState<number>(100);
  const [unit, setUnit] = useState('Tonnes / Year');
  const [priceNgn, setPriceNgn] = useState<number>(45000);
  const [location, setLocation] = useState('');
  const [isSubmittingListing, setIsSubmittingListing] = useState(false);

  // Listing Detail Modal state
  const [detailTarget, setDetailTarget] = useState<{
    listing: SupplyListing | DemandListing;
    type: 'supply' | 'demand';
  } | null>(null);

  // Trade Offer Modal state
  const [tradeTarget, setTradeTarget] = useState<{
    listing: SupplyListing | DemandListing;
    type: 'supply' | 'demand';
  } | null>(null);
  const [tradeQty, setTradeQty] = useState<number>(100);
  const [tradePrice, setTradePrice] = useState<number>(45000);
  const [tradeLogistics, setTradeLogistics] = useState<'pickup' | 'delivery' | 'flexible'>('pickup');
  const [tradeMessage, setTradeMessage] = useState('');
  const [tradeSubmitting, setTradeSubmitting] = useState(false);
  const [tradeSuccess, setTradeSuccess] = useState(false);

  const supplyListings = useMemo(
    () => getFilteredSupplyListings({ query: searchQuery }),
    [searchQuery, refreshTick]
  );

  const demandListings = useMemo(
    () => getFilteredDemandListings({ query: searchQuery }),
    [searchQuery, refreshTick]
  );

  const mySupply = useMemo(
    () => (profile ? supplyListings.filter((s) => s.ownerUid === profile.uid) : []),
    [supplyListings, profile]
  );

  const myDemand = useMemo(
    () => (profile ? demandListings.filter((d) => d.ownerUid === profile.uid) : []),
    [demandListings, profile]
  );

  const openCreateListing = (defaultType: 'supply' | 'demand' = 'supply') => {
    if (!isAuthenticated || !profile) {
      openAuthModal('signin');
      return;
    }
    setListingType(defaultType);
    setPostAs(profile.hasBusinessProfile ? 'business' : 'personal');
    setLocation(
      profile.hasBusinessProfile
        ? profile.businessCity || profile.businessAddress || profile.personalCity || 'Lagos'
        : profile.personalCity || 'Lagos'
    );
    setMaterialName('');
    setMaterialGrade('');
    setQuantity(100);
    setPriceNgn(45000);
    setIsCreateModalOpen(true);
  };

  const handleOpenTradeModal = (listing: SupplyListing | DemandListing, type: 'supply' | 'demand') => {
    if (!isAuthenticated || !profile) {
      openAuthModal('signin');
      return;
    }
    setTradeTarget({ listing, type });
    setTradeSuccess(false);
    if (type === 'supply') {
      const s = listing as SupplyListing;
      setTradeQty(Math.min(100, s.availableUncommittedQuantity || 100));
      setTradePrice(s.priceUsdPerUnit || 0);
    } else {
      const d = listing as DemandListing;
      setTradeQty(Math.min(100, d.requiredQuantity || 100));
      setTradePrice(d.maxAcceptableDeliveredCostUsd || 0);
    }
    setTradeMessage('');
  };

  const handleCreateListingSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isAuthenticated || !profile) {
      openAuthModal('signin');
      return;
    }
    setIsSubmittingListing(true);

    const useBusiness = postAs === 'business' && profile.hasBusinessProfile && profile.orgName;
    const displaySenderName = useBusiness ? profile.orgName : profile.displayName;
    const resolvedLocation = location.trim() || profile.businessCity || profile.personalCity || 'Lagos';

    try {
      if (listingType === 'supply') {
        await publishSupplyListing({
          ownerUid: profile.uid,
          profileType: useBusiness ? 'business' : 'personal',
          facilityId: profile.facilities[0] || `fac-${profile.uid.slice(0, 6)}`,
          facilityName: displaySenderName,
          processId: 'proc-default',
          processName: 'Direct Supply',
          materialTypeId: `mat-${Date.now().toString(36)}`,
          materialName: materialName.trim(),
          materialGrade: materialGrade.trim() || 'Standard commercial grade',
          physicalCondition: 'bulk_solid',
          totalAvailableQuantity: Number(quantity),
          unit,
          frequency: 'continuous',
          collectionLocation: resolvedLocation,
          priceUsdPerUnit: Number(priceNgn),
          commercialTerms: 'fixed_price',
          qualitySpecifications: {},
          maxContaminants: {},
          handlingRequirements: [],
          safetyRestrictions: [],
          provenanceTier: 'reported',
          evidenceRefs: [],
          status: 'active',
          lastConfirmedDate: new Date().toISOString().split('T')[0],
        });
      } else {
        await publishDemandListing({
          ownerUid: profile.uid,
          profileType: useBusiness ? 'business' : 'personal',
          facilityId: profile.facilities[0] || `fac-${profile.uid.slice(0, 6)}`,
          facilityName: displaySenderName,
          materialTypeId: `mat-${Date.now().toString(36)}`,
          materialName: materialName.trim(),
          acceptableGrades: [materialGrade.trim() || 'Standard grade'],
          requiredQuantity: Number(quantity),
          unit,
          recurrence: 'continuous',
          maxAcceptableDeliveredCostUsd: Number(priceNgn),
          receivingLocation: resolvedLocation,
          receivingWindow: 'Standard Business Hours',
          mandatorySpecifications: {},
          maxContaminantThresholds: {},
          permittedPretreatment: [],
          provenanceTier: 'reported',
          status: 'active',
          lastConfirmedDate: new Date().toISOString().split('T')[0],
        });
      }

      setRefreshTick((t) => t + 1);
      setIsCreateModalOpen(false);
    } finally {
      setIsSubmittingListing(false);
    }
  };

  const handleTradeSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!tradeTarget || !profile) return;
    setTradeSubmitting(true);

    const myName =
      profile.hasBusinessProfile && profile.orgName ? profile.orgName : profile.displayName;
    const isSupply = tradeTarget.type === 'supply';
    const targetOwnerUid = tradeTarget.listing.ownerUid || `seed-${tradeTarget.listing.facilityId}`;
    const targetOwnerName = tradeTarget.listing.facilityName;

    try {
      await createMarketplaceTrade({
        listingId: tradeTarget.listing.id,
        listingType: tradeTarget.type,
        materialName: tradeTarget.listing.materialName,
        buyerUid: isSupply ? profile.uid : targetOwnerUid,
        buyerName: isSupply ? myName : targetOwnerName,
        sellerUid: isSupply ? targetOwnerUid : profile.uid,
        sellerName: isSupply ? targetOwnerName : myName,
        initiatorUid: profile.uid,
        quantity: Number(tradeQty),
        unit: tradeTarget.listing.unit,
        offeredPricePerUnit: Number(tradePrice),
        logisticsPreference: tradeLogistics,
        notes: tradeMessage.trim(),
        initialMessage:
          tradeMessage.trim() ||
          `Offer for ${tradeQty} ${tradeTarget.listing.unit} of ${tradeTarget.listing.materialName} at ${formatNaira(tradePrice)} / unit.`,
      });

      setTradeSuccess(true);
      setTimeout(() => {
        setTradeTarget(null);
        setTradeSuccess(false);
        setActiveView('trades');
      }, 1100);
    } finally {
      setTradeSubmitting(false);
    }
  };

  const handleDeleteListing = async (id: string, type: 'supply' | 'demand') => {
    await removeUserListing(id, type);
    setRefreshTick((t) => t + 1);
  };

  // Unified list for 'all' tab on prominent Listings page
  const combinedListings = useMemo(() => {
    const sItems = supplyListings.map((s) => ({ kind: 'supply' as const, item: s }));
    const dItems = demandListings.map((d) => ({ kind: 'demand' as const, item: d }));
    return [...sItems, ...dItems].sort(
      (a, b) => new Date(b.item.createdAt).getTime() - new Date(a.item.createdAt).getTime()
    );
  }, [supplyListings, demandListings]);

  const renderSupplyCard = (listing: SupplyListing, showDelete = false) => (
    <article
      key={listing.id}
      role="button"
      tabIndex={0}
      onClick={() => setDetailTarget({ listing, type: 'supply' })}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          setDetailTarget({ listing, type: 'supply' });
        }
      }}
      className="p-5 sm:p-6 bg-white dark:bg-[#121412] border border-[#080808]/[0.08] dark:border-white/[0.1] rounded-3xl flex flex-col justify-between gap-4 shadow-[0_2px_12px_rgba(8,8,8,0.03)] hover:border-[#387F39] dark:hover:border-[#A2CA71] transition-colors cursor-pointer text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#387F39] dark:focus-visible:ring-[#A2CA71]"
    >
      <div className="space-y-2.5">
        <h3 className="font-display text-lg font-semibold text-[#080808] dark:text-white leading-snug">
          {listing.materialName}
        </h3>

        <p className="text-xs text-[#525953] dark:text-[#9CA39D] line-clamp-2 leading-relaxed">
          {listing.materialGrade || 'Supply listing available for direct trade.'}
        </p>
      </div>

      <div className="pt-3 border-t border-[#080808]/[0.06] dark:border-white/[0.08] flex items-center justify-between gap-3">
        <div className="flex items-center gap-1.5 text-xs text-[#525953] dark:text-[#9CA39D] min-w-0">
          <MapPin className="w-3.5 h-3.5 shrink-0 text-[#387F39] dark:text-[#A2CA71]" />
          <span className="truncate">{listing.collectionLocation}</span>
        </div>

        {showDelete ? (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              handleDeleteListing(listing.id, 'supply');
            }}
            className="px-3.5 py-2 rounded-full bg-rose-500/10 text-rose-700 dark:text-rose-400 text-xs font-medium flex items-center gap-1.5 hover:bg-rose-500/20 whitespace-nowrap shrink-0"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Remove</span>
          </button>
        ) : (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              handleOpenTradeModal(listing, 'supply');
            }}
            className="px-4 py-2 bg-[#387F39] hover:bg-[#2E6B30] text-white dark:bg-[#A2CA71] dark:text-[#080808] rounded-full text-xs font-semibold flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0"
          >
            <span>Buy Supply</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        )}
      </div>
    </article>
  );

  const renderDemandCard = (demand: DemandListing, showDelete = false) => (
    <article
      key={demand.id}
      role="button"
      tabIndex={0}
      onClick={() => setDetailTarget({ listing: demand, type: 'demand' })}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          setDetailTarget({ listing: demand, type: 'demand' });
        }
      }}
      className="p-5 sm:p-6 bg-white dark:bg-[#121412] border border-[#080808]/[0.08] dark:border-white/[0.1] rounded-3xl flex flex-col justify-between gap-4 shadow-[0_2px_12px_rgba(8,8,8,0.03)] hover:border-[#F4CE14] dark:hover:border-[#F4CE14]/80 transition-colors cursor-pointer text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F4CE14]"
    >
      <div className="space-y-2.5">
        <h3 className="font-display text-lg font-semibold text-[#080808] dark:text-white leading-snug">
          {demand.materialName}
        </h3>

        <p className="text-xs text-[#525953] dark:text-[#9CA39D] line-clamp-2 leading-relaxed">
          {demand.acceptableGrades && demand.acceptableGrades.length > 0
            ? demand.acceptableGrades.join(' · ')
            : 'Buyer demand request seeking verified regional supply.'}
        </p>
      </div>

      <div className="pt-3 border-t border-[#080808]/[0.06] dark:border-white/[0.08] flex items-center justify-between gap-3">
        <div className="flex items-center gap-1.5 text-xs text-[#525953] dark:text-[#9CA39D] min-w-0">
          <MapPin className="w-3.5 h-3.5 shrink-0 text-[#F4CE14]" />
          <span className="truncate">{demand.receivingLocation}</span>
        </div>

        {showDelete ? (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              handleDeleteListing(demand.id, 'demand');
            }}
            className="px-3.5 py-2 rounded-full bg-rose-500/10 text-rose-700 dark:text-rose-400 text-xs font-medium flex items-center gap-1.5 hover:bg-rose-500/20 whitespace-nowrap shrink-0"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Remove</span>
          </button>
        ) : (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              handleOpenTradeModal(demand, 'demand');
            }}
            className="px-4 py-2 bg-[#080808] hover:bg-[#222622] text-white dark:bg-[#F4CE14] dark:text-[#080808] rounded-full text-xs font-semibold flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0"
          >
            <span>Fill Demand</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        )}
      </div>
    </article>
  );

  return (
    <div className="w-full space-y-6">
      {/* Full-Hero Animated Canvas with Header & Body Text */}
      <HeroVectorScene
        variant={mode === 'listings' ? 'listings' : 'marketplace'}
        title={mode === 'listings' ? 'Material Supply & Demand Listings' : 'Marketplace'}
        description={
          mode === 'listings'
            ? 'Browse active supply and buyer requests from local businesses and traders, or enter the marketplace to post and trade.'
            : 'Post your supply or demand, connect with verified regional businesses, and trade directly.'
        }
        activeTab={activeTab}
        onAction={(action, payload) => {
          if (action === 'filter' && (payload === 'all' || payload === 'supply' || payload === 'demand')) {
            if (mode === 'marketplace' && payload === 'all') {
              setActiveTab('supply');
            } else {
              setActiveTab(payload);
            }
          } else if (action === 'marketplace') {
            setActiveView('marketplace');
          } else if (action === 'create') {
            openCreateListing('supply');
          } else if (action === 'trades') {
            setActiveView('trades');
          }
        }}
      />

      {/* Search, Tabs & Quick Actions Bar */}
      <div className="bg-white dark:bg-[#121412] rounded-3xl border border-[#080808]/[0.08] dark:border-white/[0.1] p-4 sm:p-5 flex flex-col xl:flex-row xl:items-center justify-between gap-3.5">
        <div className="flex flex-wrap items-center gap-3">
          <div className="inline-flex flex-wrap items-center p-1 rounded-full bg-[#EEF1EC] dark:bg-[#1B1F1B]">
            {mode === 'listings' && (
              <button
                onClick={() => setActiveTab('all')}
                className={`px-4 py-2 rounded-full text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  activeTab === 'all'
                    ? 'bg-[#A2CA71] text-[#080808] shadow-xs font-semibold'
                    : 'text-[#525953] dark:text-[#9CA39D] hover:text-[#080808] dark:hover:text-white'
                }`}
              >
                <span className="tabular-nums">All ({combinedListings.length})</span>
              </button>
            )}
            <button
              onClick={() => setActiveTab('supply')}
              className={`px-4 py-2 rounded-full text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                activeTab === 'supply'
                  ? 'bg-[#A2CA71] text-[#080808] shadow-xs font-semibold'
                  : 'text-[#525953] dark:text-[#9CA39D] hover:text-[#080808] dark:hover:text-white'
              }`}
            >
              <span className="tabular-nums">Supply ({supplyListings.length})</span>
            </button>
            <button
              onClick={() => setActiveTab('demand')}
              className={`px-4 py-2 rounded-full text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                activeTab === 'demand'
                  ? 'bg-[#A2CA71] text-[#080808] shadow-xs font-semibold'
                  : 'text-[#525953] dark:text-[#9CA39D] hover:text-[#080808] dark:hover:text-white'
              }`}
            >
              <span className="tabular-nums">Demand ({demandListings.length})</span>
            </button>
            {mode === 'marketplace' && isAuthenticated && (
              <button
                onClick={() => setActiveTab('mine')}
                className={`px-4 py-2 rounded-full text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  activeTab === 'mine'
                    ? 'bg-[#A2CA71] text-[#080808] shadow-xs font-semibold'
                    : 'text-[#525953] dark:text-[#9CA39D] hover:text-[#080808] dark:hover:text-white'
                }`}
              >
                <span className="tabular-nums">My Listings ({mySupply.length + myDemand.length})</span>
              </button>
            )}
          </div>

          <div className="relative flex-1 min-w-[220px] sm:w-64">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#525953] dark:text-[#9CA39D]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search material, location, company..."
              className="w-full pl-10 pr-4 py-2 bg-[#EEF1EC] dark:bg-[#1B1F1B] rounded-full text-xs text-[#080808] dark:text-white placeholder:text-[#525953] dark:placeholder:text-[#9CA39D] focus:outline-none focus:ring-2 focus:ring-[#387F39] dark:focus:ring-[#A2CA71]"
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {mode === 'listings' && (
            <button
              onClick={() => setActiveView('marketplace')}
              className="px-4 py-2 bg-[#F4CE14] hover:brightness-95 text-[#080808] rounded-full text-xs font-semibold flex items-center gap-1.5 transition-all whitespace-nowrap shrink-0"
            >
              <span>Enter Marketplace</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}

          <button
            onClick={() => openCreateListing('supply')}
            className={`px-4 py-2 rounded-full text-xs font-semibold flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 ${
              mode === 'marketplace'
                ? 'bg-[#387F39] hover:bg-[#2E6B30] text-white dark:bg-[#F4CE14] dark:text-[#080808]'
                : 'bg-[#080808] text-white dark:bg-[#A2CA71] dark:text-[#080808] hover:opacity-90'
            }`}
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Post Listing</span>
          </button>

          <button
            onClick={() => setActiveView('regional')}
            className="px-4 py-2 rounded-full border border-[#080808]/[0.14] dark:border-white/[0.14] text-xs font-medium text-[#080808] dark:text-[#D1D5D1] hover:border-[#387F39] dark:hover:border-[#A2CA71] flex items-center gap-1.5 whitespace-nowrap shrink-0"
          >
            <MapPin className="w-3.5 h-3.5 text-[#387F39] dark:text-[#A2CA71]" />
            <span>Regional Map</span>
          </button>
        </div>
      </div>

      {/* Listings Grid */}
      {activeTab === 'all' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {combinedListings.map(({ kind, item }) =>
            kind === 'supply'
              ? renderSupplyCard(item as SupplyListing)
              : renderDemandCard(item as DemandListing)
          )}
        </div>
      )}

      {activeTab === 'supply' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {supplyListings.map((listing) => renderSupplyCard(listing))}
        </div>
      )}

      {activeTab === 'demand' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {demandListings.map((demand) => renderDemandCard(demand))}
        </div>
      )}

      {activeTab === 'mine' && (
        <div className="space-y-4">
          {mySupply.length + myDemand.length === 0 ? (
            <div className="bg-white dark:bg-[#121412] rounded-3xl border border-[#080808]/[0.08] dark:border-white/[0.1] p-10 text-center space-y-3">
              <p className="text-sm text-[#525953] dark:text-[#9CA39D]">
                You haven't posted any supply or demand listings yet.
              </p>
              <button
                onClick={() => openCreateListing('supply')}
                className="px-5 py-2.5 rounded-full bg-[#387F39] text-white dark:bg-[#A2CA71] dark:text-[#080808] text-xs font-semibold inline-flex items-center gap-1.5"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Create First Listing</span>
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {mySupply.map((s) => renderSupplyCard(s, true))}
              {myDemand.map((d) => renderDemandCard(d, true))}
            </div>
          )}
        </div>
      )}

      {/* Full Listing Details Modal */}
      {detailTarget && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/55 backdrop-blur-xs"
          onClick={() => setDetailTarget(null)}
        >
          <div
            className="relative w-full max-w-lg bg-white dark:bg-[#121412] border border-[#080808]/[0.1] dark:border-white/[0.12] rounded-3xl shadow-2xl overflow-hidden p-6 sm:p-7 space-y-5 max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {(() => {
              const isSupply = detailTarget.type === 'supply';
              const s = isSupply ? (detailTarget.listing as SupplyListing) : null;
              const d = !isSupply ? (detailTarget.listing as DemandListing) : null;
              const isOwner = Boolean(profile && detailTarget.listing.ownerUid === profile.uid);

              return (
                <>
                  <div className="flex items-start justify-between gap-3">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 text-xs">
                        <span
                          className={`font-semibold ${
                            isSupply
                              ? 'text-[#387F39] dark:text-[#A2CA71]'
                              : 'text-[#7A6200] dark:text-[#F4CE14]'
                          }`}
                        >
                          {isSupply ? 'Supply Listing' : 'Demand Request'}
                        </span>
                        <span aria-hidden="true" className="text-[#525953] dark:text-[#9CA39D]">·</span>
                        <span className="text-[#525953] dark:text-[#9CA39D]">
                          {detailTarget.listing.profileType === 'personal' ? 'Personal' : 'Business'}
                        </span>
                      </div>
                      <h3 className="font-display text-2xl font-semibold text-[#080808] dark:text-white leading-snug">
                        {detailTarget.listing.materialName}
                      </h3>
                      <p className="text-xs font-medium text-[#525953] dark:text-[#9CA39D]">
                        {detailTarget.listing.facilityName}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => setDetailTarget(null)}
                      aria-label="Close details"
                      className="w-8 h-8 rounded-full bg-[#EEF1EC] dark:bg-[#1B1F1B] flex items-center justify-center text-[#525953] dark:text-[#9CA39D] hover:text-[#080808] dark:hover:text-white shrink-0"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Description / Specifications */}
                  <div className="space-y-1 text-xs">
                    <span className="font-medium text-[#525953] dark:text-[#9CA39D]">
                      Description & Specifications
                    </span>
                    <p className="text-sm text-[#080808] dark:text-[#E5E8E4] leading-relaxed">
                      {s
                        ? s.materialGrade || 'Standard commercial industrial material lot.'
                        : d?.acceptableGrades?.join(' · ') || 'Standard commercial buyer specification.'}
                    </p>
                  </div>

                  {/* Core Quantity, Price, Frequency, Address Grid */}
                  <div className="grid grid-cols-2 gap-3.5 p-4 bg-[#EEF1EC] dark:bg-[#1B1F1B] rounded-2xl text-xs">
                    <div>
                      <span className="text-[11px] text-[#525953] dark:text-[#9CA39D] block">
                        {isSupply ? 'Available Quantity' : 'Required Quantity'}
                      </span>
                      <span className="font-mono font-semibold text-[#080808] dark:text-white tabular-nums mt-0.5 block">
                        {s
                          ? `${s.availableUncommittedQuantity.toLocaleString()} ${s.unit}`
                          : `${d?.requiredQuantity.toLocaleString()} ${d?.unit}`}
                      </span>
                    </div>

                    <div>
                      <span className="text-[11px] text-[#525953] dark:text-[#9CA39D] block">
                        {isSupply ? 'Unit Price' : 'Target Budget'}
                      </span>
                      <span className="font-mono font-semibold text-[#387F39] dark:text-[#A2CA71] tabular-nums mt-0.5 block">
                        {s
                          ? s.priceUsdPerUnit
                            ? `${formatNaira(s.priceUsdPerUnit)} / unit`
                            : 'Negotiable'
                          : d?.maxAcceptableDeliveredCostUsd
                          ? `${formatNaira(d.maxAcceptableDeliveredCostUsd)} / unit`
                          : 'Open Offer'}
                      </span>
                    </div>

                    <div>
                      <span className="text-[11px] text-[#525953] dark:text-[#9CA39D] block">
                        {isSupply ? 'Supply Frequency' : 'Recurrence'}
                      </span>
                      <span className="font-medium capitalize text-[#080808] dark:text-white mt-0.5 block">
                        {s ? s.frequency : d?.recurrence}
                      </span>
                    </div>

                    <div>
                      <span className="text-[11px] text-[#525953] dark:text-[#9CA39D] block">
                        Confirmed Date
                      </span>
                      <span className="font-mono text-[#080808] dark:text-white tabular-nums mt-0.5 block">
                        {detailTarget.listing.lastConfirmedDate}
                      </span>
                    </div>

                    <div className="col-span-2 pt-2 border-t border-[#080808]/[0.06] dark:border-white/[0.08]">
                      <span className="text-[11px] text-[#525953] dark:text-[#9CA39D] block">
                        {isSupply ? 'Collection Address' : 'Receiving Address'}
                      </span>
                      <div className="flex items-center gap-1.5 font-medium text-[#080808] dark:text-white mt-0.5">
                        <MapPin className="w-3.5 h-3.5 shrink-0 text-[#387F39] dark:text-[#A2CA71]" />
                        <span>{s ? s.collectionLocation : d?.receivingLocation}</span>
                      </div>
                      {d?.receivingWindow && (
                        <span className="text-[11px] text-[#525953] dark:text-[#9CA39D] block mt-1">
                          Receiving window: {d.receivingWindow}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Modal Footer Actions */}
                  <div className="pt-2 flex flex-wrap items-center justify-between gap-2.5">
                    {isOwner ? (
                      <button
                        type="button"
                        onClick={async () => {
                          await handleDeleteListing(detailTarget.listing.id, detailTarget.type);
                          setDetailTarget(null);
                        }}
                        className="px-4 py-2.5 rounded-full bg-rose-500/10 text-rose-700 dark:text-rose-400 text-xs font-semibold flex items-center gap-1.5 hover:bg-rose-500/20"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Remove Listing</span>
                      </button>
                    ) : (
                      <span className="text-[11px] text-[#525953] dark:text-[#9CA39D]">
                        Direct marketplace exchange
                      </span>
                    )}

                    <div className="flex items-center gap-2 ml-auto">
                      <button
                        type="button"
                        onClick={() => setDetailTarget(null)}
                        className="px-4 py-2.5 rounded-full border border-[#080808]/[0.12] dark:border-white/[0.14] text-xs font-medium text-[#333833] dark:text-[#D1D5D1]"
                      >
                        Close
                      </button>
                      {!isOwner && (
                        <button
                          type="button"
                          onClick={() => {
                            const target = detailTarget;
                            setDetailTarget(null);
                            handleOpenTradeModal(target.listing, target.type);
                          }}
                          className={`px-5 py-2.5 rounded-full text-xs font-semibold flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 ${
                            isSupply
                              ? 'bg-[#387F39] hover:bg-[#2E6B30] text-white dark:bg-[#A2CA71] dark:text-[#080808]'
                              : 'bg-[#080808] hover:bg-[#222622] text-white dark:bg-[#F4CE14] dark:text-[#080808]'
                          }`}
                        >
                          <span>{isSupply ? 'Buy Supply' : 'Fill Demand'}</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                </>
              );
            })()}
          </div>
        </div>
      )}

      {/* Trade Offer Modal */}
      {tradeTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/55 backdrop-blur-xs">
          <div className="relative w-full max-w-md bg-white dark:bg-[#121412] border border-[#080808]/[0.1] dark:border-white/[0.12] rounded-3xl shadow-2xl overflow-hidden p-6 space-y-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="text-xs font-semibold text-[#387F39] dark:text-[#A2CA71]">
                  {tradeTarget.type === 'supply' ? 'Buy / Request Supply' : 'Offer Material Supply'}
                </span>
                <h3 className="font-display text-xl font-semibold text-[#080808] dark:text-white mt-0.5">
                  {tradeTarget.listing.materialName}
                </h3>
                <p className="text-xs text-[#525953] dark:text-[#9CA39D] mt-0.5">
                  With {tradeTarget.listing.facilityName}
                </p>
              </div>
              <button
                onClick={() => setTradeTarget(null)}
                className="w-8 h-8 rounded-full bg-[#EEF1EC] dark:bg-[#1B1F1B] flex items-center justify-center text-[#525953] dark:text-[#9CA39D] hover:text-[#080808] dark:hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {tradeSuccess ? (
              <div className="p-6 bg-[#A2CA71]/25 text-[#080808] dark:text-white rounded-2xl space-y-2 text-center">
                <CheckCircle2 className="w-8 h-8 mx-auto text-[#387F39] dark:text-[#A2CA71]" />
                <h4 className="font-display font-semibold text-base">Trade Offer Sent</h4>
                <p className="text-xs text-[#333833] dark:text-[#D1D5D1]">
                  Opening your active trades...
                </p>
              </div>
            ) : (
              <form onSubmit={handleTradeSubmit} className="space-y-4 text-xs">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-medium text-[#525953] dark:text-[#9CA39D] mb-1">
                      Quantity ({tradeTarget.listing.unit})
                    </label>
                    <input
                      type="number"
                      required
                      min={1}
                      value={tradeQty}
                      onChange={(e) => setTradeQty(Number(e.target.value))}
                      className="w-full px-3.5 py-2.5 bg-[#EEF1EC] dark:bg-[#1B1F1B] rounded-2xl font-mono text-[#080808] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#387F39] dark:focus:ring-[#A2CA71]"
                    />
                  </div>
                  <div>
                    <label className="block font-medium text-[#525953] dark:text-[#9CA39D] mb-1">
                      Offer Price (₦ / unit)
                    </label>
                    <input
                      type="number"
                      min={0}
                      value={tradePrice}
                      onChange={(e) => setTradePrice(Number(e.target.value))}
                      className="w-full px-3.5 py-2.5 bg-[#EEF1EC] dark:bg-[#1B1F1B] rounded-2xl font-mono text-[#080808] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#387F39] dark:focus:ring-[#A2CA71]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-medium text-[#525953] dark:text-[#9CA39D] mb-1">
                    Logistics
                  </label>
                  <select
                    value={tradeLogistics}
                    onChange={(e) => setTradeLogistics(e.target.value as 'pickup' | 'delivery' | 'flexible')}
                    className="w-full px-3.5 py-2.5 bg-[#EEF1EC] dark:bg-[#1B1F1B] rounded-2xl text-[#080808] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#387F39] dark:focus:ring-[#A2CA71]"
                  >
                    <option value="pickup">Buyer Pickup</option>
                    <option value="delivery">Seller Delivery</option>
                    <option value="flexible">Flexible / Discuss</option>
                  </select>
                </div>

                <div>
                  <label className="block font-medium text-[#525953] dark:text-[#9CA39D] mb-1">
                    Message
                  </label>
                  <textarea
                    rows={3}
                    value={tradeMessage}
                    onChange={(e) => setTradeMessage(e.target.value)}
                    placeholder="Add pickup schedule, questions, or delivery terms..."
                    className="w-full px-3.5 py-2.5 bg-[#EEF1EC] dark:bg-[#1B1F1B] rounded-2xl text-[#080808] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#387F39] dark:focus:ring-[#A2CA71]"
                  />
                </div>

                <div className="pt-2 flex items-center justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setTradeTarget(null)}
                    className="px-4 py-2.5 rounded-full border border-[#080808]/[0.12] dark:border-white/[0.14] text-xs font-medium text-[#333833] dark:text-[#D1D5D1]"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={tradeSubmitting}
                    className="px-5 py-2.5 bg-[#387F39] text-white dark:bg-[#F4CE14] dark:text-[#080808] rounded-full text-xs font-semibold flex items-center gap-1.5 disabled:opacity-50"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>{tradeSubmitting ? 'Sending...' : 'Send Trade Offer'}</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      {/* Create Listing Modal */}
      {isCreateModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/55 backdrop-blur-xs">
          <div className="relative w-full max-w-lg bg-white dark:bg-[#121412] border border-[#080808]/[0.1] dark:border-white/[0.12] rounded-3xl shadow-2xl overflow-hidden p-6 space-y-5 max-h-[90vh] overflow-y-auto">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="font-display text-xl font-semibold text-[#080808] dark:text-white">
                  Create Marketplace Listing
                </h3>
                <p className="text-xs text-[#525953] dark:text-[#9CA39D] mt-0.5">
                  Post materials you want to sell or materials you need to buy
                </p>
              </div>
              <button
                onClick={() => setIsCreateModalOpen(false)}
                className="w-8 h-8 rounded-full bg-[#EEF1EC] dark:bg-[#1B1F1B] flex items-center justify-center text-[#525953] dark:text-[#9CA39D] hover:text-[#080808] dark:hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleCreateListingSubmit} className="space-y-4 text-xs">
              {/* Supply vs Demand */}
              <div className="grid grid-cols-2 p-1 rounded-full bg-[#EEF1EC] dark:bg-[#1B1F1B]">
                <button
                  type="button"
                  onClick={() => setListingType('supply')}
                  className={`py-2 rounded-full text-xs font-medium transition-colors ${
                    listingType === 'supply'
                      ? 'bg-[#A2CA71] text-[#080808] shadow-xs font-semibold'
                      : 'text-[#525953] dark:text-[#9CA39D]'
                  }`}
                >
                  Supply (Selling)
                </button>
                <button
                  type="button"
                  onClick={() => setListingType('demand')}
                  className={`py-2 rounded-full text-xs font-medium transition-colors ${
                    listingType === 'demand'
                      ? 'bg-[#F4CE14] text-[#080808] shadow-xs font-semibold'
                      : 'text-[#525953] dark:text-[#9CA39D]'
                  }`}
                >
                  Demand (Buying)
                </button>
              </div>

              {/* Post As Personal vs Business */}
              {profile && (
                <div>
                  <label className="block font-medium text-[#525953] dark:text-[#9CA39D] mb-1.5">
                    Post As
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setPostAs('personal')}
                      className={`p-2.5 rounded-2xl flex items-center gap-2 text-left transition-colors ${
                        postAs === 'personal'
                          ? 'bg-[#387F39] text-white dark:bg-[#A2CA71] dark:text-[#080808]'
                          : 'bg-[#EEF1EC] dark:bg-[#1B1F1B] text-[#333833] dark:text-[#D1D5D1]'
                      }`}
                    >
                      <UserIcon className="w-3.5 h-3.5 shrink-0" />
                      <span className="truncate font-medium">{profile.displayName}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        if (!profile.hasBusinessProfile) {
                          setIsCreateModalOpen(false);
                          setActiveView('profile');
                          return;
                        }
                        setPostAs('business');
                      }}
                      className={`p-2.5 rounded-2xl flex items-center gap-2 text-left transition-colors ${
                        postAs === 'business' && profile.hasBusinessProfile
                          ? 'bg-[#387F39] text-white dark:bg-[#A2CA71] dark:text-[#080808]'
                          : 'bg-[#EEF1EC] dark:bg-[#1B1F1B] text-[#333833] dark:text-[#D1D5D1]'
                      }`}
                    >
                      <Building2 className="w-3.5 h-3.5 shrink-0" />
                      <span className="truncate font-medium">
                        {profile.hasBusinessProfile ? profile.orgName : '+ Add Business'}
                      </span>
                    </button>
                  </div>
                </div>
              )}

              <div>
                <label className="block font-medium text-[#525953] dark:text-[#9CA39D] mb-1">
                  Material / Commodity Name *
                </label>
                <input
                  type="text"
                  required
                  value={materialName}
                  onChange={(e) => setMaterialName(e.target.value)}
                  placeholder="e.g. Spent Brewer Grain, rPET Flakes, Scrap Steel..."
                  className="w-full px-3.5 py-2.5 bg-[#EEF1EC] dark:bg-[#1B1F1B] rounded-2xl text-[#080808] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#387F39] dark:focus:ring-[#A2CA71]"
                />
              </div>

              <div>
                <label className="block font-medium text-[#525953] dark:text-[#9CA39D] mb-1">
                  Grade / Short Description
                </label>
                <input
                  type="text"
                  value={materialGrade}
                  onChange={(e) => setMaterialGrade(e.target.value)}
                  placeholder="e.g. Clean sorted flakes, dry bulk..."
                  className="w-full px-3.5 py-2.5 bg-[#EEF1EC] dark:bg-[#1B1F1B] rounded-2xl text-[#080808] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#387F39] dark:focus:ring-[#A2CA71]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-medium text-[#525953] dark:text-[#9CA39D] mb-1">
                    Quantity *
                  </label>
                  <input
                    type="number"
                    required
                    min={1}
                    value={quantity}
                    onChange={(e) => setQuantity(Number(e.target.value))}
                    className="w-full px-3.5 py-2.5 bg-[#EEF1EC] dark:bg-[#1B1F1B] rounded-2xl font-mono text-[#080808] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#387F39] dark:focus:ring-[#A2CA71]"
                  />
                </div>
                <div>
                  <label className="block font-medium text-[#525953] dark:text-[#9CA39D] mb-1">
                    Unit
                  </label>
                  <input
                    type="text"
                    required
                    value={unit}
                    onChange={(e) => setUnit(e.target.value)}
                    placeholder="Tonnes / Year"
                    className="w-full px-3.5 py-2.5 bg-[#EEF1EC] dark:bg-[#1B1F1B] rounded-2xl text-[#080808] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#387F39] dark:focus:ring-[#A2CA71]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-medium text-[#525953] dark:text-[#9CA39D] mb-1">
                    {listingType === 'supply' ? 'Price (₦ / Unit)' : 'Max Budget (₦ / Unit)'}
                  </label>
                  <input
                    type="number"
                    min={0}
                    value={priceNgn}
                    onChange={(e) => setPriceNgn(Number(e.target.value))}
                    className="w-full px-3.5 py-2.5 bg-[#EEF1EC] dark:bg-[#1B1F1B] rounded-2xl font-mono text-[#080808] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#387F39] dark:focus:ring-[#A2CA71]"
                  />
                </div>
                <div>
                  <label className="block font-medium text-[#525953] dark:text-[#9CA39D] mb-1">
                    Location *
                  </label>
                  <input
                    type="text"
                    required
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="Ikeja, Lagos"
                    className="w-full px-3.5 py-2.5 bg-[#EEF1EC] dark:bg-[#1B1F1B] rounded-2xl text-[#080808] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#387F39] dark:focus:ring-[#A2CA71]"
                  />
                </div>
              </div>

              <div className="pt-2 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsCreateModalOpen(false)}
                  className="px-4 py-2.5 rounded-full border border-[#080808]/[0.12] dark:border-white/[0.14] text-xs font-medium text-[#333833] dark:text-[#D1D5D1]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmittingListing}
                  className="px-5 py-2.5 bg-[#387F39] text-white dark:bg-[#F4CE14] dark:text-[#080808] rounded-full text-xs font-semibold disabled:opacity-50"
                >
                  {isSubmittingListing ? 'Publishing...' : 'Publish Listing'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
