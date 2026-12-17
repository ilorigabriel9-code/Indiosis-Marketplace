/**
 * Geospatial data, continent polygons, maritime conduits, and industrial nodes
 * for the Indiosis Planetary Industrial Symbiosis Globe.
 * All coordinates are [latitude, longitude] in degrees.
 */

export interface SystemNode {
  id: string;
  name: string;
  category: 'primary' | 'industrial' | 'bio' | 'port' | 'minerals' | 'chemical';
  city: string;
  country: string;
  lat: number;
  lon: number;
  description: string;
  significance: string;
  annualThroughput: string;
  co2Mitigation: string;
  primaryStreams: string[];
  flows: string[];
  status: 'active_verified' | 'reporting_pilot' | 'strategic_anchor';
}

export interface MaterialFlow {
  id: string;
  from: string; // Node ID
  to: string; // Node ID
  label: string;
  materialType: 'bio' | 'metal' | 'polymer' | 'thermal' | 'mineral' | 'digital';
  volumeScale: number; // 1 to 5
  annualVolume: string;
  co2Abatement: string;
  description: string;
  transportMode: 'Maritime Bulk' | 'Coastal Barge' | 'Overland Rail' | 'Pipeline/Heat Grid';
}

export const INDUSTRIAL_NODES: SystemNode[] = [
  {
    id: 'lagos',
    name: 'Lagos Industrial & Circular Nexus',
    category: 'primary',
    city: 'Lagos',
    country: 'Nigeria',
    lat: 6.5244,
    lon: 3.3792,
    description: 'Primary African planetary metabolism anchor. Integrates coastal industrial estates (Ikeja, Apapa, Ikorodu) with dense grassroots recovery, secondary metallurgy, plastics aggregation, and agricultural residue valorization.',
    significance: 'West African economic powerhouse and primary benchmark for decentralized circular resource recovery.',
    annualThroughput: '1,450,000 Tonnes/Yr',
    co2Mitigation: '380,000 t CO2e/Yr',
    primaryStreams: ['Scrap non-ferrous metals', 'PET/HDPE flakes', 'Cassava residue biomass', 'Brewer spent grains'],
    flows: ['Agricultural residue valorization', 'Secondary scrap metallurgy', 'Informal digital materials tracking'],
    status: 'strategic_anchor',
  },
  {
    id: 'agbara',
    name: 'Agbara Industrial Corridor',
    category: 'industrial',
    city: 'Agbara (Ogun)',
    country: 'Nigeria',
    lat: 6.582,
    lon: 3.125,
    description: 'Sub-regional industrial manufacturing manufacturing belt spanning glassworks, beverage brewing, pulp & packaging, pharmaceuticals, and synthetic polymer extrusion.',
    significance: 'Direct manufacturing symbiosis partner with Lagos metropolitan markets, exchanging glass cullet and process steam.',
    annualThroughput: '820,000 Tonnes/Yr',
    co2Mitigation: '210,000 t CO2e/Yr',
    primaryStreams: ['Glass cullet', 'Paperboard trim', 'Effluent sludges', 'High-pressure process steam'],
    flows: ['Secondary packaging reuse', 'Byproduct steam cascading', 'Industrial wastewater treatment'],
    status: 'active_verified',
  },
  {
    id: 'kalundborg',
    name: 'Kalundborg Symbiosis',
    category: 'industrial',
    city: 'Kalundborg',
    country: 'Denmark',
    lat: 55.6761,
    lon: 11.0877,
    description: 'The world\'s pioneering benchmark of shared industrial ecology, where independent facilities co-exchange steam, cooling water, wastewater, fly ash, and synthetic gypsum.',
    significance: 'Gold standard for bilateral utility integration and zero-waste byproduct trading.',
    annualThroughput: '3,200,000 Tonnes/Yr',
    co2Mitigation: '635,000 t CO2e/Yr',
    primaryStreams: ['Process steam sharing', 'Synthetic gypsum', 'Enzyme bio-slurry', 'Purified cooling water'],
    flows: ['Byproduct steam sharing', 'Enzyme wastewater slurry', 'Synthetic gypsum reclamation'],
    status: 'active_verified',
  },
  {
    id: 'rotterdam',
    name: 'Port of Rotterdam Circular Cluster',
    category: 'port',
    city: 'Rotterdam',
    country: 'Netherlands',
    lat: 51.9244,
    lon: 4.4777,
    description: 'Europe\'s largest industrial maritime port transforming into a circular carbon, green hydrogen, and chemical recycling gateway.',
    significance: 'Case study for deep maritime decarbonization, chemical pyrolysis, and cross-border CO2 transport.',
    annualThroughput: '5,800,000 Tonnes/Yr',
    co2Mitigation: '1,200,000 t CO2e/Yr',
    primaryStreams: ['Bio-naphtha feedstocks', 'Pyrolysis oil', 'Industrial waste heat', 'Recycled polymers'],
    flows: ['Bio-naphtha feedstock', 'Industrial waste heat capture', 'Chemical recycling loop'],
    status: 'active_verified',
  },
  {
    id: 'antwerp',
    name: 'Port of Antwerp-Bruges Chemical Mesh',
    category: 'chemical',
    city: 'Antwerp',
    country: 'Belgium',
    lat: 51.2194,
    lon: 4.4025,
    description: 'Second largest petrochemical complex globally, operating unified steam distribution grids and shared circular polymer recovery facilities.',
    significance: 'Advanced shared-pipeline infrastructure model for dense industrial chemical clusters.',
    annualThroughput: '4,400,000 Tonnes/Yr',
    co2Mitigation: '950,000 t CO2e/Yr',
    primaryStreams: ['Olefin byproducts', 'Industrial condensate', 'Hydrogen pipeline grid', 'Polyolefin recyclates'],
    flows: ['Co-generated thermal loops', 'Hydrogen exchange', 'Secondary polymer synthesis'],
    status: 'active_verified',
  },
  {
    id: 'houston',
    name: 'Houston Ship Channel & Baytown Hub',
    category: 'chemical',
    city: 'Houston',
    country: 'United States',
    lat: 29.7604,
    lon: -95.3698,
    description: 'World-scale petrochemical manufacturing corridor piloting advanced circular plastics pyrolysis and carbon capture utilization networks.',
    significance: 'Crucial node for Atlantic polymer cascades and international circular chemical feedstock standards.',
    annualThroughput: '7,100,000 Tonnes/Yr',
    co2Mitigation: '1,800,000 t CO2e/Yr',
    primaryStreams: ['Recycled ethylene', 'Cracked pyrolysis oil', 'Sulfur byproducts', 'CO2 mineralization'],
    flows: ['Plastics circular cracking', 'Industrial gas exchange', 'Petrochemical heat recovery'],
    status: 'reporting_pilot',
  },
  {
    id: 'kitakyushu',
    name: 'Kitakyushu Eco-Town',
    category: 'industrial',
    city: 'Kitakyushu',
    country: 'Japan',
    lat: 33.8835,
    lon: 130.8752,
    description: 'Historic heavy steel city converted into an eco-town recycling automobiles, PET, office electronics, and fluorescent minerals.',
    significance: 'Benchmark for heavy industrial heritage regions pivoting from pollution to zero-landfill industrial ecology.',
    annualThroughput: '2,900,000 Tonnes/Yr',
    co2Mitigation: '540,000 t CO2e/Yr',
    primaryStreams: ['Automobile shredder residue', 'High-purity secondary copper', 'PET flakes', 'Slag cement'],
    flows: ['Secondary non-ferrous metals', 'Advanced automobile shredder residue', 'Wind-powered remanufacturing'],
    status: 'active_verified',
  },
  {
    id: 'singapore',
    name: 'Jurong Island Circular Commons',
    category: 'port',
    city: 'Singapore',
    country: 'Singapore',
    lat: 1.3521,
    lon: 103.8198,
    description: 'Petrochemical island cluster re-architecting into integrated utility and water recovery loops (NEWater) with shared high-temperature thermal grids.',
    significance: 'High-density land optimization and closed-loop municipal-industrial water cascading.',
    annualThroughput: '3,600,000 Tonnes/Yr',
    co2Mitigation: '780,000 t CO2e/Yr',
    primaryStreams: ['NEWater industrial grade', 'Cogen high-pressure steam', 'Bio-feedstocks', 'Sulfur derivatives'],
    flows: ['Industrial water loops', 'Co-generation utilities', 'Carbon utilization research'],
    status: 'active_verified',
  },
  {
    id: 'nairobi',
    name: 'Nairobi Circular Innovation Hub',
    category: 'bio',
    city: 'Nairobi',
    country: 'Kenya',
    lat: -1.2921,
    lon: 36.8219,
    description: 'East African hub for regenerative bio-economy, textile recycling, black soldier fly protein valorization, and digital materials tracking.',
    significance: 'Strategic pan-African partner with Lagos for harmonizing informal materials verification.',
    annualThroughput: '640,000 Tonnes/Yr',
    co2Mitigation: '160,000 t CO2e/Yr',
    primaryStreams: ['Organic market waste', 'Post-consumer garments', 'BSF insect meal', 'Bio-fertilizer frass'],
    flows: ['Post-consumer textile sorting', 'Black soldier fly biomass', 'Mobile-based reverse logistics'],
    status: 'reporting_pilot',
  },
  {
    id: 'saopaulo',
    name: 'São Paulo Agro-Residual Bio-Hub',
    category: 'bio',
    city: 'São Paulo',
    country: 'Brazil',
    lat: -23.5505,
    lon: -46.6333,
    description: 'Center for sugarcane bagasse and tropical biomass valorization replacing virgin petroleum polymers with biodegradable composites.',
    significance: 'South-South agricultural matrix partner sharing tropical agro-residue processing technologies with West Africa.',
    annualThroughput: '4,100,000 Tonnes/Yr',
    co2Mitigation: '920,000 t CO2e/Yr',
    primaryStreams: ['Lignocellulosic bagasse', 'Bio-based ethanol', 'Furfural resins', 'Organic compost slurry'],
    flows: ['Lignocellulosic fibers', 'Bio-based resins', 'Organic waste fermentation'],
    status: 'active_verified',
  },
  {
    id: 'accra',
    name: 'Accra-Tema Industrial Corridor',
    category: 'industrial',
    city: 'Accra/Tema',
    country: 'Ghana',
    lat: 5.6037,
    lon: -0.187,
    description: 'West African regional scrap processing, secondary aluminum smelting, remanufacturing clusters, and electronic lifecycle tracking.',
    significance: 'Immediate neighbor in the Gulf of Guinea circular trade zone.',
    annualThroughput: '710,000 Tonnes/Yr',
    co2Mitigation: '190,000 t CO2e/Yr',
    primaryStreams: ['Secondary aluminum billets', 'Scrap copper wire', 'Polymer flakes', 'Foundry sand'],
    flows: ['Secondary copper recovery', 'Polymer flake aggregation', 'Artisanal remanufacturing'],
    status: 'active_verified',
  },
  {
    id: 'jubail',
    name: 'Jubail Industrial Complex',
    category: 'chemical',
    city: 'Jubail',
    country: 'Saudi Arabia',
    lat: 27.0046,
    lon: 49.659,
    description: 'Middle East primary industrial city integrating basic petrochemicals, steel manufacturing, secondary sulfur processing, and seawater cooling.',
    significance: 'World-scale example of multi-commodity industrial integration in arid coastal environments.',
    annualThroughput: '8,500,000 Tonnes/Yr',
    co2Mitigation: '1,950,000 t CO2e/Yr',
    primaryStreams: ['Elemental sulfur', 'Electric arc furnace slag', 'Desalination brine', 'Process flare gas'],
    flows: ['Sulfur sulfuric acid synthesis', 'Desalination mineral extraction', 'Slag aggregate repurposing'],
    status: 'active_verified',
  },
  {
    id: 'ruhr',
    name: 'Ruhr Circular Valley',
    category: 'industrial',
    city: 'Duisburg/Essen',
    country: 'Germany',
    lat: 51.4556,
    lon: 7.0116,
    description: 'Central European steel and chemical riverfront hub transitioning to direct reduced iron with green hydrogen and metallurgical slag reclamation.',
    significance: 'Heavy industry decarbonization pioneer linking inland waterways to port ecosystems.',
    annualThroughput: '6,200,000 Tonnes/Yr',
    co2Mitigation: '1,450,000 t CO2e/Yr',
    primaryStreams: ['Blast furnace slag', 'Waste heat pipeline networks', 'Scrap ferrous metal', 'Industrial gases'],
    flows: ['Slag cement production', 'District heating grid cascading', 'Secondary scrap steel smelting'],
    status: 'active_verified',
  },
  {
    id: 'ulsan',
    name: 'Ulsan Industrial Eco-Complex',
    category: 'industrial',
    city: 'Ulsan',
    country: 'South Korea',
    lat: 35.5384,
    lon: 129.3114,
    description: 'Integrated manufacturing city where automobile factories, shipyards, oil refineries, and zinc smelters share steam, zinc residuals, and CO2.',
    significance: 'Exemplary Asian model of national eco-industrial park restructuring.',
    annualThroughput: '5,100,000 Tonnes/Yr',
    co2Mitigation: '1,100,000 t CO2e/Yr',
    primaryStreams: ['Zinc smelter residue', 'Incinerator waste steam', 'Automotive stamping scrap', 'Purified carbon dioxide'],
    flows: ['Zinc byproduct recovery', 'Inter-company steam grid', 'Secondary automotive metal stamping'],
    status: 'active_verified',
  },
];

