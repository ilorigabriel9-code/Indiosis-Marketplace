/**
 * Indiosis Exchange & Traceability Service
 * Manages the complete resource transaction lifecycle from initial enquiry
 * to dispatch, receipt, laboratory verification, and digital batch passport generation.
 */

import {
  ExchangeTransaction,
  MaterialBatchPassport,
  ExchangeLifecycleStage,
  CustodyEvent,
} from '../types/symbiosisRegistry';

export const SEED_BATCH_PASSPORTS: MaterialBatchPassport[] = [
  {
    id: 'BATCH-2026-BSG-0912',
    exchangeId: 'exch-nb-fmn-01',
    materialName: 'Brewery Spent Grain (Dewatered BSG)',
    materialGrade: 'Feed Grade (28.4% Crude Protein, <68% Moisture)',
    batchWeightNetKg: 28400,
    tareWeightKg: 14200,
    originFacilityId: 'fac-nb-ikeja',
    originFacilityName: 'Nigerian Breweries Plc — Ikeja Mega Brewery',
    originProcessName: 'Malt & Sorghum Mashing & Lautering',
    destinationFacilityId: 'fac-fmn-apapa',
    destinationFacilityName: 'Flour Mills of Nigeria — Apapa Feed Terminal',
    moistureContentPercent: 66.8,
    contaminantPpm: 0.0,
    weighbridgeTicketId: 'WB-IKEJA-2026-8819',
    labTestCertificateId: 'SGS-NIG-2025-88392',
    transporterName: 'Haulage Integrated Logistics Ltd',
    vehicleRegistration: 'KJA-892-XA (28-Tonne Tri-Axle Tipper)',
    verificationTier: 'verified',
    qrVerificationUrl: 'https://indiosis.earth/passport/BATCH-2026-BSG-0912',
    createdAt: '2026-03-04T07:30:00Z',
    custodyEvents: [
      {
        timestamp: '2026-03-04T07:30:00Z',
        eventType: 'dispatched',
        actor: 'Nigerian Breweries Silo Loading Bay',
        location: 'Ikeja Industrial Estate Gate 2',
        notes: 'Loaded from Silo 4 directly into sealed food-grade tipper.',
      },
      {
        timestamp: '2026-03-04T08:15:00Z',
        eventType: 'scale_weighed',
        actor: 'Weights & Measures Certified Weighbridge',
        location: 'Ikeja Certified Electronic Outbound Scale',
        notes: 'Gross: 42,600 kg, Tare: 14,200 kg, Net: 28,400 kg.',
      },
      {
        timestamp: '2026-03-04T10:45:00Z',
        eventType: 'received',
        actor: 'FMN Animal Nutrition Quality Inspector',
        location: 'Apapa Marine Intake Silo Bay',
        notes: 'Visual inspection clear; temperature 42°C; odor characteristic.',
      },
      {
        timestamp: '2026-03-04T11:20:00Z',
        eventType: 'lab_tested',
        actor: 'FMN Central Feed Quality Laboratory',
        location: 'Apapa Milling Quality Lab',
        notes: 'Near-infrared assay: 28.1% CP dry basis, 66.8% moisture. Within contractual tolerance.',
      },
      {
        timestamp: '2026-03-04T11:45:00Z',
        eventType: 'accepted',
        actor: 'FMN Procurement Directorate',
        location: 'Apapa Silo Intake',
        notes: 'Consignment fully accepted for compounding.',
      },
    ],
  },
];

