/**
 * Indiosis Industrial Symbiosis Operating Layer
 * Core Relational Data Model & Provenance Types
 */

import { MaterialCategory } from '../data/atlasTypes';

export type DataProvenanceTier = 'verified' | 'reported' | 'modelled' | 'discovered';

export type FacilityType =
  | 'heavy_manufacturing'
  | 'agro_processing'
  | 'recycling_mrf'
  | 'logistics_hub'
  | 'shared_utility'
  | 'poultry_farming'
  | 'chemical_refining'
  | 'cement_building_materials';

export type PhysicalCondition =
  | 'bulk_solid'
  | 'liquid_slurry'
  | 'pelletized'
  | 'granules'
  | 'gas_flue'
  | 'bale_compressed'
  | 'press_cake';

export type CommercialTerms =
  | 'free_on_board'
  | 'disposal_fee_rebate'
  | 'fixed_price'
  | 'shared_savings'
  | 'negotiable';

export type EvidenceType =
  | 'lab_test_report'
  | 'weighbridge_slip'
  | 'regulatory_permit'
  | 'satellite_audit'
  | 'operator_declaration'
  | 'audit_third_party';

export interface VerificationEvidence {
  id: string;
  targetEntityType: 'facility' | 'process' | 'supply_listing' | 'demand_listing' | 'exchange';
  targetEntityId: string;
  evidenceType: EvidenceType;
  documentName: string;
  documentUri?: string;
  issuingAuthority: string;
  issuedAt: string;
  validUntil?: string;
  verifiedBy: string;
  verificationMethod: string;
  confidenceScore: number; // 0 - 100
  notes?: string;
}

export interface Organisation {
  id: string;
  name: string;
  legalEntityName: string;
  registrationNumber: string;
  headquartersCountry: string;
  headquartersCity: string;
  provenanceTier: DataProvenanceTier;
  contactEmail: string;
  contactPhone?: string;
  website?: string;
  isPubliclyListed: boolean;
  facilitiesCount: number;
  createdAt: string;
}

export interface IndustrialProcess {
  id: string;
  facilityId: string;
  name: string;
  processType: string;
  installedCapacity: string;
  primaryFeedstocks: string[];
  primaryProducts: string[];
  byproductStreams: string[];
  energyDemandMW?: number;
  waterIntakeM3Day?: number;
  ghgIntensityKgCO2ePerUnit?: number;
  provenanceTier: DataProvenanceTier;
}

export interface RegisteredFacility {
  id: string;
  organisationId: string;
  organisationName: string;
  name: string;
  facilityType: FacilityType;
  sector: string;
  address: string;
  city: string;
  state: string;
  country: string;
  lat: number;
  lng: number;
  estateId?: string;
  estateName?: string;
  provenanceTier: DataProvenanceTier;
  operatingStatus: 'operational' | 'seasonal_standby' | 'under_expansion';
  verifiedDate?: string;
  evidenceRefs: string[];
  processes: IndustrialProcess[];
  contactRole?: string;
  contactPublic: boolean;
}

export interface MaterialType {
  id: string;
  canonicalName: string;
  category: MaterialCategory;
  standardUnit: string;
  hazardClassification: 'non-hazardous' | 'hazardous-regulated' | 'inert' | 'bio-organic';
  casNumber?: string;
  description: string;
  typicalDensityKgM3?: number;
}

export interface SupplyListing {
  id: string;
  ownerUid?: string;
  profileType?: 'business' | 'personal';
  facilityId: string;
  facilityName: string;
  processId: string;
  processName: string;
  materialTypeId: string;
  materialName: string;
  materialGrade: string;
  physicalCondition: PhysicalCondition;
  totalAvailableQuantity: number;
  committedQuantity: number;
  availableUncommittedQuantity: number; // Guaranteed: total - committed
  unit: string; // e.g. "t/month", "t/year", "m3/day"
  frequency: 'continuous' | 'daily_batch' | 'weekly_campaign' | 'one_time_lot';
  collectionLocation: string;
  priceUsdPerUnit?: number;
  commercialTerms: CommercialTerms;
  qualitySpecifications: Record<string, string | number>;
  maxContaminants: Record<string, string | number>;
  handlingRequirements: string[];
  safetyRestrictions: string[];
  provenanceTier: DataProvenanceTier;
  evidenceRefs: string[];
  status: 'active' | 'reserved' | 'depleted' | 'pending_verification' | 'paused';
  lastConfirmedDate: string;
  createdAt: string;
}