export const MATERIAL_FLOWS: MaterialFlow[] = [
  // 1. Lagos Local-Regional Pipeline
  {
    id: 'flow-lagos-agbara',
    from: 'lagos',
    to: 'agbara',
    label: 'Cullet, Sludge & Secondary Polymers',
    materialType: 'mineral',
    volumeScale: 5,
    annualVolume: '320,000 Tonnes/Yr',
    co2Abatement: '94,000 t CO2e/Yr',
    description: 'Dense overland trucking pipeline returning sorted glass cullet, sorted PET, and foundry sands to Agbara manufacturing mills.',
    transportMode: 'Overland Rail',
  },
  // 2. Trans-Atlantic Bio-Feedstocks
  {
    id: 'flow-lagos-rotterdam',
    from: 'lagos',
    to: 'rotterdam',
    label: 'Bio-Feedstocks & Pyrolysis Condensates',
    materialType: 'bio',
    volumeScale: 4,
    annualVolume: '185,000 Tonnes/Yr',
    co2Abatement: '112,000 t CO2e/Yr',
    description: 'Maritime trade in valorized oil-palm residues, agricultural chars, and collected ocean plastics for advanced chemical synthesis.',
    transportMode: 'Maritime Bulk',
  },
  // 3. European Knowledge & Benchmark Corridor
  {
    id: 'flow-lagos-kalundborg',
    from: 'lagos',
    to: 'kalundborg',
    label: 'Industrial Symbiosis Framework Alignment',
    materialType: 'digital',
    volumeScale: 3,
    annualVolume: '50,000 Tonnes/Yr (Pilot Equiv)',
    co2Abatement: '35,000 t CO2e/Yr',
    description: 'Translating Northern European shared-utility benchmarks to tropical and decentralized West African manufacturing clusters.',
    transportMode: 'Maritime Bulk',
  },
  // 4. Gulf of Guinea Regional Scrap & Metal Loop
  {
    id: 'flow-lagos-accra',
    from: 'lagos',
    to: 'accra',
    label: 'West African Scrap & Metallurgy Cascades',
    materialType: 'metal',
    volumeScale: 5,
    annualVolume: '260,000 Tonnes/Yr',
    co2Abatement: '145,000 t CO2e/Yr',
    description: 'High-density coastal corridor of secondary aluminum extrusion billets, copper wiring, and remanufactured foundry feedstocks.',
    transportMode: 'Coastal Barge',
  },
  // 5. Pan-African Standards & Traceability
  {
    id: 'flow-lagos-nairobi',
    from: 'lagos',
    to: 'nairobi',
    label: 'Pan-African Circular Standards & Digital Tracking',
    materialType: 'digital',
    volumeScale: 4,
    annualVolume: '120,000 Tonnes/Yr',
    co2Abatement: '68,000 t CO2e/Yr',
    description: 'Cross-continental digital ledger and material passport protocols harmonizing grassroots circular waste picker pricing.',
    transportMode: 'Maritime Bulk',
  },
  // 6. South-South Tropical Biomass Exchange
  {
    id: 'flow-lagos-saopaulo',
    from: 'lagos',
    to: 'saopaulo',
    label: 'South-South Tropical Biomass Innovation',
    materialType: 'bio',
    volumeScale: 3,
    annualVolume: '95,000 Tonnes/Yr',
    co2Abatement: '82,000 t CO2e/Yr',
    description: 'Comparative technological transfer of cassava peel drying and sugarcane bagasse bio-composite matrices.',
    transportMode: 'Maritime Bulk',
  },
  // 7. North Sea Industrial Mesh
  {
    id: 'flow-kalundborg-rotterdam',
    from: 'kalundborg',
    to: 'rotterdam',
    label: 'North Sea Industrial Byproduct Mesh',
    materialType: 'thermal',
    volumeScale: 4,
    annualVolume: '450,000 Tonnes/Yr',
    co2Abatement: '210,000 t CO2e/Yr',
    description: 'Inter-cluster secondary steam, hydrogen routing, and CO2 mineral sequestration corridor across the North Sea rim.',
    transportMode: 'Pipeline/Heat Grid',
  },
  // 8. Low-Countries Chemical Integration
  {
    id: 'flow-rotterdam-antwerp',
    from: 'rotterdam',
    to: 'antwerp',
    label: 'Delta Chemical & Hydrogen Ring',
    materialType: 'polymer',
    volumeScale: 5,
    annualVolume: '920,000 Tonnes/Yr',
    co2Abatement: '340,000 t CO2e/Yr',
    description: 'Direct pipeline and barge transport of bio-naphtha fractions, ethylene cracking streams, and recycled polyolefins.',
    transportMode: 'Pipeline/Heat Grid',
  },
  // 9. Rhine-Ruhr Industrial Heavy Corridor
  {
    id: 'flow-antwerp-ruhr',
    from: 'antwerp',
    to: 'ruhr',
    label: 'Rhine-Meuse Secondary Slag & Metal Conduits',
    materialType: 'metal',
    volumeScale: 4,
    annualVolume: '680,000 Tonnes/Yr',
    co2Abatement: '290,000 t CO2e/Yr',
    description: 'Inland barge route carrying blast furnace slag for low-carbon cement and reclaimed automotive scrap.',
    transportMode: 'Coastal Barge',
  },
  // 10. Atlantic Petrochemical Pyrolysis Loop
  {
    id: 'flow-houston-rotterdam',
    from: 'houston',
    to: 'rotterdam',
    label: 'Trans-Atlantic Polymer Pyrolysis Feedstocks',
    materialType: 'polymer',
    volumeScale: 4,
    annualVolume: '380,000 Tonnes/Yr',
    co2Abatement: '175,000 t CO2e/Yr',
    description: 'Secondary chemical oils and mass-balanced circular polymers crossing Atlantic shipping corridors.',
    transportMode: 'Maritime Bulk',
  },
  // 11. Gulf of Guinea to Houston Secondary Minerals
  {
    id: 'flow-lagos-houston',
    from: 'lagos',
    to: 'houston',
    label: 'High-Density PET Flakes & Secondary Minerals',
    materialType: 'polymer',
    volumeScale: 3,
    annualVolume: '140,000 Tonnes/Yr',
    co2Abatement: '88,000 t CO2e/Yr',
    description: 'Sorted bottle-grade post-consumer PET flakes shipped for non-food grade extrusion and geo-textile fabrication.',
    transportMode: 'Maritime Bulk',
  },
  // 12. East Asia Metallurgy & Slag Grid
  {
    id: 'flow-kitakyushu-singapore',
    from: 'kitakyushu',
    to: 'singapore',
    label: 'Asia-Pacific High-Purity Metal & Water Minerals',
    materialType: 'metal',
    volumeScale: 4,
    annualVolume: '310,000 Tonnes/Yr',
    co2Abatement: '160,000 t CO2e/Yr',
    description: 'Secondary non-ferrous metal concentrates and electronic scrap recovery loops across the East Asian maritime belt.',
    transportMode: 'Maritime Bulk',
  },
  // 13. East Asian Industrial Eco-Park Axis
  {
    id: 'flow-kitakyushu-ulsan',
    from: 'kitakyushu',
    to: 'ulsan',
    label: 'Korea-Japan Heavy Industry Slag & Zinc Axis',
    materialType: 'mineral',
    volumeScale: 4,
    annualVolume: '540,000 Tonnes/Yr',
    co2Abatement: '195,000 t CO2e/Yr',
    description: 'Short-sea container transit of zinc smelter residues and high-durability slag aggregates for coastal infrastructure.',
    transportMode: 'Coastal Barge',
  },
  // 14. Middle East to Singapore Chemical Intermediates
  {
    id: 'flow-jubail-singapore',
    from: 'jubail',
    to: 'singapore',
    label: 'Indian Ocean Sulfur & Olefin Conduits',
    materialType: 'chemical' as any,
    volumeScale: 5,
    annualVolume: '880,000 Tonnes/Yr',
    co2Abatement: '310,000 t CO2e/Yr',
    description: 'Bulk maritime chemical carriers routing by-product sulfur for agricultural acidulation and circular aromatics.',
    transportMode: 'Maritime Bulk',
  },
];

