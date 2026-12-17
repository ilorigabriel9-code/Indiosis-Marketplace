/**
 * Indiosis — Lagos Circular Economy Business Seed Database
 * Source: lagos_circular_economy_businesses.xlsx
 * Exported: 26 Oct 2026
 *
 * This dataset represents initial business discovery intelligence.
 * Inferred material opportunities are clearly marked discovery hypotheses,
 * not verified physical supply or committed transactions.
 */

import { DiscoveredBusiness } from '../types/symbiosisRegistry';

export const DATASET_METADATA = {
  sourceName: 'Lagos Circular Economy Businesses Directory (Seed Dataset)',
  sourceFile: 'lagos_circular_economy_businesses.xlsx',
  sourceUrl: '/assets/aistudio/lagos_circular_economy_businesses_8de196dd.csv',
  collectionDate: '2026-10-26',
  geographicalCoverage: 'Lagos State and Greater Lagos Industrial Belt (Ogun State border corridors)',
  totalRecordsCount: 79,
  lagosCount: 67,
  ogunCount: 12,
  marketClustersCount: 8,
  datasetNotes: [
  "About this sheet",
  "Source: Google Maps (Google Places) searches run on 26 Oct 2026, centred on Lagos, Nigeria. Sectors follow the Indiosis taxonomy; the Business Type column gives the closest sub-category.",
  "Contact details: Google Maps listings mostly carry a phone number only. Email addresses and websites were not available, so they are not included.",
  "Coverage: this is a starting list, not an exhaustive census. Sectors 9 (Retail & Hospitality) and 10 (Small-Scale Circular Producers) and several sub-categories (aquaculture hatcheries, ceramics and glass, hydroponics, mini-grids, upcyclers) have not been searched yet.",
  "Market clusters (Computer Village, Ladipo, Jankara, Wood Market, Garri Market, Ketu Chemical Market) are listed as single rows but contain hundreds of individual traders.",
  "Rows noted as Ogun State sit just outside Lagos State but within the wider Lagos industrial belt.",
  "Ratings and reviews are Google user opinions at the time of search; a few listings have a complaint in the notes column. Check references before engaging any business.",
  "Hours and phone numbers can be out of date; confirm by phone before visiting."
],
};

