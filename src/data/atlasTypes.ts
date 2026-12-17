/**
 * Industrial Earth — A Systems Atlas
 * Core Data Types and Geospatial Definitions
 */

export type HierarchyLevel = 
  | 'global'
  | 'country'
  | 'state'
  | 'lga'
  | 'city'
  | 'estate'
  | 'facility';

export type VerificationStatus = 'verified' | 'reported' | 'proposed' | 'modelled';

export type MaterialCategory = 
  | 'petroleum'
  | 'metals'
  | 'plastics'
  | 'biomass'
  | 'food_byproducts'
  | 'paper_packaging'
  | 'construction_demolition'
  | 'organic_waste'
  | 'water_wastewater'
  | 'secondary_minerals'
  | 'recovered_materials'
  | 'digital_tracking';

export type ClimateHazardType = 
  | 'coastal_surge'
  | 'fluvial_flood'
  | 'heat_island'
  | 'water_stress'
  | 'air_quality'
  | 'mangrove_degradation';

export interface BaseLocation {
  id: string;
  name: string;
  level: HierarchyLevel;
  parentUnitId?: string;
  country: string;
  state?: string;
  lga?: string;
  city?: string;
  lat: number;
  lng: number;
  bounds?: [number, number][]; // Polygon coordinates [[lat, lng], ...]
  verifiedDate: string;
  status: VerificationStatus;
  source: string;
}

export interface IndustrialFacility extends BaseLocation {
  level: 'facility';
  estateId?: string;
  sector: 'brewing_beverage' | 'steel_metallurgy' | 'plastics_polymers' | 'food_processing' | 'port_logistics' | 'cement_minerals' | 'utilities_energy';
  operatorName: string;
  address: string;
  installedCapacity?: string;
  primaryFeedstocks: string[];
  primaryProducts: string[];
  primaryByproducts: string[];
  wasteOutputs: string[];
  waterIntakeM3Day?: number;
  energyDemandMW?: number;
  ghgEmissionsIntensity?: string; // e.g., 'Medium-High (Estimated 142 kg CO2e/t)'
  certifications?: string[];
  knownSymbiosisPartners?: string[]; // facility IDs
}

export interface IndustrialEstate extends BaseLocation {
  level: 'estate';
  totalAreaHectares: number;
  activeFacilitiesCount: number;
  keySectors: string[];
  sharedInfrastructure: string[]; // e.g. 'Common Effluent Treatment', 'Gas Cogeneration grid'
  climateVulnerabilityScore: 'Low' | 'Moderate' | 'High' | 'Severe';
  lagosCorridor?: 'Ikeja Core' | 'Apapa Maritime' | 'Agbara Industrial Axis' | 'Lekki Trade Zone' | 'Ikorodu Inland';
}

export interface AdministrativeLGA extends BaseLocation {
  level: 'lga';
  populationEst: string;
  industrialDensity: 'Sparse' | 'Moderate' | 'Dense' | 'Very High';
  majorHazards: ClimateHazardType[];
  drainageBasin: string;
}

export interface MaterialFlowRecord {
  id: string;
  label: string;
  fromId: string;
  toId: string;
  fromName: string;
  toName: string;
  fromCoords: [number, number]; // [lat, lng]
  toCoords: [number, number];
  category: MaterialCategory;
  materialName: string;
  quantityEst: string;
  unit: string;
  frequency: string;
  transitMode: 'maritime_shipping' | 'road_freight' | 'rail_freight' | 'pipeline' | 'informal_logistics' | 'co-located_pipe';
  status: VerificationStatus;
  source: string;
  reportingPeriod: string;
  circularPotentialDescription: string;
}

export interface ClimateHazardLayer {
  id: string;
  name: string;
  type: ClimateHazardType;
  severity: 'Watch' | 'Moderate' | 'High' | 'Critical';
  polygon: [number, number][]; // [lat, lng]
  source: string;
  reportingPeriod: string;
  unit: string;
  spatialResolution: string;
  isModelled: boolean;
  affectedAssets: string[]; // Names of facilities or zones exposed
  mitigationRecommendations: string[];
}

export interface SymbiosisExchangeRecord {
  id: string;
  title: string;
  donorFacilityId: string;
  donorFacilityName: string;
  recipientFacilityId: string;
  recipientFacilityName: string;
  materialExchanged: string;
  materialCategory: MaterialCategory;
  annualVolumeEst: string;
  status: 'active_verified' | 'reported_pilot' | 'proposed_opportunity';
  economicValueSavingsEst: string;
  co2ReductionTonnesYr: number;
  transportDistanceKm: number;
  statusNotes: string;
  seeFrameworkAlignment: string; // Social, Economic, Ecological framework notes
}

export interface SymbiosisRuleMatch {
  ruleId: string;
  byproductAvailable: string;
  potentialReceiverSector: string;
  conversionTechnology: string;
  expectedBenefits: string;
  readinessLevel: 'Commercial TR9' | 'Demonstrated TR7' | 'Lab Pilot TR4';
}

export type AtlasActiveView =
  | 'listings'
  | 'marketplace'
  | 'regional'
  | 'trades'
  | 'profile';

export interface SelectedEntity {
  type: 'node' | 'facility' | 'estate' | 'lga' | 'flow' | 'symbiosis' | 'climate';
  id: string;
  data: any;
}
