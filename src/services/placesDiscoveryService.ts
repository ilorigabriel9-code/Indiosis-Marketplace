/**
 * Indiosis Universal Business Discovery Service
 * Interfaces with Google Maps Platform Places API to discover commercial entities,
 * farms, recyclers, scrap dealers, workshops, and factories.
 * Strictly adheres to Google Maps Platform Terms of Service and data provenance policies.
 */

declare const google: any;

import { DiscoveredBusiness, EnterpriseCategory } from '../types/symbiosisRegistry';
import { getAllDiscoveredBusinesses, claimBusinessProfile } from './businessImportService';

export interface PlacesSearchOptions {
  map?: any;
  center: { lat: number; lng: number };
  radiusMeters?: number;
  category?: EnterpriseCategory | 'all';
  query?: string;
  territory?: 'all' | 'lagos_state' | 'ogun_state_belt';
  classification?: string;
}

// Category keyword mappings for Google Maps Places API queries
export const CATEGORY_QUERY_MAP: Record<EnterpriseCategory, { keyword: string; label: string; types: string[] }> = {
  factory_heavy: {
    keyword: 'factory manufacturing plant',
    label: 'Factories & Heavy Industry',
    types: ['point_of_interest', 'establishment'],
  },
  industrial_hub: {
    keyword: 'industrial estate free trade zone',
    label: 'Industrial Estates & Hubs',
    types: ['industrial_park', 'establishment'],
  },
  farm_agriculture: {
    keyword: 'farm agricultural cooperative plantation',
    label: 'Farms & Agricultural Co-ops',
    types: ['farm', 'establishment'],
  },
  poultry_fish_farming: {
    keyword: 'poultry farm fish farm hatchery livestock',
    label: 'Poultry, Livestock & Aquaculture',
    types: ['farm', 'establishment'],
  },
  food_processing: {
    keyword: 'food processing flour mill beverage grain packaging',
    label: 'Food & Agro Processors',
    types: ['food_processing', 'establishment'],
  },
  recycler_mrf: {
    keyword: 'recycling center plastic recovery material sorting',
    label: 'Recyclers & Material Recovery (MRF)',
    types: ['recycling_center', 'establishment'],
  },
  scrap_dealer: {
    keyword: 'scrap metal dealer iron waste recovery scrap yard',
    label: 'Scrap Metal & Waste Recovery',
    types: ['scrap_metal_dealer', 'establishment'],
  },
  artisan_workshop: {
    keyword: 'metal fabrication workshop machine repair blacksmith foundry',
    label: 'Artisans, Workshops & Fabricators',
    types: ['repair_shop', 'establishment'],
  },
  packaging_materials: {
    keyword: 'corrugated carton packaging plastic drum sack manufacturer',
    label: 'Packaging & Container Manufacturers',
    types: ['establishment'],
  },
  wholesaler_distributor: {
    keyword: 'industrial chemical supplier building materials warehouse distributor',
    label: 'Wholesalers, Distributors & Intermediaries',
    types: ['wholesaler', 'establishment'],
  },
  other_enterprise: {
    keyword: 'industrial logistics commercial enterprise',
    label: 'Other Resource Participants',
    types: ['establishment'],
  },
};

/**
 * Heuristic resource inference: maps business category and name to potential circular streams.
 * Clearly tagged in the interface as unconfirmed modelled intelligence.
 */