export const LAGOS_CIRCULAR_SEED_BUSINESSES: DiscoveredBusiness[] = [
  {
    "id": "ChIJ_Y3cnnuJOxARxJK2bqRSitA",
    "placeId": "ChIJ_Y3cnnuJOxARxJK2bqRSitA",
    "name": "Best Breed Farm",
    "category": "poultry_fish_farming",
    "categoryLabel": "Poultry & Animal Husbandry",
    "classification": "individual_business",
    "territory": "lagos_state",
    "address": "250 Ojo Rd, Ajegunle, Lagos",
    "city": "Lagos State",
    "lat": 6.4601003,
    "lng": 3.3245107,
    "rating": 5.0,
    "userRatingsTotal": 2,
    "reviewsCount": 2,
    "types": [
      "Poultry & Livestock (turkey, chicken, catfish, eggs, cattle)"
    ],
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=6.4601003,3.3245107&query_place_id=ChIJ_Y3cnnuJOxARxJK2bqRSitA",
    "googleMapsPlaceUrl": "https://www.google.com/maps/search/?api=1&query=6.4601003,3.3245107&query_place_id=ChIJ_Y3cnnuJOxARxJK2bqRSitA",
    "phoneNumber": "+234 802 823 4732",
    "isClaimed": false,
    "discoveryStatus": "imported_unclaimed",
    "registrationStatus": "unregistered",
    "identityVerificationStatus": "unverified",
    "resourceVerificationStatus": "unconfirmed_modelled",
    "transactionVerificationStatus": "none",
    "isMarketCluster": false,
    "clusterTraderCountEstimated": null,
    "registeredMemberCount": null,
    "provenanceTier": "discovered",
    "sourceRowNumber": 1,
    "rawNotes": null,
    "datasetWarnings": [],
    "sourceBatchId": "batch-lagos-seed-2026-10-26",
    "hasActiveSupplyListings": false,
    "hasActiveDemandListings": false,
    "inferredPotentialRoles": [
      "supplier",
      "buyer"
    ],
    "inferredFeedstockOpportunities": [
      "Compounded feed grain / mash",
      "Brewery spent grains (high protein)",
      "Crushed oyster shell (calcium supplement)"
    ],
    "inferredByproductOpportunities": [
      "Poultry litter / broiler manure (nitrogen-rich)",
      "Feather waste / keratin biomass",
      "Eggshell byproduct (bio-calcium)"
    ],
    "evidenceStatus": "unconfirmed_provider_discovery",
    "discoveredDate": "2026-10-26T00:00:00Z"
  },
  {
    "id": "ChIJkdy6nUb9OxARFSQE3dRVDWY",
    "placeId": "ChIJkdy6nUb9OxARFSQE3dRVDWY",
    "name": "Catfish Empire Farms",
    "category": "poultry_fish_farming",
    "categoryLabel": "Poultry & Animal Husbandry",
    "classification": "individual_business",
    "territory": "ogun_state_belt",
    "address": "6 Bola Balogun St, Lagasa Rd, Eputu, Lagos",
    "city": "Ogun State (Greater Lagos Industrial Belt)",
    "lat": 6.4829476,
    "lng": 3.7248258,
    "rating": 4.0,
    "userRatingsTotal": 1,
    "reviewsCount": 1,
    "types": [
      "Aquaculture & Fisheries (catfish)"
    ],
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=6.4829476,3.7248258&query_place_id=ChIJkdy6nUb9OxARFSQE3dRVDWY",
    "googleMapsPlaceUrl": "https://www.google.com/maps/search/?api=1&query=6.4829476,3.7248258&query_place_id=ChIJkdy6nUb9OxARFSQE3dRVDWY",
    "phoneNumber": "+234 901 995 2046",
    "isClaimed": false,
    "discoveryStatus": "imported_unclaimed",
    "registrationStatus": "unregistered",
    "identityVerificationStatus": "unverified",
    "resourceVerificationStatus": "unconfirmed_modelled",
    "transactionVerificationStatus": "none",
    "isMarketCluster": false,
    "clusterTraderCountEstimated": null,
    "registeredMemberCount": null,
    "provenanceTier": "discovered",
    "sourceRowNumber": 2,
    "rawNotes": null,
    "datasetWarnings": [
      "Located in Ogun State industrial corridor (outside Lagos State administrative boundary)"
    ],
    "sourceBatchId": "batch-lagos-seed-2026-10-26",
    "hasActiveSupplyListings": false,
    "hasActiveDemandListings": false,
    "inferredPotentialRoles": [
      "supplier",
      "buyer"
    ],
    "inferredFeedstockOpportunities": [
      "Floating extruded fish pellets",
      "Dried insect / BSF protein meal",
      "Clean aeration water source"
    ],
    "inferredByproductOpportunities": [
      "Aquaculture effluent / nutrient pond slurry",
      "Fish visceral & offal bio-waste"
    ],
    "evidenceStatus": "unconfirmed_provider_discovery",
    "discoveredDate": "2026-10-26T00:00:00Z"
  },
  {
    "id": "ChIJW3DElc6XOxARrIp1caC0auY",
    "placeId": "ChIJW3DElc6XOxARrIp1caC0auY",
    "name": "Divine Fish Farm and Gardens",
    "category": "poultry_fish_farming",
    "categoryLabel": "Poultry & Animal Husbandry",
    "classification": "individual_business",
    "territory": "ogun_state_belt",
    "address": "Salako St, Ifo Ijoko Lemode, Ogun State",
    "city": "Ogun State (Greater Lagos Industrial Belt)",
    "lat": 6.7236868,
    "lng": 3.2927753,
    "rating": 4.5,
    "userRatingsTotal": 28,
    "reviewsCount": 28,
    "types": [
      "Aquaculture & Fisheries (fish farm)"
    ],
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=6.7236868,3.2927753&query_place_id=ChIJW3DElc6XOxARrIp1caC0auY",
    "googleMapsPlaceUrl": "https://www.google.com/maps/search/?api=1&query=6.7236868,3.2927753&query_place_id=ChIJW3DElc6XOxARrIp1caC0auY",
    "phoneNumber": "+234 807 777 6861",
    "isClaimed": false,
    "discoveryStatus": "imported_unclaimed",
    "registrationStatus": "unregistered",
    "identityVerificationStatus": "unverified",
    "resourceVerificationStatus": "unconfirmed_modelled",
    "transactionVerificationStatus": "none",
    "isMarketCluster": false,
    "clusterTraderCountEstimated": null,
    "registeredMemberCount": null,
    "provenanceTier": "discovered",
    "sourceRowNumber": 3,
    "rawNotes": "Ogun State, outside Lagos State",
    "datasetWarnings": [
      "Located in Ogun State industrial corridor (outside Lagos State administrative boundary)"
    ],
    "sourceBatchId": "batch-lagos-seed-2026-10-26",
    "hasActiveSupplyListings": false,
    "hasActiveDemandListings": false,
    "inferredPotentialRoles": [
      "supplier",
      "buyer"
    ],
    "inferredFeedstockOpportunities": [
      "Floating extruded fish pellets",
      "Dried insect / BSF protein meal",
      "Clean aeration water source"
    ],
    "inferredByproductOpportunities": [
      "Aquaculture effluent / nutrient pond slurry",
      "Fish visceral & offal bio-waste"
    ],
    "evidenceStatus": "unconfirmed_provider_discovery",
    "discoveredDate": "2026-10-26T00:00:00Z"
  },
  {
    "id": "ChIJr3WGO7uXOxARthKyX6mzsm8",
    "placeId": "ChIJr3WGO7uXOxARthKyX6mzsm8",
    "name": "Fresh Poultry and Livestock Farm",
    "category": "poultry_fish_farming",
    "categoryLabel": "Poultry & Animal Husbandry",
    "classification": "individual_business",
    "territory": "lagos_state",
    "address": "3 Olusoga Odumbo St, Alagbado, Lagos",
    "city": "Lagos State",
    "lat": 6.6775437,
    "lng": 3.2674041,
    "rating": 4.3,
    "userRatingsTotal": 8,
    "reviewsCount": 8,
    "types": [
      "Poultry & Livestock (slaughter, processing)"
    ],
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=6.6775437,3.2674041&query_place_id=ChIJr3WGO7uXOxARthKyX6mzsm8",
    "googleMapsPlaceUrl": "https://www.google.com/maps/search/?api=1&query=6.6775437,3.2674041&query_place_id=ChIJr3WGO7uXOxARthKyX6mzsm8",
    "phoneNumber": "+234 814 888 8189",
    "isClaimed": false,
    "discoveryStatus": "imported_unclaimed",
    "registrationStatus": "unregistered",
    "identityVerificationStatus": "unverified",
    "resourceVerificationStatus": "unconfirmed_modelled",
    "transactionVerificationStatus": "none",
    "isMarketCluster": false,
    "clusterTraderCountEstimated": null,
    "registeredMemberCount": null,
    "provenanceTier": "discovered",
    "sourceRowNumber": 4,
    "rawNotes": null,
    "datasetWarnings": [],
    "sourceBatchId": "batch-lagos-seed-2026-10-26",
    "hasActiveSupplyListings": false,
    "hasActiveDemandListings": false,
    "inferredPotentialRoles": [
      "supplier",
      "buyer"
    ],
    "inferredFeedstockOpportunities": [
      "Compounded feed grain / mash",
      "Brewery spent grains (high protein)",
      "Crushed oyster shell (calcium supplement)"
    ],
    "inferredByproductOpportunities": [
      "Poultry litter / broiler manure (nitrogen-rich)",
      "Feather waste / keratin biomass",
      "Eggshell byproduct (bio-calcium)"
    ],
    "evidenceStatus": "unconfirmed_provider_discovery",
    "discoveredDate": "2026-10-26T00:00:00Z"
  },
  {
    "id": "ChIJazV3q6KROxARuv6forAizks",
    "placeId": "ChIJazV3q6KROxARuv6forAizks",
    "name": "Kedjot Farms",
    "category": "poultry_fish_farming",
    "categoryLabel": "Poultry & Animal Husbandry",
    "classification": "individual_business",
    "territory": "lagos_state",
    "address": "1 Humani St, off Oniwaya Rd, Agege, Lagos",
    "city": "Lagos State",
    "lat": 6.6164032,
    "lng": 3.3194132,
    "rating": 4.9,
    "userRatingsTotal": 7,
    "reviewsCount": 7,
    "types": [
      "Aquaculture & Fisheries (live and oven-dried catfish)"
    ],
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=6.6164032,3.3194132&query_place_id=ChIJazV3q6KROxARuv6forAizks",
    "googleMapsPlaceUrl": "https://www.google.com/maps/search/?api=1&query=6.6164032,3.3194132&query_place_id=ChIJazV3q6KROxARuv6forAizks",
    "phoneNumber": "+234 916 047 2658",
    "isClaimed": false,
    "discoveryStatus": "imported_unclaimed",
    "registrationStatus": "unregistered",
    "identityVerificationStatus": "unverified",
    "resourceVerificationStatus": "unconfirmed_modelled",
    "transactionVerificationStatus": "none",
    "isMarketCluster": false,
    "clusterTraderCountEstimated": null,
    "registeredMemberCount": null,
    "provenanceTier": "discovered",
    "sourceRowNumber": 5,
    "rawNotes": null,
    "datasetWarnings": [],
    "sourceBatchId": "batch-lagos-seed-2026-10-26",
    "hasActiveSupplyListings": false,
    "hasActiveDemandListings": false,
    "inferredPotentialRoles": [
      "supplier",
      "buyer"
    ],
    "inferredFeedstockOpportunities": [
      "Floating extruded fish pellets",
      "Dried insect / BSF protein meal",
      "Clean aeration water source"
    ],
    "inferredByproductOpportunities": [
      "Aquaculture effluent / nutrient pond slurry",
      "Fish visceral & offal bio-waste"
    ],
    "evidenceStatus": "unconfirmed_provider_discovery",
    "discoveredDate": "2026-10-26T00:00:00Z"
  },
  {
    "id": "ChIJTTZk5OnvOxAROXdkYg9TJUk",
    "placeId": "ChIJTTZk5OnvOxAROXdkYg9TJUk",
    "name": "Oasis Farm Foods and Consult",
    "category": "poultry_fish_farming",
    "categoryLabel": "Poultry & Animal Husbandry",
    "classification": "individual_business",
    "territory": "lagos_state",
    "address": "Plot 204, Fish Farm Estate, Odonguyan, Ikorodu, Lagos",
    "city": "Lagos State",
    "lat": 6.6764319,
    "lng": 3.515093,
    "rating": 5.0,
    "userRatingsTotal": 14,
    "reviewsCount": 14,
    "types": [
      "Aquaculture & Fisheries (fresh/smoked catfish)"
    ],
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=6.6764319,3.515093&query_place_id=ChIJTTZk5OnvOxAROXdkYg9TJUk",
    "googleMapsPlaceUrl": "https://www.google.com/maps/search/?api=1&query=6.6764319,3.515093&query_place_id=ChIJTTZk5OnvOxAROXdkYg9TJUk",
    "phoneNumber": "+234 701 465 0426",
    "isClaimed": false,
    "discoveryStatus": "imported_unclaimed",
    "registrationStatus": "unregistered",
    "identityVerificationStatus": "unverified",
    "resourceVerificationStatus": "unconfirmed_modelled",
    "transactionVerificationStatus": "none",
    "isMarketCluster": false,
    "clusterTraderCountEstimated": null,
    "registeredMemberCount": null,
    "provenanceTier": "discovered",
    "sourceRowNumber": 6,
    "rawNotes": null,
    "datasetWarnings": [],
    "sourceBatchId": "batch-lagos-seed-2026-10-26",
    "hasActiveSupplyListings": false,
    "hasActiveDemandListings": false,
    "inferredPotentialRoles": [
      "supplier",
      "buyer"
    ],
    "inferredFeedstockOpportunities": [
      "Floating extruded fish pellets",
      "Dried insect / BSF protein meal",
      "Clean aeration water source"
    ],
    "inferredByproductOpportunities": [
      "Aquaculture effluent / nutrient pond slurry",
      "Fish visceral & offal bio-waste"
    ],
    "evidenceStatus": "unconfirmed_provider_discovery",
    "discoveredDate": "2026-10-26T00:00:00Z"
  },
  {
    "id": "ChIJWX9ec8SeOxARtjl6NyfepDA",
    "placeId": "ChIJWX9ec8SeOxARtjl6NyfepDA",
    "name": "Obasanjo Farms Nigeria Limited",
    "category": "poultry_fish_farming",
    "categoryLabel": "Poultry & Animal Husbandry",
    "classification": "individual_business",
    "territory": "ogun_state_belt",
    "address": "5 Idiroko Rd, Ota, Ogun State",
    "city": "Ogun State (Greater Lagos Industrial Belt)",
    "lat": 6.706186,
    "lng": 3.2421158,
    "rating": 4.3,
    "userRatingsTotal": 62,
    "reviewsCount": 62,
    "types": [
      "Poultry & Livestock (hatchery, abattoir, feed mill)"
    ],
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=6.706186,3.2421158&query_place_id=ChIJWX9ec8SeOxARtjl6NyfepDA",
    "googleMapsPlaceUrl": "https://www.google.com/maps/search/?api=1&query=6.706186,3.2421158&query_place_id=ChIJWX9ec8SeOxARtjl6NyfepDA",
    "phoneNumber": "+234 812 990 1074",
    "isClaimed": false,
    "discoveryStatus": "imported_unclaimed",
    "registrationStatus": "unregistered",
    "identityVerificationStatus": "unverified",
    "resourceVerificationStatus": "unconfirmed_modelled",
    "transactionVerificationStatus": "none",
    "isMarketCluster": false,
    "clusterTraderCountEstimated": null,
    "registeredMemberCount": null,
    "provenanceTier": "discovered",
    "sourceRowNumber": 7,
    "rawNotes": "Ogun State, outside Lagos State",
    "datasetWarnings": [
      "Located in Ogun State industrial corridor (outside Lagos State administrative boundary)"
    ],
    "sourceBatchId": "batch-lagos-seed-2026-10-26",
    "hasActiveSupplyListings": false,
    "hasActiveDemandListings": false,
    "inferredPotentialRoles": [
      "supplier",
      "buyer"
    ],
    "inferredFeedstockOpportunities": [
      "Compounded feed grain / mash",
      "Brewery spent grains (high protein)",
      "Crushed oyster shell (calcium supplement)"
    ],
    "inferredByproductOpportunities": [
      "Poultry litter / broiler manure (nitrogen-rich)",
      "Feather waste / keratin biomass",
      "Eggshell byproduct (bio-calcium)"
    ],
    "evidenceStatus": "unconfirmed_provider_discovery",
    "discoveredDate": "2026-10-26T00:00:00Z"
  },
  {
    "id": "ChIJsby7ghv3OxARFKW0uWc5z_I",
    "placeId": "ChIJsby7ghv3OxARFKW0uWc5z_I",
    "name": "Okesreal Farms Ltd",
    "category": "poultry_fish_farming",
    "categoryLabel": "Poultry & Animal Husbandry",
    "classification": "individual_business",
    "territory": "lagos_state",
    "address": "1B Niyi Okunubi St, Lekki, Lagos",
    "city": "Lagos State",
    "lat": 6.4374712,
    "lng": 3.4581377,
    "rating": 4.6,
    "userRatingsTotal": 16,
    "reviewsCount": 16,
    "types": [
      "Poultry & Livestock (egg producer)"
    ],
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=6.4374712,3.4581377&query_place_id=ChIJsby7ghv3OxARFKW0uWc5z_I",
    "googleMapsPlaceUrl": "https://www.google.com/maps/search/?api=1&query=6.4374712,3.4581377&query_place_id=ChIJsby7ghv3OxARFKW0uWc5z_I",
    "phoneNumber": "+234 802 940 0342",
    "isClaimed": false,
    "discoveryStatus": "imported_unclaimed",
    "registrationStatus": "unregistered",
    "identityVerificationStatus": "unverified",
    "resourceVerificationStatus": "unconfirmed_modelled",
    "transactionVerificationStatus": "none",
    "isMarketCluster": false,
    "clusterTraderCountEstimated": null,
    "registeredMemberCount": null,
    "provenanceTier": "discovered",
    "sourceRowNumber": 8,
    "rawNotes": "One review reports a wrong address on the listing; confirm before visiting",
    "datasetWarnings": [],
    "sourceBatchId": "batch-lagos-seed-2026-10-26",
    "hasActiveSupplyListings": false,
    "hasActiveDemandListings": false,
    "inferredPotentialRoles": [
      "supplier",
      "buyer"
    ],
    "inferredFeedstockOpportunities": [
      "Compounded feed grain / mash",
      "Brewery spent grains (high protein)",
      "Crushed oyster shell (calcium supplement)"
    ],
    "inferredByproductOpportunities": [
      "Poultry litter / broiler manure (nitrogen-rich)",
      "Feather waste / keratin biomass",
      "Eggshell byproduct (bio-calcium)"
    ],
    "evidenceStatus": "unconfirmed_provider_discovery",
    "discoveredDate": "2026-10-26T00:00:00Z"
  },
  {
    "id": "ChIJ9cxrO1-GOxAR6yoA4Q77Rzg",
    "placeId": "ChIJ9cxrO1-GOxAR6yoA4Q77Rzg",
    "name": "TAK Poultry Farm",
    "category": "poultry_fish_farming",
    "categoryLabel": "Poultry & Animal Husbandry",
    "classification": "individual_business",
    "territory": "lagos_state",
    "address": "CN 17 Aiyedoto Poultry Estate, Agric Ojo, Lagos",
    "city": "Lagos State",
    "lat": 6.4570239,
    "lng": 3.2199172,
    "rating": 4.5,
    "userRatingsTotal": 17,
    "reviewsCount": 17,
    "types": [
      "Poultry & Livestock (eggs, birds)"
    ],
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=6.4570239,3.2199172&query_place_id=ChIJ9cxrO1-GOxAR6yoA4Q77Rzg",
    "googleMapsPlaceUrl": "https://www.google.com/maps/search/?api=1&query=6.4570239,3.2199172&query_place_id=ChIJ9cxrO1-GOxAR6yoA4Q77Rzg",
    "phoneNumber": "+234 818 271 1443",
    "isClaimed": false,
    "discoveryStatus": "imported_unclaimed",
    "registrationStatus": "unregistered",
    "identityVerificationStatus": "unverified",
    "resourceVerificationStatus": "unconfirmed_modelled",
    "transactionVerificationStatus": "none",
    "isMarketCluster": false,
    "clusterTraderCountEstimated": null,
    "registeredMemberCount": null,
    "provenanceTier": "discovered",
    "sourceRowNumber": 9,
    "rawNotes": null,
    "datasetWarnings": [],
    "sourceBatchId": "batch-lagos-seed-2026-10-26",
    "hasActiveSupplyListings": false,
    "hasActiveDemandListings": false,
    "inferredPotentialRoles": [
      "supplier",
      "buyer"
    ],
    "inferredFeedstockOpportunities": [
      "Compounded feed grain / mash",
      "Brewery spent grains (high protein)",
      "Crushed oyster shell (calcium supplement)"
    ],
    "inferredByproductOpportunities": [
      "Poultry litter / broiler manure (nitrogen-rich)",
      "Feather waste / keratin biomass",
      "Eggshell byproduct (bio-calcium)"
    ],
    "evidenceStatus": "unconfirmed_provider_discovery",
    "discoveredDate": "2026-10-26T00:00:00Z"
  },
  {
    "id": "ChIJL3dMaV-POxARotJhCa7e7wU",
    "placeId": "ChIJL3dMaV-POxARotJhCa7e7wU",
    "name": "The FarmLady Aquatics Limited",
    "category": "poultry_fish_farming",
    "categoryLabel": "Poultry & Animal Husbandry",
    "classification": "individual_business",
    "territory": "lagos_state",
    "address": "20 Imobi St, Ejigbo, Lagos",
    "city": "Lagos State",
    "lat": 6.5674936,
    "lng": 3.2917596,
    "rating": 5.0,
    "userRatingsTotal": 7,
    "reviewsCount": 7,
    "types": [
      "Aquaculture & Fisheries (catfish farm, training)"
    ],
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=6.5674936,3.2917596&query_place_id=ChIJL3dMaV-POxARotJhCa7e7wU",
    "googleMapsPlaceUrl": "https://www.google.com/maps/search/?api=1&query=6.5674936,3.2917596&query_place_id=ChIJL3dMaV-POxARotJhCa7e7wU",
    "phoneNumber": "+234 814 846 5979",
    "isClaimed": false,
    "discoveryStatus": "imported_unclaimed",
    "registrationStatus": "unregistered",
    "identityVerificationStatus": "unverified",
    "resourceVerificationStatus": "unconfirmed_modelled",
    "transactionVerificationStatus": "none",
    "isMarketCluster": false,
    "clusterTraderCountEstimated": null,
    "registeredMemberCount": null,
    "provenanceTier": "discovered",
    "sourceRowNumber": 10,
    "rawNotes": null,
    "datasetWarnings": [],
    "sourceBatchId": "batch-lagos-seed-2026-10-26",
    "hasActiveSupplyListings": false,
    "hasActiveDemandListings": false,
    "inferredPotentialRoles": [
      "supplier",
      "buyer"
    ],
    "inferredFeedstockOpportunities": [
      "Floating extruded fish pellets",
      "Dried insect / BSF protein meal",
      "Clean aeration water source"
    ],
    "inferredByproductOpportunities": [
      "Aquaculture effluent / nutrient pond slurry",
      "Fish visceral & offal bio-waste"
    ],
    "evidenceStatus": "unconfirmed_provider_discovery",
    "discoveredDate": "2026-10-26T00:00:00Z"
  },
  {
    "id": "ChIJjasTbseFOxARfVrO-eIvOk4",
    "placeId": "ChIJjasTbseFOxARfVrO-eIvOk4",
    "name": "07 Foods",
    "category": "food_processing",
    "categoryLabel": "Food & Biological Processing",
    "classification": "individual_business",
    "territory": "lagos_state",
    "address": "Pickup station: Portlink Oil & Gas, Alagbado, Lagos",
    "city": "Lagos State",
    "lat": 6.6553497,
    "lng": 3.2707885,
    "rating": 5.0,
    "userRatingsTotal": 25,
    "reviewsCount": 25,
    "types": [
      "Food Manufacturing (snack producer)"
    ],
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=6.6553497,3.2707885&query_place_id=ChIJjasTbseFOxARfVrO-eIvOk4",
    "googleMapsPlaceUrl": "https://www.google.com/maps/search/?api=1&query=6.6553497,3.2707885&query_place_id=ChIJjasTbseFOxARfVrO-eIvOk4",
    "phoneNumber": "+234 901 445 1337",
    "isClaimed": false,
    "discoveryStatus": "imported_unclaimed",
    "registrationStatus": "unregistered",
    "identityVerificationStatus": "unverified",
    "resourceVerificationStatus": "unconfirmed_modelled",
    "transactionVerificationStatus": "none",
    "isMarketCluster": false,
    "clusterTraderCountEstimated": null,
    "registeredMemberCount": null,
    "provenanceTier": "discovered",
    "sourceRowNumber": 11,
    "rawNotes": null,
    "datasetWarnings": [],
    "sourceBatchId": "batch-lagos-seed-2026-10-26",
    "hasActiveSupplyListings": false,
    "hasActiveDemandListings": false,
    "inferredPotentialRoles": [
      "buyer",
      "supplier"
    ],
    "inferredFeedstockOpportunities": [
      "Commercial secondary raw materials"
    ],
    "inferredByproductOpportunities": [
      "Sorted post-industrial recyclable streams"
    ],
    "evidenceStatus": "unconfirmed_provider_discovery",
    "discoveredDate": "2026-10-26T00:00:00Z"
  },
  {
    "id": "ChIJez7h4mSTOxARF3zDbQ5V6PU",
    "placeId": "ChIJez7h4mSTOxARF3zDbQ5V6PU",
    "name": "Bakery and Grills (Drimagil Foods)",
    "category": "food_processing",
    "categoryLabel": "Food & Biological Processing",
    "classification": "individual_business",
    "territory": "ogun_state_belt",
    "address": "6-8 Ogunnusi Rd, Omole Phase 1, Ikeja, Lagos",
    "city": "Ogun State (Greater Lagos Industrial Belt)",
    "lat": 6.6359772,
    "lng": 3.3543569,
    "rating": 4.9,
    "userRatingsTotal": 7,
    "reviewsCount": 7,
    "types": [
      "Food Manufacturing & Catering (bakery, grills)"
    ],
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=6.6359772,3.3543569&query_place_id=ChIJez7h4mSTOxARF3zDbQ5V6PU",
    "googleMapsPlaceUrl": "https://www.google.com/maps/search/?api=1&query=6.6359772,3.3543569&query_place_id=ChIJez7h4mSTOxARF3zDbQ5V6PU",
    "phoneNumber": "+234 805 741 6161",
    "isClaimed": false,
    "discoveryStatus": "imported_unclaimed",
    "registrationStatus": "unregistered",
    "identityVerificationStatus": "unverified",
    "resourceVerificationStatus": "unconfirmed_modelled",
    "transactionVerificationStatus": "none",
    "isMarketCluster": false,
    "clusterTraderCountEstimated": null,
    "registeredMemberCount": null,
    "provenanceTier": "discovered",
    "sourceRowNumber": 12,
    "rawNotes": null,
    "datasetWarnings": [
      "Located in Ogun State industrial corridor (outside Lagos State administrative boundary)"
    ],
    "sourceBatchId": "batch-lagos-seed-2026-10-26",
    "hasActiveSupplyListings": false,
    "hasActiveDemandListings": false,
    "inferredPotentialRoles": [
      "buyer",
      "supplier"
    ],
    "inferredFeedstockOpportunities": [
      "Commercial secondary raw materials"
    ],
    "inferredByproductOpportunities": [
      "Sorted post-industrial recyclable streams"
    ],
    "evidenceStatus": "unconfirmed_provider_discovery",
    "discoveredDate": "2026-10-26T00:00:00Z"
  },
  {
    "id": "ChIJsyFPN_iNOxARURRrXKVbjAc",
    "placeId": "ChIJsyFPN_iNOxARURRrXKVbjAc",
    "name": "Breadish Bakery",
    "category": "food_processing",
    "categoryLabel": "Food & Biological Processing",
    "classification": "individual_business",
    "territory": "lagos_state",
    "address": "55 Finbarrs Rd, Akoka, Yaba, Lagos",
    "city": "Lagos State",
    "lat": 6.5283652,
    "lng": 3.3872797,
    "rating": 4.0,
    "userRatingsTotal": 14,
    "reviewsCount": 14,
    "types": [
      "Food Manufacturing & Catering (bakery)"
    ],
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=6.5283652,3.3872797&query_place_id=ChIJsyFPN_iNOxARURRrXKVbjAc",
    "googleMapsPlaceUrl": "https://www.google.com/maps/search/?api=1&query=6.5283652,3.3872797&query_place_id=ChIJsyFPN_iNOxARURRrXKVbjAc",
    "phoneNumber": "+234 818 689 9048",
    "isClaimed": false,
    "discoveryStatus": "imported_unclaimed",
    "registrationStatus": "unregistered",
    "identityVerificationStatus": "unverified",
    "resourceVerificationStatus": "unconfirmed_modelled",
    "transactionVerificationStatus": "none",
    "isMarketCluster": false,
    "clusterTraderCountEstimated": null,
    "registeredMemberCount": null,
    "provenanceTier": "discovered",
    "sourceRowNumber": 13,
    "rawNotes": null,
    "datasetWarnings": [],
    "sourceBatchId": "batch-lagos-seed-2026-10-26",
    "hasActiveSupplyListings": false,
    "hasActiveDemandListings": false,
    "inferredPotentialRoles": [
      "buyer",
      "supplier"
    ],
    "inferredFeedstockOpportunities": [
      "Commercial secondary raw materials"
    ],
    "inferredByproductOpportunities": [
      "Sorted post-industrial recyclable streams"
    ],
    "evidenceStatus": "unconfirmed_provider_discovery",
    "discoveredDate": "2026-10-26T00:00:00Z"
  },
  {
    "id": "ChIJRX3JfnuNOxARTFxmYnRjF60",
    "placeId": "ChIJRX3JfnuNOxARTFxmYnRjF60",
    "name": "Esosa Foods",
    "category": "food_processing",
    "categoryLabel": "Food & Biological Processing",
    "classification": "individual_business",
    "territory": "lagos_state",
    "address": "24 Olufemi St, Surulere, Lagos",
    "city": "Lagos State",
    "lat": 6.5138325,
    "lng": 3.3684519,
    "rating": 4.9,
    "userRatingsTotal": 7,
    "reviewsCount": 7,
    "types": [
      "Food Manufacturing (bakery)"
    ],
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=6.5138325,3.3684519&query_place_id=ChIJRX3JfnuNOxARTFxmYnRjF60",
    "googleMapsPlaceUrl": "https://www.google.com/maps/search/?api=1&query=6.5138325,3.3684519&query_place_id=ChIJRX3JfnuNOxARTFxmYnRjF60",
    "phoneNumber": "+234 805 175 0382",
    "isClaimed": false,
    "discoveryStatus": "imported_unclaimed",
    "registrationStatus": "unregistered",
    "identityVerificationStatus": "unverified",
    "resourceVerificationStatus": "unconfirmed_modelled",
    "transactionVerificationStatus": "none",
    "isMarketCluster": false,
    "clusterTraderCountEstimated": null,
    "registeredMemberCount": null,
    "provenanceTier": "discovered",
    "sourceRowNumber": 14,
    "rawNotes": null,
    "datasetWarnings": [],
    "sourceBatchId": "batch-lagos-seed-2026-10-26",
    "hasActiveSupplyListings": false,
    "hasActiveDemandListings": false,
    "inferredPotentialRoles": [
      "buyer",
      "supplier"
    ],
    "inferredFeedstockOpportunities": [
      "Commercial secondary raw materials"
    ],
    "inferredByproductOpportunities": [
      "Sorted post-industrial recyclable streams"
    ],
    "evidenceStatus": "unconfirmed_provider_discovery",
    "discoveredDate": "2026-10-26T00:00:00Z"
  },
  {
    "id": "ChIJF3Oqi1qSOxARHMBJ-zd7SUw",
    "placeId": "ChIJF3Oqi1qSOxARHMBJ-zd7SUw",
    "name": "Food Concepts Plc",
    "category": "food_processing",
    "categoryLabel": "Food & Biological Processing",
    "classification": "individual_business",
    "territory": "lagos_state",
    "address": "2 Jagal Cl, Oregun, Lagos",
    "city": "Lagos State",
    "lat": 6.5974887,
    "lng": 3.3717104,
    "rating": 4.2,
    "userRatingsTotal": 60,
    "reviewsCount": 60,
    "types": [
      "Food Manufacturing (bakery, sausage rolls)"
    ],
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=6.5974887,3.3717104&query_place_id=ChIJF3Oqi1qSOxARHMBJ-zd7SUw",
    "googleMapsPlaceUrl": "https://www.google.com/maps/search/?api=1&query=6.5974887,3.3717104&query_place_id=ChIJF3Oqi1qSOxARHMBJ-zd7SUw",
    "phoneNumber": "+234 12716390",
    "isClaimed": false,
    "discoveryStatus": "imported_unclaimed",
    "registrationStatus": "unregistered",
    "identityVerificationStatus": "unverified",
    "resourceVerificationStatus": "unconfirmed_modelled",
    "transactionVerificationStatus": "none",
    "isMarketCluster": false,
    "clusterTraderCountEstimated": null,
    "registeredMemberCount": null,
    "provenanceTier": "discovered",
    "sourceRowNumber": 15,
    "rawNotes": null,
    "datasetWarnings": [],
    "sourceBatchId": "batch-lagos-seed-2026-10-26",
    "hasActiveSupplyListings": false,
    "hasActiveDemandListings": false,
    "inferredPotentialRoles": [
      "buyer",
      "supplier"
    ],
    "inferredFeedstockOpportunities": [
      "Commercial secondary raw materials"
    ],
    "inferredByproductOpportunities": [
      "Sorted post-industrial recyclable streams"
    ],
    "evidenceStatus": "unconfirmed_provider_discovery",
    "discoveredDate": "2026-10-26T00:00:00Z"
  },
  {
    "id": "ChIJIVyNa4eNOxARVu0vUGiUbhM",
    "placeId": "ChIJIVyNa4eNOxARVu0vUGiUbhM",
    "name": "Garri/Cassava Market",
    "category": "food_processing",
    "categoryLabel": "Food & Biological Processing",
    "classification": "market_cluster",
    "territory": "lagos_state",
    "address": "99 Agege Motor Rd, Idi Oro, Lagos",
    "city": "Lagos State",
    "lat": 6.523238,
    "lng": 3.3614654,
    "rating": 4.7,
    "userRatingsTotal": 3,
    "reviewsCount": 3,
    "types": [
      "Agricultural Processing / Food Markets (garri, cassava)"
    ],
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=6.523238,3.3614654&query_place_id=ChIJIVyNa4eNOxARVu0vUGiUbhM",
    "googleMapsPlaceUrl": "https://www.google.com/maps/search/?api=1&query=6.523238,3.3614654&query_place_id=ChIJIVyNa4eNOxARVu0vUGiUbhM",
    "phoneNumber": "Not listed",
    "isClaimed": false,
    "discoveryStatus": "imported_unclaimed",
    "registrationStatus": "unregistered",
    "identityVerificationStatus": "unverified",
    "resourceVerificationStatus": "unconfirmed_modelled",
    "transactionVerificationStatus": "none",
    "isMarketCluster": true,
    "clusterTraderCountEstimated": 250,
    "registeredMemberCount": 0,
    "provenanceTier": "discovered",
    "sourceRowNumber": 16,
    "rawNotes": "Market cluster, not a single business; no phone listed",
    "datasetWarnings": [
      "No public telephone number recorded in directory",
      "Market cluster consisting of hundreds of independent traders; not a single operating entity"
    ],
    "sourceBatchId": "batch-lagos-seed-2026-10-26",
    "hasActiveSupplyListings": false,
    "hasActiveDemandListings": false,
    "inferredPotentialRoles": [
      "supplier",
      "buyer"
    ],
    "inferredFeedstockOpportunities": [
      "Freshly harvested cassava tubers",
      "Milling maize & white sorghum"
    ],
    "inferredByproductOpportunities": [
      "Dewatered cassava peelings (animal feed energy)",
      "Cassava starch wastewater / biogas liquor",
      "Corn bran / hominy feed meal"
    ],
    "evidenceStatus": "unconfirmed_provider_discovery",
    "discoveredDate": "2026-10-26T00:00:00Z"
  },
  {
    "id": "ChIJG0jto_DjOxARj2zPal_8oKU",
    "placeId": "ChIJG0jto_DjOxARj2zPal_8oKU",
    "name": "Lagos Rice Mill",
    "category": "food_processing",
    "categoryLabel": "Food & Biological Processing",
    "classification": "industrial_facility",
    "territory": "lagos_state",
    "address": "Imota, Ikorodu, Lagos",
    "city": "Lagos State",
    "lat": 6.6391973,
    "lng": 3.6683893,
    "rating": 4.5,
    "userRatingsTotal": 35,
    "reviewsCount": 35,
    "types": [
      "Agricultural Processing (rice mill)"
    ],
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=6.6391973,3.6683893&query_place_id=ChIJG0jto_DjOxARj2zPal_8oKU",
    "googleMapsPlaceUrl": "https://www.google.com/maps/search/?api=1&query=6.6391973,3.6683893&query_place_id=ChIJG0jto_DjOxARj2zPal_8oKU",
    "phoneNumber": "Not listed",
    "isClaimed": false,
    "discoveryStatus": "imported_unclaimed",
    "registrationStatus": "unregistered",
    "identityVerificationStatus": "unverified",
    "resourceVerificationStatus": "unconfirmed_modelled",
    "transactionVerificationStatus": "none",
    "isMarketCluster": false,
    "clusterTraderCountEstimated": null,
    "registeredMemberCount": null,
    "provenanceTier": "discovered",
    "sourceRowNumber": 17,
    "rawNotes": "No phone listed; reviews suggest the plant was still ramping up, confirm operating status",
    "datasetWarnings": [
      "No public telephone number recorded in directory"
    ],
    "sourceBatchId": "batch-lagos-seed-2026-10-26",
    "hasActiveSupplyListings": false,
    "hasActiveDemandListings": false,
    "inferredPotentialRoles": [
      "buyer",
      "supplier"
    ],
    "inferredFeedstockOpportunities": [
      "Commercial secondary raw materials"
    ],
    "inferredByproductOpportunities": [
      "Sorted post-industrial recyclable streams"
    ],
    "evidenceStatus": "unconfirmed_provider_discovery",
    "discoveredDate": "2026-10-26T00:00:00Z"
  },
  {
    "id": "ChIJIxh8fYqLOxARPAGIIndpP-g",
    "placeId": "ChIJIxh8fYqLOxARPAGIIndpP-g",
    "name": "Olam Nigeria Limited",
    "category": "food_processing",
    "categoryLabel": "Food & Biological Processing",
    "classification": "individual_business",
    "territory": "lagos_state",
    "address": "Plot 5&6 Abebe Village Rd, Iganmu, Lagos",
    "city": "Lagos State",
    "lat": 6.4820299,
    "lng": 3.359229,
    "rating": 4.3,
    "userRatingsTotal": 212,
    "reviewsCount": 212,
    "types": [
      "Agricultural Processing / Commodity trading"
    ],
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=6.4820299,3.359229&query_place_id=ChIJIxh8fYqLOxARPAGIIndpP-g",
    "googleMapsPlaceUrl": "https://www.google.com/maps/search/?api=1&query=6.4820299,3.359229&query_place_id=ChIJIxh8fYqLOxARPAGIIndpP-g",
    "phoneNumber": "+234 901 996 1636",
    "isClaimed": false,
    "discoveryStatus": "imported_unclaimed",
    "registrationStatus": "unregistered",
    "identityVerificationStatus": "unverified",
    "resourceVerificationStatus": "unconfirmed_modelled",
    "transactionVerificationStatus": "none",
    "isMarketCluster": false,
    "clusterTraderCountEstimated": null,
    "registeredMemberCount": null,
    "provenanceTier": "discovered",
    "sourceRowNumber": 18,
    "rawNotes": "Large multinational",
    "datasetWarnings": [],
    "sourceBatchId": "batch-lagos-seed-2026-10-26",
    "hasActiveSupplyListings": false,
    "hasActiveDemandListings": false,
    "inferredPotentialRoles": [
      "buyer",
      "supplier"
    ],
    "inferredFeedstockOpportunities": [
      "Commercial secondary raw materials"
    ],
    "inferredByproductOpportunities": [
      "Sorted post-industrial recyclable streams"
    ],
    "evidenceStatus": "unconfirmed_provider_discovery",
    "discoveredDate": "2026-10-26T00:00:00Z"
  },
  {
    "id": "ChIJq6qqfVSKOxARtmf_2Yz_Z3o",
    "placeId": "ChIJq6qqfVSKOxARtmf_2Yz_Z3o",
    "name": "Standard Flour Mills Limited",
    "category": "food_processing",
    "categoryLabel": "Food & Biological Processing",
    "classification": "industrial_facility",
    "territory": "lagos_state",
    "address": "15 Creek Rd, Apapa, Lagos",
    "city": "Lagos State",
    "lat": 6.4364269,
    "lng": 3.3746372,
    "rating": 4.0,
    "userRatingsTotal": 20,
    "reviewsCount": 20,
    "types": [
      "Agricultural Processing (flour mill)"
    ],
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=6.4364269,3.3746372&query_place_id=ChIJq6qqfVSKOxARtmf_2Yz_Z3o",
    "googleMapsPlaceUrl": "https://www.google.com/maps/search/?api=1&query=6.4364269,3.3746372&query_place_id=ChIJq6qqfVSKOxARtmf_2Yz_Z3o",
    "phoneNumber": "Not listed",
    "isClaimed": false,
    "discoveryStatus": "imported_unclaimed",
    "registrationStatus": "unregistered",
    "identityVerificationStatus": "unverified",
    "resourceVerificationStatus": "unconfirmed_modelled",
    "transactionVerificationStatus": "none",
    "isMarketCluster": false,
    "clusterTraderCountEstimated": null,
    "registeredMemberCount": null,
    "provenanceTier": "discovered",
    "sourceRowNumber": 19,
    "rawNotes": "No phone listed",
    "datasetWarnings": [
      "No public telephone number recorded in directory"
    ],
    "sourceBatchId": "batch-lagos-seed-2026-10-26",
    "hasActiveSupplyListings": false,
    "hasActiveDemandListings": false,
    "inferredPotentialRoles": [
      "buyer",
      "supplier"
    ],
    "inferredFeedstockOpportunities": [
      "Commercial secondary raw materials"
    ],
    "inferredByproductOpportunities": [
      "Sorted post-industrial recyclable streams"
    ],
    "evidenceStatus": "unconfirmed_provider_discovery",
    "discoveredDate": "2026-10-26T00:00:00Z"
  },
  {
    "id": "ChIJqUMMhFuSOxARL8N9ypZLHeI",
    "placeId": "ChIJqUMMhFuSOxARL8N9ypZLHeI",
    "name": "UAC Foods Limited",
    "category": "food_processing",
    "categoryLabel": "Food & Biological Processing",
    "classification": "individual_business",
    "territory": "lagos_state",
    "address": "16 Ikorodu Rd, Ojota, Lagos",
    "city": "Lagos State",
    "lat": 6.5876462,
    "lng": 3.3768518,
    "rating": 4.3,
    "userRatingsTotal": 197,
    "reviewsCount": 197,
    "types": [
      "Food Manufacturing (snacks, confectionery)"
    ],
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=6.5876462,3.3768518&query_place_id=ChIJqUMMhFuSOxARL8N9ypZLHeI",
    "googleMapsPlaceUrl": "https://www.google.com/maps/search/?api=1&query=6.5876462,3.3768518&query_place_id=ChIJqUMMhFuSOxARL8N9ypZLHeI",
    "phoneNumber": "+234 816 187 8498",
    "isClaimed": false,
    "discoveryStatus": "imported_unclaimed",
    "registrationStatus": "unregistered",
    "identityVerificationStatus": "unverified",
    "resourceVerificationStatus": "unconfirmed_modelled",
    "transactionVerificationStatus": "none",
    "isMarketCluster": false,
    "clusterTraderCountEstimated": null,
    "registeredMemberCount": null,
    "provenanceTier": "discovered",
    "sourceRowNumber": 20,
    "rawNotes": null,
    "datasetWarnings": [],
    "sourceBatchId": "batch-lagos-seed-2026-10-26",
    "hasActiveSupplyListings": false,
    "hasActiveDemandListings": false,
    "inferredPotentialRoles": [
      "buyer",
      "supplier"
    ],
    "inferredFeedstockOpportunities": [
      "Commercial secondary raw materials"
    ],
    "inferredByproductOpportunities": [
      "Sorted post-industrial recyclable streams"
    ],
    "evidenceStatus": "unconfirmed_provider_discovery",
    "discoveredDate": "2026-10-26T00:00:00Z"
  },
  {
    "id": "ChIJCcZ7IKd5OxARmuxxyE98Dls",
    "placeId": "ChIJCcZ7IKd5OxARmuxxyE98Dls",
    "name": "Alef Recycling Company Ltd",
    "category": "recycler_mrf",
    "categoryLabel": "Materials Recovery & Recycling",
    "classification": "recycling_centre",
    "territory": "ogun_state_belt",
    "address": "Area 8, Block B2, OPIC Estate, Agbara, Ogun State",
    "city": "Ogun State (Greater Lagos Industrial Belt)",
    "lat": 6.5350448,
    "lng": 3.0938613,
    "rating": 4.4,
    "userRatingsTotal": 12,
    "reviewsCount": 12,
    "types": [
      "Plastics & Rubber (PET to food-grade flakes and rPET)"
    ],
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=6.5350448,3.0938613&query_place_id=ChIJCcZ7IKd5OxARmuxxyE98Dls",
    "googleMapsPlaceUrl": "https://www.google.com/maps/search/?api=1&query=6.5350448,3.0938613&query_place_id=ChIJCcZ7IKd5OxARmuxxyE98Dls",
    "phoneNumber": "+234 704 266 0150",
    "isClaimed": false,
    "discoveryStatus": "imported_unclaimed",
    "registrationStatus": "unregistered",
    "identityVerificationStatus": "unverified",
    "resourceVerificationStatus": "unconfirmed_modelled",
    "transactionVerificationStatus": "none",
    "isMarketCluster": false,
    "clusterTraderCountEstimated": null,
    "registeredMemberCount": null,
    "provenanceTier": "discovered",
    "sourceRowNumber": 21,
    "rawNotes": "Ogun State, outside Lagos State; mixed reviews on communication",
    "datasetWarnings": [
      "Ogun State, outside Lagos State; mixed reviews on communication",
      "Located in Ogun State industrial corridor (outside Lagos State administrative boundary)"
    ],
    "sourceBatchId": "batch-lagos-seed-2026-10-26",
    "hasActiveSupplyListings": false,
    "hasActiveDemandListings": false,
    "inferredPotentialRoles": [
      "supplier",
      "buyer"
    ],
    "inferredFeedstockOpportunities": [
      "Post-consumer PET beverage bottles",
      "Industrial HDPE packaging drums",
      "Rigid polypropylene scraps"
    ],
    "inferredByproductOpportunities": [
      "Washed hot-flake rPET",
      "Extruded HDPE regrind pellets",
      "Baled residual polymer fines"
    ],
    "evidenceStatus": "unconfirmed_provider_discovery",
    "discoveredDate": "2026-10-26T00:00:00Z"
  },
  {
    "id": "ChIJxc4f6VGTOxARscBpiRQbGLM",
    "placeId": "ChIJxc4f6VGTOxARscBpiRQbGLM",
    "name": "BuyScrap Nigeria",
    "category": "scrap_dealer",
    "categoryLabel": "Scrap Metal & Material Aggregation",
    "classification": "recycling_centre",
    "territory": "lagos_state",
    "address": "5 Shomide St, Idi-Mangoro, Agege, Lagos",
    "city": "Lagos State",
    "lat": 6.6111188,
    "lng": 3.3278217,
    "rating": 5.0,
    "userRatingsTotal": 2,
    "reviewsCount": 2,
    "types": [
      "Electronics & Electrical Recovery (scrap/electronics buyer)"
    ],
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=6.6111188,3.3278217&query_place_id=ChIJxc4f6VGTOxARscBpiRQbGLM",
    "googleMapsPlaceUrl": "https://www.google.com/maps/search/?api=1&query=6.6111188,3.3278217&query_place_id=ChIJxc4f6VGTOxARscBpiRQbGLM",
    "phoneNumber": "+234 708 126 3229",
    "isClaimed": false,
    "discoveryStatus": "imported_unclaimed",
    "registrationStatus": "unregistered",
    "identityVerificationStatus": "unverified",
    "resourceVerificationStatus": "unconfirmed_modelled",
    "transactionVerificationStatus": "none",
    "isMarketCluster": false,
    "clusterTraderCountEstimated": null,
    "registeredMemberCount": null,
    "provenanceTier": "discovered",
    "sourceRowNumber": 22,
    "rawNotes": null,
    "datasetWarnings": [],
    "sourceBatchId": "batch-lagos-seed-2026-10-26",
    "hasActiveSupplyListings": false,
    "hasActiveDemandListings": false,
    "inferredPotentialRoles": [
      "supplier",
      "buyer"
    ],
    "inferredFeedstockOpportunities": [
      "Obsolete machinery & automotive chassis",
      "Offcut steel rebar & turnings",
      "Non-ferrous copper/aluminum cabling"
    ],
    "inferredByproductOpportunities": [
      "Hydraulically sheared HMS 1 & 2 foundry scrap",
      "Baled copper motor windings",
      "Cast aluminum foundry ingot stock"
    ],
    "evidenceStatus": "unconfirmed_provider_discovery",
    "discoveredDate": "2026-10-26T00:00:00Z"
  },
  {
    "id": "ChIJVVW5Z1iMOxARPr7PRV0uZTQ",
    "placeId": "ChIJVVW5Z1iMOxARPr7PRV0uZTQ",
    "name": "E-Terra Technologies Limited",
    "category": "recycler_mrf",
    "categoryLabel": "Materials Recovery & Recycling",
    "classification": "recycling_centre",
    "territory": "lagos_state",
    "address": "65B Femi Ayantuga Cres, Surulere, Lagos",
    "city": "Lagos State",
    "lat": 6.4953253,
    "lng": 3.3510983,
    "rating": 4.5,
    "userRatingsTotal": 89,
    "reviewsCount": 89,
    "types": [
      "Electronics & Electrical Recovery (e-waste, data destruction)"
    ],
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=6.4953253,3.3510983&query_place_id=ChIJVVW5Z1iMOxARPr7PRV0uZTQ",
    "googleMapsPlaceUrl": "https://www.google.com/maps/search/?api=1&query=6.4953253,3.3510983&query_place_id=ChIJVVW5Z1iMOxARPr7PRV0uZTQ",
    "phoneNumber": "+234 809 580 6965",
    "isClaimed": false,
    "discoveryStatus": "imported_unclaimed",
    "registrationStatus": "unregistered",
    "identityVerificationStatus": "unverified",
    "resourceVerificationStatus": "unconfirmed_modelled",
    "transactionVerificationStatus": "none",
    "isMarketCluster": false,
    "clusterTraderCountEstimated": null,
    "registeredMemberCount": null,
    "provenanceTier": "discovered",
    "sourceRowNumber": 23,
    "rawNotes": null,
    "datasetWarnings": [],
    "sourceBatchId": "batch-lagos-seed-2026-10-26",
    "hasActiveSupplyListings": false,
    "hasActiveDemandListings": false,
    "inferredPotentialRoles": [
      "supplier",
      "buyer"
    ],
    "inferredFeedstockOpportunities": [
      "Faulty electronic circuit boards",
      "End-of-life laptops & battery packs",
      "Spare display & logic modules"
    ],
    "inferredByproductOpportunities": [
      "Sorted Printed Circuit Board (PCB) e-waste",
      "Salvaged functioning electronic components",
      "Depleted lithium-ion cells for hydrometallurgy"
    ],
    "evidenceStatus": "unconfirmed_provider_discovery",
    "discoveredDate": "2026-10-26T00:00:00Z"
  },
  {
    "id": "ChIJMVsVkq6LOxARqmswJko-VzE",
    "placeId": "ChIJMVsVkq6LOxARqmswJko-VzE",
    "name": "Halba Plastic & Recycling Company Ltd",
    "category": "recycler_mrf",
    "categoryLabel": "Materials Recovery & Recycling",
    "classification": "recycling_centre",
    "territory": "lagos_state",
    "address": "10 Wharf Rd, Apapa, Lagos",
    "city": "Lagos State",
    "lat": 6.4456634,
    "lng": 3.3723508,
    "rating": null,
    "userRatingsTotal": 0,
    "reviewsCount": 0,
    "types": [
      "Plastics & Rubber (recycling)"
    ],
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=6.4456634,3.3723508&query_place_id=ChIJMVsVkq6LOxARqmswJko-VzE",
    "googleMapsPlaceUrl": "https://www.google.com/maps/search/?api=1&query=6.4456634,3.3723508&query_place_id=ChIJMVsVkq6LOxARqmswJko-VzE",
    "phoneNumber": "+234 808 173 5343",
    "isClaimed": false,
    "discoveryStatus": "imported_unclaimed",
    "registrationStatus": "unregistered",
    "identityVerificationStatus": "unverified",
    "resourceVerificationStatus": "unconfirmed_modelled",
    "transactionVerificationStatus": "none",
    "isMarketCluster": false,
    "clusterTraderCountEstimated": null,
    "registeredMemberCount": null,
    "provenanceTier": "discovered",
    "sourceRowNumber": 24,
    "rawNotes": "No reviews",
    "datasetWarnings": [],
    "sourceBatchId": "batch-lagos-seed-2026-10-26",
    "hasActiveSupplyListings": false,
    "hasActiveDemandListings": false,
    "inferredPotentialRoles": [
      "supplier",
      "buyer"
    ],
    "inferredFeedstockOpportunities": [
      "Post-consumer PET beverage bottles",
      "Industrial HDPE packaging drums",
      "Rigid polypropylene scraps"
    ],
    "inferredByproductOpportunities": [
      "Washed hot-flake rPET",
      "Extruded HDPE regrind pellets",
      "Baled residual polymer fines"
    ],
    "evidenceStatus": "unconfirmed_provider_discovery",
    "discoveredDate": "2026-10-26T00:00:00Z"
  },
  {
    "id": "ChIJaRwiWWGSOxARjrXo9yMnH5k",
    "placeId": "ChIJaRwiWWGSOxARjrXo9yMnH5k",
    "name": "Hinckley E-waste Recycling",
    "category": "recycler_mrf",
    "categoryLabel": "Materials Recovery & Recycling",
    "classification": "recycling_centre",
    "territory": "lagos_state",
    "address": "15 Sadiku Elemoro St, Gbogije, Ibeju-Lekki, Lagos",
    "city": "Lagos State",
    "lat": 6.4719769,
    "lng": 3.7564334,
    "rating": 4.8,
    "userRatingsTotal": 17,
    "reviewsCount": 17,
    "types": [
      "Electronics & Electrical Recovery (e-waste)"
    ],
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=6.4719769,3.7564334&query_place_id=ChIJaRwiWWGSOxARjrXo9yMnH5k",
    "googleMapsPlaceUrl": "https://www.google.com/maps/search/?api=1&query=6.4719769,3.7564334&query_place_id=ChIJaRwiWWGSOxARjrXo9yMnH5k",
    "phoneNumber": "+234 903 840 5112",
    "isClaimed": false,
    "discoveryStatus": "imported_unclaimed",
    "registrationStatus": "unregistered",
    "identityVerificationStatus": "unverified",
    "resourceVerificationStatus": "unconfirmed_modelled",
    "transactionVerificationStatus": "none",
    "isMarketCluster": false,
    "clusterTraderCountEstimated": null,
    "registeredMemberCount": null,
    "provenanceTier": "discovered",
    "sourceRowNumber": 25,
    "rawNotes": null,
    "datasetWarnings": [],
    "sourceBatchId": "batch-lagos-seed-2026-10-26",
    "hasActiveSupplyListings": false,
    "hasActiveDemandListings": false,
    "inferredPotentialRoles": [
      "supplier",
      "buyer"
    ],
    "inferredFeedstockOpportunities": [
      "Post-consumer PET beverage bottles",
      "Industrial HDPE packaging drums",
      "Rigid polypropylene scraps"
    ],
    "inferredByproductOpportunities": [
      "Washed hot-flake rPET",
      "Extruded HDPE regrind pellets",
      "Baled residual polymer fines"
    ],
    "evidenceStatus": "unconfirmed_provider_discovery",
    "discoveredDate": "2026-10-26T00:00:00Z"
  },
  {
    "id": "ChIJz5BC_5SBOxARBGJ045R3yE8",
    "placeId": "ChIJz5BC_5SBOxARBGJ045R3yE8",
    "name": "Ify-Darl International Ltd",
    "category": "scrap_dealer",
    "categoryLabel": "Scrap Metal & Material Aggregation",
    "classification": "recycling_centre",
    "territory": "lagos_state",
    "address": "Ste F1336b, Alaba International Market, Ojo, Lagos",
    "city": "Lagos State",
    "lat": 6.4701961,
    "lng": 3.1616417,
    "rating": 4.9,
    "userRatingsTotal": 16,
    "reviewsCount": 16,
    "types": [
      "Metals & Scrap (copper/scrap buyer)"
    ],
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=6.4701961,3.1616417&query_place_id=ChIJz5BC_5SBOxARBGJ045R3yE8",
    "googleMapsPlaceUrl": "https://www.google.com/maps/search/?api=1&query=6.4701961,3.1616417&query_place_id=ChIJz5BC_5SBOxARBGJ045R3yE8",
    "phoneNumber": "+234 816 731 0134",
    "isClaimed": false,
    "discoveryStatus": "imported_unclaimed",
    "registrationStatus": "unregistered",
    "identityVerificationStatus": "unverified",
    "resourceVerificationStatus": "unconfirmed_modelled",
    "transactionVerificationStatus": "none",
    "isMarketCluster": false,
    "clusterTraderCountEstimated": null,
    "registeredMemberCount": null,
    "provenanceTier": "discovered",
    "sourceRowNumber": 26,
    "rawNotes": null,
    "datasetWarnings": [],
    "sourceBatchId": "batch-lagos-seed-2026-10-26",
    "hasActiveSupplyListings": false,
    "hasActiveDemandListings": false,
    "inferredPotentialRoles": [
      "supplier",
      "buyer"
    ],
    "inferredFeedstockOpportunities": [
      "Obsolete machinery & automotive chassis",
      "Offcut steel rebar & turnings",
      "Non-ferrous copper/aluminum cabling"
    ],
    "inferredByproductOpportunities": [
      "Hydraulically sheared HMS 1 & 2 foundry scrap",
      "Baled copper motor windings",
      "Cast aluminum foundry ingot stock"
    ],
    "evidenceStatus": "unconfirmed_provider_discovery",
    "discoveredDate": "2026-10-26T00:00:00Z"
  },
  {
    "id": "ChIJ8wfPUsuTOxARv8mr39LHc98",
    "placeId": "ChIJ8wfPUsuTOxARv8mr39LHc98",
    "name": "JD Recycling",
    "category": "recycler_mrf",
    "categoryLabel": "Materials Recovery & Recycling",
    "classification": "recycling_centre",
    "territory": "lagos_state",
    "address": "30 Akinsanya St, Ojodu, Lagos",
    "city": "Lagos State",
    "lat": 6.6438286,
    "lng": 3.3634995,
    "rating": 4.5,
    "userRatingsTotal": 2,
    "reviewsCount": 2,
    "types": [
      "Plastics & Rubber (recycling)"
    ],
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=6.6438286,3.3634995&query_place_id=ChIJ8wfPUsuTOxARv8mr39LHc98",
    "googleMapsPlaceUrl": "https://www.google.com/maps/search/?api=1&query=6.6438286,3.3634995&query_place_id=ChIJ8wfPUsuTOxARv8mr39LHc98",
    "phoneNumber": "+234 802 346 5531",
    "isClaimed": false,
    "discoveryStatus": "imported_unclaimed",
    "registrationStatus": "unregistered",
    "identityVerificationStatus": "unverified",
    "resourceVerificationStatus": "unconfirmed_modelled",
    "transactionVerificationStatus": "none",
    "isMarketCluster": false,
    "clusterTraderCountEstimated": null,
    "registeredMemberCount": null,
    "provenanceTier": "discovered",
    "sourceRowNumber": 27,
    "rawNotes": null,
    "datasetWarnings": [],
    "sourceBatchId": "batch-lagos-seed-2026-10-26",
    "hasActiveSupplyListings": false,
    "hasActiveDemandListings": false,
    "inferredPotentialRoles": [
      "supplier",
      "buyer"
    ],
    "inferredFeedstockOpportunities": [
      "Post-consumer PET beverage bottles",
      "Industrial HDPE packaging drums",
      "Rigid polypropylene scraps"
    ],
    "inferredByproductOpportunities": [
      "Washed hot-flake rPET",
      "Extruded HDPE regrind pellets",
      "Baled residual polymer fines"
    ],
    "evidenceStatus": "unconfirmed_provider_discovery",
    "discoveredDate": "2026-10-26T00:00:00Z"
  },
  {
    "id": "ChIJSYU0ztiTOxAR4HIe5zISYAQ",
    "placeId": "ChIJSYU0ztiTOxAR4HIe5zISYAQ",
    "name": "Kaddosh Metal Scrap Buyer",
    "category": "scrap_dealer",
    "categoryLabel": "Scrap Metal & Material Aggregation",
    "classification": "recycling_centre",
    "territory": "lagos_state",
    "address": "23 Adekunle Fajuyi Cres, Ogba, Ikeja, Lagos",
    "city": "Lagos State",
    "lat": 6.6175838,
    "lng": 3.3445206,
    "rating": 4.8,
    "userRatingsTotal": 21,
    "reviewsCount": 21,
    "types": [
      "Metals & Scrap (scrap dealer)"
    ],
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=6.6175838,3.3445206&query_place_id=ChIJSYU0ztiTOxAR4HIe5zISYAQ",
    "googleMapsPlaceUrl": "https://www.google.com/maps/search/?api=1&query=6.6175838,3.3445206&query_place_id=ChIJSYU0ztiTOxAR4HIe5zISYAQ",
    "phoneNumber": "+234 818 638 1112",
    "isClaimed": false,
    "discoveryStatus": "imported_unclaimed",
    "registrationStatus": "unregistered",
    "identityVerificationStatus": "unverified",
    "resourceVerificationStatus": "unconfirmed_modelled",
    "transactionVerificationStatus": "none",
    "isMarketCluster": false,
    "clusterTraderCountEstimated": null,
    "registeredMemberCount": null,
    "provenanceTier": "discovered",
    "sourceRowNumber": 28,
    "rawNotes": null,
    "datasetWarnings": [],
    "sourceBatchId": "batch-lagos-seed-2026-10-26",
    "hasActiveSupplyListings": false,
    "hasActiveDemandListings": false,
    "inferredPotentialRoles": [
      "supplier",
      "buyer"
    ],
    "inferredFeedstockOpportunities": [
      "Obsolete machinery & automotive chassis",
      "Offcut steel rebar & turnings",
      "Non-ferrous copper/aluminum cabling"
    ],
    "inferredByproductOpportunities": [
      "Hydraulically sheared HMS 1 & 2 foundry scrap",
      "Baled copper motor windings",
      "Cast aluminum foundry ingot stock"
    ],
    "evidenceStatus": "unconfirmed_provider_discovery",
    "discoveredDate": "2026-10-26T00:00:00Z"
  },
  {
    "id": "ChIJUyoKnNqZOxARG91lVMdLcPg",
    "placeId": "ChIJUyoKnNqZOxARG91lVMdLcPg",
    "name": "Ore Ofe Nylon / Plastic Recycling",
    "category": "recycler_mrf",
    "categoryLabel": "Materials Recovery & Recycling",
    "classification": "recycling_centre",
    "territory": "ogun_state_belt",
    "address": "Dada Asala Bus Stop, off Obasanjo Farm, Ota, Ogun State",
    "city": "Ogun State (Greater Lagos Industrial Belt)",
    "lat": 6.6594948,
    "lng": 3.2080479,
    "rating": null,
    "userRatingsTotal": 0,
    "reviewsCount": 0,
    "types": [
      "Plastics & Rubber (nylon/plastic recycling)"
    ],
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=6.6594948,3.2080479&query_place_id=ChIJUyoKnNqZOxARG91lVMdLcPg",
    "googleMapsPlaceUrl": "https://www.google.com/maps/search/?api=1&query=6.6594948,3.2080479&query_place_id=ChIJUyoKnNqZOxARG91lVMdLcPg",
    "phoneNumber": "+234 706 396 5294",
    "isClaimed": false,
    "discoveryStatus": "imported_unclaimed",
    "registrationStatus": "unregistered",
    "identityVerificationStatus": "unverified",
    "resourceVerificationStatus": "unconfirmed_modelled",
    "transactionVerificationStatus": "none",
    "isMarketCluster": false,
    "clusterTraderCountEstimated": null,
    "registeredMemberCount": null,
    "provenanceTier": "discovered",
    "sourceRowNumber": 29,
    "rawNotes": "Ogun State, outside Lagos State; no reviews",
    "datasetWarnings": [
      "Located in Ogun State industrial corridor (outside Lagos State administrative boundary)"
    ],
    "sourceBatchId": "batch-lagos-seed-2026-10-26",
    "hasActiveSupplyListings": false,
    "hasActiveDemandListings": false,
    "inferredPotentialRoles": [
      "supplier",
      "buyer"
    ],
    "inferredFeedstockOpportunities": [
      "Post-consumer PET beverage bottles",
      "Industrial HDPE packaging drums",
      "Rigid polypropylene scraps"
    ],
    "inferredByproductOpportunities": [
      "Washed hot-flake rPET",
      "Extruded HDPE regrind pellets",
      "Baled residual polymer fines"
    ],
    "evidenceStatus": "unconfirmed_provider_discovery",
    "discoveredDate": "2026-10-26T00:00:00Z"
  },
  {
    "id": "ChIJ2ycPVoSMOxARmD2FGDuxQkU",
    "placeId": "ChIJ2ycPVoSMOxARmD2FGDuxQkU",
    "name": "RecyclePoints",
    "category": "recycler_mrf",
    "categoryLabel": "Materials Recovery & Recycling",
    "classification": "industrial_hub",
    "territory": "lagos_state",
    "address": "102 Lagos St, Adekunle, Yaba, Lagos",
    "city": "Lagos State",
    "lat": 6.4891813,
    "lng": 3.3866016,
    "rating": 4.1,
    "userRatingsTotal": 16,
    "reviewsCount": 16,
    "types": [
      "Plastics & Rubber (post-consumer plastic aggregation)"
    ],
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=6.4891813,3.3866016&query_place_id=ChIJ2ycPVoSMOxARmD2FGDuxQkU",
    "googleMapsPlaceUrl": "https://www.google.com/maps/search/?api=1&query=6.4891813,3.3866016&query_place_id=ChIJ2ycPVoSMOxARmD2FGDuxQkU",
    "phoneNumber": "+234 809 800 2400",
    "isClaimed": false,
    "discoveryStatus": "imported_unclaimed",
    "registrationStatus": "unregistered",
    "identityVerificationStatus": "unverified",
    "resourceVerificationStatus": "unconfirmed_modelled",
    "transactionVerificationStatus": "none",
    "isMarketCluster": false,
    "clusterTraderCountEstimated": null,
    "registeredMemberCount": null,
    "provenanceTier": "discovered",
    "sourceRowNumber": 30,
    "rawNotes": "Reviews mention 7 hubs and 20+ collection centres in Lagos",
    "datasetWarnings": [],
    "sourceBatchId": "batch-lagos-seed-2026-10-26",
    "hasActiveSupplyListings": false,
    "hasActiveDemandListings": false,
    "inferredPotentialRoles": [
      "supplier",
      "buyer"
    ],
    "inferredFeedstockOpportunities": [
      "Post-consumer PET beverage bottles",
      "Industrial HDPE packaging drums",
      "Rigid polypropylene scraps"
    ],
    "inferredByproductOpportunities": [
      "Washed hot-flake rPET",
      "Extruded HDPE regrind pellets",
      "Baled residual polymer fines"
    ],
    "evidenceStatus": "unconfirmed_provider_discovery",
    "discoveredDate": "2026-10-26T00:00:00Z"
  },
  {
    "id": "ChIJWal4RWGROxAR59mRWuKG6K0",
    "placeId": "ChIJWal4RWGROxAR59mRWuKG6K0",
    "name": "Retreasure Global Solutions Limited",
    "category": "recycler_mrf",
    "categoryLabel": "Materials Recovery & Recycling",
    "classification": "recycling_centre",
    "territory": "ogun_state_belt",
    "address": "1 Oba Ogunji Rd, Agege / CIPM Ave, Alausa, Ikeja, Lagos",
    "city": "Ogun State (Greater Lagos Industrial Belt)",
    "lat": 6.6276006,
    "lng": 3.3264721,
    "rating": 4.7,
    "userRatingsTotal": 42,
    "reviewsCount": 42,
    "types": [
      "Organic Waste & Bioresource Recovery (biogas, recycling training)"
    ],
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=6.6276006,3.3264721&query_place_id=ChIJWal4RWGROxAR59mRWuKG6K0",
    "googleMapsPlaceUrl": "https://www.google.com/maps/search/?api=1&query=6.6276006,3.3264721&query_place_id=ChIJWal4RWGROxAR59mRWuKG6K0",
    "phoneNumber": "+234 808 820 3011",
    "isClaimed": false,
    "discoveryStatus": "imported_unclaimed",
    "registrationStatus": "unregistered",
    "identityVerificationStatus": "unverified",
    "resourceVerificationStatus": "unconfirmed_modelled",
    "transactionVerificationStatus": "none",
    "isMarketCluster": false,
    "clusterTraderCountEstimated": null,
    "registeredMemberCount": null,
    "provenanceTier": "discovered",
    "sourceRowNumber": 31,
    "rawNotes": null,
    "datasetWarnings": [
      "Located in Ogun State industrial corridor (outside Lagos State administrative boundary)"
    ],
    "sourceBatchId": "batch-lagos-seed-2026-10-26",
    "hasActiveSupplyListings": false,
    "hasActiveDemandListings": false,
    "inferredPotentialRoles": [
      "supplier",
      "buyer"
    ],
    "inferredFeedstockOpportunities": [
      "Post-consumer PET beverage bottles",
      "Industrial HDPE packaging drums",
      "Rigid polypropylene scraps"
    ],
    "inferredByproductOpportunities": [
      "Washed hot-flake rPET",
      "Extruded HDPE regrind pellets",
      "Baled residual polymer fines"
    ],
    "evidenceStatus": "unconfirmed_provider_discovery",
    "discoveredDate": "2026-10-26T00:00:00Z"
  },
  {
    "id": "ChIJUQYAwwSNOxARf7cJTWsNwRk",
    "placeId": "ChIJUQYAwwSNOxARf7cJTWsNwRk",
    "name": "Scrap Buyer in Lagos / Metal Scrap Dealer",
    "category": "scrap_dealer",
    "categoryLabel": "Scrap Metal & Material Aggregation",
    "classification": "recycling_centre",
    "territory": "lagos_state",
    "address": "92C Issac John St, Ikeja, Lagos",
    "city": "Lagos State",
    "lat": 6.5856298,
    "lng": 3.3568788,
    "rating": 4.7,
    "userRatingsTotal": 23,
    "reviewsCount": 23,
    "types": [
      "Metals & Scrap (scrap dealer)"
    ],
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=6.5856298,3.3568788&query_place_id=ChIJUQYAwwSNOxARf7cJTWsNwRk",
    "googleMapsPlaceUrl": "https://www.google.com/maps/search/?api=1&query=6.5856298,3.3568788&query_place_id=ChIJUQYAwwSNOxARf7cJTWsNwRk",
    "phoneNumber": "+234 912 232 2233",
    "isClaimed": false,
    "discoveryStatus": "imported_unclaimed",
    "registrationStatus": "unregistered",
    "identityVerificationStatus": "unverified",
    "resourceVerificationStatus": "unconfirmed_modelled",
    "transactionVerificationStatus": "none",
    "isMarketCluster": false,
    "clusterTraderCountEstimated": null,
    "registeredMemberCount": null,
    "provenanceTier": "discovered",
    "sourceRowNumber": 32,
    "rawNotes": null,
    "datasetWarnings": [],
    "sourceBatchId": "batch-lagos-seed-2026-10-26",
    "hasActiveSupplyListings": false,
    "hasActiveDemandListings": false,
    "inferredPotentialRoles": [
      "supplier",
      "buyer"
    ],
    "inferredFeedstockOpportunities": [
      "Obsolete machinery & automotive chassis",
      "Offcut steel rebar & turnings",
      "Non-ferrous copper/aluminum cabling"
    ],
    "inferredByproductOpportunities": [
      "Hydraulically sheared HMS 1 & 2 foundry scrap",
      "Baled copper motor windings",
      "Cast aluminum foundry ingot stock"
    ],
    "evidenceStatus": "unconfirmed_provider_discovery",
    "discoveredDate": "2026-10-26T00:00:00Z"
  },
  {
    "id": "ChIJyYXUAjCNOxARywBNxNceZUM",
    "placeId": "ChIJyYXUAjCNOxARywBNxNceZUM",
    "name": "Scrap King / No 1 Scrap Metal Dealer",
    "category": "scrap_dealer",
    "categoryLabel": "Scrap Metal & Material Aggregation",
    "classification": "recycling_centre",
    "territory": "lagos_state",
    "address": "1 Matuwo St, Agege Motor Rd, Mushin, Lagos",
    "city": "Lagos State",
    "lat": 6.522079,
    "lng": 3.362794,
    "rating": 4.9,
    "userRatingsTotal": 63,
    "reviewsCount": 63,
    "types": [
      "Metals & Scrap (scrap dealer)"
    ],
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=6.522079,3.362794&query_place_id=ChIJyYXUAjCNOxARywBNxNceZUM",
    "googleMapsPlaceUrl": "https://www.google.com/maps/search/?api=1&query=6.522079,3.362794&query_place_id=ChIJyYXUAjCNOxARywBNxNceZUM",
    "phoneNumber": "+234 901 090 0068",
    "isClaimed": false,
    "discoveryStatus": "imported_unclaimed",
    "registrationStatus": "unregistered",
    "identityVerificationStatus": "unverified",
    "resourceVerificationStatus": "unconfirmed_modelled",
    "transactionVerificationStatus": "none",
    "isMarketCluster": false,
    "clusterTraderCountEstimated": null,
    "registeredMemberCount": null,
    "provenanceTier": "discovered",
    "sourceRowNumber": 33,
    "rawNotes": null,
    "datasetWarnings": [],
    "sourceBatchId": "batch-lagos-seed-2026-10-26",
    "hasActiveSupplyListings": false,
    "hasActiveDemandListings": false,
    "inferredPotentialRoles": [
      "supplier",
      "buyer"
    ],
    "inferredFeedstockOpportunities": [
      "Obsolete machinery & automotive chassis",
      "Offcut steel rebar & turnings",
      "Non-ferrous copper/aluminum cabling"
    ],
    "inferredByproductOpportunities": [
      "Hydraulically sheared HMS 1 & 2 foundry scrap",
      "Baled copper motor windings",
      "Cast aluminum foundry ingot stock"
    ],
    "evidenceStatus": "unconfirmed_provider_discovery",
    "discoveredDate": "2026-10-26T00:00:00Z"
  },
  {
    "id": "ChIJA4qSxGiOOxARMgmdS1q5wJo",
    "placeId": "ChIJA4qSxGiOOxARMgmdS1q5wJo",
    "name": "Scrapking9ja \u2013 Scrap Metal Buyer & Recycling",
    "category": "scrap_dealer",
    "categoryLabel": "Scrap Metal & Material Aggregation",
    "classification": "recycling_centre",
    "territory": "lagos_state",
    "address": "21 Ola Ayeni St, Ikeja, Lagos",
    "city": "Lagos State",
    "lat": 6.595392,
    "lng": 3.3409634,
    "rating": 5.0,
    "userRatingsTotal": 15,
    "reviewsCount": 15,
    "types": [
      "Metals & Scrap (scrap dealer)"
    ],
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=6.595392,3.3409634&query_place_id=ChIJA4qSxGiOOxARMgmdS1q5wJo",
    "googleMapsPlaceUrl": "https://www.google.com/maps/search/?api=1&query=6.595392,3.3409634&query_place_id=ChIJA4qSxGiOOxARMgmdS1q5wJo",
    "phoneNumber": "+234 813 870 3410",
    "isClaimed": false,
    "discoveryStatus": "imported_unclaimed",
    "registrationStatus": "unregistered",
    "identityVerificationStatus": "unverified",
    "resourceVerificationStatus": "unconfirmed_modelled",
    "transactionVerificationStatus": "none",
    "isMarketCluster": false,
    "clusterTraderCountEstimated": null,
    "registeredMemberCount": null,
    "provenanceTier": "discovered",
    "sourceRowNumber": 34,
    "rawNotes": null,
    "datasetWarnings": [],
    "sourceBatchId": "batch-lagos-seed-2026-10-26",
    "hasActiveSupplyListings": false,
    "hasActiveDemandListings": false,
    "inferredPotentialRoles": [
      "supplier",
      "buyer"
    ],
    "inferredFeedstockOpportunities": [
      "Post-consumer PET beverage bottles",
      "Industrial HDPE packaging drums",
      "Rigid polypropylene scraps"
    ],
    "inferredByproductOpportunities": [
      "Washed hot-flake rPET",
      "Extruded HDPE regrind pellets",
      "Baled residual polymer fines"
    ],
    "evidenceStatus": "unconfirmed_provider_discovery",
    "discoveredDate": "2026-10-26T00:00:00Z"
  },
  {
    "id": "ChIJe5kle6aROxAR5beVDdzJnlA",
    "placeId": "ChIJe5kle6aROxAR5beVDdzJnlA",
    "name": "Scrapwavebuyer",
    "category": "scrap_dealer",
    "categoryLabel": "Scrap Metal & Material Aggregation",
    "classification": "recycling_centre",
    "territory": "ogun_state_belt",
    "address": "Oba Ogunji Rd, Agege, Lagos",
    "city": "Ogun State (Greater Lagos Industrial Belt)",
    "lat": 6.6281063,
    "lng": 3.3309923,
    "rating": 5.0,
    "userRatingsTotal": 11,
    "reviewsCount": 11,
    "types": [
      "Metals & Scrap (scrap dealer)"
    ],
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=6.6281063,3.3309923&query_place_id=ChIJe5kle6aROxAR5beVDdzJnlA",
    "googleMapsPlaceUrl": "https://www.google.com/maps/search/?api=1&query=6.6281063,3.3309923&query_place_id=ChIJe5kle6aROxAR5beVDdzJnlA",
    "phoneNumber": "+234 802 112 2324",
    "isClaimed": false,
    "discoveryStatus": "imported_unclaimed",
    "registrationStatus": "unregistered",
    "identityVerificationStatus": "unverified",
    "resourceVerificationStatus": "unconfirmed_modelled",
    "transactionVerificationStatus": "none",
    "isMarketCluster": false,
    "clusterTraderCountEstimated": null,
    "registeredMemberCount": null,
    "provenanceTier": "discovered",
    "sourceRowNumber": 35,
    "rawNotes": null,
    "datasetWarnings": [
      "Located in Ogun State industrial corridor (outside Lagos State administrative boundary)"
    ],
    "sourceBatchId": "batch-lagos-seed-2026-10-26",
    "hasActiveSupplyListings": false,
    "hasActiveDemandListings": false,
    "inferredPotentialRoles": [
      "supplier",
      "buyer"
    ],
    "inferredFeedstockOpportunities": [
      "Obsolete machinery & automotive chassis",
      "Offcut steel rebar & turnings",
      "Non-ferrous copper/aluminum cabling"
    ],
    "inferredByproductOpportunities": [
      "Hydraulically sheared HMS 1 & 2 foundry scrap",
      "Baled copper motor windings",
      "Cast aluminum foundry ingot stock"
    ],
    "evidenceStatus": "unconfirmed_provider_discovery",
    "discoveredDate": "2026-10-26T00:00:00Z"
  },
  {
    "id": "ChIJm24QeKyaOxARFw-ACGsyi3o",
    "placeId": "ChIJm24QeKyaOxARFw-ACGsyi3o",
    "name": "Solous Materials Recovery Facility",
    "category": "recycler_mrf",
    "categoryLabel": "Materials Recovery & Recycling",
    "classification": "recycling_centre",
    "territory": "lagos_state",
    "address": "Isheri Rd, Ikotun, Lagos",
    "city": "Lagos State",
    "lat": 6.5711161,
    "lng": 3.2532884,
    "rating": 4.1,
    "userRatingsTotal": 7,
    "reviewsCount": 7,
    "types": [
      "Plastics & Rubber / Waste sorting (materials recovery facility)"
    ],
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=6.5711161,3.2532884&query_place_id=ChIJm24QeKyaOxARFw-ACGsyi3o",
    "googleMapsPlaceUrl": "https://www.google.com/maps/search/?api=1&query=6.5711161,3.2532884&query_place_id=ChIJm24QeKyaOxARFw-ACGsyi3o",
    "phoneNumber": "Not listed",
    "isClaimed": false,
    "discoveryStatus": "imported_unclaimed",
    "registrationStatus": "unregistered",
    "identityVerificationStatus": "unverified",
    "resourceVerificationStatus": "unconfirmed_modelled",
    "transactionVerificationStatus": "none",
    "isMarketCluster": false,
    "clusterTraderCountEstimated": null,
    "registeredMemberCount": null,
    "provenanceTier": "discovered",
    "sourceRowNumber": 36,
    "rawNotes": "No phone listed",
    "datasetWarnings": [
      "No public telephone number recorded in directory"
    ],
    "sourceBatchId": "batch-lagos-seed-2026-10-26",
    "hasActiveSupplyListings": false,
    "hasActiveDemandListings": false,
    "inferredPotentialRoles": [
      "supplier",
      "buyer"
    ],
    "inferredFeedstockOpportunities": [
      "Post-consumer PET beverage bottles",
      "Industrial HDPE packaging drums",
      "Rigid polypropylene scraps"
    ],
    "inferredByproductOpportunities": [
      "Washed hot-flake rPET",
      "Extruded HDPE regrind pellets",
      "Baled residual polymer fines"
    ],
    "evidenceStatus": "unconfirmed_provider_discovery",
    "discoveredDate": "2026-10-26T00:00:00Z"
  },
  {
    "id": "ChIJ_____4_uOxARaRiy0AMcw4Y",
    "placeId": "ChIJ_____4_uOxARaRiy0AMcw4Y",
    "name": "Waste2Table Limited",
    "category": "recycler_mrf",
    "categoryLabel": "Materials Recovery & Recycling",
    "classification": "recycling_centre",
    "territory": "lagos_state",
    "address": "1 Earthcare Dr, Ikorodu, Lagos",
    "city": "Lagos State",
    "lat": 6.6484087,
    "lng": 3.5287702,
    "rating": 4.5,
    "userRatingsTotal": 4,
    "reviewsCount": 4,
    "types": [
      "Organic Waste & Bioresource Recovery (compost, biogas, BSF larvae)"
    ],
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=6.6484087,3.5287702&query_place_id=ChIJ_____4_uOxARaRiy0AMcw4Y",
    "googleMapsPlaceUrl": "https://www.google.com/maps/search/?api=1&query=6.6484087,3.5287702&query_place_id=ChIJ_____4_uOxARaRiy0AMcw4Y",
    "phoneNumber": "+234 803 387 0795",
    "isClaimed": false,
    "discoveryStatus": "imported_unclaimed",
    "registrationStatus": "unregistered",
    "identityVerificationStatus": "unverified",
    "resourceVerificationStatus": "unconfirmed_modelled",
    "transactionVerificationStatus": "none",
    "isMarketCluster": false,
    "clusterTraderCountEstimated": null,
    "registeredMemberCount": null,
    "provenanceTier": "discovered",
    "sourceRowNumber": 37,
    "rawNotes": null,
    "datasetWarnings": [],
    "sourceBatchId": "batch-lagos-seed-2026-10-26",
    "hasActiveSupplyListings": false,
    "hasActiveDemandListings": false,
    "inferredPotentialRoles": [
      "buyer",
      "supplier"
    ],
    "inferredFeedstockOpportunities": [
      "Commercial secondary raw materials"
    ],
    "inferredByproductOpportunities": [
      "Sorted post-industrial recyclable streams"
    ],
    "evidenceStatus": "unconfirmed_provider_discovery",
    "discoveredDate": "2026-10-26T00:00:00Z"
  },
  {
    "id": "ChIJ_4ieNPGNOxARx6z0QdGqks8",
    "placeId": "ChIJ_4ieNPGNOxARx6z0QdGqks8",
    "name": "Camdal Dynamics Concept Ltd",
    "category": "factory_heavy",
    "categoryLabel": "Heavy Manufacturing Facility",
    "classification": "individual_business",
    "territory": "lagos_state",
    "address": "14 Amu St, Mushin, Lagos",
    "city": "Lagos State",
    "lat": 6.5391589,
    "lng": 3.3542346,
    "rating": 4.8,
    "userRatingsTotal": 8,
    "reviewsCount": 8,
    "types": [
      "Wood & Furniture (furniture production)"
    ],
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=6.5391589,3.3542346&query_place_id=ChIJ_4ieNPGNOxARx6z0QdGqks8",
    "googleMapsPlaceUrl": "https://www.google.com/maps/search/?api=1&query=6.5391589,3.3542346&query_place_id=ChIJ_4ieNPGNOxARx6z0QdGqks8",
    "phoneNumber": "+234 817 614 9317",
    "isClaimed": false,
    "discoveryStatus": "imported_unclaimed",
    "registrationStatus": "unregistered",
    "identityVerificationStatus": "unverified",
    "resourceVerificationStatus": "unconfirmed_modelled",
    "transactionVerificationStatus": "none",
    "isMarketCluster": false,
    "clusterTraderCountEstimated": null,
    "registeredMemberCount": null,
    "provenanceTier": "discovered",
    "sourceRowNumber": 38,
    "rawNotes": null,
    "datasetWarnings": [],
    "sourceBatchId": "batch-lagos-seed-2026-10-26",
    "hasActiveSupplyListings": false,
    "hasActiveDemandListings": false,
    "inferredPotentialRoles": [
      "supplier",
      "buyer"
    ],
    "inferredFeedstockOpportunities": [
      "Hardwood sawlogs (sustainable forestry concessions)",
      "Timber dimensional offcuts"
    ],
    "inferredByproductOpportunities": [
      "Kiln-dried hardwood sawdust",
      "Wood shavings for poultry bedding",
      "Bark mulch & bio-pellet biomass"
    ],
    "evidenceStatus": "unconfirmed_provider_discovery",
    "discoveredDate": "2026-10-26T00:00:00Z"
  },
  {
    "id": "ChIJEzqhysSTOxAR-bDDh8DTHvY",
    "placeId": "ChIJEzqhysSTOxAR-bDDh8DTHvY",
    "name": "Evans Industries Ltd",
    "category": "factory_heavy",
    "categoryLabel": "Heavy Manufacturing Facility",
    "classification": "individual_business",
    "territory": "lagos_state",
    "address": "10 Vori Cl, Ogba, Lagos",
    "city": "Lagos State",
    "lat": 6.625144,
    "lng": 3.3496079,
    "rating": 4.4,
    "userRatingsTotal": 36,
    "reviewsCount": 36,
    "types": [
      "Soap, Cosmetics & Personal-Care Production"
    ],
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=6.625144,3.3496079&query_place_id=ChIJEzqhysSTOxAR-bDDh8DTHvY",
    "googleMapsPlaceUrl": "https://www.google.com/maps/search/?api=1&query=6.625144,3.3496079&query_place_id=ChIJEzqhysSTOxAR-bDDh8DTHvY",
    "phoneNumber": "+234 906 000 3200",
    "isClaimed": false,
    "discoveryStatus": "imported_unclaimed",
    "registrationStatus": "unregistered",
    "identityVerificationStatus": "unverified",
    "resourceVerificationStatus": "unconfirmed_modelled",
    "transactionVerificationStatus": "none",
    "isMarketCluster": false,
    "clusterTraderCountEstimated": null,
    "registeredMemberCount": null,
    "provenanceTier": "discovered",
    "sourceRowNumber": 39,
    "rawNotes": null,
    "datasetWarnings": [],
    "sourceBatchId": "batch-lagos-seed-2026-10-26",
    "hasActiveSupplyListings": false,
    "hasActiveDemandListings": false,
    "inferredPotentialRoles": [
      "buyer",
      "supplier"
    ],
    "inferredFeedstockOpportunities": [
      "Commercial secondary raw materials"
    ],
    "inferredByproductOpportunities": [
      "Sorted post-industrial recyclable streams"
    ],
    "evidenceStatus": "unconfirmed_provider_discovery",
    "discoveredDate": "2026-10-26T00:00:00Z"
  },
  {
    "id": "ChIJMSaVKsiWOxARCuLvJJ1bwXk",
    "placeId": "ChIJMSaVKsiWOxARCuLvJJ1bwXk",
    "name": "Finished Well Garment Industry",
    "category": "factory_heavy",
    "categoryLabel": "Heavy Manufacturing Facility",
    "classification": "individual_business",
    "territory": "lagos_state",
    "address": "10 Oslo St, New Oko Oba, Iju, Agege, Lagos",
    "city": "Lagos State",
    "lat": 6.6608347,
    "lng": 3.3186929,
    "rating": 4.0,
    "userRatingsTotal": 1,
    "reviewsCount": 1,
    "types": [
      "Textiles & Apparel Manufacturing (tailoring)"
    ],
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=6.6608347,3.3186929&query_place_id=ChIJMSaVKsiWOxARCuLvJJ1bwXk",
    "googleMapsPlaceUrl": "https://www.google.com/maps/search/?api=1&query=6.6608347,3.3186929&query_place_id=ChIJMSaVKsiWOxARCuLvJJ1bwXk",
    "phoneNumber": "+234 803 519 1966",
    "isClaimed": false,
    "discoveryStatus": "imported_unclaimed",
    "registrationStatus": "unregistered",
    "identityVerificationStatus": "unverified",
    "resourceVerificationStatus": "unconfirmed_modelled",
    "transactionVerificationStatus": "none",
    "isMarketCluster": false,
    "clusterTraderCountEstimated": null,
    "registeredMemberCount": null,
    "provenanceTier": "discovered",
    "sourceRowNumber": 40,
    "rawNotes": null,
    "datasetWarnings": [],
    "sourceBatchId": "batch-lagos-seed-2026-10-26",
    "hasActiveSupplyListings": false,
    "hasActiveDemandListings": false,
    "inferredPotentialRoles": [
      "buyer",
      "supplier"
    ],
    "inferredFeedstockOpportunities": [
      "Commercial secondary raw materials"
    ],
    "inferredByproductOpportunities": [
      "Sorted post-industrial recyclable streams"
    ],
    "evidenceStatus": "unconfirmed_provider_discovery",
    "discoveredDate": "2026-10-26T00:00:00Z"
  },
  {
    "id": "ChIJB4WBz4aROxARmT7ihL84Xco",
    "placeId": "ChIJB4WBz4aROxARmT7ihL84Xco",
    "name": "Jasperpro Carton Packaging",
    "category": "factory_heavy",
    "categoryLabel": "Heavy Manufacturing Facility",
    "classification": "individual_business",
    "territory": "lagos_state",
    "address": "1 Iyanda Falola St, Oko-Oba Rd, Agege, Lagos",
    "city": "Lagos State",
    "lat": 6.6391719,
    "lng": 3.3062455,
    "rating": 4.9,
    "userRatingsTotal": 14,
    "reviewsCount": 14,
    "types": [
      "Packaging & Printing (cartons)"
    ],
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=6.6391719,3.3062455&query_place_id=ChIJB4WBz4aROxARmT7ihL84Xco",
    "googleMapsPlaceUrl": "https://www.google.com/maps/search/?api=1&query=6.6391719,3.3062455&query_place_id=ChIJB4WBz4aROxARmT7ihL84Xco",
    "phoneNumber": "+234 916 126 7181",
    "isClaimed": false,
    "discoveryStatus": "imported_unclaimed",
    "registrationStatus": "unregistered",
    "identityVerificationStatus": "unverified",
    "resourceVerificationStatus": "unconfirmed_modelled",
    "transactionVerificationStatus": "none",
    "isMarketCluster": false,
    "clusterTraderCountEstimated": null,
    "registeredMemberCount": null,
    "provenanceTier": "discovered",
    "sourceRowNumber": 41,
    "rawNotes": null,
    "datasetWarnings": [],
    "sourceBatchId": "batch-lagos-seed-2026-10-26",
    "hasActiveSupplyListings": false,
    "hasActiveDemandListings": false,
    "inferredPotentialRoles": [
      "buyer",
      "supplier"
    ],
    "inferredFeedstockOpportunities": [
      "Commercial secondary raw materials"
    ],
    "inferredByproductOpportunities": [
      "Sorted post-industrial recyclable streams"
    ],
    "evidenceStatus": "unconfirmed_provider_discovery",
    "discoveredDate": "2026-10-26T00:00:00Z"
  },
  {
    "id": "ChIJWdRRfL7_OxARO5gWgoOv23U",
    "placeId": "ChIJWdRRfL7_OxARO5gWgoOv23U",
    "name": "Joanswood Creation Limited",
    "category": "factory_heavy",
    "categoryLabel": "Heavy Manufacturing Facility",
    "classification": "individual_business",
    "territory": "lagos_state",
    "address": "Plot 990, 2 Abijo GRA Rd, Abijo, Lagos",
    "city": "Lagos State",
    "lat": 6.4520873,
    "lng": 3.6776562,
    "rating": 4.9,
    "userRatingsTotal": 35,
    "reviewsCount": 35,
    "types": [
      "Wood & Furniture (furniture, joinery)"
    ],
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=6.4520873,3.6776562&query_place_id=ChIJWdRRfL7_OxARO5gWgoOv23U",
    "googleMapsPlaceUrl": "https://www.google.com/maps/search/?api=1&query=6.4520873,3.6776562&query_place_id=ChIJWdRRfL7_OxARO5gWgoOv23U",
    "phoneNumber": "+234 805 520 8963",
    "isClaimed": false,
    "discoveryStatus": "imported_unclaimed",
    "registrationStatus": "unregistered",
    "identityVerificationStatus": "unverified",
    "resourceVerificationStatus": "unconfirmed_modelled",
    "transactionVerificationStatus": "none",
    "isMarketCluster": false,
    "clusterTraderCountEstimated": null,
    "registeredMemberCount": null,
    "provenanceTier": "discovered",
    "sourceRowNumber": 42,
    "rawNotes": null,
    "datasetWarnings": [],
    "sourceBatchId": "batch-lagos-seed-2026-10-26",
    "hasActiveSupplyListings": false,
    "hasActiveDemandListings": false,
    "inferredPotentialRoles": [
      "supplier",
      "buyer"
    ],
    "inferredFeedstockOpportunities": [
      "Hardwood sawlogs (sustainable forestry concessions)",
      "Timber dimensional offcuts"
    ],
    "inferredByproductOpportunities": [
      "Kiln-dried hardwood sawdust",
      "Wood shavings for poultry bedding",
      "Bark mulch & bio-pellet biomass"
    ],
    "evidenceStatus": "unconfirmed_provider_discovery",
    "discoveredDate": "2026-10-26T00:00:00Z"
  },
  {
    "id": "ChIJN-Atv-WNOxARAGpe2hWt0jM",
    "placeId": "ChIJN-Atv-WNOxARAGpe2hWt0jM",
    "name": "Olajiji Fashion Designer",
    "category": "factory_heavy",
    "categoryLabel": "Heavy Manufacturing Facility",
    "classification": "individual_business",
    "territory": "lagos_state",
    "address": "30B Ayodeji Otegbola St, Gbagada, Lagos",
    "city": "Lagos State",
    "lat": 6.5451343,
    "lng": 3.3851657,
    "rating": 5.0,
    "userRatingsTotal": 61,
    "reviewsCount": 61,
    "types": [
      "Textiles & Apparel Manufacturing (tailoring, bespoke, footwear)"
    ],
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=6.5451343,3.3851657&query_place_id=ChIJN-Atv-WNOxARAGpe2hWt0jM",
    "googleMapsPlaceUrl": "https://www.google.com/maps/search/?api=1&query=6.5451343,3.3851657&query_place_id=ChIJN-Atv-WNOxARAGpe2hWt0jM",
    "phoneNumber": "+234 805 294 4788",
    "isClaimed": false,
    "discoveryStatus": "imported_unclaimed",
    "registrationStatus": "unregistered",
    "identityVerificationStatus": "unverified",
    "resourceVerificationStatus": "unconfirmed_modelled",
    "transactionVerificationStatus": "none",
    "isMarketCluster": false,
    "clusterTraderCountEstimated": null,
    "registeredMemberCount": null,
    "provenanceTier": "discovered",
    "sourceRowNumber": 43,
    "rawNotes": null,
    "datasetWarnings": [],
    "sourceBatchId": "batch-lagos-seed-2026-10-26",
    "hasActiveSupplyListings": false,
    "hasActiveDemandListings": false,
    "inferredPotentialRoles": [
      "buyer",
      "supplier"
    ],
    "inferredFeedstockOpportunities": [
      "Commercial secondary raw materials"
    ],
    "inferredByproductOpportunities": [
      "Sorted post-industrial recyclable streams"
    ],
    "evidenceStatus": "unconfirmed_provider_discovery",
    "discoveredDate": "2026-10-26T00:00:00Z"
  },
  {
    "id": "ChIJodBT9OuNOxARzpOpqaVsFvw",
    "placeId": "ChIJodBT9OuNOxARzpOpqaVsFvw",
    "name": "Olamis Cartons Packaging and Manufacturing",
    "category": "factory_heavy",
    "categoryLabel": "Heavy Manufacturing Facility",
    "classification": "individual_business",
    "territory": "lagos_state",
    "address": "1 Iyanda Falola St, Agege, Lagos",
    "city": "Lagos State",
    "lat": 6.6393825,
    "lng": 3.306389,
    "rating": 4.5,
    "userRatingsTotal": 17,
    "reviewsCount": 17,
    "types": [
      "Packaging & Printing (cartons)"
    ],
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=6.6393825,3.306389&query_place_id=ChIJodBT9OuNOxARzpOpqaVsFvw",
    "googleMapsPlaceUrl": "https://www.google.com/maps/search/?api=1&query=6.6393825,3.306389&query_place_id=ChIJodBT9OuNOxARzpOpqaVsFvw",
    "phoneNumber": "+234 812 058 9013",
    "isClaimed": false,
    "discoveryStatus": "imported_unclaimed",
    "registrationStatus": "unregistered",
    "identityVerificationStatus": "unverified",
    "resourceVerificationStatus": "unconfirmed_modelled",
    "transactionVerificationStatus": "none",
    "isMarketCluster": false,
    "clusterTraderCountEstimated": null,
    "registeredMemberCount": null,
    "provenanceTier": "discovered",
    "sourceRowNumber": 44,
    "rawNotes": "One review alleges a poor-quality branded order; check references",
    "datasetWarnings": [
      "One review alleges a poor-quality branded order; check references"
    ],
    "sourceBatchId": "batch-lagos-seed-2026-10-26",
    "hasActiveSupplyListings": false,
    "hasActiveDemandListings": false,
    "inferredPotentialRoles": [
      "buyer",
      "supplier"
    ],
    "inferredFeedstockOpportunities": [
      "Commercial secondary raw materials"
    ],
    "inferredByproductOpportunities": [
      "Sorted post-industrial recyclable streams"
    ],
    "evidenceStatus": "unconfirmed_provider_discovery",
    "discoveredDate": "2026-10-26T00:00:00Z"
  },
  {
    "id": "ChIJz1ZQ4uqTOxAR4WeqIWu98QE",
    "placeId": "ChIJz1ZQ4uqTOxAR4WeqIWu98QE",
    "name": "Oyertur Garment Production Factory",
    "category": "factory_heavy",
    "categoryLabel": "Heavy Manufacturing Facility",
    "classification": "industrial_facility",
    "territory": "ogun_state_belt",
    "address": "22A Aribido St, Pakuro, Ogun State",
    "city": "Ogun State (Greater Lagos Industrial Belt)",
    "lat": 6.694769,
    "lng": 3.4257457,
    "rating": 4.6,
    "userRatingsTotal": 21,
    "reviewsCount": 21,
    "types": [
      "Textiles & Apparel Manufacturing"
    ],
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=6.694769,3.4257457&query_place_id=ChIJz1ZQ4uqTOxAR4WeqIWu98QE",
    "googleMapsPlaceUrl": "https://www.google.com/maps/search/?api=1&query=6.694769,3.4257457&query_place_id=ChIJz1ZQ4uqTOxAR4WeqIWu98QE",
    "phoneNumber": "+234 810 041 8282",
    "isClaimed": false,
    "discoveryStatus": "imported_unclaimed",
    "registrationStatus": "unregistered",
    "identityVerificationStatus": "unverified",
    "resourceVerificationStatus": "unconfirmed_modelled",
    "transactionVerificationStatus": "none",
    "isMarketCluster": false,
    "clusterTraderCountEstimated": null,
    "registeredMemberCount": null,
    "provenanceTier": "discovered",
    "sourceRowNumber": 45,
    "rawNotes": "Ogun State; at least one review alleges defective bulk order, check references",
    "datasetWarnings": [
      "Ogun State; at least one review alleges defective bulk order, check references",
      "Located in Ogun State industrial corridor (outside Lagos State administrative boundary)"
    ],
    "sourceBatchId": "batch-lagos-seed-2026-10-26",
    "hasActiveSupplyListings": false,
    "hasActiveDemandListings": false,
    "inferredPotentialRoles": [
      "buyer",
      "supplier"
    ],
    "inferredFeedstockOpportunities": [
      "Commercial secondary raw materials"
    ],
    "inferredByproductOpportunities": [
      "Sorted post-industrial recyclable streams"
    ],
    "evidenceStatus": "unconfirmed_provider_discovery",
    "discoveredDate": "2026-10-26T00:00:00Z"
  },
  {
    "id": "ChIJd3oRPAGSOxARyfF-Eq4crDw",
    "placeId": "ChIJd3oRPAGSOxARyfF-Eq4crDw",
    "name": "Paints And Coating Manufacturing Nigeria",
    "category": "factory_heavy",
    "categoryLabel": "Heavy Manufacturing Facility",
    "classification": "individual_business",
    "territory": "lagos_state",
    "address": "Alasia, Lagos",
    "city": "Lagos State",
    "lat": 6.5708472,
    "lng": 3.3429337,
    "rating": 4.8,
    "userRatingsTotal": 15,
    "reviewsCount": 15,
    "types": [
      "Chemicals & Industrial Formulations (paint)"
    ],
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=6.5708472,3.3429337&query_place_id=ChIJd3oRPAGSOxARyfF-Eq4crDw",
    "googleMapsPlaceUrl": "https://www.google.com/maps/search/?api=1&query=6.5708472,3.3429337&query_place_id=ChIJd3oRPAGSOxARyfF-Eq4crDw",
    "phoneNumber": "+91 98202 79045",
    "isClaimed": false,
    "discoveryStatus": "imported_unclaimed",
    "registrationStatus": "unregistered",
    "identityVerificationStatus": "unverified",
    "resourceVerificationStatus": "unconfirmed_modelled",
    "transactionVerificationStatus": "none",
    "isMarketCluster": false,
    "clusterTraderCountEstimated": null,
    "registeredMemberCount": null,
    "provenanceTier": "discovered",
    "sourceRowNumber": 46,
    "rawNotes": "Phone has an Indian country code; a review says the address is hard to find. Verify first",
    "datasetWarnings": [],
    "sourceBatchId": "batch-lagos-seed-2026-10-26",
    "hasActiveSupplyListings": false,
    "hasActiveDemandListings": false,
    "inferredPotentialRoles": [
      "supplier",
      "buyer"
    ],
    "inferredFeedstockOpportunities": [
      "Bulk industrial solvents & surfactants",
      "Secondary chemical by-products"
    ],
    "inferredByproductOpportunities": [
      "Standardized blending fractions",
      "Neutralized caustic salts"
    ],
    "evidenceStatus": "unconfirmed_provider_discovery",
    "discoveredDate": "2026-10-26T00:00:00Z"
  },
  {
    "id": "ChIJkcbqDKaCOxARUc3qt7jApNc",
    "placeId": "ChIJkcbqDKaCOxARUc3qt7jApNc",
    "name": "Quantum Packaging Nigeria Limited",
    "category": "factory_heavy",
    "categoryLabel": "Heavy Manufacturing Facility",
    "classification": "individual_business",
    "territory": "ogun_state_belt",
    "address": "KM 7 Lusada-Igbesa Rd, Agbara, Ogun State",
    "city": "Ogun State (Greater Lagos Industrial Belt)",
    "lat": 6.5549139,
    "lng": 3.1008523,
    "rating": 4.6,
    "userRatingsTotal": 120,
    "reviewsCount": 120,
    "types": [
      "Packaging & Printing (corrugated cartons, labels)"
    ],
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=6.5549139,3.1008523&query_place_id=ChIJkcbqDKaCOxARUc3qt7jApNc",
    "googleMapsPlaceUrl": "https://www.google.com/maps/search/?api=1&query=6.5549139,3.1008523&query_place_id=ChIJkcbqDKaCOxARUc3qt7jApNc",
    "phoneNumber": "+234 818 700 0020",
    "isClaimed": false,
    "discoveryStatus": "imported_unclaimed",
    "registrationStatus": "unregistered",
    "identityVerificationStatus": "unverified",
    "resourceVerificationStatus": "unconfirmed_modelled",
    "transactionVerificationStatus": "none",
    "isMarketCluster": false,
    "clusterTraderCountEstimated": null,
    "registeredMemberCount": null,
    "provenanceTier": "discovered",
    "sourceRowNumber": 47,
    "rawNotes": "Ogun State, outside Lagos State",
    "datasetWarnings": [
      "Located in Ogun State industrial corridor (outside Lagos State administrative boundary)"
    ],
    "sourceBatchId": "batch-lagos-seed-2026-10-26",
    "hasActiveSupplyListings": false,
    "hasActiveDemandListings": false,
    "inferredPotentialRoles": [
      "buyer",
      "supplier"
    ],
    "inferredFeedstockOpportunities": [
      "Commercial secondary raw materials"
    ],
    "inferredByproductOpportunities": [
      "Sorted post-industrial recyclable streams"
    ],
    "evidenceStatus": "unconfirmed_provider_discovery",
    "discoveredDate": "2026-10-26T00:00:00Z"
  },
  {
    "id": "ChIJWdBuq5aVOxARB06zzUvYIKQ",
    "placeId": "ChIJWdBuq5aVOxARB06zzUvYIKQ",
    "name": "Sawmill Magboro",
    "category": "factory_heavy",
    "categoryLabel": "Heavy Manufacturing Facility",
    "classification": "individual_business",
    "territory": "ogun_state_belt",
    "address": "Magboro Rd, Magboro, Ogun State",
    "city": "Ogun State (Greater Lagos Industrial Belt)",
    "lat": 6.7184924,
    "lng": 3.4031238,
    "rating": 3.9,
    "userRatingsTotal": 51,
    "reviewsCount": 51,
    "types": [
      "Wood & Furniture (planks, building timber)"
    ],
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=6.7184924,3.4031238&query_place_id=ChIJWdBuq5aVOxARB06zzUvYIKQ",
    "googleMapsPlaceUrl": "https://www.google.com/maps/search/?api=1&query=6.7184924,3.4031238&query_place_id=ChIJWdBuq5aVOxARB06zzUvYIKQ",
    "phoneNumber": "+234 807 131 6205",
    "isClaimed": false,
    "discoveryStatus": "imported_unclaimed",
    "registrationStatus": "unregistered",
    "identityVerificationStatus": "unverified",
    "resourceVerificationStatus": "unconfirmed_modelled",
    "transactionVerificationStatus": "none",
    "isMarketCluster": false,
    "clusterTraderCountEstimated": null,
    "registeredMemberCount": null,
    "provenanceTier": "discovered",
    "sourceRowNumber": 48,
    "rawNotes": "Ogun State; roadside timber traders, not an actual sawmill per a review",
    "datasetWarnings": [
      "Located in Ogun State industrial corridor (outside Lagos State administrative boundary)"
    ],
    "sourceBatchId": "batch-lagos-seed-2026-10-26",
    "hasActiveSupplyListings": false,
    "hasActiveDemandListings": false,
    "inferredPotentialRoles": [
      "supplier",
      "buyer"
    ],
    "inferredFeedstockOpportunities": [
      "Hardwood sawlogs (sustainable forestry concessions)",
      "Timber dimensional offcuts"
    ],
    "inferredByproductOpportunities": [
      "Kiln-dried hardwood sawdust",
      "Wood shavings for poultry bedding",
      "Bark mulch & bio-pellet biomass"
    ],
    "evidenceStatus": "unconfirmed_provider_discovery",
    "discoveredDate": "2026-10-26T00:00:00Z"
  },
  {
    "id": "ChIJGc0BOgz1OxART2rf49NGWaM",
    "placeId": "ChIJGc0BOgz1OxART2rf49NGWaM",
    "name": "The Paper Packaging Company",
    "category": "factory_heavy",
    "categoryLabel": "Heavy Manufacturing Facility",
    "classification": "individual_business",
    "territory": "lagos_state",
    "address": "Rumens Rd, Ikoyi, Lagos",
    "city": "Lagos State",
    "lat": 6.4474511,
    "lng": 3.4295856,
    "rating": 4.9,
    "userRatingsTotal": 127,
    "reviewsCount": 127,
    "types": [
      "Packaging & Printing (paper packaging)"
    ],
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=6.4474511,3.4295856&query_place_id=ChIJGc0BOgz1OxART2rf49NGWaM",
    "googleMapsPlaceUrl": "https://www.google.com/maps/search/?api=1&query=6.4474511,3.4295856&query_place_id=ChIJGc0BOgz1OxART2rf49NGWaM",
    "phoneNumber": "+234 909 527 6666",
    "isClaimed": false,
    "discoveryStatus": "imported_unclaimed",
    "registrationStatus": "unregistered",
    "identityVerificationStatus": "unverified",
    "resourceVerificationStatus": "unconfirmed_modelled",
    "transactionVerificationStatus": "none",
    "isMarketCluster": false,
    "clusterTraderCountEstimated": null,
    "registeredMemberCount": null,
    "provenanceTier": "discovered",
    "sourceRowNumber": 49,
    "rawNotes": null,
    "datasetWarnings": [],
    "sourceBatchId": "batch-lagos-seed-2026-10-26",
    "hasActiveSupplyListings": false,
    "hasActiveDemandListings": false,
    "inferredPotentialRoles": [
      "buyer",
      "supplier"
    ],
    "inferredFeedstockOpportunities": [
      "Commercial secondary raw materials"
    ],
    "inferredByproductOpportunities": [
      "Sorted post-industrial recyclable streams"
    ],
    "evidenceStatus": "unconfirmed_provider_discovery",
    "discoveredDate": "2026-10-26T00:00:00Z"
  },
  {
    "id": "ChIJt7CDyyaNOxARpX5TYQ--8XM",
    "placeId": "ChIJt7CDyyaNOxARpX5TYQ--8XM",
    "name": "Tiarasfurniture",
    "category": "factory_heavy",
    "categoryLabel": "Heavy Manufacturing Facility",
    "classification": "individual_business",
    "territory": "lagos_state",
    "address": "Godswill Sawmill, Westex Bus Stop, Gbagada, Lagos",
    "city": "Lagos State",
    "lat": 6.5479904,
    "lng": 3.379794,
    "rating": 5.0,
    "userRatingsTotal": 1,
    "reviewsCount": 1,
    "types": [
      "Wood & Furniture (furniture maker)"
    ],
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=6.5479904,3.379794&query_place_id=ChIJt7CDyyaNOxARpX5TYQ--8XM",
    "googleMapsPlaceUrl": "https://www.google.com/maps/search/?api=1&query=6.5479904,3.379794&query_place_id=ChIJt7CDyyaNOxARpX5TYQ--8XM",
    "phoneNumber": "+234 905 600 0650",
    "isClaimed": false,
    "discoveryStatus": "imported_unclaimed",
    "registrationStatus": "unregistered",
    "identityVerificationStatus": "unverified",
    "resourceVerificationStatus": "unconfirmed_modelled",
    "transactionVerificationStatus": "none",
    "isMarketCluster": false,
    "clusterTraderCountEstimated": null,
    "registeredMemberCount": null,
    "provenanceTier": "discovered",
    "sourceRowNumber": 50,
    "rawNotes": null,
    "datasetWarnings": [],
    "sourceBatchId": "batch-lagos-seed-2026-10-26",
    "hasActiveSupplyListings": false,
    "hasActiveDemandListings": false,
    "inferredPotentialRoles": [
      "supplier",
      "buyer"
    ],
    "inferredFeedstockOpportunities": [
      "Hardwood sawlogs (sustainable forestry concessions)",
      "Timber dimensional offcuts"
    ],
    "inferredByproductOpportunities": [
      "Kiln-dried hardwood sawdust",
      "Wood shavings for poultry bedding",
      "Bark mulch & bio-pellet biomass"
    ],
    "evidenceStatus": "unconfirmed_provider_discovery",
    "discoveredDate": "2026-10-26T00:00:00Z"
  },
  {
    "id": "ChIJAVqP1c-LOxARSh5p946acH0",
    "placeId": "ChIJAVqP1c-LOxARSh5p946acH0",
    "name": "Topnotch Garment Manufacturing Factory",
    "category": "factory_heavy",
    "categoryLabel": "Heavy Manufacturing Facility",
    "classification": "industrial_facility",
    "territory": "lagos_state",
    "address": "Kelly's Court, Sule Olusesi Rd, Lekki Phase 2, Lagos",
    "city": "Lagos State",
    "lat": 6.4390384,
    "lng": 3.5377748,
    "rating": 4.8,
    "userRatingsTotal": 29,
    "reviewsCount": 29,
    "types": [
      "Textiles & Apparel Manufacturing"
    ],
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=6.4390384,3.5377748&query_place_id=ChIJAVqP1c-LOxARSh5p946acH0",
    "googleMapsPlaceUrl": "https://www.google.com/maps/search/?api=1&query=6.4390384,3.5377748&query_place_id=ChIJAVqP1c-LOxARSh5p946acH0",
    "phoneNumber": "+234 807 534 0458",
    "isClaimed": false,
    "discoveryStatus": "imported_unclaimed",
    "registrationStatus": "unregistered",
    "identityVerificationStatus": "unverified",
    "resourceVerificationStatus": "unconfirmed_modelled",
    "transactionVerificationStatus": "none",
    "isMarketCluster": false,
    "clusterTraderCountEstimated": null,
    "registeredMemberCount": null,
    "provenanceTier": "discovered",
    "sourceRowNumber": 51,
    "rawNotes": null,
    "datasetWarnings": [],
    "sourceBatchId": "batch-lagos-seed-2026-10-26",
    "hasActiveSupplyListings": false,
    "hasActiveDemandListings": false,
    "inferredPotentialRoles": [
      "buyer",
      "supplier"
    ],
    "inferredFeedstockOpportunities": [
      "Commercial secondary raw materials"
    ],
    "inferredByproductOpportunities": [
      "Sorted post-industrial recyclable streams"
    ],
    "evidenceStatus": "unconfirmed_provider_discovery",
    "discoveredDate": "2026-10-26T00:00:00Z"
  },
  {
    "id": "ChIJE7waF4OROxARwUnWum580W0",
    "placeId": "ChIJE7waF4OROxARwUnWum580W0",
    "name": "UB Packaging Nigeria Limited",
    "category": "factory_heavy",
    "categoryLabel": "Heavy Manufacturing Facility",
    "classification": "individual_business",
    "territory": "ogun_state_belt",
    "address": "KM5 Lagos-Ibadan Expy, Isheri North, Ogun State",
    "city": "Ogun State (Greater Lagos Industrial Belt)",
    "lat": 6.6435145,
    "lng": 3.3790946,
    "rating": 5.0,
    "userRatingsTotal": 4,
    "reviewsCount": 4,
    "types": [
      "Packaging & Printing (packaging)"
    ],
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=6.6435145,3.3790946&query_place_id=ChIJE7waF4OROxARwUnWum580W0",
    "googleMapsPlaceUrl": "https://www.google.com/maps/search/?api=1&query=6.6435145,3.3790946&query_place_id=ChIJE7waF4OROxARwUnWum580W0",
    "phoneNumber": "+234 802 111 6635",
    "isClaimed": false,
    "discoveryStatus": "imported_unclaimed",
    "registrationStatus": "unregistered",
    "identityVerificationStatus": "unverified",
    "resourceVerificationStatus": "unconfirmed_modelled",
    "transactionVerificationStatus": "none",
    "isMarketCluster": false,
    "clusterTraderCountEstimated": null,
    "registeredMemberCount": null,
    "provenanceTier": "discovered",
    "sourceRowNumber": 52,
    "rawNotes": "Ogun State, outside Lagos State",
    "datasetWarnings": [
      "Located in Ogun State industrial corridor (outside Lagos State administrative boundary)"
    ],
    "sourceBatchId": "batch-lagos-seed-2026-10-26",
    "hasActiveSupplyListings": false,
    "hasActiveDemandListings": false,
    "inferredPotentialRoles": [
      "buyer",
      "supplier"
    ],
    "inferredFeedstockOpportunities": [
      "Commercial secondary raw materials"
    ],
    "inferredByproductOpportunities": [
      "Sorted post-industrial recyclable streams"
    ],
    "evidenceStatus": "unconfirmed_provider_discovery",
    "discoveredDate": "2026-10-26T00:00:00Z"
  },
  {
    "id": "ChIJVZSXcjCSOxARHhSUGEN0kjw",
    "placeId": "ChIJVZSXcjCSOxARHhSUGEN0kjw",
    "name": "Wapa Textile and Garment Manufacturing Ltd",
    "category": "factory_heavy",
    "categoryLabel": "Heavy Manufacturing Facility",
    "classification": "individual_business",
    "territory": "lagos_state",
    "address": "12 Owodunni St, Allen, Ikeja, Lagos",
    "city": "Lagos State",
    "lat": 6.5994456,
    "lng": 3.35111,
    "rating": 4.5,
    "userRatingsTotal": 28,
    "reviewsCount": 28,
    "types": [
      "Textiles & Apparel Manufacturing"
    ],
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=6.5994456,3.35111&query_place_id=ChIJVZSXcjCSOxARHhSUGEN0kjw",
    "googleMapsPlaceUrl": "https://www.google.com/maps/search/?api=1&query=6.5994456,3.35111&query_place_id=ChIJVZSXcjCSOxARHhSUGEN0kjw",
    "phoneNumber": "+234 816 511 0750",
    "isClaimed": false,
    "discoveryStatus": "imported_unclaimed",
    "registrationStatus": "unregistered",
    "identityVerificationStatus": "unverified",
    "resourceVerificationStatus": "unconfirmed_modelled",
    "transactionVerificationStatus": "none",
    "isMarketCluster": false,
    "clusterTraderCountEstimated": null,
    "registeredMemberCount": null,
    "provenanceTier": "discovered",
    "sourceRowNumber": 53,
    "rawNotes": null,
    "datasetWarnings": [],
    "sourceBatchId": "batch-lagos-seed-2026-10-26",
    "hasActiveSupplyListings": false,
    "hasActiveDemandListings": false,
    "inferredPotentialRoles": [
      "buyer",
      "supplier"
    ],
    "inferredFeedstockOpportunities": [
      "Commercial secondary raw materials"
    ],
    "inferredByproductOpportunities": [
      "Sorted post-industrial recyclable streams"
    ],
    "evidenceStatus": "unconfirmed_provider_discovery",
    "discoveredDate": "2026-10-26T00:00:00Z"
  },
  {
    "id": "ChIJwbfWEwyNOxARuZVXa1OEJVE",
    "placeId": "ChIJwbfWEwyNOxARuZVXa1OEJVE",
    "name": "Wood Market (Somolu)",
    "category": "industrial_hub",
    "categoryLabel": "Industrial Cluster Hub",
    "classification": "market_cluster",
    "territory": "lagos_state",
    "address": "Ladylack, Somolu, Lagos",
    "city": "Lagos State",
    "lat": 6.5413243,
    "lng": 3.3851308,
    "rating": 3.9,
    "userRatingsTotal": 63,
    "reviewsCount": 63,
    "types": [
      "Wood & Furniture (timber market)"
    ],
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=6.5413243,3.3851308&query_place_id=ChIJwbfWEwyNOxARuZVXa1OEJVE",
    "googleMapsPlaceUrl": "https://www.google.com/maps/search/?api=1&query=6.5413243,3.3851308&query_place_id=ChIJwbfWEwyNOxARuZVXa1OEJVE",
    "phoneNumber": "+234 811 733 7920",
    "isClaimed": false,
    "discoveryStatus": "imported_unclaimed",
    "registrationStatus": "unregistered",
    "identityVerificationStatus": "unverified",
    "resourceVerificationStatus": "unconfirmed_modelled",
    "transactionVerificationStatus": "none",
    "isMarketCluster": true,
    "clusterTraderCountEstimated": 250,
    "registeredMemberCount": 0,
    "provenanceTier": "discovered",
    "sourceRowNumber": 54,
    "rawNotes": "Market cluster, not a single business",
    "datasetWarnings": [
      "Market cluster consisting of hundreds of independent traders; not a single operating entity"
    ],
    "sourceBatchId": "batch-lagos-seed-2026-10-26",
    "hasActiveSupplyListings": false,
    "hasActiveDemandListings": false,
    "inferredPotentialRoles": [
      "supplier",
      "buyer"
    ],
    "inferredFeedstockOpportunities": [
      "Hardwood sawlogs (sustainable forestry concessions)",
      "Timber dimensional offcuts"
    ],
    "inferredByproductOpportunities": [
      "Kiln-dried hardwood sawdust",
      "Wood shavings for poultry bedding",
      "Bark mulch & bio-pellet biomass"
    ],
    "evidenceStatus": "unconfirmed_provider_discovery",
    "discoveredDate": "2026-10-26T00:00:00Z"
  },
  {
    "id": "ChIJkSzar36NOxARnvhVyAnxqPY",
    "placeId": "ChIJkSzar36NOxARnvhVyAnxqPY",
    "name": "Auto Spare Parts Motor",
    "category": "artisan_workshop",
    "categoryLabel": "Repair, Overhaul & Reuse Hub",
    "classification": "individual_business",
    "territory": "lagos_state",
    "address": "23/24 Block C, Ladipo St, Mushin, Lagos",
    "city": "Lagos State",
    "lat": 6.5420407,
    "lng": 3.3426775,
    "rating": 4.4,
    "userRatingsTotal": 11,
    "reviewsCount": 11,
    "types": [
      "Automotive & Mobility (wholesale/retail parts)"
    ],
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=6.5420407,3.3426775&query_place_id=ChIJkSzar36NOxARnvhVyAnxqPY",
    "googleMapsPlaceUrl": "https://www.google.com/maps/search/?api=1&query=6.5420407,3.3426775&query_place_id=ChIJkSzar36NOxARnvhVyAnxqPY",
    "phoneNumber": "+234 704 216 5377",
    "isClaimed": false,
    "discoveryStatus": "imported_unclaimed",
    "registrationStatus": "unregistered",
    "identityVerificationStatus": "unverified",
    "resourceVerificationStatus": "unconfirmed_modelled",
    "transactionVerificationStatus": "none",
    "isMarketCluster": false,
    "clusterTraderCountEstimated": null,
    "registeredMemberCount": null,
    "provenanceTier": "discovered",
    "sourceRowNumber": 55,
    "rawNotes": null,
    "datasetWarnings": [],
    "sourceBatchId": "batch-lagos-seed-2026-10-26",
    "hasActiveSupplyListings": false,
    "hasActiveDemandListings": false,
    "inferredPotentialRoles": [
      "supplier",
      "buyer"
    ],
    "inferredFeedstockOpportunities": [
      "Decommissioned vehicle assemblies",
      "Core exchange engines & transmissions"
    ],
    "inferredByproductOpportunities": [
      "Remanufactured mechanical components",
      "Foundry-grade alloy wheels & brake calipers",
      "Drainage waste oils for re-refining"
    ],
    "evidenceStatus": "unconfirmed_provider_discovery",
    "discoveredDate": "2026-10-26T00:00:00Z"
  },
  {
    "id": "ChIJn3wFmfnxOxARW-s6kR6s3DU",
    "placeId": "ChIJn3wFmfnxOxARW-s6kR6s3DU",
    "name": "Benextech",
    "category": "artisan_workshop",
    "categoryLabel": "Repair, Overhaul & Reuse Hub",
    "classification": "individual_business",
    "territory": "lagos_state",
    "address": "Addo Rd, Ajah, Lekki, Lagos",
    "city": "Lagos State",
    "lat": 6.48951,
    "lng": 3.5810664,
    "rating": 4.9,
    "userRatingsTotal": 110,
    "reviewsCount": 110,
    "types": [
      "Electronics & Appliance Repair (phones, laptops, Apple)"
    ],
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=6.48951,3.5810664&query_place_id=ChIJn3wFmfnxOxARW-s6kR6s3DU",
    "googleMapsPlaceUrl": "https://www.google.com/maps/search/?api=1&query=6.48951,3.5810664&query_place_id=ChIJn3wFmfnxOxARW-s6kR6s3DU",
    "phoneNumber": "+234 703 639 9365",
    "isClaimed": false,
    "discoveryStatus": "imported_unclaimed",
    "registrationStatus": "unregistered",
    "identityVerificationStatus": "unverified",
    "resourceVerificationStatus": "unconfirmed_modelled",
    "transactionVerificationStatus": "none",
    "isMarketCluster": false,
    "clusterTraderCountEstimated": null,
    "registeredMemberCount": null,
    "provenanceTier": "discovered",
    "sourceRowNumber": 56,
    "rawNotes": null,
    "datasetWarnings": [],
    "sourceBatchId": "batch-lagos-seed-2026-10-26",
    "hasActiveSupplyListings": false,
    "hasActiveDemandListings": false,
    "inferredPotentialRoles": [
      "supplier",
      "buyer"
    ],
    "inferredFeedstockOpportunities": [
      "Faulty electronic circuit boards",
      "End-of-life laptops & battery packs",
      "Spare display & logic modules"
    ],
    "inferredByproductOpportunities": [
      "Sorted Printed Circuit Board (PCB) e-waste",
      "Salvaged functioning electronic components",
      "Depleted lithium-ion cells for hydrometallurgy"
    ],
    "evidenceStatus": "unconfirmed_provider_discovery",
    "discoveredDate": "2026-10-26T00:00:00Z"
  },
  {
    "id": "ChIJEwEADCeSOxARtOqA0g0WgoA",
    "placeId": "ChIJEwEADCeSOxARtOqA0g0WgoA",
    "name": "Computer Village",
    "category": "artisan_workshop",
    "categoryLabel": "Repair, Overhaul & Reuse Hub",
    "classification": "market_cluster",
    "territory": "lagos_state",
    "address": "31 Obafemi Awolowo Way, Ikeja, Lagos",
    "city": "Lagos State",
    "lat": 6.595177,
    "lng": 3.340223,
    "rating": 4.1,
    "userRatingsTotal": 6699,
    "reviewsCount": 6699,
    "types": [
      "Electronics & Appliance Repair (phone/computer market)"
    ],
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=6.595177,3.340223&query_place_id=ChIJEwEADCeSOxARtOqA0g0WgoA",
    "googleMapsPlaceUrl": "https://www.google.com/maps/search/?api=1&query=6.595177,3.340223&query_place_id=ChIJEwEADCeSOxARtOqA0g0WgoA",
    "phoneNumber": "Not listed",
    "isClaimed": false,
    "discoveryStatus": "imported_unclaimed",
    "registrationStatus": "unregistered",
    "identityVerificationStatus": "unverified",
    "resourceVerificationStatus": "unconfirmed_modelled",
    "transactionVerificationStatus": "none",
    "isMarketCluster": true,
    "clusterTraderCountEstimated": 250,
    "registeredMemberCount": 0,
    "provenanceTier": "discovered",
    "sourceRowNumber": 57,
    "rawNotes": "Market cluster of hundreds of shops; no phone listed. Reviews advise going to shops directly, not with touts",
    "datasetWarnings": [
      "No public telephone number recorded in directory",
      "Market cluster consisting of hundreds of independent traders; not a single operating entity"
    ],
    "sourceBatchId": "batch-lagos-seed-2026-10-26",
    "hasActiveSupplyListings": false,
    "hasActiveDemandListings": false,
    "inferredPotentialRoles": [
      "supplier",
      "buyer"
    ],
    "inferredFeedstockOpportunities": [
      "Faulty electronic circuit boards",
      "End-of-life laptops & battery packs",
      "Spare display & logic modules"
    ],
    "inferredByproductOpportunities": [
      "Sorted Printed Circuit Board (PCB) e-waste",
      "Salvaged functioning electronic components",
      "Depleted lithium-ion cells for hydrometallurgy"
    ],
    "evidenceStatus": "unconfirmed_provider_discovery",
    "discoveredDate": "2026-10-26T00:00:00Z"
  },
  {
    "id": "ChIJUco19SKXOxARSBxpjFCZzCU",
    "placeId": "ChIJUco19SKXOxARSBxpjFCZzCU",
    "name": "Jankara Auto Parts Market",
    "category": "artisan_workshop",
    "categoryLabel": "Repair, Overhaul & Reuse Hub",
    "classification": "market_cluster",
    "territory": "lagos_state",
    "address": "Ifako-Ijaiye, Lagos",
    "city": "Lagos State",
    "lat": 6.6723806,
    "lng": 3.2902954,
    "rating": 3.8,
    "userRatingsTotal": 1772,
    "reviewsCount": 1772,
    "types": [
      "Automotive & Mobility (parts, scrapyard)"
    ],
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=6.6723806,3.2902954&query_place_id=ChIJUco19SKXOxARSBxpjFCZzCU",
    "googleMapsPlaceUrl": "https://www.google.com/maps/search/?api=1&query=6.6723806,3.2902954&query_place_id=ChIJUco19SKXOxARSBxpjFCZzCU",
    "phoneNumber": "+234 806 280 6804",
    "isClaimed": false,
    "discoveryStatus": "imported_unclaimed",
    "registrationStatus": "unregistered",
    "identityVerificationStatus": "unverified",
    "resourceVerificationStatus": "unconfirmed_modelled",
    "transactionVerificationStatus": "none",
    "isMarketCluster": true,
    "clusterTraderCountEstimated": 250,
    "registeredMemberCount": 0,
    "provenanceTier": "discovered",
    "sourceRowNumber": 58,
    "rawNotes": "Market cluster",
    "datasetWarnings": [
      "Market cluster consisting of hundreds of independent traders; not a single operating entity"
    ],
    "sourceBatchId": "batch-lagos-seed-2026-10-26",
    "hasActiveSupplyListings": false,
    "hasActiveDemandListings": false,
    "inferredPotentialRoles": [
      "supplier",
      "buyer"
    ],
    "inferredFeedstockOpportunities": [
      "Obsolete machinery & automotive chassis",
      "Offcut steel rebar & turnings",
      "Non-ferrous copper/aluminum cabling"
    ],
    "inferredByproductOpportunities": [
      "Hydraulically sheared HMS 1 & 2 foundry scrap",
      "Baled copper motor windings",
      "Cast aluminum foundry ingot stock"
    ],
    "evidenceStatus": "unconfirmed_provider_discovery",
    "discoveredDate": "2026-10-26T00:00:00Z"
  },
  {
    "id": "ChIJC14ITuSTOxARxXMhcAm21tU",
    "placeId": "ChIJC14ITuSTOxARxXMhcAm21tU",
    "name": "Ladipo Auto Market (Ogba)",
    "category": "artisan_workshop",
    "categoryLabel": "Repair, Overhaul & Reuse Hub",
    "classification": "market_cluster",
    "territory": "lagos_state",
    "address": "46 Kayode St, Ogba, Ikeja, Lagos",
    "city": "Lagos State",
    "lat": 6.6327397,
    "lng": 3.3391176,
    "rating": 4.1,
    "userRatingsTotal": 546,
    "reviewsCount": 546,
    "types": [
      "Automotive & Mobility (parts market)"
    ],
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=6.6327397,3.3391176&query_place_id=ChIJC14ITuSTOxARxXMhcAm21tU",
    "googleMapsPlaceUrl": "https://www.google.com/maps/search/?api=1&query=6.6327397,3.3391176&query_place_id=ChIJC14ITuSTOxARxXMhcAm21tU",
    "phoneNumber": "Not listed",
    "isClaimed": false,
    "discoveryStatus": "imported_unclaimed",
    "registrationStatus": "unregistered",
    "identityVerificationStatus": "unverified",
    "resourceVerificationStatus": "unconfirmed_modelled",
    "transactionVerificationStatus": "none",
    "isMarketCluster": true,
    "clusterTraderCountEstimated": 250,
    "registeredMemberCount": 0,
    "provenanceTier": "discovered",
    "sourceRowNumber": 59,
    "rawNotes": "Market cluster; no phone listed",
    "datasetWarnings": [
      "No public telephone number recorded in directory",
      "Market cluster consisting of hundreds of independent traders; not a single operating entity"
    ],
    "sourceBatchId": "batch-lagos-seed-2026-10-26",
    "hasActiveSupplyListings": false,
    "hasActiveDemandListings": false,
    "inferredPotentialRoles": [
      "supplier",
      "buyer"
    ],
    "inferredFeedstockOpportunities": [
      "Decommissioned vehicle assemblies",
      "Core exchange engines & transmissions"
    ],
    "inferredByproductOpportunities": [
      "Remanufactured mechanical components",
      "Foundry-grade alloy wheels & brake calipers",
      "Drainage waste oils for re-refining"
    ],
    "evidenceStatus": "unconfirmed_provider_discovery",
    "discoveredDate": "2026-10-26T00:00:00Z"
  },
  {
    "id": "ChIJo3S1LSGNOxARp2m6midzmVA",
    "placeId": "ChIJo3S1LSGNOxARp2m6midzmVA",
    "name": "Ladipo International Auto Spare Parts Market",
    "category": "artisan_workshop",
    "categoryLabel": "Repair, Overhaul & Reuse Hub",
    "classification": "market_cluster",
    "territory": "lagos_state",
    "address": "Ladipo Market, Mushin, Lagos",
    "city": "Lagos State",
    "lat": 6.5316458,
    "lng": 3.3521214,
    "rating": 4.1,
    "userRatingsTotal": 308,
    "reviewsCount": 308,
    "types": [
      "Automotive & Mobility (parts market, dismantlers)"
    ],
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=6.5316458,3.3521214&query_place_id=ChIJo3S1LSGNOxARp2m6midzmVA",
    "googleMapsPlaceUrl": "https://www.google.com/maps/search/?api=1&query=6.5316458,3.3521214&query_place_id=ChIJo3S1LSGNOxARp2m6midzmVA",
    "phoneNumber": "+234 809 204 1679",
    "isClaimed": false,
    "discoveryStatus": "imported_unclaimed",
    "registrationStatus": "unregistered",
    "identityVerificationStatus": "unverified",
    "resourceVerificationStatus": "unconfirmed_modelled",
    "transactionVerificationStatus": "none",
    "isMarketCluster": true,
    "clusterTraderCountEstimated": 250,
    "registeredMemberCount": 0,
    "provenanceTier": "discovered",
    "sourceRowNumber": 60,
    "rawNotes": "Market cluster; reviews warn about counterfeit/recycled parts",
    "datasetWarnings": [
      "Market cluster; reviews warn about counterfeit/recycled parts",
      "Market cluster consisting of hundreds of independent traders; not a single operating entity"
    ],
    "sourceBatchId": "batch-lagos-seed-2026-10-26",
    "hasActiveSupplyListings": false,
    "hasActiveDemandListings": false,
    "inferredPotentialRoles": [
      "supplier",
      "buyer"
    ],
    "inferredFeedstockOpportunities": [
      "Decommissioned vehicle assemblies",
      "Core exchange engines & transmissions"
    ],
    "inferredByproductOpportunities": [
      "Remanufactured mechanical components",
      "Foundry-grade alloy wheels & brake calipers",
      "Drainage waste oils for re-refining"
    ],
    "evidenceStatus": "unconfirmed_provider_discovery",
    "discoveredDate": "2026-10-26T00:00:00Z"
  },
  {
    "id": "ChIJVVVVVWiOOxARtKWYP3CI6FM",
    "placeId": "ChIJVVVVVWiOOxARtKWYP3CI6FM",
    "name": "Ladipo Spare Parts Market",
    "category": "artisan_workshop",
    "categoryLabel": "Repair, Overhaul & Reuse Hub",
    "classification": "market_cluster",
    "territory": "lagos_state",
    "address": "Ladipo St, Oshodi-Isolo, Lagos",
    "city": "Lagos State",
    "lat": 6.5400083,
    "lng": 3.3443357,
    "rating": 4.1,
    "userRatingsTotal": 2990,
    "reviewsCount": 2990,
    "types": [
      "Automotive & Mobility (parts market)"
    ],
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=6.5400083,3.3443357&query_place_id=ChIJVVVVVWiOOxARtKWYP3CI6FM",
    "googleMapsPlaceUrl": "https://www.google.com/maps/search/?api=1&query=6.5400083,3.3443357&query_place_id=ChIJVVVVVWiOOxARtKWYP3CI6FM",
    "phoneNumber": "+234 916 145 0010",
    "isClaimed": false,
    "discoveryStatus": "imported_unclaimed",
    "registrationStatus": "unregistered",
    "identityVerificationStatus": "unverified",
    "resourceVerificationStatus": "unconfirmed_modelled",
    "transactionVerificationStatus": "none",
    "isMarketCluster": true,
    "clusterTraderCountEstimated": 250,
    "registeredMemberCount": 0,
    "provenanceTier": "discovered",
    "sourceRowNumber": 61,
    "rawNotes": "Market cluster",
    "datasetWarnings": [
      "Market cluster consisting of hundreds of independent traders; not a single operating entity"
    ],
    "sourceBatchId": "batch-lagos-seed-2026-10-26",
    "hasActiveSupplyListings": false,
    "hasActiveDemandListings": false,
    "inferredPotentialRoles": [
      "supplier",
      "buyer"
    ],
    "inferredFeedstockOpportunities": [
      "Decommissioned vehicle assemblies",
      "Core exchange engines & transmissions"
    ],
    "inferredByproductOpportunities": [
      "Remanufactured mechanical components",
      "Foundry-grade alloy wheels & brake calipers",
      "Drainage waste oils for re-refining"
    ],
    "evidenceStatus": "unconfirmed_provider_discovery",
    "discoveredDate": "2026-10-26T00:00:00Z"
  },
  {
    "id": "ChIJdVqUFgCbOxARZG_koHrZ1kg",
    "placeId": "ChIJdVqUFgCbOxARZG_koHrZ1kg",
    "name": "Eko Inverter and Solar Energy",
    "category": "packaging_materials",
    "categoryLabel": "Construction & Circular Building Materials",
    "classification": "individual_business",
    "territory": "lagos_state",
    "address": "Alaso Bus Stop, Alagbado, Lagos",
    "city": "Lagos State",
    "lat": 6.655038,
    "lng": 3.2467227,
    "rating": 5.0,
    "userRatingsTotal": 26,
    "reviewsCount": 26,
    "types": [
      "Electrical & Solar Installation"
    ],
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=6.655038,3.2467227&query_place_id=ChIJdVqUFgCbOxARZG_koHrZ1kg",
    "googleMapsPlaceUrl": "https://www.google.com/maps/search/?api=1&query=6.655038,3.2467227&query_place_id=ChIJdVqUFgCbOxARZG_koHrZ1kg",
    "phoneNumber": "+234 703 735 0449",
    "isClaimed": false,
    "discoveryStatus": "imported_unclaimed",
    "registrationStatus": "unregistered",
    "identityVerificationStatus": "unverified",
    "resourceVerificationStatus": "unconfirmed_modelled",
    "transactionVerificationStatus": "none",
    "isMarketCluster": false,
    "clusterTraderCountEstimated": null,
    "registeredMemberCount": null,
    "provenanceTier": "discovered",
    "sourceRowNumber": 62,
    "rawNotes": null,
    "datasetWarnings": [],
    "sourceBatchId": "batch-lagos-seed-2026-10-26",
    "hasActiveSupplyListings": false,
    "hasActiveDemandListings": false,
    "inferredPotentialRoles": [
      "buyer",
      "supplier"
    ],
    "inferredFeedstockOpportunities": [
      "Commercial secondary raw materials"
    ],
    "inferredByproductOpportunities": [
      "Sorted post-industrial recyclable streams"
    ],
    "evidenceStatus": "unconfirmed_provider_discovery",
    "discoveredDate": "2026-10-26T00:00:00Z"
  },
  {
    "id": "ChIJ7X4V37qTOxARQa3LC_tpJjE",
    "placeId": "ChIJ7X4V37qTOxARQa3LC_tpJjE",
    "name": "Integrated Geodrills and Water Engineering Ltd",
    "category": "packaging_materials",
    "categoryLabel": "Construction & Circular Building Materials",
    "classification": "individual_business",
    "territory": "lagos_state",
    "address": "50B Lagos-Ibadan Expy, Ikeja, Lagos",
    "city": "Lagos State",
    "lat": 6.6152572,
    "lng": 3.3665257,
    "rating": 5.0,
    "userRatingsTotal": 1,
    "reviewsCount": 1,
    "types": [
      "Plumbing & Water Systems (borehole contractor)"
    ],
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=6.6152572,3.3665257&query_place_id=ChIJ7X4V37qTOxARQa3LC_tpJjE",
    "googleMapsPlaceUrl": "https://www.google.com/maps/search/?api=1&query=6.6152572,3.3665257&query_place_id=ChIJ7X4V37qTOxARQa3LC_tpJjE",
    "phoneNumber": "+234 905 931 4018",
    "isClaimed": false,
    "discoveryStatus": "imported_unclaimed",
    "registrationStatus": "unregistered",
    "identityVerificationStatus": "unverified",
    "resourceVerificationStatus": "unconfirmed_modelled",
    "transactionVerificationStatus": "none",
    "isMarketCluster": false,
    "clusterTraderCountEstimated": null,
    "registeredMemberCount": null,
    "provenanceTier": "discovered",
    "sourceRowNumber": 63,
    "rawNotes": null,
    "datasetWarnings": [],
    "sourceBatchId": "batch-lagos-seed-2026-10-26",
    "hasActiveSupplyListings": false,
    "hasActiveDemandListings": false,
    "inferredPotentialRoles": [
      "buyer",
      "supplier"
    ],
    "inferredFeedstockOpportunities": [
      "Commercial secondary raw materials"
    ],
    "inferredByproductOpportunities": [
      "Sorted post-industrial recyclable streams"
    ],
    "evidenceStatus": "unconfirmed_provider_discovery",
    "discoveredDate": "2026-10-26T00:00:00Z"
  },
  {
    "id": "ChIJ6WtLd-aTOxARS0HL2a6897Q",
    "placeId": "ChIJ6WtLd-aTOxARS0HL2a6897Q",
    "name": "Inugenix Solar Nig. Ltd",
    "category": "packaging_materials",
    "categoryLabel": "Construction & Circular Building Materials",
    "classification": "individual_business",
    "territory": "lagos_state",
    "address": "10 Millennium Estate, Festac, Lagos",
    "city": "Lagos State",
    "lat": 6.468388,
    "lng": 3.3164291,
    "rating": 5.0,
    "userRatingsTotal": 53,
    "reviewsCount": 53,
    "types": [
      "Electrical & Solar Installation"
    ],
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=6.468388,3.3164291&query_place_id=ChIJ6WtLd-aTOxARS0HL2a6897Q",
    "googleMapsPlaceUrl": "https://www.google.com/maps/search/?api=1&query=6.468388,3.3164291&query_place_id=ChIJ6WtLd-aTOxARS0HL2a6897Q",
    "phoneNumber": "+234 706 466 0555",
    "isClaimed": false,
    "discoveryStatus": "imported_unclaimed",
    "registrationStatus": "unregistered",
    "identityVerificationStatus": "unverified",
    "resourceVerificationStatus": "unconfirmed_modelled",
    "transactionVerificationStatus": "none",
    "isMarketCluster": false,
    "clusterTraderCountEstimated": null,
    "registeredMemberCount": null,
    "provenanceTier": "discovered",
    "sourceRowNumber": 64,
    "rawNotes": null,
    "datasetWarnings": [],
    "sourceBatchId": "batch-lagos-seed-2026-10-26",
    "hasActiveSupplyListings": false,
    "hasActiveDemandListings": false,
    "inferredPotentialRoles": [
      "buyer",
      "supplier"
    ],
    "inferredFeedstockOpportunities": [
      "Commercial secondary raw materials"
    ],
    "inferredByproductOpportunities": [
      "Sorted post-industrial recyclable streams"
    ],
    "evidenceStatus": "unconfirmed_provider_discovery",
    "discoveredDate": "2026-10-26T00:00:00Z"
  },
  {
    "id": "ChIJSfF5TBOFOxARBNliOHWFHT0",
    "placeId": "ChIJSfF5TBOFOxARBNliOHWFHT0",
    "name": "L&K Bore-hole and Water Treatment Services",
    "category": "packaging_materials",
    "categoryLabel": "Construction & Circular Building Materials",
    "classification": "individual_business",
    "territory": "lagos_state",
    "address": "Badore Rd, Ajah, Lagos",
    "city": "Lagos State",
    "lat": 6.5037929,
    "lng": 3.601444,
    "rating": 5.0,
    "userRatingsTotal": 3,
    "reviewsCount": 3,
    "types": [
      "Plumbing & Water Systems (borehole)"
    ],
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=6.5037929,3.601444&query_place_id=ChIJSfF5TBOFOxARBNliOHWFHT0",
    "googleMapsPlaceUrl": "https://www.google.com/maps/search/?api=1&query=6.5037929,3.601444&query_place_id=ChIJSfF5TBOFOxARBNliOHWFHT0",
    "phoneNumber": "+234 706 063 9481",
    "isClaimed": false,
    "discoveryStatus": "imported_unclaimed",
    "registrationStatus": "unregistered",
    "identityVerificationStatus": "unverified",
    "resourceVerificationStatus": "unconfirmed_modelled",
    "transactionVerificationStatus": "none",
    "isMarketCluster": false,
    "clusterTraderCountEstimated": null,
    "registeredMemberCount": null,
    "provenanceTier": "discovered",
    "sourceRowNumber": 65,
    "rawNotes": null,
    "datasetWarnings": [],
    "sourceBatchId": "batch-lagos-seed-2026-10-26",
    "hasActiveSupplyListings": false,
    "hasActiveDemandListings": false,
    "inferredPotentialRoles": [
      "buyer",
      "supplier"
    ],
    "inferredFeedstockOpportunities": [
      "Commercial secondary raw materials"
    ],
    "inferredByproductOpportunities": [
      "Sorted post-industrial recyclable streams"
    ],
    "evidenceStatus": "unconfirmed_provider_discovery",
    "discoveredDate": "2026-10-26T00:00:00Z"
  },
  {
    "id": "ChIJQ5SZcryPOxARM3txoWXcYaQ",
    "placeId": "ChIJQ5SZcryPOxARM3txoWXcYaQ",
    "name": "Mido Technology",
    "category": "packaging_materials",
    "categoryLabel": "Construction & Circular Building Materials",
    "classification": "individual_business",
    "territory": "lagos_state",
    "address": "24 Arowojobe St, Mafoluku, Oshodi, Lagos",
    "city": "Lagos State",
    "lat": 6.5627947,
    "lng": 3.3421446,
    "rating": 5.0,
    "userRatingsTotal": 18,
    "reviewsCount": 18,
    "types": [
      "Electrical & Solar Installation (solar, CCTV)"
    ],
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=6.5627947,3.3421446&query_place_id=ChIJQ5SZcryPOxARM3txoWXcYaQ",
    "googleMapsPlaceUrl": "https://www.google.com/maps/search/?api=1&query=6.5627947,3.3421446&query_place_id=ChIJQ5SZcryPOxARM3txoWXcYaQ",
    "phoneNumber": "+234 706 125 9259",
    "isClaimed": false,
    "discoveryStatus": "imported_unclaimed",
    "registrationStatus": "unregistered",
    "identityVerificationStatus": "unverified",
    "resourceVerificationStatus": "unconfirmed_modelled",
    "transactionVerificationStatus": "none",
    "isMarketCluster": false,
    "clusterTraderCountEstimated": null,
    "registeredMemberCount": null,
    "provenanceTier": "discovered",
    "sourceRowNumber": 66,
    "rawNotes": null,
    "datasetWarnings": [],
    "sourceBatchId": "batch-lagos-seed-2026-10-26",
    "hasActiveSupplyListings": false,
    "hasActiveDemandListings": false,
    "inferredPotentialRoles": [
      "buyer",
      "supplier"
    ],
    "inferredFeedstockOpportunities": [
      "Commercial secondary raw materials"
    ],
    "inferredByproductOpportunities": [
      "Sorted post-industrial recyclable streams"
    ],
    "evidenceStatus": "unconfirmed_provider_discovery",
    "discoveredDate": "2026-10-26T00:00:00Z"
  },
  {
    "id": "ChIJe7KmrlmPOxARrGdZeioJLhU",
    "placeId": "ChIJe7KmrlmPOxARrGdZeioJLhU",
    "name": "Osimiri General Plumbing and Water Treatment",
    "category": "packaging_materials",
    "categoryLabel": "Construction & Circular Building Materials",
    "classification": "individual_business",
    "territory": "lagos_state",
    "address": "Ago Palace Way, Ilasamaja, Lagos",
    "city": "Lagos State",
    "lat": 6.4924722,
    "lng": 3.2980145,
    "rating": 4.8,
    "userRatingsTotal": 54,
    "reviewsCount": 54,
    "types": [
      "Plumbing & Water Systems (pipes, tanks, pumps)"
    ],
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=6.4924722,3.2980145&query_place_id=ChIJe7KmrlmPOxARrGdZeioJLhU",
    "googleMapsPlaceUrl": "https://www.google.com/maps/search/?api=1&query=6.4924722,3.2980145&query_place_id=ChIJe7KmrlmPOxARrGdZeioJLhU",
    "phoneNumber": "+234 802 340 7373",
    "isClaimed": false,
    "discoveryStatus": "imported_unclaimed",
    "registrationStatus": "unregistered",
    "identityVerificationStatus": "unverified",
    "resourceVerificationStatus": "unconfirmed_modelled",
    "transactionVerificationStatus": "none",
    "isMarketCluster": false,
    "clusterTraderCountEstimated": null,
    "registeredMemberCount": null,
    "provenanceTier": "discovered",
    "sourceRowNumber": 67,
    "rawNotes": null,
    "datasetWarnings": [],
    "sourceBatchId": "batch-lagos-seed-2026-10-26",
    "hasActiveSupplyListings": false,
    "hasActiveDemandListings": false,
    "inferredPotentialRoles": [
      "buyer",
      "supplier"
    ],
    "inferredFeedstockOpportunities": [
      "Commercial secondary raw materials"
    ],
    "inferredByproductOpportunities": [
      "Sorted post-industrial recyclable streams"
    ],
    "evidenceStatus": "unconfirmed_provider_discovery",
    "discoveredDate": "2026-10-26T00:00:00Z"
  },
  {
    "id": "ChIJqfN9eaGJOxAR-zBzzzzvevM",
    "placeId": "ChIJqfN9eaGJOxAR-zBzzzzvevM",
    "name": "Presb Plumbing Enterprise and Water Treatment",
    "category": "packaging_materials",
    "categoryLabel": "Construction & Circular Building Materials",
    "classification": "individual_business",
    "territory": "lagos_state",
    "address": "Coker St, Mushin, Lagos",
    "city": "Lagos State",
    "lat": 6.5284202,
    "lng": 3.3577049,
    "rating": 5.0,
    "userRatingsTotal": 10,
    "reviewsCount": 10,
    "types": [
      "Plumbing & Water Systems"
    ],
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=6.5284202,3.3577049&query_place_id=ChIJqfN9eaGJOxAR-zBzzzzvevM",
    "googleMapsPlaceUrl": "https://www.google.com/maps/search/?api=1&query=6.5284202,3.3577049&query_place_id=ChIJqfN9eaGJOxAR-zBzzzzvevM",
    "phoneNumber": "+234 814 817 7337",
    "isClaimed": false,
    "discoveryStatus": "imported_unclaimed",
    "registrationStatus": "unregistered",
    "identityVerificationStatus": "unverified",
    "resourceVerificationStatus": "unconfirmed_modelled",
    "transactionVerificationStatus": "none",
    "isMarketCluster": false,
    "clusterTraderCountEstimated": null,
    "registeredMemberCount": null,
    "provenanceTier": "discovered",
    "sourceRowNumber": 68,
    "rawNotes": null,
    "datasetWarnings": [],
    "sourceBatchId": "batch-lagos-seed-2026-10-26",
    "hasActiveSupplyListings": false,
    "hasActiveDemandListings": false,
    "inferredPotentialRoles": [
      "buyer",
      "supplier"
    ],
    "inferredFeedstockOpportunities": [
      "Commercial secondary raw materials"
    ],
    "inferredByproductOpportunities": [
      "Sorted post-industrial recyclable streams"
    ],
    "evidenceStatus": "unconfirmed_provider_discovery",
    "discoveredDate": "2026-10-26T00:00:00Z"
  },
  {
    "id": "ChIJjwlbCUiNOxARCaZq631FnWY",
    "placeId": "ChIJjwlbCUiNOxARCaZq631FnWY",
    "name": "Selenium Solar",
    "category": "packaging_materials",
    "categoryLabel": "Construction & Circular Building Materials",
    "classification": "individual_business",
    "territory": "lagos_state",
    "address": "2 Toluwalase St, Oworonshoki, Lagos",
    "city": "Lagos State",
    "lat": 6.5394078,
    "lng": 3.3969144,
    "rating": 4.8,
    "userRatingsTotal": 30,
    "reviewsCount": 30,
    "types": [
      "Electrical & Solar Installation"
    ],
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=6.5394078,3.3969144&query_place_id=ChIJjwlbCUiNOxARCaZq631FnWY",
    "googleMapsPlaceUrl": "https://www.google.com/maps/search/?api=1&query=6.5394078,3.3969144&query_place_id=ChIJjwlbCUiNOxARCaZq631FnWY",
    "phoneNumber": "+234 818 128 7661",
    "isClaimed": false,
    "discoveryStatus": "imported_unclaimed",
    "registrationStatus": "unregistered",
    "identityVerificationStatus": "unverified",
    "resourceVerificationStatus": "unconfirmed_modelled",
    "transactionVerificationStatus": "none",
    "isMarketCluster": false,
    "clusterTraderCountEstimated": null,
    "registeredMemberCount": null,
    "provenanceTier": "discovered",
    "sourceRowNumber": 69,
    "rawNotes": null,
    "datasetWarnings": [],
    "sourceBatchId": "batch-lagos-seed-2026-10-26",
    "hasActiveSupplyListings": false,
    "hasActiveDemandListings": false,
    "inferredPotentialRoles": [
      "buyer",
      "supplier"
    ],
    "inferredFeedstockOpportunities": [
      "Commercial secondary raw materials"
    ],
    "inferredByproductOpportunities": [
      "Sorted post-industrial recyclable streams"
    ],
    "evidenceStatus": "unconfirmed_provider_discovery",
    "discoveredDate": "2026-10-26T00:00:00Z"
  },
  {
    "id": "ChIJ4fKeT6H1OxAREnTGKoebWJg",
    "placeId": "ChIJ4fKeT6H1OxAREnTGKoebWJg",
    "name": "Selenium Solar (Lekki)",
    "category": "packaging_materials",
    "categoryLabel": "Construction & Circular Building Materials",
    "classification": "individual_business",
    "territory": "lagos_state",
    "address": "Oniru Rd, Ikoyi/Lekki, Lagos",
    "city": "Lagos State",
    "lat": 6.4468084,
    "lng": 3.4341349,
    "rating": 5.0,
    "userRatingsTotal": 8,
    "reviewsCount": 8,
    "types": [
      "Electrical & Solar Installation"
    ],
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=6.4468084,3.4341349&query_place_id=ChIJ4fKeT6H1OxAREnTGKoebWJg",
    "googleMapsPlaceUrl": "https://www.google.com/maps/search/?api=1&query=6.4468084,3.4341349&query_place_id=ChIJ4fKeT6H1OxAREnTGKoebWJg",
    "phoneNumber": "+234 818 128 7661",
    "isClaimed": false,
    "discoveryStatus": "imported_unclaimed",
    "registrationStatus": "unregistered",
    "identityVerificationStatus": "unverified",
    "resourceVerificationStatus": "unconfirmed_modelled",
    "transactionVerificationStatus": "none",
    "isMarketCluster": false,
    "clusterTraderCountEstimated": null,
    "registeredMemberCount": null,
    "provenanceTier": "discovered",
    "sourceRowNumber": 70,
    "rawNotes": "Second location of Selenium Solar; same phone",
    "datasetWarnings": [],
    "sourceBatchId": "batch-lagos-seed-2026-10-26",
    "hasActiveSupplyListings": false,
    "hasActiveDemandListings": false,
    "inferredPotentialRoles": [
      "buyer",
      "supplier"
    ],
    "inferredFeedstockOpportunities": [
      "Commercial secondary raw materials"
    ],
    "inferredByproductOpportunities": [
      "Sorted post-industrial recyclable streams"
    ],
    "evidenceStatus": "unconfirmed_provider_discovery",
    "discoveredDate": "2026-10-26T00:00:00Z"
  },
  {
    "id": "ChIJZ-V_FlyTOxARJHeNqA2-vPw",
    "placeId": "ChIJZ-V_FlyTOxARJHeNqA2-vPw",
    "name": "Abiodun Global Resources Ltd",
    "category": "other_enterprise",
    "categoryLabel": "Utilities & Environmental Services",
    "classification": "recycling_centre",
    "territory": "lagos_state",
    "address": "16 Alh. Muili St, Onigbongbo, Oregun, Ikeja, Lagos",
    "city": "Lagos State",
    "lat": 6.5991384,
    "lng": 3.3638084,
    "rating": 5.0,
    "userRatingsTotal": 8,
    "reviewsCount": 8,
    "types": [
      "Waste Collection / Environmental Services (unconfirmed)"
    ],
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=6.5991384,3.3638084&query_place_id=ChIJZ-V_FlyTOxARJHeNqA2-vPw",
    "googleMapsPlaceUrl": "https://www.google.com/maps/search/?api=1&query=6.5991384,3.3638084&query_place_id=ChIJZ-V_FlyTOxARJHeNqA2-vPw",
    "phoneNumber": "+234 811 070 0371",
    "isClaimed": false,
    "discoveryStatus": "imported_unclaimed",
    "registrationStatus": "unregistered",
    "identityVerificationStatus": "unverified",
    "resourceVerificationStatus": "unconfirmed_modelled",
    "transactionVerificationStatus": "none",
    "isMarketCluster": false,
    "clusterTraderCountEstimated": null,
    "registeredMemberCount": null,
    "provenanceTier": "discovered",
    "sourceRowNumber": 71,
    "rawNotes": "Appeared in plastic-recycling and waste searches; exact activity not stated on the listing. Verify",
    "datasetWarnings": [],
    "sourceBatchId": "batch-lagos-seed-2026-10-26",
    "hasActiveSupplyListings": false,
    "hasActiveDemandListings": false,
    "inferredPotentialRoles": [
      "buyer",
      "supplier"
    ],
    "inferredFeedstockOpportunities": [
      "Commercial secondary raw materials"
    ],
    "inferredByproductOpportunities": [
      "Sorted post-industrial recyclable streams"
    ],
    "evidenceStatus": "unconfirmed_provider_discovery",
    "discoveredDate": "2026-10-26T00:00:00Z"
  },
  {
    "id": "ChIJ90U9rUeMOxARv29XlA7Rnlc",
    "placeId": "ChIJ90U9rUeMOxARv29XlA7Rnlc",
    "name": "Agoa Waste Management Company Limited",
    "category": "other_enterprise",
    "categoryLabel": "Utilities & Environmental Services",
    "classification": "individual_business",
    "territory": "lagos_state",
    "address": "124A Ayilara Bus Stop, Ojuelegba Rd, Idi Oro, Lagos",
    "city": "Lagos State",
    "lat": 6.5106454,
    "lng": 3.3610968,
    "rating": 5.0,
    "userRatingsTotal": 10,
    "reviewsCount": 10,
    "types": [
      "Waste Collection & Logistics"
    ],
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=6.5106454,3.3610968&query_place_id=ChIJ90U9rUeMOxARv29XlA7Rnlc",
    "googleMapsPlaceUrl": "https://www.google.com/maps/search/?api=1&query=6.5106454,3.3610968&query_place_id=ChIJ90U9rUeMOxARv29XlA7Rnlc",
    "phoneNumber": "+234 703 042 6198",
    "isClaimed": false,
    "discoveryStatus": "imported_unclaimed",
    "registrationStatus": "unregistered",
    "identityVerificationStatus": "unverified",
    "resourceVerificationStatus": "unconfirmed_modelled",
    "transactionVerificationStatus": "none",
    "isMarketCluster": false,
    "clusterTraderCountEstimated": null,
    "registeredMemberCount": null,
    "provenanceTier": "discovered",
    "sourceRowNumber": 72,
    "rawNotes": null,
    "datasetWarnings": [],
    "sourceBatchId": "batch-lagos-seed-2026-10-26",
    "hasActiveSupplyListings": false,
    "hasActiveDemandListings": false,
    "inferredPotentialRoles": [
      "buyer",
      "supplier"
    ],
    "inferredFeedstockOpportunities": [
      "Commercial secondary raw materials"
    ],
    "inferredByproductOpportunities": [
      "Sorted post-industrial recyclable streams"
    ],
    "evidenceStatus": "unconfirmed_provider_discovery",
    "discoveredDate": "2026-10-26T00:00:00Z"
  },
  {
    "id": "ChIJWX5Hf3qSOxARLImCVeXZlmM",
    "placeId": "ChIJWX5Hf3qSOxARLImCVeXZlmM",
    "name": "Globetech Remedial Nig Ltd",
    "category": "other_enterprise",
    "categoryLabel": "Utilities & Environmental Services",
    "classification": "individual_business",
    "territory": "lagos_state",
    "address": "13B Ikorodu Rd, Maryland, Lagos",
    "city": "Lagos State",
    "lat": 6.5757182,
    "lng": 3.3690396,
    "rating": 4.5,
    "userRatingsTotal": 19,
    "reviewsCount": 19,
    "types": [
      "Environmental Services / Waste Collection"
    ],
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=6.5757182,3.3690396&query_place_id=ChIJWX5Hf3qSOxARLImCVeXZlmM",
    "googleMapsPlaceUrl": "https://www.google.com/maps/search/?api=1&query=6.5757182,3.3690396&query_place_id=ChIJWX5Hf3qSOxARLImCVeXZlmM",
    "phoneNumber": "+234 909 484 6633",
    "isClaimed": false,
    "discoveryStatus": "imported_unclaimed",
    "registrationStatus": "unregistered",
    "identityVerificationStatus": "unverified",
    "resourceVerificationStatus": "unconfirmed_modelled",
    "transactionVerificationStatus": "none",
    "isMarketCluster": false,
    "clusterTraderCountEstimated": null,
    "registeredMemberCount": null,
    "provenanceTier": "discovered",
    "sourceRowNumber": 73,
    "rawNotes": null,
    "datasetWarnings": [],
    "sourceBatchId": "batch-lagos-seed-2026-10-26",
    "hasActiveSupplyListings": false,
    "hasActiveDemandListings": false,
    "inferredPotentialRoles": [
      "buyer",
      "supplier"
    ],
    "inferredFeedstockOpportunities": [
      "Commercial secondary raw materials"
    ],
    "inferredByproductOpportunities": [
      "Sorted post-industrial recyclable streams"
    ],
    "evidenceStatus": "unconfirmed_provider_discovery",
    "discoveredDate": "2026-10-26T00:00:00Z"
  },
  {
    "id": "ChIJN-dArteTOxAR_5M4RfJYdy8",
    "placeId": "ChIJN-dArteTOxAR_5M4RfJYdy8",
    "name": "Ileon Industries Chemical (water and pool services)",
    "category": "other_enterprise",
    "categoryLabel": "Utilities & Environmental Services",
    "classification": "individual_business",
    "territory": "lagos_state",
    "address": "398 Ikorodu Rd, Ojota, Lagos",
    "city": "Lagos State",
    "lat": 6.5867213,
    "lng": 3.3788316,
    "rating": 5.0,
    "userRatingsTotal": 10,
    "reviewsCount": 10,
    "types": [
      "Water Services (treatment chemicals, pool services)"
    ],
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=6.5867213,3.3788316&query_place_id=ChIJN-dArteTOxAR_5M4RfJYdy8",
    "googleMapsPlaceUrl": "https://www.google.com/maps/search/?api=1&query=6.5867213,3.3788316&query_place_id=ChIJN-dArteTOxAR_5M4RfJYdy8",
    "phoneNumber": "+234 818 372 9047",
    "isClaimed": false,
    "discoveryStatus": "imported_unclaimed",
    "registrationStatus": "unregistered",
    "identityVerificationStatus": "unverified",
    "resourceVerificationStatus": "unconfirmed_modelled",
    "transactionVerificationStatus": "none",
    "isMarketCluster": false,
    "clusterTraderCountEstimated": null,
    "registeredMemberCount": null,
    "provenanceTier": "discovered",
    "sourceRowNumber": 74,
    "rawNotes": null,
    "datasetWarnings": [],
    "sourceBatchId": "batch-lagos-seed-2026-10-26",
    "hasActiveSupplyListings": false,
    "hasActiveDemandListings": false,
    "inferredPotentialRoles": [
      "supplier",
      "buyer"
    ],
    "inferredFeedstockOpportunities": [
      "Bulk industrial solvents & surfactants",
      "Secondary chemical by-products"
    ],
    "inferredByproductOpportunities": [
      "Standardized blending fractions",
      "Neutralized caustic salts"
    ],
    "evidenceStatus": "unconfirmed_provider_discovery",
    "discoveredDate": "2026-10-26T00:00:00Z"
  },
  {
    "id": "ChIJyflGNSOLOxARRXbSyxL0tdY",
    "placeId": "ChIJyflGNSOLOxARRXbSyxL0tdY",
    "name": "Street Waste Company Limited",
    "category": "other_enterprise",
    "categoryLabel": "Utilities & Environmental Services",
    "classification": "individual_business",
    "territory": "lagos_state",
    "address": "159 Igbosere Rd, Lagos Island",
    "city": "Lagos State",
    "lat": 6.4497153,
    "lng": 3.4031163,
    "rating": 4.4,
    "userRatingsTotal": 12,
    "reviewsCount": 12,
    "types": [
      "Waste Collection & Logistics (plastic/recyclables pickup)"
    ],
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=6.4497153,3.4031163&query_place_id=ChIJyflGNSOLOxARRXbSyxL0tdY",
    "googleMapsPlaceUrl": "https://www.google.com/maps/search/?api=1&query=6.4497153,3.4031163&query_place_id=ChIJyflGNSOLOxARRXbSyxL0tdY",
    "phoneNumber": "+234 903 110 8000",
    "isClaimed": false,
    "discoveryStatus": "imported_unclaimed",
    "registrationStatus": "unregistered",
    "identityVerificationStatus": "unverified",
    "resourceVerificationStatus": "unconfirmed_modelled",
    "transactionVerificationStatus": "none",
    "isMarketCluster": false,
    "clusterTraderCountEstimated": null,
    "registeredMemberCount": null,
    "provenanceTier": "discovered",
    "sourceRowNumber": 75,
    "rawNotes": "One review says an email enquiry went unanswered",
    "datasetWarnings": [],
    "sourceBatchId": "batch-lagos-seed-2026-10-26",
    "hasActiveSupplyListings": false,
    "hasActiveDemandListings": false,
    "inferredPotentialRoles": [
      "supplier",
      "buyer"
    ],
    "inferredFeedstockOpportunities": [
      "Post-consumer PET beverage bottles",
      "Industrial HDPE packaging drums",
      "Rigid polypropylene scraps"
    ],
    "inferredByproductOpportunities": [
      "Washed hot-flake rPET",
      "Extruded HDPE regrind pellets",
      "Baled residual polymer fines"
    ],
    "evidenceStatus": "unconfirmed_provider_discovery",
    "discoveredDate": "2026-10-26T00:00:00Z"
  },
  {
    "id": "ChIJaxq_4l_2OxARvRJewiGLgrA",
    "placeId": "ChIJaxq_4l_2OxARvRJewiGLgrA",
    "name": "Waste-Point Limited",
    "category": "other_enterprise",
    "categoryLabel": "Utilities & Environmental Services",
    "classification": "individual_business",
    "territory": "lagos_state",
    "address": "Garnet Plaza, Km 16, Igbo-Efon, Lekki, Lagos",
    "city": "Lagos State",
    "lat": 6.4384885,
    "lng": 3.5218623,
    "rating": 5.0,
    "userRatingsTotal": 1,
    "reviewsCount": 1,
    "types": [
      "Waste Collection & Logistics"
    ],
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=6.4384885,3.5218623&query_place_id=ChIJaxq_4l_2OxARvRJewiGLgrA",
    "googleMapsPlaceUrl": "https://www.google.com/maps/search/?api=1&query=6.4384885,3.5218623&query_place_id=ChIJaxq_4l_2OxARvRJewiGLgrA",
    "phoneNumber": "+234 909 215 4733",
    "isClaimed": false,
    "discoveryStatus": "imported_unclaimed",
    "registrationStatus": "unregistered",
    "identityVerificationStatus": "unverified",
    "resourceVerificationStatus": "unconfirmed_modelled",
    "transactionVerificationStatus": "none",
    "isMarketCluster": false,
    "clusterTraderCountEstimated": null,
    "registeredMemberCount": null,
    "provenanceTier": "discovered",
    "sourceRowNumber": 76,
    "rawNotes": null,
    "datasetWarnings": [],
    "sourceBatchId": "batch-lagos-seed-2026-10-26",
    "hasActiveSupplyListings": false,
    "hasActiveDemandListings": false,
    "inferredPotentialRoles": [
      "buyer",
      "supplier"
    ],
    "inferredFeedstockOpportunities": [
      "Commercial secondary raw materials"
    ],
    "inferredByproductOpportunities": [
      "Sorted post-industrial recyclable streams"
    ],
    "evidenceStatus": "unconfirmed_provider_discovery",
    "discoveredDate": "2026-10-26T00:00:00Z"
  },
  {
    "id": "ChIJX54VE5iTOxAR3hoycFN-dWI",
    "placeId": "ChIJX54VE5iTOxAR3hoycFN-dWI",
    "name": "Asungam Enterprise (chemical dealer)",
    "category": "wholesaler_distributor",
    "categoryLabel": "Industrial Distribution & Aggregation",
    "classification": "individual_business",
    "territory": "lagos_state",
    "address": "11 Alh. Kazeem St, Egbe, Lagos",
    "city": "Lagos State",
    "lat": 6.5399811,
    "lng": 3.2761753,
    "rating": 5.0,
    "userRatingsTotal": 55,
    "reviewsCount": 55,
    "types": [
      "Industrial Supply Distributors (chemicals for soap, paint, water treatment)"
    ],
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=6.5399811,3.2761753&query_place_id=ChIJX54VE5iTOxAR3hoycFN-dWI",
    "googleMapsPlaceUrl": "https://www.google.com/maps/search/?api=1&query=6.5399811,3.2761753&query_place_id=ChIJX54VE5iTOxAR3hoycFN-dWI",
    "phoneNumber": "+234 816 577 4770",
    "isClaimed": false,
    "discoveryStatus": "imported_unclaimed",
    "registrationStatus": "unregistered",
    "identityVerificationStatus": "unverified",
    "resourceVerificationStatus": "unconfirmed_modelled",
    "transactionVerificationStatus": "none",
    "isMarketCluster": false,
    "clusterTraderCountEstimated": null,
    "registeredMemberCount": null,
    "provenanceTier": "discovered",
    "sourceRowNumber": 77,
    "rawNotes": null,
    "datasetWarnings": [],
    "sourceBatchId": "batch-lagos-seed-2026-10-26",
    "hasActiveSupplyListings": false,
    "hasActiveDemandListings": false,
    "inferredPotentialRoles": [
      "supplier",
      "buyer"
    ],
    "inferredFeedstockOpportunities": [
      "Bulk industrial solvents & surfactants",
      "Secondary chemical by-products"
    ],
    "inferredByproductOpportunities": [
      "Standardized blending fractions",
      "Neutralized caustic salts"
    ],
    "evidenceStatus": "unconfirmed_provider_discovery",
    "discoveredDate": "2026-10-26T00:00:00Z"
  },
  {
    "id": "ChIJCXygazeTOxARNWFdSTsShRs",
    "placeId": "ChIJCXygazeTOxARNWFdSTsShRs",
    "name": "Ketu Chemical Market",
    "category": "wholesaler_distributor",
    "categoryLabel": "Industrial Distribution & Aggregation",
    "classification": "market_cluster",
    "territory": "lagos_state",
    "address": "Ketu Bus Stop, Oba Taiwo Block, Lagos",
    "city": "Lagos State",
    "lat": 6.610929,
    "lng": 3.3940433,
    "rating": 5.0,
    "userRatingsTotal": 24,
    "reviewsCount": 24,
    "types": [
      "Industrial Supply Distributors (raw materials for soap, cosmetics)"
    ],
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=6.610929,3.3940433&query_place_id=ChIJCXygazeTOxARNWFdSTsShRs",
    "googleMapsPlaceUrl": "https://www.google.com/maps/search/?api=1&query=6.610929,3.3940433&query_place_id=ChIJCXygazeTOxARNWFdSTsShRs",
    "phoneNumber": "+234 814 285 2394",
    "isClaimed": false,
    "discoveryStatus": "imported_unclaimed",
    "registrationStatus": "unregistered",
    "identityVerificationStatus": "unverified",
    "resourceVerificationStatus": "unconfirmed_modelled",
    "transactionVerificationStatus": "none",
    "isMarketCluster": true,
    "clusterTraderCountEstimated": 250,
    "registeredMemberCount": 0,
    "provenanceTier": "discovered",
    "sourceRowNumber": 78,
    "rawNotes": "Market cluster of chemical traders",
    "datasetWarnings": [
      "Market cluster consisting of hundreds of independent traders; not a single operating entity"
    ],
    "sourceBatchId": "batch-lagos-seed-2026-10-26",
    "hasActiveSupplyListings": false,
    "hasActiveDemandListings": false,
    "inferredPotentialRoles": [
      "supplier",
      "buyer"
    ],
    "inferredFeedstockOpportunities": [
      "Bulk industrial solvents & surfactants",
      "Secondary chemical by-products"
    ],
    "inferredByproductOpportunities": [
      "Standardized blending fractions",
      "Neutralized caustic salts"
    ],
    "evidenceStatus": "unconfirmed_provider_discovery",
    "discoveredDate": "2026-10-26T00:00:00Z"
  },
  {
    "id": "ChIJCab2EvaNOxARo730iNDAgKY",
    "placeId": "ChIJCab2EvaNOxARo730iNDAgKY",
    "name": "Naija Chemicals, Plastics and Allied Ltd",
    "category": "wholesaler_distributor",
    "categoryLabel": "Industrial Distribution & Aggregation",
    "classification": "individual_business",
    "territory": "lagos_state",
    "address": "Irepodun Market, Ikotun, Lagos",
    "city": "Lagos State",
    "lat": 6.5482306,
    "lng": 3.2691672,
    "rating": 5.0,
    "userRatingsTotal": 7,
    "reviewsCount": 7,
    "types": [
      "Industrial Supply Distributors (chemicals, plastics)"
    ],
    "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=6.5482306,3.2691672&query_place_id=ChIJCab2EvaNOxARo730iNDAgKY",
    "googleMapsPlaceUrl": "https://www.google.com/maps/search/?api=1&query=6.5482306,3.2691672&query_place_id=ChIJCab2EvaNOxARo730iNDAgKY",
    "phoneNumber": "+234 703 276 6179",
    "isClaimed": false,
    "discoveryStatus": "imported_unclaimed",
    "registrationStatus": "unregistered",
    "identityVerificationStatus": "unverified",
    "resourceVerificationStatus": "unconfirmed_modelled",
    "transactionVerificationStatus": "none",
    "isMarketCluster": false,
    "clusterTraderCountEstimated": null,
    "registeredMemberCount": null,
    "provenanceTier": "discovered",
    "sourceRowNumber": 79,
    "rawNotes": null,
    "datasetWarnings": [],
    "sourceBatchId": "batch-lagos-seed-2026-10-26",
    "hasActiveSupplyListings": false,
    "hasActiveDemandListings": false,
    "inferredPotentialRoles": [
      "supplier",
      "buyer"
    ],
    "inferredFeedstockOpportunities": [
      "Post-consumer PET beverage bottles",
      "Industrial HDPE packaging drums",
      "Rigid polypropylene scraps"
    ],
    "inferredByproductOpportunities": [
      "Washed hot-flake rPET",
      "Extruded HDPE regrind pellets",
      "Baled residual polymer fines"
    ],
    "evidenceStatus": "unconfirmed_provider_discovery",
    "discoveredDate": "2026-10-26T00:00:00Z"
  }
];
