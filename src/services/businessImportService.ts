/**
 * Indiosis — Idempotent Business Import Service
 *
 * Implements robust validation, duplicate detection, confidence scoring,
 * non-destructive update merging, and audit batch logging for circular economy businesses.
 */

import { doc, setDoc } from 'firebase/firestore';
import { db } from '../firebase/config';
import {
  DiscoveredBusiness,
  ImportBatchReport,
  ImportFlaggedRecord,
  ResourceInventoryItem,
  DataSourceCitation,
  SynergyOpportunityHypothesis,
} from '../types/symbiosisRegistry';
import {
  LAGOS_CIRCULAR_SEED_BUSINESSES,
  DATASET_METADATA,
} from '../data/lagosSeedDatabase';
import {
  NIGERIA_RESEARCH_BUSINESSES,
  NIGERIA_RESEARCH_METADATA,
  NIGERIA_RESOURCE_INVENTORY,
  NIGERIA_SYNERGY_OPPORTUNITIES,
  NIGERIA_DATA_SOURCES,
} from '../data/nigeriaCircularDataset';

const LOCAL_STORAGE_BUSINESSES_KEY = 'indiosis_discovered_businesses_v3';
const LEGACY_LOCAL_STORAGE_BUSINESSES_KEY = 'indiosis_discovered_businesses_v2';
const LOCAL_STORAGE_BATCHES_KEY = 'indiosis_import_batches_v3';

export const ALL_COMBINED_SEED_BUSINESSES: DiscoveredBusiness[] = [
  ...LAGOS_CIRCULAR_SEED_BUSINESSES,
  ...NIGERIA_RESEARCH_BUSINESSES,
];

// Active in-memory cache initialized from seed databases and local storage
let memoryBusinesses: Map<string, DiscoveredBusiness> = new Map();
let memoryImportBatches: ImportBatchReport[] = [];

// Initialize memory state
function initStore() {
  if (memoryBusinesses.size === 0) {
    // 1. Seed defaults from both Lagos Places Seed (79) and Nigeria Research Directory (33)
    ALL_COMBINED_SEED_BUSINESSES.forEach((b) => {
      memoryBusinesses.set(b.id, { ...b });
    });

    // 2. Migrate any existing v2 claims/edits without losing newly imputed national records
    try {
      const legacyCached = localStorage.getItem(LEGACY_LOCAL_STORAGE_BUSINESSES_KEY);
      if (legacyCached) {
        const parsedLegacy: DiscoveredBusiness[] = JSON.parse(legacyCached);
        parsedLegacy.forEach((b) => {
          if (b.isClaimed || !memoryBusinesses.has(b.id)) {
            memoryBusinesses.set(b.id, b);
          }
        });
      }

      const cached = localStorage.getItem(LOCAL_STORAGE_BUSINESSES_KEY);
      if (cached) {
        const parsed: DiscoveredBusiness[] = JSON.parse(cached);
        parsed.forEach((b) => {
          const seedRecord = memoryBusinesses.get(b.id);
          // Preserve claimed/edited records while keeping newly added metadata intact
          if (b.isClaimed || !seedRecord) {
            memoryBusinesses.set(b.id, b);
          } else {
            memoryBusinesses.set(b.id, { ...seedRecord, ...b });
          }
        });
      }
      const cachedBatches = localStorage.getItem(LOCAL_STORAGE_BATCHES_KEY);
      if (cachedBatches) {
        memoryImportBatches = JSON.parse(cachedBatches);
      }
    } catch {
      // LocalStorage error fallback
    }
  }
}

initStore();

function persistStore() {
  try {
    const list = Array.from(memoryBusinesses.values());
    localStorage.setItem(LOCAL_STORAGE_BUSINESSES_KEY, JSON.stringify(list));
    localStorage.setItem(LOCAL_STORAGE_BATCHES_KEY, JSON.stringify(memoryImportBatches));
  } catch (err) {
    console.warn('Could not sync businesses to localStorage:', err);
  }
}

