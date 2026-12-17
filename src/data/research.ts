import { ResearchItem } from '../types';

export const RESEARCH_ITEMS: ResearchItem[] = [
  {
    id: 'bio-conscious-whitepaper',
    title: 'Bio-conscious Design Thinking for Circular Economy',
    category: 'White Papers',
    date: 'March 2026',
    status: 'Published',
    readingTime: '18 min read',
    tags: ['Biomimicry', 'Circular Economy', 'Material Science', 'Modular Engineering', 'Industrial Ecology'],
    summary: 'An independent white paper proposing an integrated framework that bridges biological morphology, ambient material synthesis, and circular de-manufacturing infrastructure.',
    fullContent: {
      abstract: 'Traditional industrial manufacturing remains rooted in an extractive, linear paradigm: high-temperature, high-pressure synthesis of synthetic petrochemical compounds assembled with irreversible adhesives. When these goods reach the end of their operational utility, their composite structures resist physical separation, resulting in landfill accumulation or downcycling. This white paper presents Bio-conscious Design Thinking—a foundational approach that operationalizes biological principles (cellular structural hierarchy, non-toxic ambient chemistry, and closed metabolic cycles) within industrial product architecture. By harmonizing material selection with reversible modular joinery and dual-nutrient recovery infrastructure, we demonstrate how industrial production can transition from nature-depleting exploitation toward regenerative ecological symbiosis.',
      sections: [
        {
          heading: 'Chapter 1: The Linear Legacy & The False Biomimicry Paradox',
          body: [
            'For over two centuries, industrial engineering has treated natural forms predominantly as superficial aesthetic inspiration—a practice known as cosmetic biomimicry. Streamlined vehicle fuselages, leaf-shaped plastic solar casings, and organic architectural silhouettes borrow nature’s aesthetic without adopting its underlying metabolic laws.',
            'Nature achieves immense strength, flexibility, and thermal regulation not through infinite elemental combinations or energy-intensive synthetic polymers, but through geometric and structural hierarchy. A natural bone or timber stem utilizes simple organic building blocks—calcium phosphate, collagen, cellulose, lignin—arranged in nested micro-architectures that distribute mechanical load with minimal material mass.',
            'In contrast, modern consumer appliances and electronics combine dozens of immiscible plastic resins, hazardous fire retardants, and permanent thermoset glues. The result is structural opacity: once assembled, products become permanent waste artifacts that cannot be returned to biological soil nor recovered economically in technical smelters.'
          ],
          diagramOrKeyPoints: [
            'Cosmetic Biomimicry: Superficial organic styling layered over linear petroleum substrates.',
            'Functional Bio-conscious Design: Integrating ambient synthesis, structural hierarchy, and pure metabolic loops.',
            'The Structural Hierarchy Principle: Substituting chemical complexity with spatial and geometric engineering.'
          ]
        },
        {
          heading: 'Chapter 2: Principles of Bio-conscious Material Innovation',
          body: [
            'To build products compatible with living systems, material selection must precede geometry. Bio-conscious material design adheres to four non-negotiable criteria:',
            '1. Ambient Synthesis: Favoring materials formed under atmospheric pressure and moderate temperatures, drastically reducing embodied process energy.',
            '2. Metabolic Segregation: Explicitly assigning every component to either the Biological Nutrient cycle (compostable, non-toxic, soil-enriching) or the Technical Nutrient cycle (high-grade alloys and mono-polymers that circulate indefinitely).',
            '3. Agricultural Residue Valorization: Converting regional agricultural by-products (such as cassava peels, bagasse, coconut husks, and oil palm residues abundant in West Africa) into structural biocomposites.',
            '4. Chemical Transparency: Total disclosure of additive chemistries, banning halogenated flame retardants, PFAS coatings, and toxic plasticizers that poison recycling streams.'
          ],
          diagramOrKeyPoints: [
            'Biological Nutrients: 100% biodegradable polymers returning safely to ecological food webs.',
            'Technical Nutrients: High-purity metals and mono-plastics engineered for zero-loss circular cascades.',
            'Elimination of Monstrous Hybrids: Preventing un-separable combinations of synthetic and organic materials.'
          ]
        },
        {
          heading: 'Chapter 3: Lifecycle Architecture & Design for De-Manufacturing',
          body: [
            'A sustainable material is useless if locked into an irreversible assembly. Bio-conscious Design introduces a rigorous de-manufacturing hierarchy:',
            'Mechanical Interlocking Over Chemical Bonding: Components must snap, slide, or latch together using reversible geometries rather than permanent epoxy adhesives or ultrasonic welds.',
            'Thermal-Release Fasteners: Employing bio-derived shape-memory or thermally sensitive fasteners that release components when heated to specific recovery thresholds, enabling instantaneous automated disassembly.',
            'Modular Standardization: Standardizing chassis dimensions, power delivery interfaces, and mounting points across industrial generations, ensuring that individual sub-assemblies can be upgraded without discarding the host apparatus.'
          ],
          diagramOrKeyPoints: [
            'Level 1: Tool-free user maintenance and component replacement.',
            'Level 2: Standardized mechanical fastener release under 90 seconds.',
            'Level 3: Automated batch disaggregation in municipal circular depots.'
          ]
        },
        {
          heading: 'Chapter 4: Grounding in the African Context & Industrial Transformation',
          body: [
            'In emerging economies, and particularly across Sub-Saharan Africa, industrialization cannot follow the historic Western model of hyper-consumption followed by retroactive environmental remediation.',
            'African nations possess a decisive structural opportunity: because legacy heavy-industrial infrastructure is not yet fully locked in, new industrial manufacturing zones can leapfrog directly to circular, bio-conscious models.',
            'Furthermore, the continent possesses vast agricultural biomass that can anchor domestic bio-material industries, reducing reliance on expensive imported petroleum resins while generating resilient rural and urban value chains.',
            'Achieving this vision requires bold policy coordination: establishing standards for secondary raw materials, mandating Extended Producer Responsibility with authentic material traceability, and incentivizing industrial symbiosis clusters.'
          ],
          diagramOrKeyPoints: [
            'The Leapfrog Advantage: Bypassing 20th-century linear industrial lock-in.',
            'Decentralized Biomaterial Processing: Turning regional agricultural residues into local structural wealth.',
            'Policy Interventions: Aligning fiscal incentives with circular recovery rates.'
          ]
        }
      ],
      conclusion: 'Industrial progress does not need to wage war against the biosphere. By interrogating our fundamental assumptions about material synthesis, product assembly, and recovery systems through the lens of living systems, we can engineer an industrial economy that enriches both human society and the living planet.'
    }
  },
  {
    id: 'rn-industrial-symbiosis-nigeria',
    title: 'Industrial Symbiosis in Sub-Saharan African Manufacturing Hubs: Opportunities, Constraints, and Infrastructure',
    category: 'Research Notes',
    status: 'In Progress',
    readingTime: 'Working draft',
    tags: ['Industrial Symbiosis', 'Manufacturing', 'West Africa', 'Resource Accounting'],
    summary: 'Investigating the practical feasibility of by-product and energy exchange across manufacturing clusters in Lagos and Ogun State, identifying key informational and logistical barriers.'
  },
  {
    id: 'rn-see-framework-primer',
    title: 'Operationalizing the SEE Framework: Sufficiency, Effectiveness, and Efficiency in Applied Sustainability',
    category: 'Research Notes',
    status: 'In Progress',
    readingTime: 'Working draft',
    tags: ['SEE Framework', 'Methodology', 'Systems Thinking', 'Policy'],
    summary: 'A foundational primer detailing the philosophical rationale, mathematical balancing, and decision matrices that differentiate the SEE framework from conventional eco-efficiency metrics.'
  },
  {
    id: 'essay-efficiency-paradox',
    title: 'The Rebound Dilemma: Why Resource Efficiency Alone Will Not Save the Biosphere',
    category: 'Essays & Articles',
    status: 'Working Draft',
    readingTime: 'Draft in review',
    tags: ['Jevons Paradox', 'Ecological Economics', 'Industrial Policy'],
    summary: 'An analytical critique examining how technological gains in resource productivity routinely accelerate aggregate extraction unless counterbalanced by absolute sufficiency limits.'
  },
  {
    id: 'essay-digital-material-passports',
    title: 'Digital Material Passports in Fragmented Value Chains',
    category: 'Essays & Articles',
    status: 'Forthcoming Placeholder',
    tags: ['Material Passports', 'Supply Chains', 'Traceability', 'EPR'],
    summary: 'A forthcoming exploration of how open data protocols and decentralized serialization can bridge informal waste reclamation networks with formal secondary processing mills.'
  },
  {
    id: 'diagram-metabolic-resource-flow',
    title: 'Macro-Industrial Metabolic Cascade: From Biomass Extraction to Closed Loop',
    category: 'Systems Diagrams',
    status: 'Published',
    readingTime: 'Interactive schematic',
    tags: ['Systems Diagram', 'Material Flow Analysis', 'Feedback Loops'],
    summary: 'A comprehensive systems diagram illustrating circular loops, leakages, and leverage points across extraction, refining, production, distribution, consumption, and cascading recovery.'
  },
  {
    id: 'reading-list-foundations',
    title: 'Foundational Readings in Industrial Ecology, Systems Dynamics, and Biomimicry',
    category: 'Reading Lists',
    status: 'Published',
    readingTime: 'Curated list',
    tags: ['Bibliography', 'Systems Theory', 'Ecology'],
    summary: 'An annotated selection of pivotal texts, papers, and institutional frameworks that have shaped my perspective on industrial systems transformation.'
  }
];

