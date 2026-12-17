/**
 * Indiosis Marketplace & Trading Service
 * Persists Supply Listings, Demand Listings, and Trades to Cloud Firestore
 * with seamless local fallback for unauthenticated / demo sessions.
 */

import {
  collection,
  doc,
  getDocs,
  setDoc,
  updateDoc,
  deleteDoc,
  query,
  where,
  limit,
  orderBy,
} from 'firebase/firestore';
import { auth, db, publicDb } from '../firebase/config';
import { handleFirestoreError, OperationType } from '../firebase/errorHandling';
import {
  SupplyListing,
  DemandListing,
  MarketplaceTrade,
  MarketplaceTradeStatus,
  TradeMessage,
  DataProvenanceTier,
  ExchangeEnquiry,
} from '../types/symbiosisRegistry';
import {
  INITIAL_SUPPLY_LISTINGS,
  INITIAL_DEMAND_LISTINGS,
} from '../data/symbiosisRegistryData';

const LOCAL_SUPPLY_KEY = 'indiosis_custom_supply_v2';
const LOCAL_DEMAND_KEY = 'indiosis_custom_demand_v2';
const LOCAL_TRADES_KEY = 'indiosis_trades_v2';

export const MARKETPLACE_SEED_SUPPLY: SupplyListing[] = [
  ...INITIAL_SUPPLY_LISTINGS,
  {
    id: 'sup-owode-steel-04',
    ownerUid: 'seed-org-owode',
    profileType: 'business',
    facilityId: 'fac-owode-scrap',
    facilityName: 'Owode Onirin Scrap Steel Aggregation Yard',
    processId: 'proc-owode-shear',
    processName: 'Hydraulic Cold Shearing & Magnetic Sorting',
    materialTypeId: 'mat-hms-steel',
    materialName: 'Heavy Melting Steel Scrap (HMS 1 & 2)',
    materialGrade: 'Foundry Grade 80/20 HMS (>6mm thickness, <0.5% copper/tin)',
    physicalCondition: 'bulk_solid',
    totalAvailableQuantity: 12000,
    committedQuantity: 3500,
    availableUncommittedQuantity: 8500,
    unit: 'Tonnes / Year',
    frequency: 'weekly_campaign',
    collectionLocation: 'Owode Onirin Scrap Market, Ikorodu Road, Lagos',
    priceUsdPerUnit: 310000,
    commercialTerms: 'free_on_board',
    qualitySpecifications: {},
    maxContaminants: {},
    handlingRequirements: ['Flatbed trucks with magnetic crane'],
    safetyRestrictions: ['Non-radioactive scrap'],
    provenanceTier: 'reported',
    evidenceRefs: [],
    status: 'active',
    lastConfirmedDate: '2026-03-02',
    createdAt: '2026-01-14T09:00:00Z',
  },
  {
    id: 'sup-chi-manure-05',
    ownerUid: 'seed-org-chi',
    profileType: 'business',
    facilityId: 'fac-chi-sagamu',
    facilityName: 'CHI Farms Agro-Allied Livestock Complex',
    processId: 'proc-chi-litter',
    processName: 'Deep Litter Poultry Broiler Production',
    materialTypeId: 'mat-poultry-litter',
    materialName: 'Dehydrated Organic Poultry Litter & Manure',
    materialGrade: 'High Nitrogen & Phosphorus Agronomic Grade (<25% moisture)',
    physicalCondition: 'bulk_solid',
    totalAvailableQuantity: 8500,
    committedQuantity: 1200,
    availableUncommittedQuantity: 7300,
    unit: 'Tonnes / Year',
    frequency: 'continuous',
    collectionLocation: 'Sagamu Interchange Highway, Ogun',
    priceUsdPerUnit: 22000,
    commercialTerms: 'negotiable',
    qualitySpecifications: {},
    maxContaminants: {},
    handlingRequirements: ['Covered tipper trucks'],
    safetyRestrictions: ['Biological agro-organic'],
    provenanceTier: 'reported',
    evidenceRefs: [],
    status: 'active',
    lastConfirmedDate: '2026-02-28',
    createdAt: '2026-01-20T11:00:00Z',
  },
];

