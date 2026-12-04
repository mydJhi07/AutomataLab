export const labDescriptions: Record<string, string> = {
  analyzer: 'Classify production forms',
  derive: 'Rewrite one occurrence at a time',
  lba: 'Explore a bounded work tape',
  tm: 'Run a read/write machine',
  halting: 'Investigate halting and looping',
  turingtest: 'Explore the imitation game',
  complexity: 'Compare growth functions',
  tsp: 'Search for a tour',
  subset: 'Search and verify certificates',
  color: 'Color the vertices of a graph',
};
export const glossaryEntries: Record<string, [string, string]> = {
  Alphabet: ['A finite, nonempty set of symbols.', 'foundation/1'],
  String: ['A finite sequence of symbols.', 'foundation/1'],
  Grammar: ['A production system that derives terminal words from a start symbol.', 'foundation/4'],
  'Production rule': ['A permitted replacement of one substring with another.', 'foundation/5'],
  Terminal: ['A symbol in the output alphabet.', 'foundation/3'],
  Nonterminal: ['A grammatical variable that may occur in an intermediate form.', 'foundation/3'],
  LBA: ['A Turing machine whose working space is bounded linearly in input length.', 'csg/8'],
  Decider: ['A machine that correctly answers membership and halts on every input.', 'tm/9'],
  Recognizer: [
    'A machine accepting every member in finite time. On nonmembers it may reject or diverge.',
    'tm/10',
  ],
  P: ['Decision problems solvable in deterministic polynomial time.', 'cc/11'],
  NP: [
    'Decision problems with polynomial-size yes certificates verifiable in polynomial time.',
    'cc/12',
  ],
  'NP-Hard': [
    'At least as hard as every problem in NP under polynomial-time many-one reductions.',
    'cc/13',
  ],
  'NP-Complete': ['Decision problems in both NP and NP-hard.', 'cc/14'],
};
export const chapterNotes: Record<
  string,
  {
    desc: string;
    intro: string;
    definition: string;
    analogy: string;
    example: string;
    extra: string;
  }
> = {
  foundation: {
    desc: 'Alphabets, strings, grammars and recognizers.',
    intro:
      'A formal language is a set of strings over an alphabet. Grammars generate members; automata recognize them.',
    definition:
      'For an alphabet Σ, Σ* contains every finite string over Σ, including ε. A language L is a subset of Σ*.',
    analogy:
      'An alphabet supplies the building blocks. A membership condition selects which arrangements belong to the language.',
    example:
      'With S → aS or b, derive S ⇒ aS ⇒ aaS ⇒ aab. Each use of the recursive rule contributes one leading a.',
    extra:
      'Regular, context-free, context-sensitive and Turing-recognizable languages form a strictly increasing hierarchy under compatible ε conventions.',
  },
  csg: {
    desc: 'Production rules whose use depends on context.',
    intro:
      'Context-sensitive grammars generate Type 1 languages. They can synchronize three ordered blocks of equal length, beyond the expressive power of context-free grammars.',
    definition:
      'A contextual rule αAβ → αγβ preserves the surrounding strings and replaces A with a nonempty string γ. Noncontracting grammars generate the same language class under matching ε conventions.',
    analogy:
      'A replacement may require specific neighbors on both sides. Only those exact contexts authorize the rewrite.',
    example:
      'S ⇒ aSBC ⇒ aaBCBC ⇒ aaBBCC ⇒ aabBCC ⇒ aabbCC ⇒ aabbcC ⇒ aabbcc. Each step applies one production without shortening the form.',
    extra:
      'Nondeterministic linear bounded automata recognize exactly the context-sensitive languages. The demo is a deterministic recognizer for one example language.',
  },
  ug: {
    desc: 'The most general production syntax in the Chomsky hierarchy.',
    intro:
      'A Type 0 grammar permits any right-hand string, including ε. At least one nonterminal must occur on the left.',
    definition:
      'For terminal alphabet Σ and variables V, a rule u → v requires u ∈ (V ∪ Σ)* V (V ∪ Σ)* and v ∈ (V ∪ Σ)*.',
    analogy:
      'A rewrite system may expand, shorten or erase a selected segment. Its productions determine exactly which edits are legal.',
    example:
      'S ⇒ AB ⇒ A ⇒ a uses AB → A to shorten an intermediate form. The generated singleton can still be regular.',
    extra:
      'Type 0 languages are exactly the Turing-recognizable languages. A recognizer can diverge on a nonmember.',
  },
  tm: {
    desc: 'A mathematical machine for reading, writing and computing.',
    intro:
      'A Turing machine uses a tape, a read/write head, finite control and a transition function. The model lets us examine algorithms and the limits of computation.',
    definition:
      'M = (Q, Σ, Γ, δ, q₀, qaccept, qreject). A transition changes the state, writes a tape symbol and moves the head.',
    analogy:
      'Think of a controller moving one cell at a time along a notebook that can be extended. Only the scanned cell can be rewritten in a step.',
    example:
      'Starting on 111, repeatedly replace 1 with 0 and move right. Reading the first blank triggers acceptance and leaves 000 on the tape.',
    extra:
      'Deciders always halt. Recognizers need only accept members in finite time. The Turing Test concerns observable conversation and asks a different question.',
  },
  cc: {
    desc: 'Measure computational time and space.',
    intro:
      'Complexity studies how resource requirements grow with the length of the input encoding. Decision problems can be represented as languages of yes instances.',
    definition:
      'T(n) measures time and S(n) space under a specified model. P admits deterministic polynomial-time decisions. NP admits polynomial-time verification of polynomial-size yes certificates.',
    analogy:
      'A proposed route can be checked against a distance budget by adding its edge costs. Finding a qualifying route is a separate search task.',
    example:
      'At n=10, n²=100, 2ⁿ=1024 and n!=3,628,800. These are representative function values, not measured runtimes.',
    extra:
      'A decision problem is NP-complete when it is both in NP and NP-hard. Whether P equals NP remains open.',
  },
};
