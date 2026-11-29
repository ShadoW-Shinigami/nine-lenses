# Page plan for one case guide

Every case lives in `src/content/cases/<slug>/`, one MDX file per page. The order number drives previous/next links and the contents menu. Keep the slugs and order bands below so every case has the same shape. The Bobo doll guide is the worked example of every page type.

## Frontmatter (all pages)

```yaml
---
title: Full page title, sentence case
nav: Short label for menus (2 to 4 words)
section: A | B | C | D | E | F | P | T | X  # P = philosophy zone, T = theory deep dives (both optional), X = study tools
order: 1                                # see bands below
summary: One sentence, shown on the hub and in search results.
lens: behavioural                       # lens pages only
stakeholder: parent                     # stakeholder pages only
philosophy: aristotle                   # philosophy pages only
theoryLens: cognitive                   # theory zone lens groups and theory pages only
theory: attribution-theory              # theory pages only: stable id shared across cases
fit: strong | partial | stretch         # theory pages only
---
```

## Pages, slugs and order bands

| Order | Slug | Section | What it must do |
|---|---|---|---|
| 1 | `start-here` | A | Background for a reader with no psychology: who did it, what the field believed then, the puzzle the study answers, key terms defined in place. Ends with one Try. |
| 2 | `question` | A | Research question in one blockquote; each hypothesis in plain words with the authors' stated reason; the theory; a variables table (IV, DV, participant variables). Source check if Hock misstates a hypothesis. |
| 3 | `method` | A | Participants (exact numbers, ages, what the paper does not say), how groups were formed, an allocation diagram if useful, a Sequence of stages, one illustrated Figure per stage, a measures table, scoring and reliability in a Note. |
| 4 | `findings` | A | "How to read the numbers" first. One section per finding, plain words first, charts from the paper's tables, statistics in Notes, a hypothesis results table, Source checks for every Hock error. |
| 5 | `importance` | A | Contribution, theory (Timeline), practice, then what later research did to the claims, including disputes. Include an Indian example where one exists. |
| 6 | `paradigm` | B | Main perspective with a reasoned answer and an evidence table; the five assumptions (human nature, knowledge, truth, change, behaviour), each tied to specific features of the study. |
| 10 | `lenses` | C | Hub: how the pages work, `<SubpageGrid caseId="<slug>" parent="lenses" />`, a nine-row comparison table, "how the lenses connect", one Try about choosing lenses. |
| 11-19 | `lenses/<lens>` | C | All nine, in this order: behavioural, cognitive, psychoanalytic, biological, developmental, humanistic, social, cultural, critical. Developmental replaces the outline's decolonial perspective, which lives on the `india` page. |
| 20 | `india` | D | The five outline questions as headings: Western assumptions, missing experiences, would it hold in India, cultural factors (table), supporting and challenging examples. Indian data with sources. One invented illustration if it helps, tagged invented. Then a "Reading it through the decolonial lens" section: the lens in brief (Sinha, Nandy, Bhatia, WEIRD), how it reads the study, what it values and questions, evidence for and against, a community-led study design, and a Try. Do not repeat points already made under the five questions. |
| 21 | `power` | D | Who is speaking, who is studied, whose voices are absent (table), why it matters for the claims. |
| 30 | `design` | E | The design in one Callout sentence, then why it is that design, part by part; a "what the design can and cannot show" table. |
| 31 | `strengths-limitations` | E | At least five strengths and five limitations, each with its reason and evidence; a Note on how they connect. |
| 32 | `ethics` | E | Ethics, then and now. What the paper reports and does not report (recruitment, consent, deception, distress, observation, right to withdraw, debriefing); the standards of its time, dated; what today's codes require (APA, BPS, ICMR), point by point; commentary for and against, with names; the ethics of how the findings were later used; whether an ethics committee would approve it now and in what form. If a study has no real problem, say so plainly; do not invent one. One Try. |
| 40 | `stakeholders` | F | Hub: SubpageGrid, a seven-row comparison table, advice on choosing two that disagree, one Try about a conflict between stakeholders. |
| 41-47 | `stakeholders/<role>` | F | All seven: participant, parent, teacher, clinician, researcher, policymaker, community-leader. |
| 90 | `practice` | X | Six to ten new situations not used elsewhere, covering several sections. |
| 91 | `sources` | X | How the guide was checked, the list of Hock corrections with links, full references grouped (original, follow-ups, later research, Indian data and policy). |