export interface DemandListing {
  id: string;
  ownerUid?: string;
  profileType?: 'business' | 'personal';
  facilityId: string;
  facilityName: string;
  processId?: string;
  processName?: string;
  materialTypeId: string;
  materialName: string;
  acceptableGrades: string[];
  requiredQuantity: number;
  unit: string;
  recurrence: 'continuous' | 'monthly' | 'quarterly' | 'spot_order';
  maxAcceptableDeliveredCostUsd?: number;
  receivingLocation: string;
  receivingWindow: string;
  mandatorySpecifications: Record<string, string | number>;
  maxContaminantThresholds: Record<string, string | number>;
  permittedPretreatment: string[];
  provenanceTier: DataProvenanceTier;
  status: 'active' | 'fulfilled' | 'paused';
  lastConfirmedDate: string;
  createdAt: string;
}

export interface SymbiosisPotentialMatch {
  id: string;
  supplyListingId: string;
  demandListingId: string;
  donorFacility: {
    id: string;
    name: string;
    lat: number;
    lng: number;
    city: string;
  };
  recipientFacility: {
    id: string;
    name: string;
    lat: number;
    lng: number;
    city: string;
  };
  materialName: string;
  materialGrade: string;
  matchingScore: number; // 0 - 100
  mandatoryRequirementsMet: boolean;
  failedRequirements: string[];
  quantityMatchPercentage: number;
  straightLineDistanceKm: number;
  estimatedRoadDistanceKm: number;
  estimatedTransitTimeHours: number;
  estimatedTransportCostUsdPerTon: number;
  projectedAnnualCO2AvoidedTonnes: number;
  projectedAnnualEconomicSavingsUsd: number;
  technicalReadinessLevel: 'TRL 9 Commercial' | 'TRL 7 Demonstrated' | 'TRL 4 Laboratory';
  explanationSummary: string;
  requiredPretreatmentNotes: string;
  dataGaps: string[];
  matchStatus: 'candidate' | 'contact_initiated' | 'sample_requested' | 'agreed' | 'rejected';
}

export type UserRole = 'buyer' | 'supplier' | 'both';

export type EnterpriseCategory =
  | 'factory_heavy'
  | 'industrial_hub'
  | 'farm_agriculture'
  | 'poultry_fish_farming'
  | 'food_processing'
  | 'recycler_mrf'
  | 'scrap_dealer'
  | 'artisan_workshop'
  | 'packaging_materials'
  | 'wholesaler_distributor'
  | 'other_enterprise';

export interface UserProfile {
  uid: string;
  email: string;
  displayName: string;
  phone?: string;
  personalCity?: string;
  personalBio?: string;
  hasBusinessProfile?: boolean;
  role: UserRole;
  enterpriseCategory: EnterpriseCategory;
  orgId: string;
  orgName: string;
  businessAddress?: string;
  businessCity?: string;
  businessPhone?: string;
  businessDescription?: string;
  isVerifiedBusiness: boolean;
  permittedContactChannels: ('platform_message' | 'direct_phone' | 'email')[];
  facilities: string[]; // facility IDs
  registeredAt: string;
  updatedAt?: string;
}

export type MarketplaceTradeStatus =
  | 'pending'
  | 'accepted'
  | 'completed'
  | 'declined'
  | 'cancelled';

export interface TradeMessage {
  id: string;
  tradeId: string;
  senderUid: string;
  senderName: string;
  text: string;
  createdAt: string;
}

export interface MarketplaceTrade {
  id: string;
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
  status: MarketplaceTradeStatus;
  messages: TradeMessage[];
  createdAt: string;
  updatedAt: string;
}

export type RecordClassification =
  | 'individual_business'
  | 'industrial_facility'
  | 'industrial_hub'
  | 'market_cluster'
  | 'recycling_centre'
  | 'other_participant';

export type GeographicTerritory = 'lagos_state' | 'ogun_state_belt' | 'nigeria_national';

export type BusinessDiscoveryStatus =
  | 'discovered'
  | 'imported_unclaimed'
  | 'claim_pending'
  | 'claimed'
  | 'rejected';

export type BusinessRegistrationStatus = 'unregistered' | 'registered';

export type IdentityVerificationStatus =
  | 'unverified'
  | 'pending'
  | 'identity_verified';

export type ResourceVerificationStatus =
  | 'unconfirmed_modelled'
  | 'operator_declared'
  | 'evidence_backed'
  | 'lab_certified';

export type TransactionVerificationStatus =
  | 'none'
  | 'first_exchange_verified'
  | 'multi_exchange_verified';

