// Bilingual text: [Bahasa Indonesia, English]. Inline markup: `symbols`, **bold**, $inline KaTeX$.
export type Bi = readonly [string, string];
export type LabId = 'analyzer' | 'derive' | 'lba' | 'membership';
export type ChapterId = 'understand' | 'compare' | 'derive' | 'recognize';
export type FigureKey =
  | 'alphabet'
  | 'grammar-parts'
  | 'derivation-steps'
  | 'context-window'
  | 'context-need'
  | 'noncontracting'
  | 'machines'
  | 'comparison'
  | 'hierarchy'
  | 'pumping'
  | 'rule-anatomy'
  | 'occurrences'
  | 'abc-roles'
  | 'walkthrough'
  | 'growth'
  | 'lba-anatomy'
  | 'bounds'
  | 'configuration'
  | 'lba-run'
  | 'csg-lba';

export interface Section {
  id: string;
  title: Bi;
  question: Bi;
  intuition: Bi[];
  formal?: Bi[];
  math?: string[];
  analogy?: Bi;
  figure?: FigureKey;
  caption?: Bi;
  example?: { title: Bi; steps: Bi[]; math?: string[] };
  misconceptions?: { wrong: Bi; right: Bi }[];
  guided?: { prompt: Bi; hint: Bi; solution: Bi };
  exercise?: { prompt: Bi; solution: Bi };
  advanced?: { title: Bi; body: Bi[]; math?: string[] };
  summary: Bi[];
  refs: string[];
  lab?: LabId;
}

export interface Chapter {
  id: ChapterId;
  n: string;
  verb: Bi;
  title: Bi;
  question: Bi;
  lead: Bi;
  formula: string;
  color: string;
  lab: LabId;
  sections: Section[];
}