export const MARKETPLACE_SEED_DEMAND: DemandListing[] = [
  ...INITIAL_DEMAND_LISTINGS,
  {
    id: 'dem-ojo-bsg-03',
    ownerUid: 'seed-org-ojo',
    profileType: 'business',
    facilityId: 'fac-ojo-coop',
    facilityName: 'Ojo Regional Aquaculture & Fishery Cooperative',
    processId: 'proc-ojo-feed-mixing',
    processName: 'Fish & Poultry Mash Compounding',
    materialTypeId: 'mat-spent-grain',
    materialName: 'Brewery Spent Grains or High-Protein Wet Cake',
    acceptableGrades: ['Fresh Brewery Spent Grains (>26% CP dry basis)', 'Dried Sorghum Bagasse'],
    requiredQuantity: 4500,
    unit: 'Tonnes / Year',
    recurrence: 'monthly',
    maxAcceptableDeliveredCostUsd: 38000,
    receivingLocation: 'Badagry Creek Feed Mill Terminal, Ojo, Lagos',
    receivingWindow: 'Tuesdays & Thursdays 08:00 - 18:00 WAT',
    mandatorySpecifications: {},
    maxContaminantThresholds: {},
    permittedPretreatment: ['Mechanical dewatering'],
    provenanceTier: 'reported',
    status: 'active',
    lastConfirmedDate: '2026-03-04',
    createdAt: '2026-02-05T14:00:00Z',
  },
  {
    id: 'dem-foundry-steel-04',
    ownerUid: 'seed-org-mushin',
    profileType: 'business',
    facilityId: 'fac-mushin-foundry',
    facilityName: 'Mushin Metal Fabricators & Foundry Works',
    processId: 'proc-mushin-furnace',
    processName: 'Induction Melting & Cast Iron Ingot Production',
    materialTypeId: 'mat-hms-steel',
    materialName: 'Clean Structural Steel Offcuts & Machined Scrap',
    acceptableGrades: ['HMS 1 Heavy Melting Scrap (>6mm)', 'Clean plate offcuts'],
    requiredQuantity: 3200,
    unit: 'Tonnes / Year',
    recurrence: 'spot_order',
    maxAcceptableDeliveredCostUsd: 325000,
    receivingLocation: 'Agege Motor Road Foundry Gate, Mushin, Lagos',
    receivingWindow: 'Weekdays 07:00 - 19:00 WAT',
    mandatorySpecifications: {},
    maxContaminantThresholds: {},
    permittedPretreatment: ['Shearing to <1m'],
    provenanceTier: 'reported',
    status: 'active',
    lastConfirmedDate: '2026-03-01',
    createdAt: '2026-02-12T08:30:00Z',
  },
];

export const SEED_TRADES: MarketplaceTrade[] = [
  {
    id: 'trade-fmn-nb-01',
    listingId: 'sup-nb-grain-01',
    listingType: 'supply',
    materialName: 'Brewery Spent Grain (Dewatered BSG)',
    buyerUid: 'demo-fmn_milling',
    buyerName: 'Flour Mills of Nigeria Plc',
    sellerUid: 'demo-nb_brewing',
    sellerName: 'Nigerian Breweries Plc',
    initiatorUid: 'demo-fmn_milling',
    quantity: 500,
    unit: 'Tonnes / Year',
    offeredPricePerUnit: 48000,
    logisticsPreference: 'pickup',
    notes: 'Weekly pickup via covered bulk tipper from Ikeja North Silo bay.',
    status: 'accepted',
    messages: [
      {
        id: 'tmsg-01',
        tradeId: 'trade-fmn-nb-01',
        senderUid: 'demo-fmn_milling',
        senderName: 'Flour Mills of Nigeria Plc',
        text: 'We would like to book 500 Tonnes/Year for animal feed compounding with weekly gate pickup.',
        createdAt: '2026-03-02T10:15:00Z',
      },
      {
        id: 'tmsg-02',
        tradeId: 'trade-fmn-nb-01',
        senderUid: 'demo-nb_brewing',
        senderName: 'Nigerian Breweries Plc',
        text: 'Accepted. Loading bay 2 is available Tuesdays and Fridays.',
        createdAt: '2026-03-03T14:20:00Z',
      },
    ],
    createdAt: '2026-03-02T10:15:00Z',
    updatedAt: '2026-03-03T14:20:00Z',
  },
];