export const FOUNDATIONAL_READINGS = [
  {
    author: 'Donella H. Meadows',
    title: 'Thinking in Systems: A Primer',
    year: '2008',
    note: 'Essential grounding for identifying system leverage points, stocks, flows, and the critical role of information feedback delays.'
  },
  {
    author: 'Janine M. Benyus',
    title: 'Biomimicry: Innovation Inspired by Nature',
    year: '1997',
    note: 'The foundational text reframing nature not as a warehouse of materials, but as a mentor of structural design and ambient chemistry.'
  },
  {
    author: 'Robert U. Ayres & Leslie W. Ayres',
    title: 'A Handbook of Industrial Ecology',
    year: '2002',
    note: 'Rigorous reference establishing industrial metabolism, thermodynamic efficiency limits, and material flow accounting.'
  },
  {
    author: 'Marian R. Chertow',
    title: 'Industrial Symbiosis: Literature and Taxonomy',
    year: '2000',
    note: 'The seminal taxonomy establishing the 3-2 heuristic for defining authentic multi-firm symbiotic resource exchanges.'
  },
  {
    author: 'William McDonough & Michael Braungart',
    title: 'Cradle to Cradle: Remaking the Way We Make Things',
    year: '2002',
    note: 'The critical differentiation between biological and technical metabolisms and the rejection of mere "eco-efficiency" in favor of eco-effectiveness.'
  }
];
