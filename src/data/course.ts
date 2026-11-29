// Shared course structure. These follow the school's Reflective Learning
// Journey outline (Sections A to G). The outline lists nine perspectives; the site
// uses eight of them as Section C lenses and adds developmental. The ninth, decolonial,
// is read in Section D, on each case's Global South and Indian reading page.

export type SectionId = 'A' | 'B' | 'C' | 'D' | 'E' | 'F' | 'G' | 'P' | 'T' | 'X';

export const SECTIONS: Record<SectionId, { title: string; short: string; outline: string }> = {
  A: { title: 'Understanding the study', short: 'The study', outline: 'Citation, the study (summary, participants, method, findings) and its importance.' },
  B: { title: 'Paradigm analysis', short: 'Paradigm', outline: 'The main perspective and the assumptions behind the research.' },
  C: { title: 'Looking through other lenses', short: 'Other lenses', outline: 'How each of nine perspectives would read the study.' },
  D: { title: 'Cultural and decolonial reflection', short: 'Culture and power', outline: 'A Global South and Indian reading with the decolonial lens, and questions of power and representation.' },
  E: { title: 'Research design critique', short: 'Design critique', outline: 'The research design, its strengths and its limitations.' },
  F: { title: 'Stakeholder redesign', short: 'Redesign', outline: 'How different people would redesign the study, and why.' },
  G: { title: 'Learning journey reflection', short: 'Your reflection', outline: 'What challenged you, what changed, what questions remain. You write this part.' },
  P: { title: 'Philosophy zone', short: 'Philosophy', outline: 'Extra to the outline: the core idea of the study read through several philosophical traditions.' },
  T: { title: 'Theory deep dives', short: 'Theories', outline: 'Extra to the outline: the main theories of each perspective, explained on their own terms and then brought to the study.' },
  X: { title: 'Study tools', short: 'Tools', outline: 'Practice questions and sources.' },
};

export type LensId =
  | 'behavioural' | 'cognitive' | 'psychoanalytic' | 'biological' | 'developmental'
  | 'humanistic' | 'social' | 'cultural' | 'critical';

export interface Lens {
  id: LensId;
  name: string;
  color: string;   // text-safe colour on white
  tint: string;    // light background tint
  question: string; // the question this school always asks
  focus: string;    // one-sentence core idea for beginners
}

export const LENSES: Lens[] = [
  { id: 'behavioural', name: 'Behavioural', color: '#1F5FA8', tint: '#E3EDF8',
    question: 'What in the environment produced this behaviour?',
    focus: 'Behaviour is learned from the environment, through rewards, punishments and associations. Study what people do, not what they think.' },
  { id: 'cognitive', name: 'Cognitive', color: '#5B44A6', tint: '#ECE8F7',
    question: 'What is happening in the mind between input and action?',
    focus: 'People take in information, store it, interpret it and use it. Mental processes such as attention, memory and expectation explain behaviour.' },
  { id: 'psychoanalytic', name: 'Psychoanalytic', color: '#9A2F6C', tint: '#F6E6EF',
    question: 'What unconscious wishes and conflicts lie underneath?',
    focus: 'Much of mental life is unconscious. Early relationships, inner conflicts and defences shape feelings and actions.' },
  { id: 'biological', name: 'Biological', color: '#23784B', tint: '#E2F1E8',
    question: 'What do the brain, hormones and genes contribute?',
    focus: 'Behaviour depends on the body: brain systems, hormones, genes and evolutionary history.' },
  { id: 'developmental', name: 'Developmental', color: '#0B7675', tint: '#DDF0EF',
    question: 'How does this change with age, and how did the person get here?',
    focus: 'People change across the whole lifespan. What a child, a teenager or an older adult does depends on age, growth and experience built up over time.' },
  { id: 'humanistic', name: 'Humanistic', color: '#94500C', tint: '#F8EBDD',
    question: 'How does the person experience this, and what helps them grow?',
    focus: 'People are whole persons with free will and a drive to grow. Their own experience and meaning matter most.' },
  { id: 'social', name: 'Social', color: '#B23A34', tint: '#F7E4E2',
    question: 'How do other people and the situation shape what we do?',
    focus: 'Behaviour depends strongly on other people: their presence, their example, group norms and roles.' },
  { id: 'cultural', name: 'Cultural', color: '#7A5E00', tint: '#F5EED6',
    question: 'Would this look the same in another culture?',
    focus: 'Culture shapes what people learn, value and consider normal. Findings from one culture may not travel.' },
  { id: 'critical', name: 'Critical', color: '#46525F', tint: '#E7EAEE',
    question: 'Whose interests does this knowledge serve?',
    focus: 'Psychology is shaped by power and society. It can hide social problems by treating them as problems inside individuals.' },
];