// Rich continent polygons for editorial cartographic rendering
export const CONTINENT_POLYGONS: [number, number][][] = [
  // AFRICA
  [
    [37.3, 9.8], [36.8, 11.0], [35.9, 14.5], [32.0, 20.0], [31.5, 25.0], [31.2, 32.0],
    [30.0, 32.5], [27.0, 34.0], [22.0, 37.0], [15.5, 40.0], [12.0, 43.5], [11.8, 51.0],
    [9.5, 50.5], [2.0, 45.0], [-4.0, 39.5], [-11.0, 40.5], [-16.0, 40.0], [-24.0, 35.5],
    [-28.0, 32.5], [-34.5, 20.0], [-34.8, 19.5], [-33.0, 18.0], [-28.5, 16.5], [-22.5, 14.5],
    [-17.0, 12.0], [-12.5, 13.5], [-6.0, 12.0], [4.5, 9.0], [5.0, 1.0], [4.8, -2.0],
    [4.5, -7.5], [7.0, -11.5], [11.0, -15.0], [14.5, -17.5], [16.5, -16.5], [21.0, -17.0],
    [28.0, -12.5], [33.0, -8.5], [35.8, -5.5], [35.7, -0.5], [37.0, 4.0], [37.3, 9.8]
  ],
  // MADAGASCAR
  [
    [-12.0, 49.3], [-16.0, 49.7], [-25.5, 47.0], [-25.5, 45.0], [-20.0, 44.0], [-13.5, 48.0], [-12.0, 49.3]
  ],
  // EUROPE & EURASIA
  [
    [36.0, -5.5], [36.5, -9.0], [43.0, -9.5], [43.5, -1.8], [47.5, -4.5], [49.5, -1.5],
    [51.0, 2.5], [54.0, 8.5], [57.5, 8.5], [57.5, 10.5], [55.5, 13.0], [54.5, 19.0],
    [59.0, 24.5], [60.0, 30.0], [65.0, 25.0], [70.0, 28.0], [71.0, 25.0], [70.0, 20.0],
    [62.0, 5.0], [58.0, 6.0], [54.0, 5.0], [68.0, 50.0], [73.0, 70.0], [75.0, 100.0],
    [76.0, 115.0], [72.0, 130.0], [70.0, 160.0], [66.0, 170.0], [65.0, -170.0], [60.0, 165.0],
    [55.0, 160.0], [52.0, 142.0], [43.0, 132.0], [39.0, 125.0], [37.0, 126.0], [35.0, 129.0],
    [38.0, 118.0], [32.0, 121.0], [22.0, 114.0], [21.5, 108.0], [12.0, 109.0], [8.5, 104.0],
    [13.5, 100.5], [1.3, 103.8], [6.0, 99.0], [16.0, 96.0], [22.0, 91.0], [22.0, 89.0],
    [13.0, 80.0], [8.0, 77.5], [15.0, 73.5], [23.0, 69.0], [25.0, 62.0], [27.0, 51.0],
    [30.0, 48.0], [31.5, 35.5], [36.5, 36.0], [41.0, 29.0], [40.0, 23.0], [37.5, 22.0],
    [38.0, 16.0], [41.0, 14.5], [44.0, 12.5], [44.0, 8.0], [43.0, 3.0], [36.0, -5.5]
  ],
  // SCANDINAVIA
  [
    [58.0, 6.0], [62.0, 5.0], [68.0, 14.0], [71.0, 25.0], [69.0, 31.0], [65.0, 24.0], [60.0, 18.0], [56.0, 12.5], [58.0, 6.0]
  ],
  // BRITISH ISLES
  [
    [50.0, -5.0], [54.0, -3.0], [58.5, -4.5], [58.0, -2.0], [53.0, 0.5], [51.0, 1.5], [50.0, -1.0], [50.0, -5.0]
  ],
  // IRELAND
  [
    [51.5, -9.5], [54.0, -10.0], [55.3, -7.5], [53.5, -6.0], [51.8, -8.0], [51.5, -9.5]
  ],
  // NORTH AMERICA
  [
    [8.0, -77.5], [9.0, -83.0], [14.0, -88.0], [18.5, -88.0], [21.5, -87.0], [19.0, -96.0],
    [26.0, -97.0], [29.5, -94.0], [29.0, -89.0], [25.0, -81.0], [31.0, -81.0], [35.0, -75.5],
    [41.0, -72.0], [44.5, -64.0], [47.5, -53.0], [52.0, -56.0], [58.0, -62.0], [60.0, -65.0],
    [62.0, -78.0], [55.0, -82.0], [52.0, -80.0], [57.0, -92.0], [63.0, -90.0], [68.0, -90.0],
    [70.0, -130.0], [71.0, -156.0], [65.0, -168.0], [60.0, -165.0], [55.0, -160.0], [58.0, -137.0],
    [52.0, -128.0], [48.0, -124.0], [37.0, -122.0], [32.0, -117.0], [23.0, -110.0], [24.0, -106.0],
    [16.0, -98.0], [14.5, -92.0], [8.0, -77.5]
  ],
  // SOUTH AMERICA
  [
    [11.5, -73.0], [10.5, -62.0], [5.0, -52.0], [0.0, -50.0], [-5.0, -35.0], [-13.0, -38.5],
    [-23.0, -43.0], [-28.0, -48.5], [-35.0, -57.0], [-42.0, -64.0], [-53.0, -68.0], [-55.0, -67.0],
    [-52.0, -75.0], [-45.0, -75.0], [-37.0, -73.5], [-24.0, -70.5], [-18.0, -71.0], [-5.0, -81.0],
    [2.0, -79.0], [8.0, -77.0], [11.5, -73.0]
  ],
  // AUSTRALIA
  [
    [-11.5, 142.5], [-17.0, 146.0], [-24.0, 153.0], [-33.0, 152.0], [-38.0, 147.0],
    [-38.0, 140.0], [-32.0, 132.0], [-35.0, 117.0], [-32.0, 115.5], [-22.0, 114.0],
    [-17.0, 122.0], [-14.5, 126.0], [-12.5, 131.0], [-12.0, 136.5], [-17.0, 139.0], [-11.5, 142.5]
  ],
  // JAPAN MAIN ISLANDS
  [
    [45.0, 142.0], [43.0, 145.0], [41.0, 141.0], [35.5, 140.0], [33.5, 135.0],
    [31.0, 130.5], [34.0, 131.0], [37.0, 137.0], [41.0, 140.0], [45.0, 142.0]
  ],
  // INDONESIA (SUMATRA & BORNEO)
  [
    [5.5, 95.3], [2.0, 99.0], [-5.5, 105.5], [-6.0, 106.8], [-2.0, 103.0], [1.0, 100.5], [5.5, 95.3]
  ],
  [
    [4.0, 109.5], [7.0, 117.0], [1.0, 119.0], [-3.5, 116.0], [-3.0, 111.0], [4.0, 109.5]
  ],
  // GREENLAND
  [
    [60.0, -45.0], [65.0, -40.0], [76.0, -20.0], [82.0, -30.0], [80.0, -60.0], [70.0, -52.0], [60.0, -45.0]
  ]
];