export function inferResourceRelationships(category: EnterpriseCategory, name: string): {
  inferredPotentialRoles: ('supplier' | 'buyer')[];
  inferredFeedstockOpportunities: string[];
  inferredByproductOpportunities: string[];
} {
  const nameLower = name.toLowerCase();

  switch (category) {
    case 'scrap_dealer':
      return {
        inferredPotentialRoles: ['supplier', 'buyer'],
        inferredFeedstockOpportunities: [
          'Decommissioned structural steel & pipelines',
          'Automotive engine blocks and vehicle chassis',
          'Cable stripping & non-ferrous motor cores',
        ],
        inferredByproductOpportunities: [
          'HMS 1/2 foundry-grade scrap steel (>6mm)',
          'High-purity baled copper wire windings',
          'Sorted cast aluminum alloy ingots',
        ],
      };

    case 'recycler_mrf':
      return {
        inferredPotentialRoles: ['supplier', 'buyer'],
        inferredFeedstockOpportunities: [
          'Post-consumer baled PET beverage bottles',
          'Rigid HDPE chemical drums & pallets',
          'Polypropylene industrial strapping and sacks',
        ],
        inferredByproductOpportunities: [
          'Hot-washed rPET flake (IV > 0.78)',
          'Extruded HDPE regrind pellets',
          'Clean baled cardboard / OCC Kraft fibers',
        ],
      };

    case 'poultry_fish_farming':
      return {
        inferredPotentialRoles: ['buyer', 'supplier'],
        inferredFeedstockOpportunities: [
          'High-protein brewer spent grains (BSG wet cake)',
          'Wheat bran offal and maize hominy feed',
          'Black soldier fly larvae meal & fishmeal',
        ],
        inferredByproductOpportunities: [
          'Organic nitrogen-rich poultry litter / manure',
          'Eggshell bio-calcium meal',
          'Aquaculture pond settling sludge & visceral waste',
        ],
      };

    case 'farm_agriculture':
      return {
        inferredPotentialRoles: ['buyer', 'supplier'],
        inferredFeedstockOpportunities: [
          'Composted organic brewery and agro muds',
          'Calcium carbonate / lime for soil acidity remediation',
          'Biochar and carbonized agricultural husks',
        ],
        inferredByproductOpportunities: [
          'Cassava root peels and starch liquor',
          'Rice husks and white sorghum bagasse',
          'Oil palm empty fruit bunches (EFB)',
        ],
      };

    case 'factory_heavy':
      if (nameLower.includes('brew') || nameLower.includes('malt')) {
        return {
          inferredPotentialRoles: ['supplier'],
          inferredFeedstockOpportunities: ['Malted barley', 'White sorghum', 'Steam and process water'],
          inferredByproductOpportunities: [
            'Wet brewery spent grains (28% crude protein)',
            'Spent brewer yeast slurry (rich in B-vitamins)',
            'Carbon dioxide captured fermentation gas',
            'Dewatered wastewater treatment sludge',
          ],
        };
      }
      return {
        inferredPotentialRoles: ['buyer', 'supplier'],
        inferredFeedstockOpportunities: [
          'Standardized scrap metals and alloy feeds',
          'Industrial process steam and cogenerated heat',
          'Industrial packaging containers and drums',
        ],
        inferredByproductOpportunities: [
          'Combustion bottom ash and foundry slag',
          'Baghouse dust and filter cakes',
          'High-temperature flue exhaust waste heat',
        ],
      };

    case 'food_processing':
      return {
        inferredPotentialRoles: ['supplier', 'buyer'],
        inferredFeedstockOpportunities: [
          'Raw agricultural grain and sugar cane',
          'Food-grade packaging film and cartons',
          'Process heat and low-pressure steam',
        ],
        inferredByproductOpportunities: [
          'Spent brewer grains and yeast slurry',
          'Carbonatation filter mud (calcium rich)',
          'Fruit pulp, peels and processing pomace',
          'Wash-water organic sediments',
        ],
      };

    case 'artisan_workshop':
      return {
        inferredPotentialRoles: ['buyer', 'supplier'],
        inferredFeedstockOpportunities: [
          'Cut-off steel plate and structural offcuts',
          'Reclaimed timber and wooden packaging pallets',
          'Hydraulic oil and lubricant recycling',
        ],
        inferredByproductOpportunities: [
          'Steel turnings, swarf and metal shavings',
          'Sawdust and clean wood shavings',
          'Spent automotive & machinery battery cores',
        ],
      };

    default:
      return {
        inferredPotentialRoles: ['buyer', 'supplier'],
        inferredFeedstockOpportunities: ['Secondary raw materials', 'Recovered packaging'],
        inferredByproductOpportunities: ['Industrial solid by-products', 'Sorted recyclable waste'],
      };
  }
}