export const lensById = (id: string) => LENSES.find((l) => l.id === id);

// Course-wide primer facts for the lens overview page.
export const LENS_PRIMER: Record<LensId, { people: string; methods: string; watch: string }> = {
  behavioural: {
    people: 'Ivan Pavlov, John B. Watson, B. F. Skinner',
    methods: 'Controlled experiments that change the environment and count observable behaviour, often with animals.',
    watch: 'It can ignore thoughts and feelings, because they cannot be observed directly.',
  },
  cognitive: {
    people: 'Ulric Neisser, George Miller, Aaron Beck; Albert Bandura in his later work',
    methods: 'Experiments that measure memory, attention and reaction time; models of information processing.',
    watch: 'It can treat the mind like a computer and leave out emotion, the body and culture.',
  },
  psychoanalytic: {
    people: 'Sigmund Freud, Anna Freud, Melanie Klein, Erik Erikson',
    methods: 'Clinical case studies, free association, interpretation of dreams and of the therapy relationship.',
    watch: 'Many of its claims are hard to test or to prove wrong.',
  },
  biological: {
    people: 'Charles Darwin, Donald Hebb, Roger Sperry',
    methods: 'Brain imaging, hormone measures, twin and adoption studies, studies of brain injury, animal research.',
    watch: 'It can slide into "biology is destiny" and forget that experience also changes the body.',
  },
  developmental: {
    people: 'Jean Piaget, Lev Vygotsky, Urie Bronfenbrenner, Paul Baltes',
    methods: 'Comparing age groups (cross-sectional studies), following the same people for years (longitudinal studies), observing children in everyday settings.',
    watch: 'It can treat one path of growth, often that of Western middle-class children, as the normal one, and age as a cause rather than a marker.',
  },
  humanistic: {
    people: 'Abraham Maslow, Carl Rogers, Rollo May',
    methods: 'Interviews, personal accounts and other qualitative methods that stay close to lived experience.',
    watch: 'Its key ideas, such as self-actualisation, are hard to measure.',
  },
  social: {
    people: 'Kurt Lewin, Solomon Asch, Muzafer Sherif, Stanley Milgram',
    methods: 'Laboratory and field experiments that change the social situation; surveys.',
    watch: 'Short laboratory situations may not match real social life.',
  },
  cultural: {
    people: 'Richard Shweder, Hazel Markus and Shinobu Kitayama, Barbara Rogoff',
    methods: 'Cross-cultural comparison, ethnography (long-term observation inside a community), cultural studies of child-rearing.',
    watch: 'Comparing whole nations can turn culture into a stereotype.',
  },
  critical: {
    people: 'Ian Parker, Isaac Prilleltensky and Dennis Fox, Ignacio Martín-Baró, feminist psychologists',
    methods: 'Analysis of language and power, history of the discipline, participatory action research.',
    watch: 'It is better at questioning research than at producing new evidence of its own.',
  },
};

export type StakeholderId =
  | 'participant' | 'parent' | 'teacher' | 'clinician' | 'researcher' | 'policymaker' | 'community-leader';

export const STAKEHOLDERS: { id: StakeholderId; name: string; cares: string }[] = [
  { id: 'participant', name: 'Participant', cares: 'Being safe, respected and listened to.' },
  { id: 'parent', name: 'Parent', cares: 'My child\'s wellbeing, and what I should do at home.' },
  { id: 'teacher', name: 'Teacher', cares: 'What happens in my classroom and playground.' },
  { id: 'clinician', name: 'Clinician', cares: 'Helping a particular child or family who is struggling.' },
  { id: 'researcher', name: 'Researcher', cares: 'Getting a clear, trustworthy answer.' },
  { id: 'policymaker', name: 'Policymaker', cares: 'Rules that work for a whole population.' },
  { id: 'community-leader', name: 'Community leader', cares: 'Whether the knowledge fits and serves my community.' },
];

// Philosophy zone: an optional extra section, built only when asked for. One colour for the
// whole zone keeps it visually distinct from the nine course lenses.
export type PhilosophyId = 'aristotle' | 'kant' | 'rand' | 'pragmatism' | 'existentialism' | 'hermeneutics' | 'phenomenology' | 'knowledge' | 'other-voices';

export interface Philosophy {
  id: PhilosophyId;
  name: string;
  people: string;   // who speaks for this tradition
  question: string; // the question this tradition always asks
  focus: string;    // one-sentence core idea for beginners
}