function loadLocal<T>(key: string, fallback: T[]): T[] {
  try {
    const raw = localStorage.getItem(key);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch {
    // Ignore
  }
  return fallback;
}

function saveLocal<T>(key: string, data: T[]): void {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch {
    // Ignore
  }
}

let runtimeSupplyListings: SupplyListing[] = [
  ...loadLocal<SupplyListing>(LOCAL_SUPPLY_KEY, []),
  ...MARKETPLACE_SEED_SUPPLY,
];
let runtimeDemandListings: DemandListing[] = [
  ...loadLocal<DemandListing>(LOCAL_DEMAND_KEY, []),
  ...MARKETPLACE_SEED_DEMAND,
];
let runtimeTrades: MarketplaceTrade[] = loadLocal<MarketplaceTrade>(LOCAL_TRADES_KEY, [...SEED_TRADES]);

function deduplicateById<T extends { id: string }>(items: T[]): T[] {
  const seen = new Set<string>();
  return items.filter((item) => {
    if (seen.has(item.id)) return false;
    seen.add(item.id);
    return true;
  });
}

runtimeSupplyListings = deduplicateById(runtimeSupplyListings);
runtimeDemandListings = deduplicateById(runtimeDemandListings);
runtimeTrades = deduplicateById(runtimeTrades);

export interface MarketplaceFilterOptions {
  type?: 'all' | 'supply' | 'demand';
  category?: string;
  query?: string;
  provenanceTier?: DataProvenanceTier | 'all';
  maxPriceUsd?: number;
  minQuantity?: number;
  ownerUid?: string;
}

/**
 * Fetches live supply & demand listings from Cloud Firestore and merges with curated seed data.
 */
export async function syncMarketplaceFromFirestore(): Promise<{
  supply: SupplyListing[];
  demand: DemandListing[];
}> {
  try {
    const [supSnap, demSnap] = await Promise.all([
      getDocs(query(collection(publicDb, 'supplyListings'), limit(100))),
      getDocs(query(collection(publicDb, 'demandListings'), limit(100))),
    ]);

    const remoteSupply = supSnap.docs.map((d) => d.data() as SupplyListing);
    const remoteDemand = demSnap.docs.map((d) => d.data() as DemandListing);

    runtimeSupplyListings = deduplicateById([
      ...remoteSupply,
      ...loadLocal<SupplyListing>(LOCAL_SUPPLY_KEY, []),
      ...MARKETPLACE_SEED_SUPPLY,
    ]);
    runtimeDemandListings = deduplicateById([
      ...remoteDemand,
      ...loadLocal<DemandListing>(LOCAL_DEMAND_KEY, []),
      ...MARKETPLACE_SEED_DEMAND,
    ]);
  } catch (err) {
    console.warn('Marketplace Firestore read fallback to cached listings:', err);
  }

  return {
    supply: [...runtimeSupplyListings],
    demand: [...runtimeDemandListings],
  };
}

export function getFilteredSupplyListings(filters: MarketplaceFilterOptions = {}): SupplyListing[] {
  return runtimeSupplyListings.filter((listing) => {
    if (filters.ownerUid && listing.ownerUid !== filters.ownerUid) return false;
    if (filters.provenanceTier && filters.provenanceTier !== 'all' && listing.provenanceTier !== filters.provenanceTier) {
      return false;
    }
    if (filters.minQuantity && listing.availableUncommittedQuantity < filters.minQuantity) {
      return false;
    }
    if (filters.maxPriceUsd && listing.priceUsdPerUnit && listing.priceUsdPerUnit > filters.maxPriceUsd) {
      return false;
    }
    if (filters.query && filters.query.trim()) {
      const q = filters.query.toLowerCase();
      const matchName = listing.materialName.toLowerCase().includes(q);
      const matchFac = listing.facilityName.toLowerCase().includes(q);
      const matchGrade = (listing.materialGrade || '').toLowerCase().includes(q);
      const matchLoc = (listing.collectionLocation || '').toLowerCase().includes(q);
      if (!matchName && !matchFac && !matchGrade && !matchLoc) return false;
    }
    return true;
  });
}

export function getFilteredDemandListings(filters: MarketplaceFilterOptions = {}): DemandListing[] {
  return runtimeDemandListings.filter((listing) => {
    if (filters.ownerUid && listing.ownerUid !== filters.ownerUid) return false;
    if (filters.provenanceTier && filters.provenanceTier !== 'all' && listing.provenanceTier !== filters.provenanceTier) {
      return false;
    }
    if (filters.minQuantity && listing.requiredQuantity < filters.minQuantity) {
      return false;
    }
    if (filters.query && filters.query.trim()) {
      const q = filters.query.toLowerCase();
      const matchName = listing.materialName.toLowerCase().includes(q);
      const matchFac = listing.facilityName.toLowerCase().includes(q);
      const matchLoc = (listing.receivingLocation || '').toLowerCase().includes(q);
      const matchGrade = (listing.acceptableGrades || []).some((g) => g.toLowerCase().includes(q));
      if (!matchName && !matchFac && !matchLoc && !matchGrade) return false;
    }
    return true;
  });
}

/**
 * Publishes a new supply listing to Firestore (when signed in) and local runtime store.
 */
export async function publishSupplyListing(
  listing: Omit<SupplyListing, 'id' | 'committedQuantity' | 'availableUncommittedQuantity' | 'createdAt'>
): Promise<SupplyListing> {
  const id = `sup-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
  const ownerUid = auth.currentUser?.uid || listing.ownerUid || 'local-user';
  const now = new Date().toISOString();

  const newListing: SupplyListing = {
    id,
    ownerUid: String(ownerUid).slice(0, 128),
    profileType: listing.profileType || 'business',
    facilityId: String(listing.facilityId || 'fac-custom').slice(0, 128),
    facilityName: String(listing.facilityName).slice(0, 200),
    processId: String(listing.processId || 'proc-custom').slice(0, 128),
    processName: String(listing.processName || 'Standard Supply').slice(0, 200),
    materialTypeId: String(listing.materialTypeId || id).slice(0, 128),
    materialName: String(listing.materialName).slice(0, 200),
    materialGrade: String(listing.materialGrade || 'Standard Grade').slice(0, 500),
    physicalCondition: listing.physicalCondition || 'bulk_solid',
    totalAvailableQuantity: Math.max(1, Number(listing.totalAvailableQuantity)),
    committedQuantity: 0,
    availableUncommittedQuantity: Math.max(1, Number(listing.totalAvailableQuantity)),
    unit: String(listing.unit || 'Tonnes').slice(0, 60),
    frequency: listing.frequency || 'continuous',
    collectionLocation: String(listing.collectionLocation || 'Lagos').slice(0, 250),
    priceUsdPerUnit: Math.max(0, Number(listing.priceUsdPerUnit || 0)),
    commercialTerms: listing.commercialTerms || 'fixed_price',
    qualitySpecifications: listing.qualitySpecifications || {},
    maxContaminants: listing.maxContaminants || {},
    handlingRequirements: listing.handlingRequirements || [],
    safetyRestrictions: listing.safetyRestrictions || [],
    provenanceTier: listing.provenanceTier || 'reported',
    evidenceRefs: listing.evidenceRefs || [],
    status: 'active',
    lastConfirmedDate: now.split('T')[0],
    createdAt: now,
  };

  runtimeSupplyListings = deduplicateById([newListing, ...runtimeSupplyListings]);
  saveLocal(LOCAL_SUPPLY_KEY, runtimeSupplyListings.filter((s) => !MARKETPLACE_SEED_SUPPLY.some((m) => m.id === s.id)));

  if (auth.currentUser) {
    try {
      await setDoc(doc(db, 'supplyListings', id), {
        id: newListing.id,
        ownerUid: newListing.ownerUid,
        profileType: newListing.profileType,
        facilityId: newListing.facilityId,
        facilityName: newListing.facilityName,
        materialName: newListing.materialName,
        materialGrade: newListing.materialGrade,
        physicalCondition: newListing.physicalCondition,
        totalAvailableQuantity: newListing.totalAvailableQuantity,
        committedQuantity: newListing.committedQuantity,
        availableUncommittedQuantity: newListing.availableUncommittedQuantity,
        unit: newListing.unit,
        frequency: newListing.frequency,
        collectionLocation: newListing.collectionLocation,
        priceUsdPerUnit: newListing.priceUsdPerUnit,
        commercialTerms: newListing.commercialTerms,
        provenanceTier: newListing.provenanceTier,
        status: newListing.status,
        lastConfirmedDate: newListing.lastConfirmedDate,
        createdAt: newListing.createdAt,
      });
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, `supplyListings/${id}`);
    }
  }

  return newListing;
}

/**
 * Publishes a new demand listing to Firestore (when signed in) and local runtime store.
 */
export async function publishDemandListing(
  listing: Omit<DemandListing, 'id' | 'createdAt'>
): Promise<DemandListing> {
  const id = `dem-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
  const ownerUid = auth.currentUser?.uid || listing.ownerUid || 'local-user';
  const now = new Date().toISOString();

  const newListing: DemandListing = {
    id,
    ownerUid: String(ownerUid).slice(0, 128),
    profileType: listing.profileType || 'business',
    facilityId: String(listing.facilityId || 'fac-custom').slice(0, 128),
    facilityName: String(listing.facilityName).slice(0, 200),
    materialTypeId: String(listing.materialTypeId || id).slice(0, 128),
    materialName: String(listing.materialName).slice(0, 200),
    acceptableGrades: (listing.acceptableGrades || ['Standard Grade']).slice(0, 10),
    requiredQuantity: Math.max(1, Number(listing.requiredQuantity)),
    unit: String(listing.unit || 'Tonnes').slice(0, 60),
    recurrence: listing.recurrence || 'continuous',
    maxAcceptableDeliveredCostUsd: Math.max(0, Number(listing.maxAcceptableDeliveredCostUsd || 0)),
    receivingLocation: String(listing.receivingLocation || 'Lagos').slice(0, 250),
    receivingWindow: String(listing.receivingWindow || 'Standard Business Hours').slice(0, 120),
    mandatorySpecifications: listing.mandatorySpecifications || {},
    maxContaminantThresholds: listing.maxContaminantThresholds || {},
    permittedPretreatment: listing.permittedPretreatment || [],
    provenanceTier: listing.provenanceTier || 'reported',
    status: 'active',
    lastConfirmedDate: now.split('T')[0],
    createdAt: now,
  };

  runtimeDemandListings = deduplicateById([newListing, ...runtimeDemandListings]);
  saveLocal(LOCAL_DEMAND_KEY, runtimeDemandListings.filter((d) => !MARKETPLACE_SEED_DEMAND.some((m) => m.id === d.id)));

  if (auth.currentUser) {
    try {
      await setDoc(doc(db, 'demandListings', id), {
        id: newListing.id,
        ownerUid: newListing.ownerUid,
        profileType: newListing.profileType,
        facilityId: newListing.facilityId,
        facilityName: newListing.facilityName,
        materialName: newListing.materialName,
        acceptableGrades: newListing.acceptableGrades,
        requiredQuantity: newListing.requiredQuantity,
        unit: newListing.unit,
        recurrence: newListing.recurrence,
        maxAcceptableDeliveredCostUsd: newListing.maxAcceptableDeliveredCostUsd,
        receivingLocation: newListing.receivingLocation,
        receivingWindow: newListing.receivingWindow,
        provenanceTier: newListing.provenanceTier,
        status: newListing.status,
        lastConfirmedDate: newListing.lastConfirmedDate,
        createdAt: newListing.createdAt,
      });
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, `demandListings/${id}`);
    }
  }

  return newListing;
}