// Major Maritime Circular Trade Lanes (connecting key global industrial gateways)
export const MARITIME_TRADE_LANES: [number, number][][] = [
  // West Africa to Europe (Lagos -> Gibraltar -> Rotterdam)
  [
    [6.4, 3.3], [5.0, 2.0], [4.0, -5.0], [6.0, -12.0], [15.0, -18.0], [28.0, -15.0], [36.0, -6.5], [43.5, -9.5], [48.5, -5.5], [50.5, 1.0], [51.9, 4.4]
  ],
  // Trans-Atlantic (Houston -> Florida Strait -> English Channel -> Rotterdam)
  [
    [29.7, -95.3], [26.0, -89.0], [24.5, -82.0], [28.0, -78.0], [38.0, -60.0], [45.0, -35.0], [49.0, -15.0], [50.0, -5.0], [51.9, 4.4]
  ],
  // Asia to Europe via Suez (Singapore -> Malacca -> Indian Ocean -> Red Sea -> Suez -> Mediterranean -> Rotterdam)
  [
    [1.3, 103.8], [5.8, 97.0], [6.0, 80.0], [11.0, 51.0], [13.0, 45.0], [27.5, 34.0], [31.5, 32.5], [34.0, 25.0], [36.0, 15.0], [36.5, -5.0], [45.0, -9.0], [51.9, 4.4]
  ],
  // Trans-Pacific (Kitakyushu -> Tokyo Bay -> Pacific Great Circle -> US West Coast)
  [
    [33.8, 130.8], [35.0, 140.0], [42.0, 160.0], [46.0, 180.0], [44.0, -150.0], [37.8, -122.5]
  ],
  // South-South Atlantic (Lagos -> Gulf of Guinea -> Santos/São Paulo)
  [
    [6.4, 3.3], [3.0, 0.0], [-1.0, -10.0], [-8.0, -25.0], [-18.0, -38.0], [-23.9, -46.3]
  ]
];
