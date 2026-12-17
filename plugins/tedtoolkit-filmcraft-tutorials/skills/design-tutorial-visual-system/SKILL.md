---
name: design-tutorial-visual-system
description: >-
  Design, review, or revise the shared FilmCraft visual system for a multi-course narrated tutorial
  series, including reusable .fcgt motion-graphics templates, .fcproj project templates, burned-in
  subtitle styling, screen-recording integration, and optional VectorCraft diagram rules. Use when
  courses need one recognizable video identity, native single-frame visual studies, reusable
  FilmCraft assets, or explicit rules for course-specific variation. Do not use for curriculum
  boundaries, one lesson's storyboard or render, or final course and lesson covers.
---

# Design Tutorial Visual System

Establish one recognizable visual grammar that authors can apply across courses in FilmCraft
without making unlike lessons look identical. Own the series-level visual contract and its reusable
FilmCraft visual kit (`.fcgt` templates, `.fcproj` project template, burned-in subtitle style,
presets, and native-rendered specimens). Let `design-tutorial` own each course's `video-style.md`
and lesson previews; let `create-tutorial-cover` adapt the established identity to publication
covers.

Read the [tutorial series contract](../../references/tutorial-series-contract.md) for series
boundaries, the [tutorial video style contract](../../references/tutorial-video-style.md) for
inheritance, shared FilmCraft kit assets, burned-in subtitles, motion, and review,
[FilmCraft production craft](../../references/filmcraft-production-craft.md) for native
keyframed motion and transition baselines, and the
[tutorial workspace contract](../../references/tutorial-workspace-layout.md) for artifact
ownership. Resolve these links relative to this `SKILL.md`; a missing linked resource is a stop
condition.

## Establish scope and authorization

Find the selected series root from the user's path or current workspace. Inspect its README,
`course-series.json` and course briefs when present, existing style and cover contracts, personal
or brand marks (such as a logo SVG), shared FilmCraft kit assets, and representative lessons or
media. If the series has no formal plan, use only the available audience, subject, and course
evidence; do not invent a curriculum or production state. Identify existing brand constraints,
demonstration media types (such as IDE screen recordings, terminal captures, code blocks, or
VectorCraft diagrams), viewing context, and any courses whose established visuals would be
affected. Ask only for a choice that materially changes the direction and cannot be inferred or
reasonably selected from this evidence.

For a read-only request, report the current visual rules, gaps, affected courses, and a concrete
recommended direction without writing files or making previews. A direct request to create or
revise this series visual system authorizes its draft contract and reusable local FilmCraft assets,
including native single-frame studies. It does not authorize changing course plans, lesson scripts,
approval records, videos, or covers. Include a course `video-style.md` only when that course is
explicitly within the requested scope. Do not publish or upload assets without separate
authorization.

## Explore visually with native FilmCraft single-frame studies

Where the user has not delegated the aesthetic choice, explore **before** freezing `.fcgt`
templates:

1. Build a small number (typically 2–3) of meaningfully distinct visual directions on the same
   representative lesson frame using `filmcraft-cli` / FilmCraft MCP, keeping candidate study files
   outside canonical template paths (for example under `series-standards/filmcraft-kit/studies/`).
2. Render native PNG frames directly from FilmCraft **and** hand over the editable study `.fcproj`
   so the user can open it in the FilmCraft GUI, inspect typography/layers, and feel how easy
   manual tweaks are.
3. Explicitly evaluate key decisions that affect an entire series:
   - **Personal/series identity:** how the author/series mark, progress spine, and course accent
     colors create distinct recognition without feeling generic;
   - **Color temperature & Z-axis depth:** warm vs. cool canvas, restrained surface hierarchy,
     subtle elevation/borders so cards read cleanly without visual clutter;
   - **Code & real IDE recording cohesion:** e.g., matching light-mode code blocks with a light IDE
     theme (such as JetBrains Rider Light) so cuts between graphic explanations and real screen
     recordings never flash harshly;
   - **Integrated burned-in subtitle style:** show 2 concrete native-rendered subtitle options
     (e.g., translucent floating surface pill vs. clean frameless typography) directly over real
     lesson frames so subtitles look native to the design rather than a generic black caption box.
4. Once the user selects or refines a direction (for example, warming the palette or choosing a
   subtitle style), freeze that decision into the canonical FilmCraft kit.

## Freeze the shared FilmCraft visual kit

Create or revise one linked series visual file outside the learner-facing README, such as
`series-standards/visual-system.md`. Specify reusable rules by purpose and use, including semantic
color and non-color cues, type roles, Z-axis surface depth, code/terminal and authentic
screen-recording integration, VectorCraft diagram rules, source-evidence labeling, motion
continuity, burned-in subtitle appearance and safe area, and allowed course variation. Keep
dimensions, fps, and codecs in the production contract, and keep exact lesson content in its
source or storyboard.

Maintain the reusable FilmCraft kit once under `series-standards/filmcraft-kit/` (or another
declared path inside `series-standards/`):

- **Motion graphics templates (`.fcgt`):** a compact family of reusable templates (such as opening
  title card, section title / chapter bumper card (plus optional subtle running section pill),
  concept/process card, code/terminal block, comparison/evidence card, screen-recording
  callout/highlight, summary card, and burned-in subtitle graphic) with clearly documented editable
  properties (text, course accent color, state toggles, layout slots) so AI can populate them
  programmatically and humans can tweak them in the FilmCraft GUI.
- **Series project template (`.fcproj`):** fixed canvas (`1920x1080 @ 30 fps` or the declared
  contract) and standardized track roles (`V1` background/recordings, `V2` cards/code, `V3`
  callouts/VectorCraft diagrams, burned-in subtitle graphics track, `A1` narration, and optional
  `A2` subtle transition/section SFX).
- **Audio/export presets & fonts:** consistent loudness/export settings and any bundled font files
  with their source and redistribution license records in `fonts/`.
- **Native-rendered specimens:** PNG frames (and a short MP4 motion specimen when motion carries
  identity or meaning) proving each rule, including burned-in subtitles over representative light,
  code, and screen-recording frames at the intended player size. Mark provisional concepts clearly.

Link `series-standards/visual-system.md` from the series README without copying its rules into
learner-facing prose. If no series README exists, report the pending link rather than creating a
curriculum charter as part of visual work.

For requested course styles, link the series contract and shared FilmCraft kit from each course's
`video-style.md`, then state that course's accent identity, allowed variations, and explicit
exceptions. Do not duplicate `.fcgt` templates into every course directory unless a deliberate
course-specific template is declared.

## Verify and hand off

Inspect the native-rendered specimens and editable `.fcproj` locally at both full resolution and
the intended embedded-player size. Check actual rendered CJK/Latin glyphs and weights, hierarchy
and readability, Z-axis depth, warm/cool palette balance, evidence labels, burned-in subtitle
contrast and safe-area clearance with native player controls visible, and motion at normal speed.
Confirm that course variation remains recognizable as one series and that authentic screen
recordings integrate cleanly without misrepresenting real UI. Check all Markdown links and
relative paths to `.fcgt`, `.fcproj`, specimens, and fonts.

When revising a visual kit used by produced courses, identify affected previews, FilmCraft
projects, videos, and covers; review them under the
[style contract](../../references/tutorial-video-style.md) and hand necessary rechecks or rebuilds
to their owning lesson and cover skills. A visual-only change does not require new narration.
Report the chosen rules, `.fcgt`/`.fcproj` kit paths, specimens inspected, affected courses, and
any remaining visual decision.
