---
name: export-career-history
description: >-
  Turn one selected career workspace into a readable, complete Markdown career history covering
  work, education, and personal projects. Use for an untargeted chronology or full account of
  recorded experience, including work unrelated to any current application. Return it in chat or
  save the requested export. For a job application, use write-resume.
---

# Export Career History

Read [career-integrity.md](../../references/career-integrity.md) and
[career-profile-schema.md](../../references/career-profile-schema.md). This skill owns the
`# Career History` export and its localized equivalents.

## Establish the source and destination

Resolve one selected career workspace using the supplied path or unambiguous context. If the
workspace cannot be identified or read, ask for the intended source.
Read `profile.md` and the canonical Markdown records under `work/`, `education/`, and `personal/`.
Keep the source records read-only. Leave private contact and photo data, target research, application
materials, prior exports, and raw evidence outside the input set. The workspace records provide the
facts without a company, role, posting, or new research.

Return the finished Markdown in the conversation by default. When the user expressly asks to save
the export in the selected workspace, use `exports/career-history.md` unless they specify another
output path. Create the destination directory only as needed for that write. Inspect an existing
destination and overwrite it only when the user has explicitly authorized replacing it. Choose a
new destination with the user if the requested path belongs to a canonical record or another
skill's deliverable.

## Write the history

- Use one title and sections for the recorded experience categories. Group work by employer or
  engagement, education by institution or program, and personal projects by project family where
  useful. Order groups and entries by supported dates, normally most recent first. Keep undated
  entries identifiable without assigning them a guessed position in the chronology.
- Represent every distinct recorded work, education, and personal experience with supported facts.
  Combine overlapping descriptions of the same initiative while preserving distinct contributions,
  dates, outcomes, and delivery stages. Include unrelated, early, ongoing, and incomplete work
  when it is recorded. Omit empty sections and use as much space as the distinct experiences need.
- For each project, explain what it was, what the candidate owned or contributed, and what was
  delivered, verified, or remained in progress. Retain relevant technologies, milestones, and
  outcome evidence. Keep factual wording and distinguish personal contribution from team outcomes.
- Preserve consequential uncertainties and conflicts as such. Use links to canonical records when
  helpful and appropriate for the output audience. Use paths relative to the export file for saved
  links when possible. Omit sensitive identifiers and private evidence locations from the prose.

Before delivery, compare the entries with the record inventory. Check coverage across all three
categories, ownership and chronology, and that grouping has preserved distinct work. For a saved
export, reread the requested file and report its location.