Section G is never written. The hub and contents menu already tell students it is theirs.

## Philosophy zone (optional, only when the user asks)

Section `P` is extra to the school outline. Do not build it by default. When the user asks for philosophical lenses, add:

| Order | Slug | Section | What it must do |
|---|---|---|---|
| 50 | `philosophy` | P | Hub: what the zone is and that it is extra; why philosophy matters to a paradigms course (link to the Section B assumptions); the concept being examined; `<SubpageGrid caseId="<slug>" parent="philosophy" />`; a five-row comparison table; how the traditions connect and disagree; a caution on using philosophy responsibly; one Try. |
| 51-55 | `philosophy/<id>` | P | Five pages in this order: `aristotle`, `kant`, `rand`, `pragmatism`, `existentialism`. Frontmatter `philosophy: <id>`. |
| 56-57 | `philosophy/hermeneutics`, `philosophy/phenomenology` | P | Optional, only when asked (first built for the car crash case). Sources: `hermeneutics/` (Gadamer, Ricoeur), `phenomenology/` (Merleau-Ponty) and `bridging/gallagher-zahavi-phenomenological-mind.pdf`; Husserl only at second hand. |

Every claim on these pages rests on the texts in `_private/sources/philosophy/` (see its README for editions) with a locator: Bekker numbers for Aristotle, Akademie volume:page for Kant, section numbers for Nietzsche and Peirce, essay title and page for Rand, printed page for the rest. No quotation from memory. Where a standard passage is not in the supplied texts, say so or leave it out.

### Philosophy page template

1. **The tradition in brief.** Who, when, which works are used (edition named), the two or three ideas that matter for this concept, each defined in plain words with a short quotation.
2. **What [tradition] says about [the concept].** One bolded idea at a time. For each: the primary passage quoted briefly with its locator; then a paragraph beginning "In plain words:" that explains it for a reader with no philosophy, with an everyday example where it helps and any term defined; then a paragraph beginning "Why it matters here:" that ties it to a specific detail of the study. Never leave a quotation without its explanation.
3. **Reading the study through this tradition.** Four to six bolded points, each tied to a specific detail of the procedure or results and to a cited passage.
4. **Where it agrees with the study, and where it clashes.**
5. **Questions it would put to the researchers.** Bullets.
6. **Cautions.** Misattributions, contested readings, what not to claim.
7. **Try.** A specific situation that this tradition reads distinctively.

## Theory deep dives (optional, only when the user asks)

Section `T` is extra to the school outline. It teaches the main theories of each perspective one at a time, using the case as practice ground. The point is breadth and repetition: a student who meets Erikson or attribution theory in several cases, each time from a new angle, learns it properly. So include weaker fits as well as strong ones, and label them honestly. Do not drop a core theory of a lens just because it only touches the study at an edge.

| Order | Slug | Section | What it must do |
|---|---|---|---|
| 70 | `theories` | T | Hub: what the zone is for and that it is extra; how it differs from the Section C lens pages (one theory at a time, explained on its own terms first); the three fit tags explained; `<SubpageGrid caseId="<slug>" parent="theories" />`; an "every theory at a glance" table (theory, lens, fit, one-line reading); how to use the zone for revision, with a link to the site-wide theory index (`/theories/`); one Try. |
| 71-79 | `theories/<lens>` | T | One lens group page per lens, in the usual lens order. Frontmatter `theoryLens: <lens>`. How the theories of this lens relate to each other (history, which grew from which, where they disagree); `<SubpageGrid caseId="<slug>" parent="theories/<lens>" />`; a table of this lens's theories with fit and one-line reading; a link to the Section C lens page. |
| 7x.01-7x.09 | `theories/<lens>/<theory-id>` | T | Four to seven theory pages per lens, in teaching order (most fundamental first). Frontmatter `theoryLens`, `theory`, `fit`. |
| 80 | `theories/contest` | T | Only the theories that compete to explain the main result: what each predicts, the studies that decided between them (named, dated, results stated accurately), and where the contest stands now. A comparison table. Stretch theories do not go here. |