export async function removeUserListing(id: string, type: 'supply' | 'demand'): Promise<void> {
  if (type === 'supply') {
    runtimeSupplyListings = runtimeSupplyListings.filter((s) => s.id !== id);
    saveLocal(LOCAL_SUPPLY_KEY, runtimeSupplyListings.filter((s) => !MARKETPLACE_SEED_SUPPLY.some((m) => m.id === s.id)));
  } else {
    runtimeDemandListings = runtimeDemandListings.filter((d) => d.id !== id);
    saveLocal(LOCAL_DEMAND_KEY, runtimeDemandListings.filter((d) => !MARKETPLACE_SEED_DEMAND.some((m) => d.id === d.id)));
  }

  if (auth.currentUser) {
    const colName = type === 'supply' ? 'supplyListings' : 'demandListings';
    try {
      await deleteDoc(doc(db, colName, id));
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, `${colName}/${id}`);
    }
  }
}

/**
 * Fetches trades scoped to the authenticated user (buyerUid or sellerUid).
 */
export async function fetchTradesForUser(uid?: string): Promise<MarketplaceTrade[]> {
  const effectiveUid = auth.currentUser?.uid || uid;
  if (!effectiveUid) return [];

  if (auth.currentUser) {
    try {
      const [buyerSnap, sellerSnap] = await Promise.all([
        getDocs(query(collection(db, 'trades'), where('buyerUid', '==', effectiveUid), limit(50))),
        getDocs(query(collection(db, 'trades'), where('sellerUid', '==', effectiveUid), limit(50))),
      ]);

      const remoteTrades = deduplicateById([
        ...buyerSnap.docs.map((d) => ({ ...(d.data() as MarketplaceTrade), messages: d.data().messages || [] })),
        ...sellerSnap.docs.map((d) => ({ ...(d.data() as MarketplaceTrade), messages: d.data().messages || [] })),
      ]);

      // Fetch messages subcollection for each remote trade
      await Promise.all(
        remoteTrades.map(async (t) => {
          try {
            const msgSnap = await getDocs(
              query(collection(db, 'trades', t.id, 'messages'), orderBy('createdAt', 'asc'), limit(50))
            );
            t.messages = msgSnap.docs.map((m) => m.data() as TradeMessage);
          } catch {
            // Keep empty
          }
        })
      );

      runtimeTrades = deduplicateById([...remoteTrades, ...runtimeTrades]);
      saveLocal(LOCAL_TRADES_KEY, runtimeTrades);
    } catch (err) {
      console.warn('Could not load Firestore trades:', err);
    }
  }

  return runtimeTrades.filter((t) => {
    if (effectiveUid.startsWith('demo-')) {
      return t.buyerUid === effectiveUid || t.sellerUid === effectiveUid || t.initiatorUid === effectiveUid;
    }
    return t.buyerUid === effectiveUid || t.sellerUid === effectiveUid;
  });
}