export type LocationAccuracyLevel = 'Verified_GPS' | 'Approximate' | 'Area-level' | 'Unverified';
export type FacilityOperationalStatus = 'operating' | 'planned' | 'proposed' | 'unconfirmed';

export interface DataSourceCitation {
  sourceId: string;
  businessId: string;
  businessName: string;
  sourceUrl: string;
  sourceType: string;
  informationVerified: string;
  researchDate: string;
  notes?: string;
}

export interface ResourceInventoryItem {
  id: string;
  businessId: string;
  businessName: string;
  resourceNameOriginal: string;
  resourceNameStandardized: string;
  resourceCategory: string;
  resourceType: 'Material' | 'Water';
  resourceStatus: 'Input' | 'Byproduct' | 'Product' | 'Waste' | 'Required';
  evidenceStatus: 'Confirmed' | 'Inferred';
  quantity?: string;
  unit?: string;
  frequency?: string;
  currentUseOrDisposal: string;
  sourceUrl?: string;
  verificationStatus: 'Partially_Verified' | 'Unverified' | 'Verified';
  confidence: 'High' | 'Medium' | 'Low';
}

export interface SynergyOpportunityHypothesis {
  synergyId: string;
  supplierBusinessId: string;
  supplierBusinessName: string;
  resourceAvailable: string;
  receiverBusinessId?: string;
  receiverBusinessName?: string;
  resourceRequired: string;
  proposedExchange: string;
  geographicDistanceKm?: number | null;
  technicalCompatibility: 'High' | 'Medium' | 'Low' | 'Unknown';
  supplyConsistency: 'High' | 'Medium' | 'Low' | 'Unknown';
  volumeCompatibility: 'High' | 'Medium' | 'Low' | 'Unknown';
  logisticsFeasibility: 'High' | 'Medium' | 'Low' | 'Unknown';
  economicFeasibility: 'High' | 'Medium' | 'Low' | 'Unknown';
  environmentalBenefitPotential: 'High' | 'Medium' | 'Low' | 'Unknown';
  synergyType: 'Waste_Recovery' | 'Byproduct_Exchange' | 'Raw_Material_Substitution' | 'Aggregation' | 'Shared_Processing' | string;
  synergyConfidence: 'High' | 'Medium' | 'Low';
  status: 'Hypothesis' | 'Validated' | 'Active';
  validationRequired: string;
  supportingSources: string;
}

export interface DiscoveredBusiness {
  id: string; // place_id or custom generated ID
  placeId: string;
  businessIdCode?: string; // e.g., NG-001
  name: string;
  category: EnterpriseCategory;
  categoryLabel: string;
  classification: RecordClassification;
  territory: GeographicTerritory;
  stateName?: string;
  lgaName?: string;
  address: string;
  city: string;
  lat: number;
  lng: number;
  locationAccuracy?: LocationAccuracyLevel;
  operationalStatus?: FacilityOperationalStatus;
  rating?: number | null;
  userRatingsTotal?: number | null;
  reviewsCount?: number | null;
  types: string[];
  googleMapsUrl?: string;
  googleMapsPlaceUrl?: string;
  phoneNumber?: string | null;
  website?: string | null;
  isClaimed: boolean;
  claimedByOrgId?: string;
  claimedByUid?: string;
  claimedAt?: string;

  // Separate Status Model
  discoveryStatus: BusinessDiscoveryStatus;
  registrationStatus: BusinessRegistrationStatus;
  identityVerificationStatus: IdentityVerificationStatus;
  resourceVerificationStatus: ResourceVerificationStatus;
  transactionVerificationStatus: TransactionVerificationStatus;

  // Market Cluster Hierarchy
  isMarketCluster?: boolean;
  parentClusterId?: string;
  parentClusterName?: string;
  clusterTraderCountEstimated?: number | null;
  registeredMemberCount?: number | null;
  clusterSpecialties?: string[];

  // Provenance & Source Metadata
  provenanceTier: DataProvenanceTier; // 'discovered'
  sourceRowNumber?: number;
  rawNotes?: string | null;
  datasetWarnings?: string[];
  sourceBatchId?: string;
  hasActiveSupplyListings?: boolean;
  hasActiveDemandListings?: boolean;

  // Research Directory Enrichment
  indiosisPriority?: 'High' | 'Medium' | 'Low';
  priorityReason?: string;
  dataConfidence?: 'High' | 'Medium' | 'Low';
  researchVerificationStatus?: 'Verified' | 'Partially_Verified' | 'Unverified';
  capacitySummary?: string;
  missingData?: string;
  researchNotes?: string;
  sourceUrls?: string[];

