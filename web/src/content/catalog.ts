export const modules = [
  { id: 'foundation', title: 'Foundations of Formal Language', topics: 8, color: '#e6dfcb' },
  { id: 'csg', title: 'Context-Sensitive Grammar', topics: 12, color: '#f8d541' },
  { id: 'ug', title: 'Unrestricted Grammar', topics: 10, color: '#d2bde9' },
  { id: 'tm', title: 'Turing Machine', topics: 16, color: '#a9c9f1' },
  { id: 'cc', title: 'Computational Complexity', topics: 18, color: '#bbd9a0' },
] as const;
export const labs = [
  'analyzer',
  'derive',
  'lba',
  'tm',
  'halting',
  'turingtest',
  'complexity',
  'tsp',
  'subset',
  'color',
] as const;
// Counts describe planned curriculum, not completed lessons.
