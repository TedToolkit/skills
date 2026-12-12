---
name: write-resume
description: >-
  Write a targeted Markdown resume for an identified company and role. Use for review drafts
  with editorial notes, submission-ready resumes, and revisions to supplied resume text.
  Source-preserving edits can use the supplied text without a job description. For an untargeted
  history of all recorded experience, use export-career-history. For feedback without edits, use
  review-resume.
---

# Write Resume

Read [career-integrity.md](../../references/career-integrity.md) for evidence and write
authorization. Choose the workflow based on the requested change.

This skill owns resume drafts, resume copy, and editorial notes attached to its drafts.
Emit no career-profile update, `# Resume Review`,
`# Job Match` or `# Interview Preparation` unless the user separately requested
that deliverable; apply the shared conversation, file, and legal-source gates exactly once.

## Edit supplied resume text

Use this workflow for proofreading or translating an existing resume and for shortening,
clarifying, or rewriting a specified part. Work from the supplied text and any evidence supplied
for the edit. Preserve the requested scope, factual meaning, ownership, dates, and strength of
claims. Preserve the existing structure and selection of experience unless the requested edit
requires a change. Return the edited text directly for a conversational request. Create or
overwrite a file only with the exact authorization required by the shared rules.
If the user wants editorial notes attached to the supplied copy, use the draft annotation format
within the requested scope.

A source-preserving edit needs no employer, role, evidence matrix, or strategy approval. When the
user also asks for tailoring to an employer's requirements, apply the target gate below to that
part. Use the targeted workflow for a new resume or for rewriting an entire resume around a new
positioning or target, even when existing copy is available.

## Establish the targeted assignment

Default to a working draft for the candidate to review. Produce submission-ready copy when
explicitly requested. For strategy-only requests, return only the strategy.

Require one identified company, one identified role, attributable material requirements, and
supported candidate evidence before writing a targeted draft or final resume. A canonical
`role.md` or equivalent sourced dossier satisfies the target side. When the company-role target
is missing, identify the missing information or route to `research-company-role` and stop.
For explicitly requested final copy, state `Cannot write final resume: company-role target missing`.

Read [resume-standard.md](references/resume-standard.md) and use
[resume-template.md](assets/resume-template.md) as a flexible starting point. When a career
workspace or target dossier is supplied, read the relevant
[career-profile schema](../../references/career-profile-schema.md) or
[target-research schema](../../references/target-research-schema.md).

After that gate, identify seniority, audience, locale, language, and desired detail from the supplied
context. For a technical role, plan explicitly for both the recruiter or hiring-manager scan and the
technical reader's evidence check.

