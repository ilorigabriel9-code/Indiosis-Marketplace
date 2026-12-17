export type Page =
  | 'home'
  | 'projects'
  | 'project-detail'
  | 'research'
  | 'about'
  | 'contact'
  | 'journal'
  | 'journal-video'
  | 'journal-series'
  | 'journal-episode'
  | 'journal-note'
  | 'admin-login'
  | 'admin-dashboard'
  | 'admin-content-new'
  | 'admin-content-edit';

export * from './journal';

export interface Project {
  id: string;
  slug: string;
  title: string;
  category: string;
  status: string;
  oneLiner: string;
  image: string;
  problem: string;
  coreHypothesis: string;
  approach: string[];
  systemsAndStakeholders: {
    title: string;
    description: string;
    flows: string[];
  };
  currentStage: string;
  nextQuestions: string[];
  scopeNote: {
    established: string;
    currentResearch: string;
    futureAmbition: string;
  };
  relatedWritingIds: string[];
  externalLinks?: {
    label: string;
    url?: string;
    type: 'concept' | 'repository' | 'whitepaper';
    note?: string;
  }[];
}

export interface ResearchItem {
  id: string;
  title: string;
  category: 'White Papers' | 'Research Notes' | 'Essays & Articles' | 'Systems Diagrams' | 'Reading Lists';
  date?: string;
  status: 'Published' | 'In Progress' | 'Forthcoming Placeholder' | 'Working Draft';
  summary: string;
  readingTime?: string;
  tags: string[];
  documentUrl?: string;
  fullContent?: {
    abstract: string;
    sections: {
      heading: string;
      body: string[];
      diagramOrKeyPoints?: string[];
    }[];
    conclusion: string;
  };
}

export interface ContactSubmission {
  name: string;
  email: string;
  enquiryType: string;
  message: string;
}