export const PHILOSOPHY_COLOR = '#6B3A7D';
export const PHILOSOPHY_TINT = '#F0E7F3';

export const PHILOSOPHIES: Philosophy[] = [
  { id: 'aristotle', name: 'Aristotle', people: 'Aristotle (384 to 322 BCE)',
    question: 'What kind of person does this act, repeated, make?',
    focus: 'Character is formed by habituation. Doing acts of a kind makes a person of that kind, so what the young practise and watch matters.' },
  { id: 'kant', name: 'Kant', people: 'Immanuel Kant (1724 to 1804)',
    question: 'Is this person acting from reason, or being moved like a mechanism?',
    focus: 'A person is a free, rational agent who owes truthfulness to others and to themselves, and who must never be used merely as a means.' },
  { id: 'rand', name: 'Ayn Rand', people: 'Ayn Rand (1905 to 1982)',
    question: 'Did the person choose to think, or choose to evade?',
    focus: 'Reason is volitional. Independence and honesty mean never faking reality, in what you say or in what you let yourself believe.' },
  { id: 'pragmatism', name: 'Pragmatism', people: 'Charles Sanders Peirce, William James, John Dewey, George Herbert Mead',
    question: 'What difference does this belief or habit make in practice?',
    focus: 'Beliefs are habits of action, formed and tested in a social world. Ideas are judged by what they do.' },
  { id: 'existentialism', name: 'Existentialism', people: 'Kierkegaard, Nietzsche, Sartre, Beauvoir, Camus',
    question: 'What is this person doing with their freedom, and what are they fleeing?',
    focus: 'Existence precedes essence. People make themselves through choices, and often flee that freedom into roles, crowds and self-deception.' },
  // Two traditions added for the car crash case, where memory, perception and questioning are the core idea.
  { id: 'hermeneutics', name: 'Hermeneutics', people: 'Hans-Georg Gadamer and Paul Ricoeur, after Schleiermacher, Dilthey and Heidegger',
    question: 'What did this person understand, and from what standpoint?',
    focus: 'All understanding is interpretation. We understand from inside a history, a language and a set of expectations, and every question already points towards its answer.' },
  { id: 'phenomenology', name: 'Phenomenology', people: 'Edmund Husserl, Maurice Merleau-Ponty and Paul Ricoeur, with Gallagher and Zahavi today',
    question: 'How does this appear to the person living it?',
    focus: 'Start from experience as it is lived. Describe how things show up to a conscious, embodied person before explaining them with theories.' },
  // Two optional cross-cutting pages: modern debates in the theory of knowledge, and traditions beyond the main five.
  { id: 'knowledge', name: 'Knowledge and belief', people: 'Modern epistemology: Quine, Clifford, Nisbett and Wilson, Mele, Cushman, Popper, Kuhn',
    question: 'Is the new belief justified, and could the person know why it changed?',
    focus: 'A theory of belief change has to answer to the theory of knowledge: coherence, evidence, self-knowledge and testability.' },
  { id: 'other-voices', name: 'Other voices', people: 'Socrates, Epictetus, Hume, Spinoza, the Bhagavad Gita, Nyaya, Buddhist and Jain thought',
    question: 'How have other traditions understood inner conflict and the formation of belief?',
    focus: 'Inner conflict, doubt and self-deception were studied long before Festinger, in Greece, Rome, Britain and India.' },
];

export const philosophyById = (id: string) => PHILOSOPHIES.find((p) => p.id === id);

// Theory deep dives: an optional extra section. Each theory page explains one theory of one
// lens and then brings it to the study. The fit tag says how far the theory reaches into the study.
export type FitId = 'strong' | 'partial' | 'stretch';

export const FITS: Record<FitId, { name: string; explain: string }> = {
  strong: { name: 'Strong fit', explain: 'This theory explains the main result, or competes to explain it.' },
  partial: { name: 'Partial fit', explain: 'This theory explains one part of the study: a stage of the procedure, one group of people or one feature of the setting.' },
  stretch: { name: 'Stretch', explain: 'A core theory of this perspective that only touches the study at its edges. The page says where it stops applying.' },
};

/** Extra sections in display order, with the badge each one uses. */
export const SECTION_ORDER: SectionId[] = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'P', 'T', 'X'];
export const isExtraSection = (s: SectionId) => s === 'P' || s === 'T';
export const sectionBadge = (s: SectionId) => (s === 'X' ? '+' : s === 'P' ? 'Φ' : s === 'T' ? 'Θ' : s);
