# Research plan

Hock orients; original papers decide. Launch three background research agents at the start of a case, in one message, with `run_in_background: true`. Replace `<...>` placeholders. Each writes its dossier to `_private/research/<slug>/`.

The session has a shared web-search allowance (about 200 searches). Agents that spawn their own sub-agents use it up fast. Ask agents not to spawn sub-agents, and tell them to fetch known URLs directly (WebFetch, or `curl` into `_private/research/<slug>/` for full text) rather than searching repeatedly. If the allowance runs out, finish verification yourself with direct fetches.

## Before launching

1. `grep -n -i "<keyword>" _private/sources/hock.txt` and copy the chapter to `_private/research/<slug>/hock-chapter.txt`.
2. Fetch the original paper yourself if a free full text exists (Classics in the History of Psychology at psychclassics.yorku.ca has many; also PubMed Central, author pages, ERIC). Save the text and any table images into the research folder. Read the tables: they hold the numbers.

## R1: original paper and direct follow-ups

> You are a research assistant verifying facts for a study guide for MSc psychology students on <full APA citation>. Accuracy matters more than speed. Do not spawn sub-agents. Use WebFetch or curl; search sparingly. Hock's account is at `_private/research/<slug>/hock-chapter.txt` (orientation only; it contains errors). The original paper text is at `<path or URL>`.
> 1. Record precisely: participants (numbers, ages, setting, what is not reported), group formation, procedure step by step with timings, materials, measures, who scored and whether blind, reliability, statistical tests and why, every result with test statistics, all tables in full, quoted participant remarks, the discussion's arguments and the theorists it argues with.
> 2. Compare Hock with the original line by line and list every error, swap, misquote, misleading simplification and omission.
> 3. Verify the direct follow-up studies <list>, giving design and actual results, and state access level.
> 4. Collect documented criticisms with sources (method, ecological validity, demand characteristics, sample). Trace famous anecdotes to their origin or mark them unverified.
> 4b. Ethics, for the Section E ethics page: every fact in the paper about recruitment, consent, deception, induced distress, observation, right to withdraw, debriefing and aftercare, with page numbers, and what the paper does not report; what the APA code of the time and the research norms of the time required (dated sources); what the current APA code (Standards 3.10, 8.02 to 8.08), the BPS Code of Human Research Ethics (2021) and the ICMR National Ethical Guidelines (2017) would require, quoted with section numbers; published commentary for and against the study's ethics, by name; the ethics of how the findings were later used; whether an ethics committee would approve it today. If the study has no real problem, say so.
> 5. Biography of the authors relevant to "who is speaking".
> Write `R1-original-and-followups.md`. Every claim gets a full reference, URL and access level (full text / abstract / secondary / bibliographic only). Mark unverified items. Never invent references. Return a summary under 600 words.

## R2: impact and later research

> ...on <citation>. Research and verify: (1) theory that grew from the study, with exact references; (2) influence on practice (therapy, education, policy, media), including any Indian applications; (3) the later evidence on the study's main claim, including replications, meta-analyses, critiques, reversals, and current professional statements; (4) how textbooks describe the study and whether they get it right. Write `R2-impact-and-later-research.md` with the same citation rules. Flag corrections to popular accounts.

## R3: lenses, culture and India

> ...on <citation>, for a course that analyses each study through nine lenses (behavioural, cognitive, psychoanalytic, biological, developmental, humanistic, social, cultural, critical) and writes an Indian / Global South reflection that includes a decolonial reading, and a power-and-representation reflection. For each perspective, find verified, citable material on how that school would interpret, criticise and redesign this kind of study (named scholars, concepts, studies, quotations with pages). For India: empirical evidence relevant to the study's claim in India or South Asia, official data (NFHS, MWCD, NCPCR, Census), cultural practices relevant to the study, Indian replications if any, and Indian scholarship (indigenous and decolonial psychology). Report honestly where evidence is thin. Write `R3-lenses-culture-india.md` with the same citation rules.

## While agents run

Plan pages, draft the background pages from well-established knowledge, and generate illustrations whose details you have already confirmed from the original paper. Do not write numbers into pages until R1 or your own reading of the paper confirms them.

## After agents report

Read each dossier's summary and correction list. Grep the dossiers for details you need rather than reading them whole. Fix any draft text the dossiers contradict, and add a SourceCheck for each Hock error that a student would otherwise copy.


## Philosophy zone (only when the user asks)

Launch one agent per tradition (Aristotle, Kant, Ayn Rand, pragmatism, existentialism), in the background, each writing `_private/research/philosophy/<tradition>.md` (one file per tradition can cover several cases). Point each at `_private/sources/philosophy/README.md` for the editions and the text conversions in `text/` and `public-domain/`, and at the case's Section A and B pages for the study facts. Ask for: (A) editions used; (B) the tradition's concepts that bear on the case's core concept, each as a short exact quotation with locator plus a plain explanation; (C) four to six readings of the study, each anchored to a quoted passage and a specific procedural detail; (D) questions the tradition would put to the researchers; (E) cautions: misattributions (for example "we are what we repeatedly do" is Durant, not Aristotle), contested readings, scholarly disagreement with Stanford Encyclopedia of Philosophy citations; (F) passages not verified. Rules: no quotation from memory; locators on every claim (Bekker, Akademie, section numbers, essay and page); mark anything not found in the supplied texts; no sub-agents; web only for SEP, IEP and texts not supplied (Heidegger via SEP only).


## Theory deep dives (only when the user asks)

Two phases, so that the user can shape the theory list before deep research is spent on it.

**Phase 1: candidates.** Three agents in the background, each covering three lenses (behavioural, cognitive, biological / psychoanalytic, developmental, humanistic / social, cultural, critical). This is judgement work (choosing theories, judging fit, finding which theories compete with the study's explanation), so use a strong model. Each writes `_private/research/<slug>/theories/candidates-<lenses>.md` with 4 to 7 candidates per lens. For each: originator and key references (verified via Crossref), the theory in plain sentences, the specific details of the study it touches with page numbers, a fit tag with its reason, whether it competes with the study's explanation (and the studies that tested it), key sources with access level, and which other classic studies it would reach. Breadth is the aim: include core theories of the lens even when they are a stretch. Show the user the combined list per lens before phase 2, then write `plan.json` from the agreed list. Check existing theory ids in other cases first and reuse them.

**Phase 2: dossiers.** Source gathering (fetching full texts and abstracts, checking references and page numbers, collecting short quotations) can go to Haiku agents where the task is plain fetching and checking (model choice is left to judgement; use a stronger model where gathering needs judgement, for example reading a long book chapter for the right passages). Give each one a batch of theories and the candidate entries for them, and have it write `_private/research/<slug>/theories/<theory-id>.md` with: references verified, what each key paper actually did and found, short quotations with page numbers, and anything it could not verify. Judgement and writing stay on a strong model: the writer reads the dossier, checks anything surprising against the source, and writes the page. For a theory already covered in another case's dossier, reuse that dossier and add only what the new case needs.

Work in batches of about three lenses: dossiers, writing, review, publish. The zone grows on the live site batch by batch.

Reusable briefs from the first zone (the $1/$20 case) are in `_private/research/cognitive-dissonance/theories/`: `gather-brief.md` (source gathering), `write-brief.md` (writing, with settled study facts and review lessons) and `fix-brief-batch*.md` (applying a review). Copy them for a new case and replace the case-specific facts. The three Fable reviews there list the mistakes writers made most often.