// Initial seed businesses loaded from seed database
export const INITIAL_DISCOVERED_BUSINESSES: DiscoveredBusiness[] = getAllDiscoveredBusinesses();

// In-memory runtime cache of discovered businesses
let runtimeDiscoveredCache: DiscoveredBusiness[] = getAllDiscoveredBusinesses();

/**
 * Searches for commercial and industrial businesses around a location.
 * First queries google.maps.places.PlacesService if a Google Map instance is available.
 * Deduplicates using stable place_id and falls back smoothly to curated discovered directory.
 */
export async function searchBusinessesViaPlaces(
  options: PlacesSearchOptions
): Promise<DiscoveredBusiness[]> {
  const { map, center, radiusMeters = 25000, category = 'all', query, territory = 'all', classification } = options;

  // Refresh runtimeDiscoveredCache from persistent business store
  runtimeDiscoveredCache = getAllDiscoveredBusinesses();

  // If Google Maps is available and has google.maps.places
  if (typeof google !== 'undefined' && google.maps && google.maps.places && map) {
    try {
      const service = new google.maps.places.PlacesService(map);

      let queryKeyword = query;
      if (!queryKeyword && category !== 'all') {
        queryKeyword = CATEGORY_QUERY_MAP[category].keyword;
      } else if (!queryKeyword) {
        queryKeyword = 'factory farm recycling scrap dealer workshop market';
      }

      const request: any = {
        location: new google.maps.LatLng(center.lat, center.lng),
        radius: radiusMeters,
        query: queryKeyword,
      };

      const results = await new Promise<any[]>((resolve, reject) => {
        service.textSearch(request, (places: any[], status: any) => {
          if (status === google.maps.places.PlacesServiceStatus.OK && places) {
            resolve(places);
          } else if (status === google.maps.places.PlacesServiceStatus.ZERO_RESULTS) {
            resolve([]);
          } else {
            reject(new Error(`PlacesService error: ${status}`));
          }
        });
      });

      // Map place results to DiscoveredBusiness entities
      const fetched: DiscoveredBusiness[] = results.slice(0, 15).map((place) => {
        const pLat = place.geometry?.location?.lat() || center.lat;
        const pLng = place.geometry?.location?.lng() || center.lng;

        // Classify category based on place types and name
        let detectedCategory: EnterpriseCategory = 'factory_heavy';
        const nameLower = (place.name || '').toLowerCase();
        const typesStr = (place.types || []).join(' ').toLowerCase();

        if (nameLower.includes('farm') || typesStr.includes('farm')) {
          if (nameLower.includes('poultry') || nameLower.includes('fish') || nameLower.includes('hatchery')) {
            detectedCategory = 'poultry_fish_farming';
          } else {
            detectedCategory = 'farm_agriculture';
          }
        } else if (nameLower.includes('recycl') || typesStr.includes('recycling')) {
          detectedCategory = 'recycler_mrf';
        } else if (nameLower.includes('scrap') || nameLower.includes('metal') || nameLower.includes('iron')) {
          detectedCategory = 'scrap_dealer';
        } else if (nameLower.includes('food') || nameLower.includes('flour') || nameLower.includes('beverage')) {
          detectedCategory = 'food_processing';
        } else if (nameLower.includes('workshop') || nameLower.includes('mechanic') || nameLower.includes('fabricat')) {
          detectedCategory = 'artisan_workshop';
        } else if (nameLower.includes('packag') || nameLower.includes('plastic') || nameLower.includes('carton')) {
          detectedCategory = 'packaging_materials';
        }

        const isMarket = nameLower.includes('market') || nameLower.includes('village') || nameLower.includes('cluster');
        const isOgun = pLat > 6.7 || (place.formatted_address || '').toLowerCase().includes('ogun');
        const inferences = inferResourceRelationships(detectedCategory, place.name || '');

        return {
          id: place.place_id ? `place-${place.place_id}` : `disc-${Math.random().toString(36).substring(7)}`,
          placeId: place.place_id || 'unknown_place_id',
          name: place.name || 'Discovered Enterprise',
          category: detectedCategory,
          categoryLabel: CATEGORY_QUERY_MAP[detectedCategory].label,
          classification: isMarket ? 'market_cluster' : 'individual_business',
          territory: isOgun ? 'ogun_state_belt' : 'lagos_state',
          address: place.formatted_address || 'Regional Corridor, Lagos',
          city: isOgun ? 'Ogun State (Industrial Belt)' : 'Lagos State',
          lat: pLat,
          lng: pLng,
          rating: place.rating,
          userRatingsTotal: place.user_ratings_total,
          reviewsCount: place.user_ratings_total,
          types: place.types || [],
          googleMapsUrl: place.place_id ? `https://www.google.com/maps/place/?q=place_id:${place.place_id}` : undefined,
          googleMapsPlaceUrl: place.place_id ? `https://www.google.com/maps/place/?q=place_id:${place.place_id}` : undefined,
          isClaimed: false,
          discoveryStatus: 'discovered',
          registrationStatus: 'unregistered',
          identityVerificationStatus: 'unverified',
          resourceVerificationStatus: 'unconfirmed_modelled',
          transactionVerificationStatus: 'none',
          isMarketCluster: isMarket,
          clusterTraderCountEstimated: isMarket ? 250 : undefined,
          registeredMemberCount: isMarket ? 0 : undefined,
          provenanceTier: 'discovered',
          hasActiveSupplyListings: false,
          hasActiveDemandListings: false,
          inferredPotentialRoles: inferences.inferredPotentialRoles,
          inferredFeedstockOpportunities: inferences.inferredFeedstockOpportunities,
          inferredByproductOpportunities: inferences.inferredByproductOpportunities,
          evidenceStatus: 'unconfirmed_provider_discovery',
          discoveredDate: new Date().toISOString().split('T')[0],
        };
      });

      // Merge and deduplicate by placeId
      fetched.forEach((f) => {
        if (!runtimeDiscoveredCache.some((c) => c.placeId === f.placeId)) {
          runtimeDiscoveredCache.push(f);
        }
      });
    } catch (err) {
      console.warn('Google Places live search deferred or quota limited, using calibrated repository:', err);
    }
  }

  // Filter runtime cache according to requested parameters
  return runtimeDiscoveredCache.filter((biz) => {
    if (category && category !== 'all' && biz.category !== category) return false;
    if (territory && territory !== 'all' && biz.territory !== territory) return false;
    if (classification && classification !== 'all' && biz.classification !== classification) return false;
    if (query && query.trim()) {
      const q = query.toLowerCase();
      const matchName = biz.name.toLowerCase().includes(q);
      const matchAddr = biz.address.toLowerCase().includes(q);
      const matchCategory = biz.categoryLabel.toLowerCase().includes(q);
      const matchType = (biz.types || []).some(t => t.toLowerCase().includes(q));
      if (!matchName && !matchAddr && !matchCategory && !matchType) return false;
    }
    return true;
  });
}

/**
 * Claim profile workflow: an authenticated user claims a discovered business,
 * attaching their organisation ID and transitioning the evidence status.
 */
export async function claimDiscoveredBusiness(
  businessId: string,
  claimingOrgId: string,
  userUid?: string
): Promise<DiscoveredBusiness | null> {
  const res = await claimBusinessProfile(businessId, userUid || 'user-claim', claimingOrgId, claimingOrgId);
  if (res.success && res.updatedBusiness) {
    const idx = runtimeDiscoveredCache.findIndex((b) => b.id === businessId || b.placeId === businessId);
    if (idx !== -1) {
      runtimeDiscoveredCache[idx] = res.updatedBusiness;
    }
    return res.updatedBusiness;
  }
  return null;
}