Choose the page budget after selecting evidence for the requested version. Follow the
[length guidance](references/resume-standard.md#length-and-coverage).

Ask one focused question only when the answer would materially change positioning or make the
requested copy unsafe to produce under the shared integrity rules. Route career-history recording
to `maintain-career-profile`, feedback-only requests to `review-resume`, comparison-only requests to
`match-job-description`, company or role research to the corresponding research Skill, and candidate
interview preparation to `prepare-for-interview`. Interviewer planning belongs to
`tedtoolkit-hiring/design-interview`.

## Build an evidence ledger

Read the relevant supplied evidence and build an internal claim ledger under
`career-integrity.md`. When a local career profile is supplied, use the relevant canonical work,
education, and personal records and any inline provenance needed to resolve uncertainty. Use a
supplied career-history export to browse the candidate's experience, and verify claims against the owning
records when available. Read optional private contact and portrait-path data only when the
requested resume needs it and the user authorized that source. Track source, provenance/support
class, role, dates, contribution ownership, context, constraints, deliverable or
current state, observable result, metric, target relevance, and the material requirement or
positioning theme the evidence supports. Before drafting, separate screening requirements, primary
responsibilities, and preferred qualifications. Read technologies in the context of the work the
employer needs, and map each material requirement to the strongest credible project evidence.
Prefer direct, concrete evidence and mark adjacent experience or missing proof in the internal
comparison. Describe transferable experience at its actual scope in the resume. Reuse an existing
current canonical `match.md` when it covers the exact candidate evidence and target. Otherwise
build the matrix internally. Produce a separate `# Job Match` artifact only when requested. Never
treat target-company facts or role requirements as candidate accomplishments.

Use business-facing names for employer and client projects. Do not append private repository names,
namespaces, paths or internal code names to project titles, or repeat them in skill summaries and
project prose. Keep those identifiers, commit hashes and issue references in the evidence ledger.
Established public portfolio names and links may remain when they are authorized application
material; explain the work independently of the name.

## Evaluate project evidence

Apply the shared project-and-outcome claim rules and the
[project selection and grouping standard](references/resume-standard.md#project-coverage-and-emphasis).
Inventory the supported evidence and map components to actual initiatives. Carry forward
substantive projects, personal contributions, and outcomes across the candidate's experience.
Tailor wording, ordering, and emphasis to the role. Keep valuable secondary facts in compact
entries and leave meaningful cut or emphasis decisions for the candidate in a working draft.

For each covered project, use the strongest supported outcome, delivered capability, reuse signal,
verified defect removal, release or migration state, test/acceptance result, or bounded current
state. If only the contribution is known, describe that scope precisely without implying delivery
or impact. Ask about a missing outcome only when it would materially change the description. A
quantified metric is preferable when verified, but it is not a license to invent one.

When public package downloads can substantiate an open-source result, retrieve current statistics
from the official registry and verify package IDs and actual owner identity. Record the retrieval
date, included IDs/prefix, exclusions and counting method in the evidence ledger. For NuGet, sum
all-version totalDownloads once per distinct included package ID; do not add version download
counts again or use the whole owner's total for a narrower project family. Clearly date the metric
and call it package downloads, not unique users, organizations, production adoption or commercial
impact. Support downstream reuse separately with actual consumer evidence. Follow the
[registry-metric rules](references/resume-standard.md#public-package-download-evidence).

Establish each project's start and end separately from employment tenure, acceptance milestones and
personal participation. Show a complete supported start-to-end range, including compact/grouped
entries, following the [project time-range rules](references/resume-standard.md#project-time-ranges).
Do not replace an available range with a lone acceptance date. When the full project lifecycle is
unknown, a verified personal development/maintenance record range may be used with its basis
explicitly labeled; it is not proof of project closure or acceptance. Investigate authorized Git,
GitLab and work-document evidence before asking for missing dates, and respect an instruction to
resolve dates from records without asking the candidate. Put the range only beside the name or on
the next line; keep chronological information out of project prose and bullets.

## Plan or present the strategy

Before writing the complete resume, build this strategy:

1. target positioning and audience;
2. section order and a page budget for the requested version;
3. requirement-to-project mapping and a selection plan for projects and capabilities, including
   distinctive strengths beyond the posting;
4. recruiter-scan message and technical-reader proof;
5. evidence-backed technical signature or working style to surface;
6. content to merge or de-emphasize, and unsupported or repeated claims to remove;
7. outcome gaps, material fact gaps, or contradictions; and
8. one sample rewrite when tone is subjective.

For a planning-only request, present it as `# Resume Strategy`. When the user requests resume
copy, apply the strategy internally and deliver the requested draft or submission-ready version.
Apply the shared write authorization at the destination. Keep unsupported claims out of both versions.

## Write

Make the strongest relevant evidence visible in the first third. Keep employment in reverse
chronology and lead each employment entry with its strongest relevant project. Place a screening
credential early when the role depends on it. Give supporting breadth less space than the strongest
evidence.

- Keep the summary to two to four evidence-led lines. Lead with one clear professional identity,
  then cover the supported relevant experience span, principal direction, core stack and where it
  has been applied, the candidate's strongest capability, current or most important role and scope,
  and one or two highest-value outcomes. Rank these facts around what is most distinctive for the
  target or candidate instead of giving every skill equal weight or turning the summary into a keyword list.
  Check the summary against the candidate's main supported product or delivery streams. Preserve a
  compact view of that remit when compressing: broad terms such as “industrial software,” “3D data,”
  or “platform development” must not hide a substantial business application. This is a coverage
  check, not a requirement to list every project or give every stream equal prominence.
- Use a concise capability label and connect it to its use and concrete technical evidence.
  Use one sentence when both are clear together. Use two when a plain-language value sentence
  followed by personal methods and evidence reads more clearly. Follow the
  [core-skills rules](references/resume-standard.md#core-skills-and-practical-breadth).
- Express personal capabilities through demonstrated engineering practice—such as diagnosis,
  design, integration, delivery, or technical ownership—not unsupported traits or self-ratings.
- Open each detailed project after its heading and date range with one plain-language sentence.
  Convey what the system or work was for, what the candidate owned, and the strongest supported
  result or current state. For compact projects, combine this opening and the proof in one bullet.
- Follow a detailed opening with technical bullets that show the candidate's concrete actions,
  relevant mechanisms, constraints, decisions, and verification. Use one main contribution per
  bullet and keep the technical detail tied to what it achieved or established. Follow the
  [two-pass reading order](references/resume-standard.md#dual-audience-reading-order).
- Use [STAR](references/resume-standard.md#sentence-patterns-and-engineering-judgment) across
  the project entry to connect the situation, personal task, action, and evidenced result.
  Write those facts into the opening and bullets as natural resume prose.
- When the source and target industries differ, translate source-industry nouns and local workflow
  names upward into widely recognizable system capabilities, business problems, technical
  boundaries, or delivery responsibilities. Lead with the transferable meaning and retain the
  original industry term only when it adds necessary context or proof. Preserve the actual source
  domain; never substitute target-industry vocabulary in a way that implies experience the
  candidate does not have.
- Surface one or two evidence-backed strengths as the candidate's technical signature, whether
  exceptional capabilities or recurring engineering patterns such as root-cause repair,
  contract-first design, difficult integration boundaries, or reusable tooling. Express personality through demonstrated choices and working style, not
  unsupported adjectives, hobbies, slogans, or self-ratings.
- Give each selected product or initiative one coherent account. State distinct contributions
  and their strongest supported result or state without duplicating the same delivery as
  multiple projects.
- Use repeated **Responsibilities and implementation** / **Outcome or current state** labels only
  when they make several named projects easier to scan; compact achievement bullets are also valid.
- Remove filler, self-praise, repetition, and detail that belongs in an interview.

Check each project in two passes:

1. Read only the heading and opening, or the single compact bullet. Can a recruiter explain the
   work's purpose, the candidate's contribution, and the outcome or current state?
2. Read the full entry. Can a technical reader identify how the candidate did the work, the
   material constraints, and what the tests, delivery, or other evidence actually establish?

If readers need repository knowledge or source-industry shorthand, translate it using the
[repository evidence guidance](references/resume-standard.md#repository-evidence-translation).
Keep public technical terms where they substantiate the work.

Express ownership precisely with the candidate's action and scope (“implemented the point-cloud
import and report-generation path”). Keep audit commentary and provenance details out of resume prose.

## Annotate the working draft

Mark the draft `Working draft for review` or its locale equivalent below the candidate's name.
Put short Markdown blockquotes labeled
`Editor note` or its locale equivalent immediately after the affected bullet or section. Add them
where a choice would materially change the resume, such as:

- **Emphasis or length:** explain the trade-off and identify the specific bullet or detail that
  could be shortened, moved, or kept.
- **Wording:** give a usable alternative when both are supported, such as a more accessible
  statement and a more technical one.
- **Evidence to confirm:** state the missing fact or ownership boundary and the claim it would
  enable. Keep the current copy within the evidence and leave the decision to the candidate.

Use only notes that help the candidate make a decision. Keep the proposed resume text readable
when the notes are removed. When turning a draft into submission-ready copy, apply any decisions
the user supplied and remove the draft marker and editorial notes.

## Format

Return a single-column Markdown resume with one `#` name heading, compact contact links, semantic
`##`/`###` headings, simple bullets, and consistent dates. Do not use tables,
columns, images, icons, emoji, badges, progress bars, raw HTML, or decorative separators. Do not
create PDF or DOCX in this skill.

## Verify and deliver

Apply the summary remit check and the core-skills value check in
[resume-standard.md](references/resume-standard.md#core-skills-and-practical-breadth) before delivery.
Check that skill labels name capabilities. Check that each bullet connects the supported use to
technical evidence and that the associated project supports the claim.

Check every final claim against the shared integrity ledger, then verify links, tense, language,
target terminology, duplication, and unsupported skills. Confirm that HR can understand the value
in each core-skill item before its technical detail, and that a technical reader can identify the
method and supported application or result behind the claim. Cross-check the resume against the
selection plan. Verify that core role evidence, differentiators, and useful career context are
easy to find. Compare the draft with the evidence inventory and restore material facts excluded
solely because they are secondary to the role. For a requested condensed version, check that cuts
leave the strongest evidence and necessary context easy to find. Check the project-to-component map:
a repository, package, adapter, test harness or version must not become a separate project merely
because it has its own record; shared technology or customer must not collapse distinct products
into one delivery. Check public registry counts for verified ownership, deduplicated IDs, dated
scope and truthful interpretation. Verify each project's time range
against its start, acceptance or other supported endpoint, current state, and personal participation
boundary. For a consolidated entry, verify that the range belongs to that initiative or clearly
labeled project family, not a fictional uninterrupted lifecycle; retain separate ranges for distinct
compact projects. Dated statistical measurement context is permitted beside its metric and must not
be mistaken for a project milestone. Check that each work-project entry has both boundaries at the supported precision,
with the basis labeled when it is a participation or record interval. Place the range once beside
the project name or on the next line. Report unresolved dates in a draft note or after clean copy.
Apply the two-pass project check and verify that the STAR facts are traceable to the evidence.
Check project descriptions for private identifiers and any unsupported change to ownership,
delivery state, or domain experience.

Deliver rendered Markdown or the authorized `.md` file. In a selected career workspace, recommend
`applications/<company-id>/<role-id>/resume-draft.md` for the working draft and
`applications/<company-id>/<role-id>/resume.md` for submission-ready copy. Write only the
authorized destination. In a draft, deliver the inline notes in the same artifact. Keep the
submission-ready artifact limited to resume copy and put any remaining questions after it in
the conversation.