export const INITIAL_EXCHANGES: ExchangeTransaction[] = [
  {
    id: 'exch-nb-fmn-01',
    enquiryId: 'enq-fmn-nb-01',
    supplyListingId: 'sup-nb-grain-01',
    demandListingId: 'dem-fmn-protein-01',
    donorOrgId: 'org-heineken-nb',
    donorOrgName: 'Nigerian Breweries Plc',
    donorFacilityId: 'fac-nb-ikeja',
    donorFacilityName: 'Ikeja Mega Brewery & Cogeneration Complex',
    recipientOrgId: 'org-fmn-foods',
    recipientOrgName: 'Flour Mills of Nigeria Plc',
    recipientFacilityId: 'fac-fmn-apapa',
    recipientFacilityName: 'Apapa Milling & Agri-Industrial Terminal',
    materialName: 'Brewery Spent Grain (Dewatered BSG)',
    materialGrade: 'Food/Feed Grade (28.4% Crude Protein, <68% Moisture)',
    committedQuantity: 8000,
    unit: 'Tonnes / Year',
    agreedTerms: 'Fixed ₦48,000/Tonne FOB Ikeja; daily collection schedule',
    cashPriceUsdPerUnit: 48000,
    isNonCashExchange: false,
    stage: 'in_transit',
    batchPassportId: 'BATCH-2026-BSG-0912',
    dispatchDate: '2026-03-04T07:30:00Z',
    deliveredDate: undefined,
    verifiedDate: undefined,
    environmentalOutcome: {
      co2AvoidedTonnes: 1420,
      virginMaterialDisplacedTonnes: 8000,
      landfillDivertedTonnes: 8000,
    },
    evidenceRefs: ['ev-nb-lab-01', 'ev-nb-weigh-02'],
    createdAt: '2026-03-02T16:00:00Z',
    updatedAt: '2026-03-04T11:45:00Z',
  },
  {
    id: 'exch-gc-lafarge-02',
    supplyListingId: 'sup-gc-flake-04',
    demandListingId: 'dem-laf-alt-fuel-02',
    donorOrgId: 'org-greencycle-mrf',
    donorOrgName: 'GreenCycle Polymers & Waste Recovery',
    donorFacilityId: 'fac-greencycle-mrf',
    donorFacilityName: 'Oshodi-Isolo Mechanical Material Recovery Facility',
    recipientOrgId: 'org-lafarge-wapco',
    recipientOrgName: 'Lafarge Africa Plc (Holcim Group)',
    recipientFacilityId: 'fac-lafarge-sagamu',
    recipientFacilityName: 'Ewekoro & Sagamu Clinker & Alternative Fuel Works',
    materialName: 'Non-Recyclable Polymer Fluff & Refuse Derived Fuel (RDF)',
    materialGrade: 'Calorific Fuel Grade (>18 MJ/kg, <0.8% Cl)',
    committedQuantity: 3200,
    unit: 'Tonnes / Year',
    agreedTerms: '₦33,000/Tonne Delivered to Ewekoro Kiln; shared transport savings',
    cashPriceUsdPerUnit: 33000,
    isNonCashExchange: false,
    stage: 'verified',
    batchPassportId: undefined,
    dispatchDate: '2026-02-15T09:00:00Z',
    deliveredDate: '2026-02-15T15:30:00Z',
    verifiedDate: '2026-02-16T10:00:00Z',
    environmentalOutcome: {
      co2AvoidedTonnes: 2180,
      virginMaterialDisplacedTonnes: 2600, // Displaced imported heavy fuel oil
      landfillDivertedTonnes: 3200,
    },
    evidenceRefs: ['ev-gc-license-01'],
    createdAt: '2026-02-10T12:00:00Z',
    updatedAt: '2026-02-16T10:00:00Z',
  },
];

let runtimeExchanges: ExchangeTransaction[] = [...INITIAL_EXCHANGES];
let runtimePassports: MaterialBatchPassport[] = [...SEED_BATCH_PASSPORTS];

export function getExchanges(): ExchangeTransaction[] {
  return [...runtimeExchanges];
}

export function getBatchPassports(): MaterialBatchPassport[] {
  return [...runtimePassports];
}

export function getPassportById(id: string): MaterialBatchPassport | undefined {
  return runtimePassports.find((p) => p.id === id);
}

/**
 * Updates the lifecycle stage of an exchange transaction with timestamp audit.
 */
export function updateExchangeStage(
  exchangeId: string,
  newStage: ExchangeLifecycleStage,
  notes?: string
): ExchangeTransaction | null {
  const match = runtimeExchanges.find((e) => e.id === exchangeId);
  if (!match) return null;

  match.stage = newStage;
  match.updatedAt = new Date().toISOString();

  if (newStage === 'in_transit') {
    match.dispatchDate = new Date().toISOString();
  } else if (newStage === 'received') {
    match.deliveredDate = new Date().toISOString();
  } else if (newStage === 'verified' || newStage === 'closed') {
    match.verifiedDate = new Date().toISOString();
  }

  return { ...match };
}

/**
 * Creates a digital batch passport for a dispatched material consignment.
 */
export function createBatchPassport(passport: Omit<MaterialBatchPassport, 'id' | 'createdAt' | 'custodyEvents'>): MaterialBatchPassport {
  const newPassport: MaterialBatchPassport = {
    ...passport,
    id: `BATCH-${new Date().getFullYear()}-${Math.random().toString(36).substring(2, 6).toUpperCase()}`,
    createdAt: new Date().toISOString(),
    custodyEvents: [
      {
        timestamp: new Date().toISOString(),
        eventType: 'dispatched',
        actor: passport.originFacilityName,
        location: passport.originFacilityName,
        notes: 'Material consignment sealed and released for transport.',
      },
    ],
  };

  runtimePassports.unshift(newPassport);

  // Link to exchange if present
  const exch = runtimeExchanges.find((e) => e.id === passport.exchangeId);
  if (exch) {
    exch.batchPassportId = newPassport.id;
    exch.stage = 'in_transit';
    exch.updatedAt = new Date().toISOString();
  }

  return newPassport;
}
