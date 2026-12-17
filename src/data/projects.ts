import { Project } from '../types';

export const PROJECTS: Project[] = [
  {
    id: 'indiosis',
    slug: 'indiosis',
    title: 'INDIOSIS',
    category: 'Industrial Symbiosis Infrastructure',
    status: 'Independent venture concept & research direction',
    oneLiner: 'Exploring infrastructure that connects industries to exchange resources, share assets, and advance sustainable industrialization.',
    image: '/src/assets/images/indiosis_symbiosis_1792873220977.jpg',
    problem: 'Industrial clusters in developing economies often operate with extreme linear inefficiencies. Manufacturing plants in close geographic proximity discharge high-temperature waste heat, organic effluent, and inorganic by-products into surrounding communities while adjacent facilities purchase expensive primary fuels, virgin raw materials, and water treatment utilities. Information asymmetry, lack of coordinated physical conveyance conduits, and missing economic valuation mechanisms keep these potential industrial partnerships disconnected.',
    coreHypothesis: 'By establishing localized resource accounting methodologies paired with shared logistics and off-take contracts, manufacturing clusters (such as industrial areas in Lagos and Ogun State, Nigeria) can transform redundant by-products into primary inputs, lowering operating expenditures while abating industrial emissions.',
    approach: [
      'Cataloging high-volume industrial by-products (food processing spent grains, textile sludge, plastic scrap, heat exhaust) across regional industrial hubs.',
      'Modelling thermodynamic and chemical matchings between donor and receiver facilities using mass-balance calculations.',
      'Designing low-complexity physical and logistical transfer pathways for non-hazardous solid and thermal residues.',
      'Structuring bilateral and multilateral resource exchange agreements that provide commercial security for both waste producers and secondary processors.'
    ],
    systemsAndStakeholders: {
      title: 'Industrial Flow Mapping',
      description: 'The Indiosis model links primary industrial producers, secondary re-processors, utility providers, and cluster management boards.',
      flows: [
        'Brewing & Beverage Facilities → Spent grains & wastewater organic solids → Biogas digestion & feed compounding',
        'Textile & Garment Mills → Fiber offcuts & dye thermal effluent → Insulation panel compounding & pre-heating coils',
        'Packaging & Plastics Converters → Polymer sprues & trim → Post-industrial regrind compounding',
        'Centralized Energy & Water Utilities → District heat sharing & industrial water reclamation networks'
      ]
    },
    currentStage: 'Early-stage independent conceptualization and literature synthesis. Developing initial mass-flow assessment models based on publicly available Nigerian industrial manufacturing data.',
    nextQuestions: [
      'What are the minimum throughput thresholds required to make physical by-product transfer economically viable without subsidies in Nigerian industrial zones?',
      'How can secondary raw material quality standards be verified in real time without prohibitive laboratory overhead?',
      'What contractual architectures best protect recipient firms against production disruptions when a donor factory pauses operations?'
    ],
    scopeNote: {
      established: 'Comprehensive literature review of global industrial symbiosis case studies (Kalundborg, Guayama, Ulsan) and preliminary waste typology classification.',
      currentResearch: 'Developing theoretical matching algorithms and evaluating logistics constraints within the Ikeja and Agbara industrial corridors.',
      futureAmbition: 'Partnering with an established manufacturing cluster to conduct a verified resource-audit pilot and blueprint a shared exchange depot.'
    },
    relatedWritingIds: ['bio-conscious-whitepaper', 'rn-industrial-symbiosis-nigeria'],
    externalLinks: [
      {
        label: 'Concept Architecture Note (PDF/Draft)',
        type: 'concept',
        note: 'Available in research repository'
      }
    ]
  },
  {
    id: 'see-framework',
    slug: 'see-framework',
    title: 'SEE FRAMEWORK',
    category: 'Sustainability Assessment',
    status: 'Independent framework development',
    oneLiner: 'Developing a framework built around Sufficiency, Effectiveness, and Efficiency to examine resource use and the outcomes of sustainability interventions.',
    image: '/src/assets/images/hero_industrial_ecology_1792873220850.jpg',
    problem: 'Contemporary corporate and policy sustainability initiatives disproportionately prioritize technical efficiency (doing things with fewer inputs) while ignoring ecological sufficiency (how much is genuinely enough) and systemic effectiveness (whether the action actually yields the intended planetary outcome). This narrow focus triggers the Jevons paradox: gains in production efficiency frequently reduce unit costs and accelerate aggregate consumption, neutralizing net environmental gains.',
    coreHypothesis: 'A triadic evaluation lens that sequences questions of Sufficiency (boundary limits), Effectiveness (systemic outcome), and Efficiency (input-output optimization) produces more resilient, non-rebounding industrial decisions than conventional single-metric carbon or LCA accounting alone.',
    approach: [
      'Sufficiency Audit: Interrogating whether the underlying demand should be met through new material production, or if existing stocks, shared use, or demand reduction suffice.',
      'Effectiveness Evaluation: Verifying that the intervention alters system dynamics rather than shifting environmental burdens across life-cycle stages or geographies.',
      'Efficiency Optimization: Measuring thermodynamic, chemical, and energetic ratios to maximize performance per gram of material or kilowatt-hour of energy.'
    ],
    systemsAndStakeholders: {
      title: 'Triadic Assessment Architecture',
      description: 'The framework operates as a decision hierarchy for product designers, corporate sustainability leads, and public industrial planners.',
      flows: [
        'Level 1 — Sufficiency: Boundary assessment (Absolute resource limits, social thresholds, non-negotiable carrying capacities)',
        'Level 2 — Effectiveness: System impact validation (Avoided burden shifts, rebound avoidance, durability alignment)',
        'Level 3 — Efficiency: Process refinement (Material utilization rate, exergy efficiency, cradle-to-gate energy ratios)'
      ]
    },
    currentStage: 'Methodological definition and exploratory matrix development. Refining qualitative and semi-quantitative rubric questions across consumer packaging and built environment case studies.',
    nextQuestions: [
      'Can sufficiency metrics be quantified in commercial sectors without penalizing legitimate developmental growth in emerging markets?',
      'How does the SEE framework interface with existing global reporting regimes (GRI, ISSB, CSRD)?',
      'What visual scoring rubrics allow multi-disciplinary engineering teams to evaluate trade-offs rapidly during early-stage product scoping?'
    ],
    scopeNote: {
      established: 'Core definitions, conceptual rationale, and comparative theoretical analysis against standard eco-efficiency standards.',
      currentResearch: 'Drafting testing matrices using packaging and FMCG case examples.',
      futureAmbition: 'Publishing a peer-reviewed methodology paper and translating the framework into an open-source diagnostic assessment toolkit.'
    },
    relatedWritingIds: ['rn-see-framework-primer', 'essay-efficiency-paradox'],
    externalLinks: [
      {
        label: 'Methodological Rubric Outline',
        type: 'concept',
        note: 'Open draft in research section'
      }
    ]
  },
  {
    id: 'circos',
    slug: 'circos',
    title: 'CIRCOS / INTERNET OF WASTE',
    category: 'Circular Resource Systems',
    status: 'Independent systems research & product concept',
    oneLiner: 'Exploring digital infrastructure for material traceability, waste recovery, reuse, and circular manufacturing.',
    image: '/src/assets/images/circos_material_trace_1792873221159.jpg',
    problem: 'Post-consumer and post-industrial materials lose their identity the instant they enter waste streams. Because recyclers, re-manufacturers, and logistics operators lack verifiable data regarding polymer grade, contamination history, flame-retardant additives, and disassembly sequence, high-value technical nutrients are downcycled into low-grade aggregate or incinerated. Meanwhile, Extended Producer Responsibility (EPR) compliance remains plagued by manual, unverified self-reporting.',
    coreHypothesis: 'Standardized digital material passports coupled with low-friction aggregation workflows can create a continuous information layer across product lifecycles, enabling reverse logistics networks to operate with the reliability of primary supply chains.',
    approach: [
      'Defining a lightweight, interoperable material passport schema for emerging market manufacturing contexts.',
      'Mapping informal waste collection hubs and formal recovery centers to understand physical touchpoints and data friction points.',
      'Exploring mobile-first verification mechanisms that incentivize informal reclaimers while providing certified volume data to brand owners under EPR mandates.',
      'Integrating reverse logistics routing with secondary manufacturing order queues.'
    ],
    systemsAndStakeholders: {
      title: 'Digital & Physical Traceability Nodes',
      description: 'Coordinating interactions across informal collectors, aggregation scrap yards, chemical testing labs, and industrial re-processors.',
      flows: [
        'Material Genesis: Manufacturer embeds machine-readable identity & material recipe specifications',
        'Usage & Decommission: End-of-life trigger alerts local recovery networks with material grade data',
        'Aggregation & Sorting: Reclaimers scan and verify material purity at decentralized neighborhood depots',
        'Secondary Intake: Industrial compounding facilities ingest authenticated feedstock with verified properties'
      ]
    },
    currentStage: 'Systems architecture mapping and data-schema definition. Evaluating low-cost tagging (QR serialization, physical markers) suitable for informal waste collection conditions.',
    nextQuestions: [
      'How can data integrity be maintained in distributed informal collection networks without expensive specialized hardware?',
      'What economic model fairly distributes the value generated by traceability data back to grassroots waste reclaimers?',
      'How can CircOS accommodate multi-layer flexible packaging that defies standard mechanical recycling streams?'
    ],
    scopeNote: {
      established: 'Information-architecture schema, stakeholder ecosystem mapping, and preliminary user journey for collection depot operators.',
      currentResearch: 'Synthesizing EPR regulatory frameworks across Sub-Saharan Africa and benchmarking against EU Digital Product Passport (DPP) standards.',
      futureAmbition: 'Building an interactive software demonstration prototype and testing it with a municipal collection partner in Lagos.'
    },
    relatedWritingIds: ['bio-conscious-whitepaper', 'essay-digital-material-passports'],
    externalLinks: [
      {
        label: 'System Architecture Specification',
        type: 'concept',
        note: 'Specification draft under development'
      }
    ]
  },
  {
    id: 'circlr',
    slug: 'circlr',
    title: 'CIRCLR',
    category: 'Environmental Action & Civic Innovation',
    status: 'Early-stage product development concept',
    oneLiner: 'Developing a platform concept that connects communities, organizations, businesses, and institutions to environmental initiatives.',
    image: '/src/assets/images/hero_industrial_ecology_1792873220850.jpg',
    problem: 'Grassroots environmental initiatives—such as urban waterway clearances, community tree canopies, and neighborhood plastic sorting drives—frequently stall due to disconnected civic ecosystems. Community organizers struggle to obtain formal municipal permits, while corporate CSR sponsors and ESG funds search for verified, locally grounded initiatives with measurable community ownership. The resulting friction leaves high-impact local actions unfunded and uncoordinated.',
    coreHypothesis: 'A transparent coordination platform that unifies concern logging, localized project scoping, verified corporate micro-sponsorship, and civic volunteer mobilization can significantly reduce the coordination cost of urban environmental stewardship.',
    approach: [
      'Localized Concern Logging: Enabling citizens and community groups to document environmental hazards (illegal dumpsites, blocked drainage, tree canopy loss) with geotagged media.',
      'Project Co-Creation: Structured project templates that guide community champions through objective setting, safety protocols, and supply requirements.',
      'Institutional & Corporate Matching: Direct matching engine connecting verified community campaigns with corporate sustainability departments seeking accountable local interventions.',
      'Proof-of-Impact Documentation: Clear milestone verification and volunteer hours ledger to provide transparent auditing for sponsors and communities alike.'
    ],
    systemsAndStakeholders: {
      title: 'Civic-Corporate-Community Coordination Loop',
      description: 'Bridging local neighborhood associations, municipal environmental agencies, youth volunteers, and corporate sustainability teams.',
      flows: [
        'Community Champion: Documents local environmental intervention opportunity',
        'Municipal Liaison: Reviews safety and zoning alignment for smooth clearance',
        'Corporate Partner: Allocates targeted micro-grants directly tied to measurable milestones',
        'Volunteer Cohort: Participates with transparent tracking, equipment supply, and safety gear'
      ]
    },
    currentStage: 'Wireframe scoping, stakeholder interview formulation, and user-flow journey architecture. Early UX conceptualization.',
    nextQuestions: [
      'What governance mechanism prevents corporate sponsors from co-opting community priorities for performative marketing?',
      'How can the platform operate reliably in areas with intermittent internet connectivity through offline-first design?',
      'What metrics provide credible impact verification without imposing administrative burdens on community volunteers?'
    ],
    scopeNote: {
      established: 'Wireframes, core user workflows, database entity-relationship conceptual model, and problem framing.',
      currentResearch: 'Analyzing grassroots mobilization case studies and municipal approval workflows in Lagos urban districts.',
      futureAmbition: 'Developing an open-source alpha web application and piloting a localized community initiative in collaboration with local environmental clubs.'
    },
    relatedWritingIds: ['rn-civic-environmental-coordination'],
    externalLinks: [
      {
        label: 'Platform User Journey Wireframes',
        type: 'concept',
        note: 'Early prototype mockups in repository'
      }
    ]
  },
  {
    id: 'bioconscious-design',
    slug: 'bioconscious-design',
    title: 'Bio-conscious Design Thinking for Circular Economy',
    category: 'Bio-conscious Design & Material Innovation',
    status: 'Independent White Paper (2026)',
    oneLiner: 'Proposing a foundational synthesis between biological morphology, material innovation, lifecycle engineering, and industrial closed-loop recovery.',
    image: '/src/assets/images/bioconscious_cover_1792873221192.jpg',
    problem: 'Industrial design has historically treated natural forms as mere visual metaphors (aesthetic biomimicry) while relying on synthetic petroleum chemistries, permanent composite laminates, and un-disassemblable joinery that make post-use recycling impossible. Nature, conversely, manufactures under ambient conditions using a restricted palette of benign polymers (cellulose, chitin, lignin, keratin) structured with nested hierarchical geometry to yield superior structural resilience.',
    coreHypothesis: 'By uniting the biological principles of structural hierarchy, ambient synthesis, and non-toxic nutrient cycles with modern modular mechanical engineering, industrial products can be engineered to disassemble completely into biological nutrients or technical closed-loops.',
    approach: [
      'Biomimetic Structural Mechanics: Translating cellular honeycomb, vascular branching, and helicoidal fibers into lightweight modular components.',
      'Benign Material Formulation: Prioritizing compostable agricultural residues (cassava starch, bagasse, oil palm fronds) as structural matrices.',
      'Design for De-manufacturing: Eliminating permanent polyurethane adhesives in favor of mechanical interlocks, reversible fasteners, and thermal release joints.',
      'Dual-Nutrient Infrastructure: Delineating strict biological metabolic cascades from high-grade technical re-manufacturing loops.'
    ],
    systemsAndStakeholders: {
      title: 'Ecological & Industrial Lifecycle Architecture',
      description: 'Mapping biological and industrial cycles inspired by McDonough-Braungart Cradle to Cradle and Janine Benyus Biomimicry principles.',
      flows: [
        'Biological Metabolism: Agricultural by-products → Bio-polymer compounding → Product service life → Composting / Anaerobic digestion → Soil nutrient restoration',
        'Technical Metabolism: Pure technical alloys & mono-polymers → Reversible modular joinery → Rapid mechanical disassembly → Direct closed-loop remanufacturing'
      ]
    },
    currentStage: 'Completed independent white paper monograph (2026). Currently engaging in academic dialogue, literature dissemination, and exploring applied design translation.',
    nextQuestions: [
      'How do ambiently synthesized bio-composites perform under West African tropical humidity and temperature cycles over extended lifespans?',
      'What economic subsidies or extended producer fees are required to bridge the initial price gap between virgin plastics and emergent agricultural biopolymers?',
      'How can modular joinery be standardized across competing consumer hardware brands to avoid proprietary lock-in?'
    ],
    scopeNote: {
      established: 'Complete 2026 white paper monograph featuring 4 detailed chapters, theoretical diagrams, and taxonomical matrices.',
      currentResearch: 'Developing an open interactive web reader and modular design checklist for industrial engineering students.',
      futureAmbition: 'Establishing laboratory material testing collaborations to physically test agricultural residue composite formulations.'
    },
    relatedWritingIds: ['bio-conscious-whitepaper'],
    externalLinks: [
      {
        label: 'Read Full White Paper (Interactive Monograph)',
        type: 'whitepaper',
        url: '#research'
      }
    ]
  }
];