Theory ids are shared across cases and drive the "same theory, seen from another case" links and the site-wide theory index (`src/pages/theories/index.astro`). Before choosing an id, check for the theory in other cases (`grep -rh "^theory:" src/content/cases`) and reuse its id. Use plain kebab-case names (`attribution-theory`, `erikson-psychosocial`, `self-determination-theory`).

Fit tags: `strong` (explains or competes to explain the main result), `partial` (explains one stage, one group or one feature), `stretch` (a core theory of the lens that only touches the study at an edge; the page says plainly where it stops applying). Every claim rests on the theory dossiers in `_private/research/<slug>/theories/`, with sources named in the text.

Scaffold with `node .claude/skills/case-guide/scripts/new-case.mjs <slug> --theories <plan.json>`. The plan maps lens ids to theory lists, `{ "cognitive": [{ "id": "attribution-theory", "nav": "Attribution theory", "fit": "strong" }] }`, optionally with a longer `title`. Existing files are never overwritten, so the plan can grow and the command can be re-run.

### Theory page template

Each page stands alone: a student who has read no other theory page, and no other case, can follow it. Write the theory fresh in each case, with the emphasis that this case needs, rather than copying another case's page.

1. **The theory in brief.** Who proposed it, when, and the problem it was trying to solve. Say which lens it belongs to and why.
2. **The key ideas.** One bolded idea at a time, each term defined in plain words with an everyday example (labelled invented where it is).
3. **The classic evidence.** Two to four studies that built the theory, described accurately (who, what was done, what was found), including evidence against it. Statistics in Notes.
4. **How this theory reads the study.** Three to five bolded points, each tied to a specific detail of the procedure, the participants, the setting, the measures or the result, with page numbers from the original paper. Say whether the theory competes with the study's own explanation, agrees for a different reason, or adds something the study left out.
5. **Where it fits badly.** For stretch theories, call this "Where it stops applying" and be plain about it. For strong theories, give the evidence that went against it in this research area.
6. **A study to test it.** Numbered, concrete steps and the prediction. For a competing theory, design the study that would separate it from the study's own explanation.
7. **Try.** A specific situation that this theory explains in its own way.

The layout adds the lens, the fit tag, links to the other theories of the lens and links to the same theory in other cases. Do not repeat these in the text.

## Lens page template

Headings, in this order:

1. **The lens in brief.** What the school believes, two or three key terms defined, named founders. Say how close the school is to the study's own perspective.
2. **How this lens reads the study.** Three to five bolded points, each tied to a specific detail of the procedure or results. Not generic statements about the school.
3. **What this lens values in the study.**
4. **What it would question.** Bullets.
5. **Evidence from this tradition.** Real studies with authors and years, described accurately, including evidence against the lens where it exists.
6. **A study this lens would design.** Numbered, concrete steps and the prediction.
7. **Try.** A specific situation that only this lens explains well. Label invented people as invented.

## Stakeholder page template

1. **What you care about** (second person, concrete).
2. **What worries you about the original study** (bullets, each tied to a fact from the paper).
3. **Your redesign** (numbered, concrete changes).
4. **Why** (evidence, ethics codes, Indian context where relevant).
5. **What your redesign gives up** (honest trade-offs).

## Case data (`src/data/cases.json`)

`title`, `question` (the study's question in plain words), `year`, `authors`, `citation` (APA), `doi`, `hock` (reading number), `theme`, `order`, `status` (`draft` until published, then `ready`), `image` (hero, a Room/scene reconstruction), `imageAlt`, `intro` (three short paragraphs: what happened, what was found, why it is a good case), `facts` (Authors, Published, Where, Participants, Design, In Hock).
