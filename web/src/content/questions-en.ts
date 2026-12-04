export interface EnglishQuestion {
  prompt: string;
  choices: string[];
  explanation: string;
}
export const englishQuestions: Record<string, EnglishQuestion> = {
  'csg-01': {
    prompt: 'Which rule shortens a sentential form?',
    choices: ['aB → ab', 'AB → A', 'S → aBC', 'CB → BC'],
    explanation: 'AB → A replaces two symbols with one, violating ordinary noncontraction.',
  },
  'csg-02': {
    prompt: 'Which machine model recognizes exactly the context-sensitive languages?',
    choices: ['Finite automaton', 'PDA', 'Nondeterministic LBA', 'Calculator'],
    explanation:
      'A nondeterministic linear bounded automaton recognizes precisely the context-sensitive languages, with matching empty-input conventions.',
  },
  'csg-03': {
    prompt: 'Which language is context-sensitive but not context-free?',
    choices: ['a*', '{aⁿbⁿ : n ≥ 1}', '{aⁿbⁿcⁿ : n ≥ 1}', '{a,b}'],
    explanation:
      'The three ordered blocks require three equal counts. An LBA can mark matched triples; the context-free pumping lemma rules out a CFG.',
  },
  'csg-04': {
    prompt: 'In xAy → xBy, which symbols provide the preserved context?',
    choices: ['x and y', 'A and B', 'Only B'],
    explanation: 'The occurrence of A changes to B only between the specified x and y.',
  },
  'csg-05': {
    prompt: 'Apply S → aBC once to S. How long is the resulting form?',
    choices: ['1', '3', '2'],
    explanation: 'The terminal a and the two nonterminals B,C each occupy one position.',
  },
  'csg-06': {
    prompt: 'What changes in CB → BC when both symbols are nonterminals?',
    choices: ['The terminal count', 'The string length', 'The order of the markers'],
    explanation: 'The same two markers swap positions. Length and symbol counts stay fixed.',
  },
  'csg-07': {
    prompt: 'When does the Type 1 convention used here allow S → ε?',
    choices: [
      'S occurs on no right-hand side',
      'Every variable may be erased',
      'S also appears on a right-hand side',
    ],
    explanation:
      'Isolating the start symbol permits the empty word without allowing erasure inside a longer derivation.',
  },
  'csg-08': {
    prompt: 'At which one-based position does CB match aaBCBC?',
    choices: ['3', '4', '5'],
    explanation: 'Positions four and five contain C then B. Rewriting gives aaBBCC.',
  },
  'csg-09': {
    prompt: 'Apply aB → ab once to aaBBCC. What is the result?',
    choices: ['aabbCC', 'aaBbCC', 'aabBCC'],
    explanation: 'Only the B adjacent to the second a is rewritten.',
  },
  'csg-10': {
    prompt:
      'How many displayed positions does the demo LBA use for six input symbols and two end markers?',
    choices: ['8', '6', '12'],
    explanation: 'There are six data cells and a marker at each end.',
  },
  'csg-11': {
    prompt: 'Which input has equal symbol counts but is rejected by the three-block LBA?',
    choices: ['abc', 'abccba', 'aabbcc'],
    explanation: 'All a symbols must precede every b, and all b symbols must precede every c.',
  },
  'csg-12': {
    prompt: 'If input length triples, how does the fixed bound cn change?',
    choices: ['cn²', 'cⁿ', '3cn'],
    explanation:
      'Substitute 3n for n. The space bound says nothing directly about the number of steps.',
  },
  'csg-13': {
    prompt: 'Does AB → BA literally preserve a context around a single rewritten symbol?',
    choices: [
      'No, both positions change',
      'Yes, because the length stays fixed',
      'Yes, because there are only two symbols',
    ],
    explanation:
      'It is noncontracting. Equivalence of the language classes does not make their production syntax identical.',
  },
  'csg-14': {
    prompt: 'One branch of a nondeterministic LBA rejects. What follows?',
    choices: [
      'The input must be rejected',
      'Another branch may still accept',
      'Every branch must reject',
    ],
    explanation:
      'Acceptance needs one accepting computation. One rejecting branch cannot settle that question.',
  },
  'csg-15': {
    prompt:
      'With q states, n head positions and g tape symbols, which bounds the configuration count for n ≥ 1?',
    choices: ['q+n+g', 'q·g·n² in every case', 'q·n·gⁿ'],
    explanation: 'Choose a state, a head position and one symbol at each of the n cells.',
  },
  'csg-16': {
    prompt: 'How can NLBA membership be decided despite looping branches?',
    choices: [
      'Search its finite configuration graph with a visited set',
      'Follow one branch forever',
      'Reject after n steps',
    ],
    explanation:
      'A fixed input bounds space. Reachability search processes each configuration at most once.',
  },
  'csg-17': {
    prompt:
      'A noncontracting grammar generates only the word a. What is the smallest language class listed that contains its language?',
    choices: ['Exclusively context-sensitive', 'Regular', 'Unrecognizable'],
    explanation:
      'A finite automaton can recognize a singleton. Grammar syntax gives an upper bound on the required model.',
  },
  'csg-18': {
    prompt:
      'Can a noncontracting grammar without an ε exception derive a length-six target from a length-seven form?',
    choices: ['Yes, by permutation', 'Yes, if the target is terminal', 'No'],
    explanation: 'Every subsequent form has length at least seven by induction.',
  },
  'csg-19': {
    prompt: 'What does one deterministic LBA for aⁿbⁿcⁿ establish?',
    choices: [
      'This language is recognizable deterministically in linear space',
      'Every NLBA has an equivalent DLBA',
      'All context-sensitive languages are regular',
    ],
    explanation:
      'It establishes a result about one language. It does not resolve the general deterministic versus nondeterministic linear-space question.',
  },
  'csg-20': {
    prompt: 'After k successful matching rounds, how many X, Y and Z markers exist?',
    choices: ['k markers in total', 'k of each', '3k of each'],
    explanation: 'Each completed round marks exactly one of each kind, starting from zero.',
  },
  'ug-01': {
    prompt: 'What must the left side of a Type 0 production contain?',
    choices: [
      'At least one nonterminal',
      'Only terminals',
      'Always the empty word',
      'Exactly one terminal',
    ],
    explanation: 'At least one symbol on the left must belong to the nonterminal alphabet.',
  },
  'ug-02': {
    prompt: 'Which listed grammar form admits AB → A?',
    choices: ['Regular', 'Context-free', 'Noncontracting', 'Unrestricted'],
    explanation: 'The left side contains two variables and the right side is shorter.',
  },
  'ug-03': {
    prompt: 'Which class is exactly generated by Type 0 grammars?',
    choices: [
      'Regular languages',
      'Turing-recognizable languages',
      'All languages',
      'Finite languages',
    ],
    explanation: 'Unrestricted derivations and Turing recognition characterize the same class.',
  },
  'ug-04': {
    prompt: 'What does the right side ε in AB → ε mean?',
    choices: [
      'Write a literal epsilon character',
      'Terminate every derivation',
      'Delete the chosen occurrence of AB',
    ],
    explanation: 'The replacement has zero symbols. The surrounding context survives.',
  },
  'ug-05': {
    prompt: 'When is a derived form a word of the generated language?',
    choices: [
      'It is reachable from S and contains only terminals',
      'When S occurs again',
      'After at least two steps',
    ],
    explanation: 'A finite derivation from the start symbol must reach a terminal word.',
  },
  'ug-06': {
    prompt: 'Which production increases length?',
    choices: ['AB → c', 'A → Ba', 'AB → BA'],
    explanation: 'A is one symbol and Ba has two. The other productions shrink or preserve length.',
  },
  'ug-07': {
    prompt: 'With AB → c, what can one step produce from ABAB?',
    choices: ['Only cc', 'Only c', 'cAB or ABc'],
    explanation: 'Either occurrence may be selected, but a step replaces only one.',
  },
  'ug-08': {
    prompt: 'What stays as outside context in xABy ⇒ xCy using AB → C?',
    choices: ['x and y', 'A and B', 'Only C'],
    explanation: 'The prefix x and suffix y lie outside the replaced substring.',
  },
  'ug-09': {
    prompt: 'Which Type 0 rule is legal when A is the only nonterminal?',
    choices: ['ab → A', 'aA → ε', 'ε → A'],
    explanation: 'Only aA contains a nonterminal on its left side.',
  },
  'ug-10': {
    prompt: 'What language is generated using only S → AB, AB → A and A → a?',
    choices: ['{ε,a}', 'Every aⁿ', '{a}'],
    explanation:
      'The only terminal derivation ends in a. Shrinking AB does not erase the remaining variable.',
  },
  'ug-11': {
    prompt: 'How can a recognizer search derivations of a finite grammar?',
    choices: [
      'Explore all derivations fairly by increasing depth',
      'Always follow the first rule',
      'Wait for every branch to halt',
    ],
    explanation: 'Every level is finite. Any finite derivation is eventually examined.',
  },
  'ug-12': {
    prompt: 'Why can naive depth-first search miss S ⇒ a when S → S and S → a are available?',
    choices: ['a is not terminal', 'It can follow S → S forever', 'The grammar is invalid'],
    explanation: 'A nonterminating branch can prevent exploration of a sibling at depth one.',
  },
  'ug-13': {
    prompt: 'An enumerator prints w twice. What happens to its language?',
    choices: ['It becomes a multiset', 'w must be rejected', 'Membership is unchanged'],
    explanation: 'The language is the set of words printed. Repetitions do not add new members.',
  },
  'ug-14': {
    prompt:
      "If every production's left side consists of exactly one nonterminal, which restriction holds?",
    choices: ['Context-free', 'Right-linear', 'Noncontracting'],
    explanation:
      'A CFG allows arbitrary right sides, including ε and strings with several variables.',
  },
  'ug-15': {
    prompt:
      'Breadth-first search stops at its depth cap of 12 without finding the target. Which conclusion is justified?',
    choices: [
      'The target is impossible',
      'The completed search found no witness',
      'The language is empty',
    ],
    explanation: 'A longer derivation may exist beyond the cap.',
  },
  'ug-16': {
    prompt: 'Given recognizers for L and its complement, how can we decide L?',
    choices: [
      'Wait for the first to reject',
      'Run both for one step only',
      'Alternate steps until one accepts',
    ],
    explanation:
      'Every input belongs to exactly one side. Its recognizer accepts after finitely many scheduled steps.',
  },
  'ug-17': {
    prompt: 'Why is target length an unsound cap on Type 0 intermediate length?',
    choices: [
      'A derivation can expand and later contract',
      'Every rule increases length',
      'The target must contain a variable',
    ],
    explanation:
      'For example S ⇒ AB ⇒ A ⇒ a needs an intermediate of length two for a target of length one.',
  },
  'ug-18': {
    prompt: 'How can we recognize the union of two recognizable languages?',
    choices: [
      'Wait for both machines to reject',
      'Alternate both simulations and accept if either accepts',
      'Always select the faster machine',
    ],
    explanation:
      'On a member, fair scheduling eventually reaches at least one accepting computation.',
  },
  'ug-19': {
    prompt: 'What does a configuration encode in a grammar simulation of a TM?',
    choices: [
      'Only input length',
      "The machine designer's name",
      'State, head and relevant tape contents',
    ],
    explanation: "Local rewrites can encode the machine's legal transitions from this information.",
  },
  'ug-20': {
    prompt: 'Why does some language over a nonempty finite alphabet have no unrestricted grammar?',
    choices: [
      'Finite grammar descriptions are countable but the set of languages is uncountable',
      'Only finitely many grammars exist',
      'All languages are enumerable',
    ],
    explanation:
      'Finite descriptions can be listed. The power set of the countably infinite set of words is uncountable.',
  },
  'tm-01': {
    prompt: 'What extra guarantee distinguishes a decider from a general recognizer?',
    choices: ['A longer tape', 'Halting on every input', 'Never writing', 'Never reading'],
    explanation: 'A decider reaches an answer on both members and nonmembers.',
  },
  'tm-02': {
    prompt: 'What does a transition specify?',
    choices: [
      'Only the output',
      'Only the initial state',
      'Next state, symbol to write and head motion',
      'The size of the computer',
    ],
    explanation:
      'A transition updates the control, writes at the scanned position and specifies the move.',
  },
  'tm-03': {
    prompt: "What does reaching the simulator's step limit prove?",
    choices: ['The machine must loop', 'It must reject', 'It must accept', 'None of these'],
    explanation: 'The observation stopped at a resource bound. Its later outcome remains unknown.',
  },
  'tm-04': {
    prompt: 'Where does the blank symbol belong under our convention?',
    choices: [
      'Always in the input alphabet',
      'Outside every alphabet',
      'In the tape alphabet but outside the input alphabet',
    ],
    explanation: 'The machine can read blank beyond the finite input, so blank is a tape symbol.',
  },
  'tm-05': {
    prompt: "What determines a deterministic machine's next rule?",
    choices: [
      'State and currently scanned symbol',
      'Only the length of its history',
      'The number of final states',
    ],
    explanation: 'The transition table has at most one entry per state and scanned symbol.',
  },
  'tm-06': {
    prompt: 'On a two-way tape a head at 0 moves left. Where is it now?',
    choices: ['Always 0', '−1', 'At the input length'],
    explanation: 'Integer coordinates extend one cell to the left of zero.',
  },
  'tm-07': {
    prompt: 'With δ(q,1)=(p,0,R), tape 11 and head 0, what follows one step?',
    choices: ['Tape 10, head 1, state p', 'Tape 01, head 0, state q', 'Tape 01, head 1, state p'],
    explanation: 'The machine writes at the old head position, then moves right into p.',
  },
  'tm-08': {
    prompt: 'What is binary 111 after incrementing?',
    choices: ['1000', '000', '1111'],
    explanation: 'The carry travels past all three ones and creates a leading one.',
  },
  'tm-09': {
    prompt: 'How should a deterministic editor handle two different rules for (q,0)?',
    choices: [
      'Keep the last rule',
      'Report an invalid configuration',
      'Execute both and add the results',
    ],
    explanation: 'A partial function cannot assign two distinct results to one argument.',
  },
  'tm-10': {
    prompt:
      'No rule exists for nonterminal state q while reading x. Which status does this simulator use?',
    choices: ['Accepted', 'Proven loop', 'Undefined transition'],
    explanation:
      'This convention distinguishes missing transitions from explicit accept and reject states.',
  },
  'tm-11': {
    prompt: 'A recognizer accepts w after 200 steps. What follows?',
    choices: ['w belongs to its language', 'The machine always halts', 'Every input is accepted'],
    explanation: 'Membership is defined by acceptance of that particular input.',
  },
  'tm-12': {
    prompt: 'What is a typical universal TM input?',
    choices: [
      'All possible answers',
      'An encoding of machine M and input w',
      'Only the state count',
    ],
    explanation: 'The universal machine decodes M and simulates its computation on w.',
  },
  'tm-13': {
    prompt:
      'What is the status of the claim that every effective procedure can be modeled by a TM?',
    choices: [
      'A theorem about all physical devices',
      'A proof of P = NP',
      'A thesis connecting effective procedures to a formal model',
    ],
    explanation:
      'The intuitive notion of effective calculation is connected to formal Turing computation.',
  },
  'tm-14': {
    prompt: 'What does a judge directly observe in a text-based imitation game?',
    choices: [
      'Conversational responses',
      "The participant's consciousness",
      "The brain's source code",
    ],
    explanation:
      'The exchange supplies behavioral observations. It does not directly reveal subjective experience.',
  },
  'tm-15': {
    prompt: 'Is returning to state q enough to prove a deterministic loop?',
    choices: ['Always', 'No, head position and tape must also match', 'Only on empty input'],
    explanation:
      'Without identical full configurations, the future sequence of transitions need not coincide.',
  },
  'tm-16': {
    prompt: 'Why is HALT recognizable?',
    choices: [
      'We know a time bound for every machine',
      'Reject after 100 steps',
      'Simulate M(w) and accept if it halts',
    ],
    explanation: 'A genuinely halting computation eventually supplies a finite witness.',
  },
  'tm-17': {
    prompt: 'In the diagonal proof, what does D do when the predictor says D(D) will halt?',
    choices: ['Loop forever', 'Confirm the prediction', 'Erase the input and accept'],
    explanation: 'D is constructed to contradict the prediction on its own description.',
  },
  'tm-18': {
    prompt:
      'A machine moves right forever on blanks without changing the tape. Does a full configuration recur?',
    choices: [
      'Yes after two steps',
      'No, the head position keeps changing',
      'Yes because the tape is unchanged',
    ],
    explanation:
      'A proof using the transition rule is possible, but identical-configuration detection cannot catch this run.',
  },
  'tm-19': {
    prompt: 'How can a decider for a language decide its complement?',
    choices: [
      'Reverse head motion',
      'Remove every transition',
      'Swap its accept and reject outcomes',
    ],
    explanation: 'Every computation still halts, with the opposite membership answer.',
  },
  'tm-20': {
    prompt: 'Why does a sparse tape suffice for any finite execution prefix?',
    choices: [
      'Only finitely many cells can be visited in finitely many steps',
      'A TM actually has bounded tape',
      'Every language is finite',
    ],
    explanation: 'Unstored cells are blank. One move per step bounds the part visited so far.',
  },
  'cc-01': {
    prompt: 'What does NP stand for?',
    choices: [
      'Not Polynomial',
      'Nondeterministic Polynomial Time',
      'Non-programmable',
      'New Problem',
    ],
    explanation: 'The abbreviation refers to nondeterministic polynomial time.',
  },
  'cc-02': {
    prompt: 'Which expression describes NP-complete decision problems?',
    choices: ['P ∩ NP', 'NP ∩ NP-hard', 'All optimization problems', 'Uncountable problems'],
    explanation: 'Completeness requires both membership in NP and NP-hardness.',
  },
  'cc-03': {
    prompt: 'Has P versus NP been resolved?',
    choices: ['Equality proved', 'Inequality proved', 'Still open', 'Impossible to formulate'],
    explanation: 'Whether every language in NP is in P remains an open problem.',
  },
  'cc-04': {
    prompt: 'How many bits encode 32 as 100000?',
    choices: ['32', '5', '6'],
    explanation: 'The leading one and five zeros occupy six positions.',
  },
  'cc-05': {
    prompt:
      'A loop scans a read-only array with one machine-word counter. How much auxiliary word space is needed?',
    choices: ['Θ(1)', 'Θ(n²)', 'Θ(n!)'],
    explanation:
      'The counter takes a constant number of words. A word holding an index can require logarithmically many bits.',
  },
  'cc-06': {
    prompt:
      'A linear search finds its target at the first position. How many element comparisons are made?',
    choices: ['n', '1', 'Always log₂ n'],
    explanation: 'The first successful comparison terminates the scan.',
  },
  'cc-07': {
    prompt: 'Which is a tight bound for T(n)=3n²+7n+4?',
    choices: ['Θ(n)', 'Θ(n³)', 'Θ(n²)'],
    explanation: 'For n≥1 the function is between 3n² and 14n².',
  },
  'cc-08': {
    prompt: 'How many halvings take 32 down to 1?',
    choices: ['5', '16', '6'],
    explanation: 'The sequence 32,16,8,4,2,1 has five transitions.',
  },
  'cc-09': {
    prompt: 'An inner loop runs i times for i=1 through n. What is the total?',
    choices: ['Exactly n²', 'n(n+1)/2', '2ⁿ'],
    explanation: 'Summing the first n positive integers gives n(n+1)/2.',
  },
  'cc-10': {
    prompt: 'Which question expresses decision TSP?',
    choices: [
      'What is the exact minimum cost?',
      'Print every tour',
      'Is there a tour costing at most K?',
    ],
    explanation: 'The threshold is part of the input and the requested answer is yes or no.',
  },
  'cc-11': {
    prompt: 'What should a Subset Sum certificate identify when values repeat?',
    choices: ['Selected indices', 'One distinct value only', 'Every permutation in order'],
    explanation: 'Indices distinguish equal-valued elements and prevent reusing one position.',
  },
  'cc-12': {
    prompt: 'What must a graph coloring verifier check?',
    choices: [
      'Each color is used equally often',
      'Every color is allowed and adjacent endpoints differ',
      'The edge count is minimal',
    ],
    explanation: 'Check the labels of all vertices and check every edge for a conflict.',
  },
  'cc-13': {
    prompt: 'When does a nondeterministic machine accept an input?',
    choices: ['All branches accept', 'The first branch accepts', 'At least one branch accepts'],
    explanation:
      'The acceptance condition is existential. For NP, branch lengths are polynomially bounded.',
  },
  'cc-14': {
    prompt: 'If A ≤p B and B ∈ P, what follows?',
    choices: ['A ∈ P', 'B must be NP-complete', 'A is undecidable'],
    explanation:
      "Compute the reduction, then run B's polynomial-time decider. The composition remains polynomial.",
  },
  'cc-15': {
    prompt: 'Does NP-hardness itself require polynomially verifiable yes certificates?',
    choices: ['Yes by definition', 'No', 'Only for small inputs'],
    explanation:
      'Hardness concerns reductions to the target. Membership in NP is an additional requirement.',
  },
  'cc-16': {
    prompt: 'To prove B NP-hard using NP-complete SAT, which reduction suffices?',
    choices: ['Only B ≤p SAT', 'Literal equality SAT = B', 'SAT ≤p B'],
    explanation: 'A solver for B then solves SAT after polynomial-time translation.',
  },
  'cc-17': {
    prompt: 'Why can O(nT) Subset Sum DP be nonpolynomial in binary input length?',
    choices: [
      'T can be exponential in its bit length',
      'n is always fixed',
      'Addition is uncomputable',
    ],
    explanation: 'For example T=2ᵏ takes only k+1 bits to encode.',
  },
  'cc-18': {
    prompt:
      'A class diagram draws P disjoint from NP-complete problems. Which assumption does that require?',
    choices: ['NP is empty', 'P ≠ NP', 'Every NP-hard problem is decidable'],
    explanation:
      'A polynomial algorithm for one NP-complete problem would give polynomial algorithms for all of NP.',
  },
  'cc-19': {
    prompt: 'Why does standard Subset Sum with target zero always have a certificate?',
    choices: [
      'All numbers must be positive',
      'Every element must be used',
      'The empty subset sums to zero',
    ],
    explanation: 'Choosing no indices is permitted, and its sum is zero.',
  },
  'cc-20': {
    prompt:
      'Does one algorithm enumerating 2ⁿ subsets prove that all Subset Sum algorithms require 2ⁿ steps?',
    choices: ['No', 'Yes, by NP-completeness', 'Yes when n is even'],
    explanation:
      'The cost of one algorithm is not a lower bound for every algorithm on the problem.',
  },
};