  // Inferred opportunities (clearly marked unconfirmed hypotheses)
  inferredPotentialRoles: ('supplier' | 'buyer')[];
  inferredFeedstockOpportunities: string[];
  inferredByproductOpportunities: string[];
  evidenceStatus: 'unconfirmed_provider_discovery' | 'claimed_by_operator' | 'verified_partner';
  discoveredDate: string;
}

export interface ImportFlaggedRecord {
  rowNumber: number;
  businessName: string;
  reason: string;
  severity: 'warning' | 'error' | 'info';
  placeId?: string;
  notes?: string;
}

export interface ImportBatchReport {
  id: string;
  filename: string;
  importedAt: string;
  importedByUid?: string;
  totalRows: number;
  insertedCount: number;
  updatedCount: number;
  skippedCount: number;
  flaggedCount: number;
  lagosCount: number;
  ogunCount: number;
  nationalCount?: number;
  clusterCount: number;
  status: 'preview' | 'completed' | 'failed';
  flaggedRecords: ImportFlaggedRecord[];
  datasetNotes: string[];
}

export interface EnquiryMessage {
  id: string;
  senderUid: string;
  senderName: string;
  timestamp: string;
  text: string;
  attachmentRef?: string;
}

export interface ExchangeEnquiry {
  id: string;
  listingId: string;
  listingType: 'supply' | 'demand';
  senderUid: string;
  senderOrgName: string;
  senderEmail: string;
  senderRole: UserRole;
  recipientOrgId: string;
  recipientOrgName: string;
  materialName: string;
  proposedQuantity: number;
  proposedUnit: string;
  proposedPriceOrTerms: string;
  intendedApplication: string;
  logisticsPreference: 'pickup' | 'delivery' | 'flexible';
  status:
    | 'enquiry_sent'
    | 'under_assessment'
    | 'negotiation'
    | 'terms_agreed'
    | 'rejected'
    | 'closed';
  messages: EnquiryMessage[];
  createdAt: string;
  updatedAt: string;
}

export type ExchangeLifecycleStage =
  | 'discovered'
  | 'potential_match'
  | 'contacted'
  | 'under_assessment'
  | 'agreed'
  | 'scheduled'
  | 'in_transit'
  | 'received'
  | 'verified'
  | 'closed'
  | 'cancelled'
  | 'rejected'
  | 'failed_collection'
  | 'partial_delivery'
  | 'disputed';

export interface ExchangeTransaction {
  id: string;
  enquiryId?: string;
  supplyListingId: string;
  demandListingId?: string;
  donorOrgId: string;
  donorOrgName: string;
  donorFacilityId: string;
  donorFacilityName: string;
  recipientOrgId: string;
  recipientOrgName: string;
  recipientFacilityId: string;
  recipientFacilityName: string;
  materialName: string;
  materialGrade: string;
  committedQuantity: number;
  unit: string;
  agreedTerms: string;
  cashPriceUsdPerUnit?: number;
  isNonCashExchange: boolean;
  stage: ExchangeLifecycleStage;
  batchPassportId?: string;
  dispatchDate?: string;
  deliveredDate?: string;
  verifiedDate?: string;
  environmentalOutcome: {
    co2AvoidedTonnes: number;
    virginMaterialDisplacedTonnes: number;
    landfillDivertedTonnes: number;
  };
  evidenceRefs: string[];
  createdAt: string;
  updatedAt: string;
}

export interface CustodyEvent {
  timestamp: string;
  eventType: 'dispatched' | 'scale_weighed' | 'border_manifest' | 'received' | 'lab_tested' | 'accepted' | 'rejected';
  actor: string;
  location: string;
  notes?: string;
}

export interface MaterialBatchPassport {
  id: string; // e.g. "BATCH-2026-BSG-0912"
  exchangeId: string;
  materialName: string;
  materialGrade: string;
  batchWeightNetKg: number;
  tareWeightKg: number;
  originFacilityId: string;
  originFacilityName: string;
  originProcessName: string;
  destinationFacilityId: string;
  destinationFacilityName: string;
  moistureContentPercent?: number;
  contaminantPpm?: number;
  weighbridgeTicketId?: string;
  labTestCertificateId?: string;
  transporterName?: string;
  vehicleRegistration?: string;
  custodyEvents: CustodyEvent[];
  verificationTier: DataProvenanceTier;
  qrVerificationUrl?: string;
  createdAt: string;
}
