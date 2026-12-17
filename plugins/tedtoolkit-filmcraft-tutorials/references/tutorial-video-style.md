# Tutorial video style contract

Use this contract when establishing, applying, or reviewing a tutorial's visual direction. It
describes how to make project-specific style decisions; it supplies no default palette, font,
illustration, layout, transition, or subject matter. A style document is an authoring contract,
not a learner document or a substitute for a lesson's storyboard.

## Scope and inheritance

For a multi-course series, an optional series-level visual system records decisions that must
remain recognizable across courses. Keep it in one linked project file, such as
`visual-system.md` or `series-standards/visual-system.md`, outside the learner-facing series
README. State which rules are invariant and which may vary by course. A series style is useful
when several courses need one identity; do not create it for a standalone lesson or merely because
the series plan exists.

For a file-based course, root `video-style.md` records the course's identity, its inheritance from
the series system when one exists, explicit course exceptions, and choices shared by its lessons.
Link the series file and shared FilmCraft assets using course-root-relative Markdown paths. A
course registered in an ancestor `course-series.json` may resolve visual references inside that
series root; a standalone course resolves them inside its own root. Do not copy series rules into
the course document. For a standalone lesson, use its selected brief or existing local style
document; do not invent a course or series hierarchy. A lesson's `storyboard.md` and preview decide
the content, composition, and timing of its individual shots. Covers adapt the established identity
at thumbnail scale under their own cover contract; the cover layout does not dictate every video
frame.

## Shared FilmCraft kit locations and direct reuse

Before recording a new or revised `script-draft`, require a reusable FilmCraft visual kit linked
from `video-style.md`: at least one reusable motion graphics template (`.fcgt`) and one reusable
project template (`.fcproj`), plus any linked specimens, presets, or VectorCraft diagram masters.
Store series-wide assets once under `<series-root>/series-standards/filmcraft-kit/` (or another
named directory inside `<series-root>/series-standards/`); store them under `<course-root>/visual/`
for a standalone course. Filenames are project choices: declare the maintained entry paths once in
the style contract and preserve coherent existing paths. Keep bundled font files and their
source/license records in `<shared-directory>/fonts/` when custom fonts are distributed. This
contract prescribes asset ownership, location, and traceability; the project chooses the actual
typefaces, weights, colors, Z-axis depth, surfaces, component shapes, and motion.

Each course links the same series FilmCraft kit directly. Assemble lesson projects under
`lessons/<lesson-id>/filmcraft/` from the shared `.fcproj` template and apply the shared `.fcgt`
templates for recurring cards, titles, code windows, callouts, and burned-in subtitle graphics; do
not fork unversioned per-lesson copies of shared templates when a series rule changes. Keep
lesson-specific text, values, timing, and screen recordings in the lesson's `.fcproj` and declared
media; move a repeated visual refinement back into the shared `.fcgt` kit. Place an authorized
course variation (such as a course accent palette or course-specific `.fcgt`) inside the shared
directory and declare it in `video-style.md`.

For new file-based productions, keep the editable FilmCraft project under
`lessons/<lesson-id>/filmcraft/` and declare its entry project, used shared templates, and local
media in `lessons/<lesson-id>/video-source.json`. Keep generated final renders and temporary export
caches outside `lessons/<lesson-id>/filmcraft/` so its fingerprint represents the editable project.
The recorder fingerprints `video-source.json`, the files in `lessons/<lesson-id>/filmcraft/`, and
the declared shared templates and media at `video-verified`.

Keep the precedence explicit: an applicable series visual rule and production contract govern the
course; `video-style.md` records authorized course variations; the storyboard and FilmCraft
timeline choose each shot's composition and timing within those rules. A `.fcgt` template implements
the contract but does not silently override it. A project-specific production decision takes
precedence over a generic skill default when both cannot be followed; surface the conflict before
rendering. Record visual-only changes in the owning `.fcgt` template or style contract, then review
affected previews and renders. Visual fingerprints recorded at `video-verified` make that video
claim stale after a dependency changes; recheck and re-record it, rebuilding the pixels when needed.
Visual-only changes do not invalidate approved spoken audio.

Keep production parameters such as dimensions, fps, and codecs in the production contract. Keep
exact code, outputs, measurements, and real screen recordings (such as JetBrains Rider, terminal,
or debugger captures) in lesson sources or verified recordings. A style document specifies how
those materials integrate with graphic templates (for example, matching light-mode code blocks to a
light IDE theme so cuts stay comfortable) and how real evidence differs from conceptual diagrams,
but must not duplicate lesson evidence.

## Describe a visual grammar that can grow

Choose the categories the project actually uses from this open inventory; add others when a new
teaching or presentation need warrants them:

- **Identity:** personal/series mark, title treatment, section title / chapter bumpers, chapter or
  progress spine, opening and closing treatment.
- **Reading:** type hierarchy, light/dark code blocks, labels, callouts, tables, charts, Z-axis
  surface depth, and burned-in subtitle treatment.
- **Teaching:** objects and relationships, state changes, comparison, prediction, reveal, attention
  cues, and time to inspect a result.