export function getLocalTradesForUser(uid?: string): MarketplaceTrade[] {
  if (!uid) return [];
  return runtimeTrades.filter((t) => t.buyerUid === uid || t.sellerUid === uid);
}

/**
 * Initiates a new Marketplace Trade (Buy Offer on Supply, or Supply Offer on Demand).
 */
export async function createMarketplaceTrade(params: {
  listingId: string;
  listingType: 'supply' | 'demand';
  materialName: string;
  buyerUid: string;
  buyerName: string;
  sellerUid: string;
  sellerName: string;
  initiatorUid: string;
  quantity: number;
  unit: string;
  offeredPricePerUnit: number;
  logisticsPreference: 'pickup' | 'delivery' | 'flexible';
  notes?: string;
  initialMessage: string;
}): Promise<MarketplaceTrade> {
  const id = `trade-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
  const msgId = `tmsg-${Date.now().toString(36)}`;
  const now = new Date().toISOString();
  const actualInitiator = auth.currentUser?.uid || params.initiatorUid;

  const firstMessage: TradeMessage = {
    id: msgId,
    tradeId: id,
    senderUid: String(actualInitiator).slice(0, 128),
    senderName: String(
      actualInitiator === params.buyerUid ? params.buyerName : params.sellerName
    ).slice(0, 200),
    text: String(params.initialMessage).slice(0, 2000),
    createdAt: now,
  };

  const trade: MarketplaceTrade = {
    id,
    listingId: String(params.listingId).slice(0, 128),
    listingType: params.listingType,
    materialName: String(params.materialName).slice(0, 200),
    buyerUid: String(params.buyerUid).slice(0, 128),
    buyerName: String(params.buyerName).slice(0, 200),
    sellerUid: String(params.sellerUid).slice(0, 128),
    sellerName: String(params.sellerName).slice(0, 200),
    initiatorUid: String(actualInitiator).slice(0, 128),
    quantity: Math.max(1, Number(params.quantity)),
    unit: String(params.unit || 'Tonnes').slice(0, 60),
    offeredPricePerUnit: Math.max(0, Number(params.offeredPricePerUnit || 0)),
    logisticsPreference: params.logisticsPreference,
    notes: String(params.notes || '').slice(0, 1000),
    status: 'pending',
    messages: [firstMessage],
    createdAt: now,
    updatedAt: now,
  };

  runtimeTrades = deduplicateById([trade, ...runtimeTrades]);
  saveLocal(LOCAL_TRADES_KEY, runtimeTrades);

  if (auth.currentUser) {
    try {
      await setDoc(doc(db, 'trades', id), {
        id: trade.id,
        listingId: trade.listingId,
        listingType: trade.listingType,
        materialName: trade.materialName,
        buyerUid: trade.buyerUid,
        buyerName: trade.buyerName,
        sellerUid: trade.sellerUid,
        sellerName: trade.sellerName,
        initiatorUid: trade.initiatorUid,
        quantity: trade.quantity,
        unit: trade.unit,
        offeredPricePerUnit: trade.offeredPricePerUnit,
        logisticsPreference: trade.logisticsPreference,
        notes: trade.notes,
        status: trade.status,
        createdAt: trade.createdAt,
        updatedAt: trade.updatedAt,
      });

      await setDoc(doc(db, 'trades', id, 'messages', msgId), firstMessage);
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, `trades/${id}`);
    }
  }

  return trade;
}

export async function updateMarketplaceTradeStatus(
  tradeId: string,
  status: MarketplaceTradeStatus
): Promise<MarketplaceTrade | null> {
  const trade = runtimeTrades.find((t) => t.id === tradeId);
  if (!trade) return null;

  const updatedAt = new Date().toISOString();
  trade.status = status;
  trade.updatedAt = updatedAt;

  if (status === 'accepted' && trade.listingType === 'supply') {
    const supply = runtimeSupplyListings.find((s) => s.id === trade.listingId);
    if (supply && supply.availableUncommittedQuantity >= trade.quantity) {
      supply.committedQuantity += trade.quantity;
      supply.availableUncommittedQuantity -= trade.quantity;
    }
  }

  saveLocal(LOCAL_TRADES_KEY, runtimeTrades);

  if (auth.currentUser) {
    try {
      await updateDoc(doc(db, 'trades', tradeId), {
        status,
        updatedAt,
      });
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, `trades/${tradeId}`);
    }
  }

  return { ...trade };
}

export async function appendTradeMessage(
  tradeId: string,
  senderUid: string,
  senderName: string,
  text: string
): Promise<TradeMessage | null> {
  const trade = runtimeTrades.find((t) => t.id === tradeId);
  if (!trade || !text.trim()) return null;

  const msgId = `tmsg-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 5)}`;
  const now = new Date().toISOString();
  const actualUid = auth.currentUser?.uid || senderUid;

  const msg: TradeMessage = {
    id: msgId,
    tradeId,
    senderUid: String(actualUid).slice(0, 128),
    senderName: String(senderName).slice(0, 200),
    text: String(text.trim()).slice(0, 2000),
    createdAt: now,
  };

  trade.messages.push(msg);
  trade.updatedAt = now;
  saveLocal(LOCAL_TRADES_KEY, runtimeTrades);

  if (auth.currentUser) {
    try {
      await setDoc(doc(db, 'trades', tradeId, 'messages', msgId), msg);
      await updateDoc(doc(db, 'trades', tradeId), { updatedAt: now });
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, `trades/${tradeId}/messages/${msgId}`);
    }
  }

  return msg;
}

// Legacy compatibility stubs (in case any retained utility references them)
export function getEnquiriesForUser(): ExchangeEnquiry[] {
  return [];
}
export function sendStructuredEnquiry(): any {
  return null;
}
export function appendEnquiryMessage(): any {
  return null;
}
export function commitSupplyQuantity(supplyListingId: string, quantityToCommit: number): { success: boolean; error?: string } {
  const listing = runtimeSupplyListings.find((s) => s.id === supplyListingId);
  if (!listing) return { success: false, error: 'Supply listing not found' };
  if (listing.availableUncommittedQuantity < quantityToCommit) {
    return { success: false, error: 'Requested quantity exceeds available amount.' };
  }
  listing.committedQuantity += quantityToCommit;
  listing.availableUncommittedQuantity -= quantityToCommit;
  return { success: true };
}