/**
 * Normalises a business name for fuzzy comparison
 */
export function normalizeBusinessName(name: string): string {
  if (!name) return '';
  return name
    .toLowerCase()
    .replace(/\b(ltd|limited|plc|nigeria|nig|ent|enterprises|enterprise|co|company|corp|services|group)\b/g, '')
    .replace(/[^a-z0-9]/g, '')
    .trim();
}

/**
 * Computes Haversine distance in meters between two lat/lng points
 */
export function calculateDistanceMeters(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
): number {
  if (!lat1 || !lon1 || !lat2 || !lon2) return 999999;
  const R = 6371000; // Radius of Earth in meters
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

export interface DuplicateDetectionResult {
  isDuplicate: boolean;
  confidenceScore: number; // 0 - 100
  matchedExistingBusiness?: DiscoveredBusiness;
  matchReason?: string;
}

/**
 * Checks an incoming candidate against existing business database for duplicate detection
 */
export function checkDuplicate(
  candidate: DiscoveredBusiness,
  existingList: DiscoveredBusiness[]
): DuplicateDetectionResult {
  // 1. Exact Place ID / Business Code match
  if (candidate.placeId) {
    const placeMatch = existingList.find(
      (b) => b.placeId && b.placeId.toLowerCase() === candidate.placeId.toLowerCase()
    );
    if (placeMatch) {
      return {
        isDuplicate: true,
        confidenceScore: 100,
        matchedExistingBusiness: placeMatch,
        matchReason: `Exact Place ID / Code match (${candidate.placeId})`,
      };
    }
  }

  const normCandidateName = normalizeBusinessName(candidate.name);

  for (const existing of existingList) {
    const normExistingName = normalizeBusinessName(existing.name);
    const distanceM = calculateDistanceMeters(
      candidate.lat,
      candidate.lng,
      existing.lat,
      existing.lng
    );

    // 2. Normalized name match + spatial proximity (< 500m)
    if (normCandidateName && normExistingName && normCandidateName === normExistingName) {
      if (distanceM < 500) {
        return {
          isDuplicate: true,
          confidenceScore: 95,
          matchedExistingBusiness: existing,
          matchReason: `Identical normalised name '${normCandidateName}' within ${Math.round(distanceM)}m`,
        };
      }
      // 3. Name match + same phone
      if (
        candidate.phoneNumber &&
        existing.phoneNumber &&
        candidate.phoneNumber.replace(/[^0-9]/g, '') === existing.phoneNumber.replace(/[^0-9]/g, '')
      ) {
        return {
          isDuplicate: true,
          confidenceScore: 92,
          matchedExistingBusiness: existing,
          matchReason: `Identical normalised name and phone number (${candidate.phoneNumber})`,
        };
      }
    }

    // 4. Very close geographic proximity (< 40m) + high prefix match
    if (distanceM < 40 && normCandidateName.length >= 4 && normExistingName.length >= 4) {
      if (
        normCandidateName.includes(normExistingName) ||
        normExistingName.includes(normCandidateName)
      ) {
        return {
          isDuplicate: true,
          confidenceScore: 85,
          matchedExistingBusiness: existing,
          matchReason: `Spatial co-location (${Math.round(distanceM)}m) with overlapping name`,
        };
      }
    }
  }

  return {
    isDuplicate: false,
    confidenceScore: 0,
  };
}

export interface ImportPreviewAnalysis {
  batchId: string;
  totalCandidates: number;
  toInsert: DiscoveredBusiness[];
  toUpdate: { candidate: DiscoveredBusiness; existing: DiscoveredBusiness; reason: string }[];
  toSkip: { candidate: DiscoveredBusiness; reason: string }[];
  flagged: ImportFlaggedRecord[];
  summary: {
    lagosCount: number;
    ogunCount: number;
    nationalCount: number;
    marketClusterCount: number;
    verifiedProtectedCount: number;
  };
}

/**
 * Validates candidates and performs dry-run comparison
 */
export function previewImport(
  candidates: DiscoveredBusiness[] = ALL_COMBINED_SEED_BUSINESSES
): ImportPreviewAnalysis {
  initStore();
  const existingList = Array.from(memoryBusinesses.values());
  const batchId = `import-nigeria-${Date.now()}`;

  const toInsert: DiscoveredBusiness[] = [];
  const toUpdate: { candidate: DiscoveredBusiness; existing: DiscoveredBusiness; reason: string }[] = [];
  const toSkip: { candidate: DiscoveredBusiness; reason: string }[] = [];
  const flagged: ImportFlaggedRecord[] = [];

  let lagosCount = 0;
  let ogunCount = 0;
  let nationalCount = 0;
  let marketClusterCount = 0;
  let verifiedProtectedCount = 0;

  for (const item of candidates) {
    // Basic validation
    if (!item.name || item.name.trim().length === 0) {
      flagged.push({
        rowNumber: item.sourceRowNumber || 0,
        businessName: '(Missing Name)',
        reason: 'Missing required business name',
        severity: 'error',
      });
      continue;
    }

    if (!item.lat || !item.lng || (item.lat === 0 && item.lng === 0)) {
      flagged.push({
        rowNumber: item.sourceRowNumber || 0,
        businessName: item.businessIdCode ? `${item.businessIdCode} · ${item.name}` : item.name,
        reason: item.missingData
          ? `Unverified location — not plotted on map (${item.missingData})`
          : 'Geocoding coordinates (lat/lng) are missing or unverified',
        severity: item.locationAccuracy === 'Unverified' ? 'warning' : 'error',
        placeId: item.placeId,
      });
    }

    if (item.operationalStatus === 'planned' || item.operationalStatus === 'proposed') {
      flagged.push({
        rowNumber: item.sourceRowNumber || 0,
        businessName: item.businessIdCode ? `${item.businessIdCode} · ${item.name}` : item.name,
        reason:
          item.operationalStatus === 'planned'
            ? 'Pipeline record only (PLANNED): do not count as an operating supplier or buyer'
            : 'Proposed facility (PROPOSED): operating status unverified',
        severity: 'warning',
        placeId: item.placeId,
      });
    }

    if (item.researchNotes && item.researchNotes.toUpperCase().includes('CONFLICT')) {
      flagged.push({
        rowNumber: item.sourceRowNumber || 0,
        businessName: item.businessIdCode ? `${item.businessIdCode} · ${item.name}` : item.name,
        reason: item.researchNotes,
        severity: 'warning',
        placeId: item.placeId,
      });
    }

    if (item.territory === 'ogun_state_belt') {
      ogunCount++;
      if (item.rawNotes?.toLowerCase().includes('ogun')) {
        flagged.push({
          rowNumber: item.sourceRowNumber || 0,
          businessName: item.name,
          reason: 'Located in Ogun State industrial corridor (outside Lagos State administrative boundary)',
          severity: 'info',
        });
      }
    } else if (item.territory === 'nigeria_national') {
      nationalCount++;
    } else {
      lagosCount++;
    }

    if (item.isMarketCluster) {
      marketClusterCount++;
      flagged.push({
        rowNumber: item.sourceRowNumber || 0,
        businessName: item.businessIdCode ? `${item.businessIdCode} · ${item.name}` : item.name,
        reason: 'Designated as a multi-trader commercial market cluster (not a single operating seller)',
        severity: 'warning',
        placeId: item.placeId,
      });
    }

    if (item.rawNotes && (
      item.rawNotes.toLowerCase().includes('complaint') ||
      item.rawNotes.toLowerCase().includes('counterfeit') ||
      item.rawNotes.toLowerCase().includes('defective') ||
      item.rawNotes.toLowerCase().includes('check references')
    )) {
      flagged.push({
        rowNumber: item.sourceRowNumber || 0,
        businessName: item.name,
        reason: `Dataset caveat: ${item.rawNotes}`,
        severity: 'warning',
      });
    }

    // Check duplicate against existing
    const dupResult = checkDuplicate(item, existingList);

    if (dupResult.isDuplicate && dupResult.matchedExistingBusiness) {
      const existing = dupResult.matchedExistingBusiness;

      // Never overwrite manually claimed or verified businesses
      if (existing.isClaimed || existing.identityVerificationStatus === 'identity_verified') {
        verifiedProtectedCount++;
        toSkip.push({
          candidate: item,
          reason: `Business profile is already claimed/verified by ${existing.claimedByOrgId || 'authorised operator'} — preserved existing`,
        });
        flagged.push({
          rowNumber: item.sourceRowNumber || 0,
          businessName: item.name,
          reason: 'Protected verified/claimed profile: existing data preserved without overwrite',
          severity: 'info',
        });
        continue;
      }

      // Check if anything has changed
      const hasRatingUpdate = item.rating !== existing.rating || item.reviewsCount !== existing.reviewsCount;
      const hasLinkUpdate = Boolean(item.googleMapsUrl && !existing.googleMapsUrl);
      const hasResearchUpdate = Boolean(item.businessIdCode && !existing.businessIdCode);

      if (hasRatingUpdate || hasLinkUpdate || hasResearchUpdate) {
        toUpdate.push({
          candidate: item,
          existing,
          reason: `Metadata refresh (${dupResult.matchReason})`,
        });
      } else {
        toSkip.push({
          candidate: item,
          reason: `Identical record already exists in database (${dupResult.matchReason})`,
        });
      }
    } else {
      toInsert.push(item);
    }
  }

  return {
    batchId,
    totalCandidates: candidates.length,
    toInsert,
    toUpdate,
    toSkip,
    flagged,
    summary: {
      lagosCount,
      ogunCount,
      nationalCount,
      marketClusterCount,
      verifiedProtectedCount,
    },
  };
}

/**
 * Idempotently commits an import batch to the system
 */
export async function commitImportBatch(
  candidates: DiscoveredBusiness[] = ALL_COMBINED_SEED_BUSINESSES,
  userUid?: string
): Promise<ImportBatchReport> {
  initStore();
  const preview = previewImport(candidates);

  let insertedCount = 0;
  let updatedCount = 0;
  const skippedCount = preview.toSkip.length;

  // Insert new records
  for (const item of preview.toInsert) {
    const itemWithBatch: DiscoveredBusiness = {
      ...item,
      sourceBatchId: preview.batchId,
      discoveredDate: new Date().toISOString(),
    };
    memoryBusinesses.set(item.id, itemWithBatch);
    insertedCount++;

    // Write to Firestore asynchronously
    try {
      await setDoc(doc(db, 'discoveredBusinesses', item.id), itemWithBatch, { merge: true });
    } catch {
      // Offline or restricted Firestore fallback
    }
  }

  // Update non-destructive fields
  for (const { candidate, existing } of preview.toUpdate) {
    const merged: DiscoveredBusiness = {
      ...existing,
      rating: candidate.rating ?? existing.rating,
      reviewsCount: candidate.reviewsCount ?? existing.reviewsCount,
      userRatingsTotal: candidate.userRatingsTotal ?? existing.userRatingsTotal,
      googleMapsUrl: candidate.googleMapsUrl || existing.googleMapsUrl,
      googleMapsPlaceUrl: candidate.googleMapsPlaceUrl || existing.googleMapsPlaceUrl,
      rawNotes: candidate.rawNotes || existing.rawNotes,
      datasetWarnings: Array.from(new Set([...(existing.datasetWarnings || []), ...(candidate.datasetWarnings || [])])),
      businessIdCode: candidate.businessIdCode || existing.businessIdCode,
      indiosisPriority: candidate.indiosisPriority || existing.indiosisPriority,
      priorityReason: candidate.priorityReason || existing.priorityReason,
      missingData: candidate.missingData || existing.missingData,
      researchNotes: candidate.researchNotes || existing.researchNotes,
      sourceUrls: candidate.sourceUrls || existing.sourceUrls,
    };
    memoryBusinesses.set(existing.id, merged);
    updatedCount++;

    try {
      await setDoc(doc(db, 'discoveredBusinesses', existing.id), merged, { merge: true });
    } catch {
      // Fallback
    }
  }

  const batchReport: ImportBatchReport = {
    id: preview.batchId,
    filename: `${DATASET_METADATA.sourceFile} + indiosis_nigeria_research_datasets.csv`,
    importedAt: new Date().toISOString(),
    importedByUid: userUid,
    totalRows: preview.totalCandidates,
    insertedCount,
    updatedCount,
    skippedCount,
    flaggedCount: preview.flagged.length,
    lagosCount: preview.summary.lagosCount,
    ogunCount: preview.summary.ogunCount,
    nationalCount: preview.summary.nationalCount,
    clusterCount: preview.summary.marketClusterCount,
    status: 'completed',
    flaggedRecords: preview.flagged,
    datasetNotes: DATASET_METADATA.datasetNotes,
  };

  memoryImportBatches.unshift(batchReport);
  persistStore();

  try {
    await setDoc(doc(db, 'importBatches', preview.batchId), batchReport, { merge: true });
  } catch {
    // Offline fallback
  }

  return batchReport;
}

/**
 * Returns all active discovered and imported businesses
 */
export function getAllDiscoveredBusinesses(): DiscoveredBusiness[] {
  initStore();
  return Array.from(memoryBusinesses.values());
}

/**
 * Retrieves a single business by ID or businessIdCode (e.g. NG-001)
 */
export function getBusinessById(id: string): DiscoveredBusiness | undefined {
  initStore();
  const direct = memoryBusinesses.get(id);
  if (direct) return direct;
  return Array.from(memoryBusinesses.values()).find(
    (b) => b.businessIdCode?.toLowerCase() === id.toLowerCase() || b.placeId.toLowerCase() === id.toLowerCase()
  );
}

// Map cross-dataset aliases (e.g., Lagos Places seed Imota Rice Mill <-> NG-001)
const BUSINESS_ALIAS_MAP: Record<string, string> = {
  'ChIJG0jto_DjOxARj2zPal_8oKU': 'NG-001',
};

export function resolveResearchBusinessCode(businessIdOrCode: string): string {
  if (BUSINESS_ALIAS_MAP[businessIdOrCode]) return BUSINESS_ALIAS_MAP[businessIdOrCode];
  if (businessIdOrCode.startsWith('res-ng-')) {
    return businessIdOrCode.replace('res-', '').toUpperCase();
  }
  return businessIdOrCode.toUpperCase();
}

export function getInventoryForBusiness(businessIdOrCode: string): ResourceInventoryItem[] {
  const code = resolveResearchBusinessCode(businessIdOrCode);
  return NIGERIA_RESOURCE_INVENTORY.filter((item) => item.businessId === code);
}

export function getSourcesForBusiness(businessIdOrCode: string): DataSourceCitation[] {
  const code = resolveResearchBusinessCode(businessIdOrCode);
  return NIGERIA_DATA_SOURCES.filter((src) => src.businessId === code);
}

export function getSynergiesForBusiness(businessIdOrCode: string): SynergyOpportunityHypothesis[] {
  const code = resolveResearchBusinessCode(businessIdOrCode);
  return NIGERIA_SYNERGY_OPPORTUNITIES.filter(
    (syn) => syn.supplierBusinessId === code || syn.receiverBusinessId === code
  );
}

export function getAllSynergyHypotheses(): SynergyOpportunityHypothesis[] {
  return NIGERIA_SYNERGY_OPPORTUNITIES;
}

export function getAllResourceInventory(): ResourceInventoryItem[] {
  return NIGERIA_RESOURCE_INVENTORY;
}

export function getAllDataSources(): DataSourceCitation[] {
  return NIGERIA_DATA_SOURCES;
}

export function getCombinedSeedMetadata() {
  const all = getAllDiscoveredBusinesses();
  return {
    totalBusinesses: all.length,
    lagosSeedCount: DATASET_METADATA.totalRecordsCount,
    researchDirectoryCount: NIGERIA_RESEARCH_METADATA.businessCount,
    operatingResearchCount: NIGERIA_RESEARCH_METADATA.operatingBusinessCount,
    plannedOrProposedCount: NIGERIA_RESEARCH_METADATA.plannedOrProposedCount,
    lagosCount: all.filter((b) => b.territory === 'lagos_state').length,
    ogunCount: all.filter((b) => b.territory === 'ogun_state_belt').length,
    nationalCount: all.filter((b) => b.territory === 'nigeria_national').length,
    marketClustersCount: all.filter((b) => b.isMarketCluster).length,
    resourceInventoryCount: NIGERIA_RESEARCH_METADATA.resourceInventoryCount,
    confirmedResourceCount: NIGERIA_RESEARCH_METADATA.confirmedResourceCount,
    inferredResourceCount: NIGERIA_RESEARCH_METADATA.inferredResourceCount,
    synergyHypothesesCount: NIGERIA_RESEARCH_METADATA.synergyHypothesesCount,
    dataSourcesCount: NIGERIA_RESEARCH_METADATA.dataSourcesCount,
  };
}

/**
 * Allows an authorized representative to claim a discovered business
 */
export async function claimBusinessProfile(
  businessId: string,
  userUid: string,
  orgName: string,
  orgId: string,
  contactPhone?: string
): Promise<{ success: boolean; updatedBusiness?: DiscoveredBusiness; error?: string }> {
  initStore();
  const business = memoryBusinesses.get(businessId);
  if (!business) {
    return { success: false, error: 'Business record not found' };
  }

  if (business.isClaimed && business.claimedByUid && business.claimedByUid !== userUid) {
    return {
      success: false,
      error: `This business is already claimed by registered organization '${business.claimedByOrgId || 'another user'}'. Please submit ownership verification docs.`,
    };
  }

  const updated: DiscoveredBusiness = {
    ...business,
    isClaimed: true,
    claimedByOrgId: orgId,
    claimedByUid: userUid,
    claimedAt: new Date().toISOString(),
    discoveryStatus: 'claimed',
    registrationStatus: 'registered',
    identityVerificationStatus: 'pending',
    phoneNumber: contactPhone || business.phoneNumber,
    evidenceStatus: 'claimed_by_operator',
  };

  memoryBusinesses.set(businessId, updated);
  persistStore();

  try {
    await setDoc(doc(db, 'discoveredBusinesses', businessId), updated, { merge: true });
  } catch (err) {
    console.warn('Could not persist claim to Firestore:', err);
  }

  return { success: true, updatedBusiness: updated };
}

/**
 * Associates an independent business/trader with a parent Market Cluster (e.g. Computer Village)
 */
export async function associateTraderWithCluster(
  traderBusinessId: string,
  clusterId: string
): Promise<{ success: boolean; cluster?: DiscoveredBusiness }> {
  initStore();
  const trader = memoryBusinesses.get(traderBusinessId);
  const cluster = memoryBusinesses.get(clusterId);
  if (!trader || !cluster) {
    return { success: false };
  }

  const updatedTrader: DiscoveredBusiness = {
    ...trader,
    parentClusterId: clusterId,
    parentClusterName: cluster.name,
  };
  memoryBusinesses.set(traderBusinessId, updatedTrader);

  const updatedCluster: DiscoveredBusiness = {
    ...cluster,
    registeredMemberCount: (cluster.registeredMemberCount || 0) + 1,
  };
  memoryBusinesses.set(clusterId, updatedCluster);
  persistStore();

  return { success: true, cluster: updatedCluster };
}

/**
 * Returns past import batch audit records
 */
export function getImportBatchHistory(): ImportBatchReport[] {
  initStore();
  return [...memoryImportBatches];
}
