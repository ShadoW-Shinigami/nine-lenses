// Scaffold the standard set of pages for a new case guide.
// Usage: node .claude/skills/case-guide/scripts/new-case.mjs <slug> [--philosophy | --philosophy-only] [--theories <plan.json>]
//   --philosophy      also scaffold the optional philosophy zone (section P)
//   --philosophy-only add the philosophy zone to a case that already exists
//   --theories <plan.json>  add the theory deep dives (section T) to a case that already exists.
//                     plan.json maps lens ids to theory lists, in teaching order:
//                     { "cognitive": [{ "id": "attribution-theory", "nav": "Attribution theory", "fit": "strong" }], ... }
//                     Theory ids are shared across cases (they drive cross-case links), so reuse
//                     an existing id when the same theory already appears in another case.
//                     Existing files are never overwritten, so the command can be re-run after
//                     adding theories to the plan.
// Creates src/content/cases/<slug>/ with every page from references/page-plan.md,
// each with frontmatter and the required headings, and adds a draft entry to src/data/cases.json.
import { mkdirSync, writeFileSync, existsSync, readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';

const slug = process.argv[2];
const flags = process.argv.slice(3);
const theoriesAt = flags.indexOf('--theories');
if (theoriesAt !== -1) {
  await scaffoldTheories(flags[theoriesAt + 1]);
  process.exit(0);
}
const withPhilosophy = flags.includes('--philosophy') || flags.includes('--philosophy-only');
const philosophyOnly = flags.includes('--philosophy-only');
if (!slug || !/^[a-z0-9-]+$/.test(slug)) {
  console.error('Usage: node new-case.mjs <slug>   (lower-case letters, digits and hyphens)');
  process.exit(1);
}
const dir = join('src', 'content', 'cases', slug);
if (existsSync(dir) && !philosophyOnly) {
  console.error(`${dir} already exists. Use --philosophy-only to add the philosophy zone to it.`);
  process.exit(1);
}
if (!existsSync(dir) && philosophyOnly) {
  console.error(`${dir} does not exist.`);
  process.exit(1);
}

const lenses = ['behavioural', 'cognitive', 'psychoanalytic', 'biological', 'developmental', 'humanistic', 'social', 'cultural', 'critical'];
const lensNames = ['Behavioural', 'Cognitive', 'Psychoanalytic', 'Biological', 'Developmental', 'Humanistic', 'Social', 'Cultural', 'Critical'];
const roles = ['participant', 'parent', 'teacher', 'clinician', 'researcher', 'policymaker', 'community-leader'];
const roleNames = ['Participant', 'Parent', 'Teacher', 'Clinician', 'Researcher', 'Policymaker', 'Community leader'];
const philosophies = ['aristotle', 'kant', 'rand', 'pragmatism', 'existentialism']; // optional extras (add by hand when asked): hermeneutics (56), phenomenology (57)
const philosophyNames = ['Aristotle', 'Kant', 'Ayn Rand', 'Pragmatism', 'Existentialism'];

function page(fm, body) { return `---\n${Object.entries(fm).map(([k, v]) => `${k}: ${typeof v === 'string' && /: |#/.test(v) ? JSON.stringify(v) : v}`).join('\n')}\n---\n\n${body.trim()}\n`; }
function todo(headings) { return headings.map((h) => `## ${h}\n\nTODO\n`).join('\n'); }

const lensHeadings = ['The lens in brief', 'How this lens reads the study', 'What this lens values in the study', 'What it would question', 'Evidence from this tradition', 'A study this lens would design'];
const roleHeadings = ['What you care about', 'What worries you about the original study', 'Your redesign', 'Why', 'What your redesign gives up'];
const ethicsHeadings = ['Two yardsticks', 'What the paper reports, and what it does not', 'The standards of the time', 'What the codes require today', 'What critics and defenders have said', 'The ethics of how the findings were used', 'Would it be approved today?'];
const philosophyHeadings = ['The tradition in brief', 'What it says about the concept', 'Reading the study through this tradition', 'Where it agrees, and where it clashes', 'Questions it would put to the researchers', 'Cautions'];

const pages = [
  ['start-here', { title: 'Before the study', nav: 'Before the study', section: 'A', order: 1 }, todo(['The people who did it', 'What psychologists believed at the time', 'The puzzle this study addresses'])],
  ['question', { title: 'The question, the predictions and the theory', nav: 'Question and hypotheses', section: 'A', order: 2 }, todo(['The research question', 'The hypotheses', 'The theory behind the predictions', 'The variables'])],
  ['method', { title: 'Who took part and what happened', nav: 'Participants and method', section: 'A', order: 3 }, todo(['The participants', 'How the groups were formed', 'The procedure', 'What was measured'])],
  ['findings', { title: 'What happened', nav: 'Findings', section: 'A', order: 4 }, todo(['How to read the numbers', 'Finding 1', 'The hypotheses: what happened'])],
  ['importance', { title: 'Why the study matters', nav: 'Why it matters', section: 'A', order: 5 }, todo(['Contribution to psychology', 'Influence on theory', 'Influence on practice', 'What later research did to the claims'])],
  ['paradigm', { title: 'Which perspective, and what it assumes', nav: 'Perspective and assumptions', section: 'B', order: 6 }, todo(['Which perspective does the study mainly represent?', 'What the research assumes'])],
  ['lenses', { title: 'One study, nine lenses', nav: 'The nine lenses', section: 'C', order: 10 }, `<SubpageGrid caseId="${slug}" parent="lenses" />\n\n${todo(['The nine readings side by side', 'How the lenses connect'])}`],
  ...lenses.map((l, i) => [`lenses/${l}`, { title: `The ${l} lens`, nav: lensNames[i], section: 'C', order: 11 + i, lens: l }, todo(lensHeadings)]),
  ['india', { title: 'Would the findings hold in India?', nav: 'A Global South and Indian reading', section: 'D', order: 20 }, todo(['What assumptions seem Western?', 'What experiences may be missing?', 'Would the findings hold in India?', 'What cultural factors matter?', 'What examples support or challenge the findings?', 'Reading it through the decolonial lens'])],
  ['power', { title: 'Who speaks, who is studied, who is missing', nav: 'Power and representation', section: 'D', order: 21 }, todo(['Who is speaking?', 'Who is being studied?', 'Whose voices are absent?', "Why this matters for the study's claims"])],
  ['design', { title: 'The research design', nav: 'Research design', section: 'E', order: 30 }, todo(['The design in one sentence', 'What the design can and cannot show'])],
  ['strengths-limitations', { title: 'Strengths and limitations', nav: 'Strengths and limitations', section: 'E', order: 31 }, todo(['Strengths', 'Limitations'])],
  ['ethics', { title: 'Ethics, then and now', nav: 'Ethics', section: 'E', order: 32 }, todo(ethicsHeadings)],
  ['stakeholders', { title: 'Seven people redesign the study', nav: 'Stakeholder redesign', section: 'F', order: 40 }, `<SubpageGrid caseId="${slug}" parent="stakeholders" />\n\n${todo(['The seven redesigns side by side', 'Choosing your two'])}`],
  ...roles.map((r, i) => [`stakeholders/${r}`, { title: `If you were a ${roleNames[i].toLowerCase()}`, nav: roleNames[i], section: 'F', order: 41 + i, stakeholder: r }, todo(roleHeadings)]),
  ['practice', { title: 'Practice with real situations', nav: 'Practice questions', section: 'X', order: 90 }, 'TODO'],
  ['sources', { title: 'Sources and source checks', nav: 'Sources', section: 'X', order: 91 }, todo(['How this guide was checked', "Corrections to Hock's account", 'The original study', 'Later research'])],
];

const philosophyPages = [
  ['philosophy', { title: 'The philosophy zone', nav: 'The philosophy zone', section: 'P', order: 50 }, `<SubpageGrid caseId="${slug}" parent="philosophy" />\n\n${todo(['The concept under examination', 'Five readings side by side', 'How the traditions connect', 'Using philosophy responsibly'])}`],
  ...philosophies.map((ph, i) => [`philosophy/${ph}`, { title: `${philosophyNames[i]} on TODO`, nav: philosophyNames[i], section: 'P', order: 51 + i, philosophy: ph }, todo(philosophyHeadings)]),
];
const toWrite = philosophyOnly ? philosophyPages : withPhilosophy ? [...pages, ...philosophyPages] : pages;

for (const [path, fm, body] of toWrite) {
  const file = join(dir, `${path}.mdx`);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, page({ ...fm, summary: 'TODO one-sentence summary.' }, body));
}

if (philosophyOnly) {
  console.log(`Created ${toWrite.length} philosophy pages in ${dir}.`);
  process.exit(0);
}

const casesFile = join('src', 'data', 'cases.json');
const cases = JSON.parse(readFileSync(casesFile, 'utf8'));
cases.push({
  id: slug,
  title: 'TODO',
  question: 'TODO',
  year: 0,
  authors: 'TODO',
  citation: 'TODO',
  doi: '',
  hock: 'Reading TODO',
  theme: 'TODO',
  order: cases.length + 1,
  status: 'draft',
  image: `images/cases/${slug}/hero.webp`,
  imageAlt: 'TODO',
  intro: ['TODO'],
  facts: [{ label: 'Authors', value: 'TODO' }],
});
writeFileSync(casesFile, `${JSON.stringify(cases, null, 2)}\n`);
console.log(`Created ${toWrite.length} pages in ${dir} and a draft entry in ${casesFile}.`);

// Theory deep dives (section T). Orders: hub 70, lens groups 71 to 79, theories 7x.1 to 7x.9, contest 80.
async function scaffoldTheories(planPath) {
  const caseDir = join('src', 'content', 'cases', slug);
  if (!planPath || !existsSync(planPath)) { console.error('--theories needs the path to a plan.json file.'); process.exit(1); }
  if (!existsSync(caseDir)) { console.error(`${caseDir} does not exist.`); process.exit(1); }
  const plan = JSON.parse(readFileSync(planPath, 'utf8'));
  const lensIds = ['behavioural', 'cognitive', 'psychoanalytic', 'biological', 'developmental', 'humanistic', 'social', 'cultural', 'critical'];
  const names = ['Behavioural', 'Cognitive', 'Psychoanalytic', 'Biological', 'Developmental', 'Humanistic', 'Social', 'Cultural', 'Critical'];
  const theoryHeadings = ['The theory in brief', 'The key ideas', 'The classic evidence', 'How this theory reads the study', 'Where it fits badly', 'A study to test it'];
  const files = [
    ['theories', { title: 'Theory deep dives', nav: 'Theory deep dives', section: 'T', order: 70 },
      `${todo(['What this zone is for', 'How to read the fit tags'])}
<SubpageGrid caseId="${slug}" parent="theories" />

${todo(['Every theory at a glance', 'How to use this zone for revision'])}`],
    ['theories/contest', { title: 'Which theory explains the result best?', nav: 'The contest', section: 'T', order: 80 },
      todo(['The result to explain', 'The rival explanations side by side', 'The studies that decided between them', 'Where the contest stands now'])],
  ];
  lensIds.forEach((l, i) => {
    const list = plan[l] ?? [];
    if (!list.length) return;
    files.push([`theories/${l}`, { title: `${names[i]} theories`, nav: names[i], section: 'T', order: 71 + i, theoryLens: l },
      `${todo(['The theories of this lens'])}
<SubpageGrid caseId="${slug}" parent="theories/${l}" />

${todo(['The theories side by side'])}`]);
    list.forEach((t, j) => {
      if (!/^[a-z0-9-]+$/.test(t.id) || !['strong', 'partial', 'stretch'].includes(t.fit)) { console.error(`Bad theory entry in ${l}: ${JSON.stringify(t)}`); process.exit(1); }
      files.push([`theories/${l}/${t.id}`, { title: t.title ?? t.nav, nav: t.nav, section: 'T', order: Number((71 + i + (j + 1) / 100).toFixed(2)), theoryLens: l, theory: t.id, fit: t.fit }, todo(theoryHeadings)]);
    });
  });
  let made = 0;
  for (const [path, fm, body] of files) {
    const file = join(caseDir, `${path}.mdx`);
    if (existsSync(file)) continue;
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(file, page({ ...fm, summary: 'TODO one-sentence summary.' }, body));
    made++;
  }
  console.log(`Created ${made} theory zone pages in ${caseDir} (${files.length - made} already existed).`);
}