- **Evidence:** authentic IDE/terminal screen recordings, sourced excerpts, VectorCraft diagrams,
  conceptual illustrations, predictions, and their visible provenance or status.
- **Motion:** entrances and exits, tracking, transformation, cuts, transitions, breathing pauses and
  section breathing pauses, and continuity between scenes.
- **Media:** `.fcgt` motion graphics, VectorCraft vector diagrams, screen recordings, and static
  captures.

For each recurring element or template, record only decisions another author can apply and a
reviewer can recognize: its teaching or identity purpose, when to use it, exposed editable template
properties, what stays recognizable, what may change, what misuse would mislead or distract, and a
linked native-rendered specimen where visual judgment is needed. Name semantic color roles and
non-color cues rather than relying on color alone. Describe how authentic screen recordings keep
their provenance and recognizable appearance; label a conceptual illustration or prediction so it
cannot be mistaken for a verified result. Do not force every shot through one template.

An element inventory is expandable, not a closed catalog. When adding a `.fcgt` template or diagram
pattern, explain which existing identity, semantic, evidence, and motion rules it inherits or
deliberately changes. If the change alters a shared rule, revise the owning series or course
contract once and inspect the affected earlier work.

## Govern burned-in subtitle appearance across the series

Record the burned-in subtitle visual treatment in the series visual system when one exists, or in
course `video-style.md` for a standalone course. Specify the typeface and mixed-script fallback,
weight, size at the intended embedded-player scale, alignment, position, safe area with native
player controls, and backing/contrast treatment (such as a translucent surface pill or clean
frameless typography integrated with the canvas) so subtitles feel part of the video rather than an
unintegrated black box. Check legibility over light and dark scenes, authentic IDE recordings, code
blocks, and result frames as applicable. Reserve space so subtitles never hide essential evidence,
even during movement or with player controls visible.

Implement the approved subtitle style natively in FilmCraft (for example, via a dedicated subtitle
graphics track or styled caption track rendered directly into the exported MP4 pixels) so the human
editor can also inspect, retime, and tweak individual subtitle lines directly in the FilmCraft GUI.
Show representative native-rendered subtitle specimens over real lesson frames before freezing the
template. An appearance change requires affected previews and videos to be checked again, without
changing approved narration solely for that reason.

## Constrain motion by meaning and continuity

Define a small motion vocabulary by **function** rather than by a fixed effect quota. For each
recurring movement, describe the relationship or event it communicates, its starting and ending
states, the object identity that must remain trackable, its attention target, and when the result
must become stable enough to read or compare. Use motion to reveal causality, orient between views,
direct attention, or give a meaningful moment emphasis; an expressive flourish may establish tone
when it does not hide the lesson's evidence.

Record relative rhythm and any project-specific easing or timing choices where consistency matters.
Do not impose rigid millisecond durations on narrated teaching sequences: derive rough placement from
the narration, then refine reading holds, breathing pauses, and cut points directly on the
FilmCraft timeline. Avoid unrelated simultaneous movement around exact code, measured results, or a
decision the learner must inspect. A static frame must still convey the essential fact when motion
is unavailable or the video is paused. Review moving passages at normal speed; static frames alone
cannot validate motion, easing, or reading time.

## Supply native-rendered specimens that test the rules

Link a few locally viewable specimens covering the different situations the project actually uses,
such as a title card, a conceptual comparison, a code window, an authentic IDE screen recording,
and burned-in subtitles:

- FilmCraft-rendered PNG frames (and their editable study `.fcproj` when exploring directions) for
  composition, hierarchy, palette temperature, Z-axis depth, labels, subtitles, and evidence
  treatment;
- VectorCraft SVG/PNG assets for recurring diagrams;
- a short playable MP4 clip when transformation, transition, or rhythm carries the style or
  teaching meaning.

A still does not prove motion. Do not require all formats, a fixed specimen count, or a fully
rendered lesson before the style can be reviewed. Mark each specimen as concept, provisional
preview, authentic source, or verified final frame; name its lesson or scenario and the rule it
demonstrates. Link local references with course-root-relative Markdown paths in `video-style.md` so
the course validator can check that they exist. For a series-level file, resolve its specimen links
relative to that file.

## Review and revise

Review representative native-rendered frames at the intended viewing size and motion passages at
normal speed. Compare unlike lesson situations and, for a series, adjacent courses. Ask whether a
viewer can recognize the shared identity, follow the same object through a change, distinguish
observation from prediction or illustration, read exact evidence, and read burned-in subtitles
effortlessly. If the answer fails, identify the rule or `.fcgt` template to revise rather than
demanding identical layouts. A style-only revision does not alter approved spoken words or require a
new WAV. If it changes an explanation, evidence, or spoken cue, return to the owning lesson stage.

The course recorder requires linked reusable `.fcgt` and `.fcproj` template references in
`video-style.md` and a `storyboard-preview.md` for each new or re-recorded script draft. At video
verification it checks `video-source.json` and fingerprints the editable FilmCraft project,
templates, and media. The validator keeps checking these dependencies; it cannot certify visual
similarity, font rendering, or motion quality—human and encoded-frame inspection remain mandatory.
