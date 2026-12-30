---
name: build-tutorial
description: >-
  Assemble, refine, review, verify, and export one narrated tutorial video in FilmCraft from a
  lesson script, final storyboard, generated narration audio, shared .fcgt templates, and optional
  real screen recordings or VectorCraft diagrams, then produce its verified learner-facing video
  description. Use for video production, rough-cut timeline assembly, human-in-the-loop GUI
  handoff, audio-visual synchronization review, or changes to an existing tutorial video. Do not use
  for course-level curriculum planning, script-only work, or storyboard-only work.
---

# Build Tutorial

Produce one human-editable FilmCraft project (`.fcproj`) and a verified exported video (`video.mp4`)
from the verified generated narration and final lesson storyboard. This skill owns rough-cut
timeline assembly, handoff for human GUI refinement, production review, and revisions to existing
tutorial videos; there is no separate review or revision skill.

For a file-based course, follow the shared
[tutorial workspace contract](../../references/tutorial-workspace-layout.md).
Read the shared [video style contract](../../references/tutorial-video-style.md) and the course's
`video-style.md` when present, plus any series visual system linked from it. Compare their shared
FilmCraft kit (`.fcgt` templates, `.fcproj` project template, burned-in subtitle style, and
specimens) with available verified lesson frames.
Read the [course state contract](../../references/tutorial-course-state.md) and resolve the packaged
[`validate-course.mjs`](../../scripts/validate-course.mjs) and
[`record-course-stage.mjs`](../../scripts/record-course-stage.mjs) relative to this `SKILL.md`.
Read the [tutorial video description contract](../../references/tutorial-video-description.md) when
authoring or revising the learner-facing `description.txt`.
Read [FilmCraft production craft](../../references/filmcraft-production-craft.md) for native
keyframed motion, transition pacing, single-pass recording speed-ramping, frame-boundary alignment,
live GUI/MCP synchronization, and headless export checks.
Use the [visual and motion decisions](../../references/evidence-informed-guide/visual-and-motion.md)
when deciding how visual evidence, attention cues, and recurring screen elements appear in the
render. For spoken references, teaching actions, and their production review, use the shared
[audio-visual beat verification contract](../../references/audio-visual-beat-verification.md).
Resolve its packaged [`prepare-video-review.mjs`](../../scripts/prepare-video-review.mjs) and
[`visual-beat-review.mjs`](../../scripts/visual-beat-review.mjs) from this skill's location.

## Check the handoff

For a file-based course, require `lesson.md`, `narration.txt`, the generated `narration.wav`, final
`storyboard.md`, and every demonstration source referenced by the lesson card or storyboard
(including runnable code, verified outputs, real IDE/terminal screen recordings, and VectorCraft
diagrams). Do not require or create a canonical `demo.md`.
Run the course validator and require effective `storyboard-final` state before a formal export. A
stale script, narration, source, or storyboard returns to its owning workflow; do not render around
the mismatch or refresh hashes without re-verification.

Treat `narration.txt` as the approved spoken content and `narration.wav` as the authoritative audio
source; titles, headings, paragraph IDs, and production notes in other files are not spoken. If
`narration.wav` is missing, return the lesson to `generate-tutorial-narration`. If `storyboard.md`
is missing or provisional, return the lesson to `design-tutorial` for timing finalization. Create
only an explicitly requested project scaffold or silent preview when these gates are incomplete,
and never claim it is a finished narrated video.

Use the pre-audio `storyboard-preview.md` and its linked frames as the reviewed visual direction
when they exist. Adapt framing and pacing to the final audio and viewing size; a visual refinement
that preserves the approved spoken meaning does not require regenerating `narration.wav`. If
production needs a materially different visual explanation, return it to `design-tutorial` for a
revised storyboard and preview before formal export.

Keep the editable FilmCraft project under `lessons/<lesson-id>/filmcraft/` (for example,
`lessons/<lesson-id>/filmcraft/<lesson-id>.fcproj`). Write `lessons/<lesson-id>/video-source.json`
declaring:

- `project`: lesson-relative `.fcproj` path inside `lessons/<lesson-id>/filmcraft/`;
- `templates` (optional): course-root-relative paths to the shared `.fcgt` and `.fcproj` templates
  from `series-standards/` or `visual/` applied in this lesson;
- `media` (optional): course-root-relative paths to local screen recordings, VectorCraft SVGs/PNGs,
  or other media placed on the timeline.

Keep generated final exports and temporary render caches outside `lessons/<lesson-id>/filmcraft/`
so its fingerprint represents the editable project. The recorder fingerprints `video-source.json`,
all files inside `lessons/<lesson-id>/filmcraft/`, and the declared `templates` and `media` at
`video-verified`.

Read the video production contract from `course.config.json`; for an older course that omits it,
use the defaults in the course state contract (`1920x1080`, `30 fps`, MP4/H.264/yuv420p, AAC 48 kHz).
Confirm that the lesson card contains exactly one `## Post-lesson question`. It belongs to the
packaged course page, not the narration, subtitles, or video.

Inspect the selected project and propose the files or timeline changes before writing. A direct
request to build, assemble, or revise this named tutorial authorizes edits to its FilmCraft project
files and rendered local output. Do not publish or upload the video without separate authorization.

## Stage A: Assemble the editable FilmCraft rough cut

Use the installed FilmCraft CLI (`filmcraft-cli`) or FilmCraft MCP server to assemble a clean,
human-editable timeline from the shared series or course `.fcproj` template:

1. **Create from the shared project template:** Initialize
   `lessons/<lesson-id>/filmcraft/<lesson-id>.fcproj` with the configured resolution, fps, and
   consistent track layout (for example: `V1` background or authentic IDE/terminal screen
   recordings, `V2` `.fcgt` graphic cards and code/terminal windows, `V3` callouts/highlights and
   VectorCraft diagrams, dedicated burned-in subtitle graphics track, `A1` narration audio, and
   optional `A2` restrained transition SFX).
2. **Place `narration.wav` and intentional pauses (non-destructive split):** Import `narration.wav`
   onto `A1` while preserving the original Fish WAV unmodified. Use the storyboard's pause intents
   and the shared [intentional pause guide](../../references/intentional-pauses.md) to split `A1`
   (`timeline.razor` / clip split) at silence-verified semantic boundaries (skipping isolated
   inter-sentence breaths/sighs non-destructively via `sourceIn`/`sourceOut` when spoken words are
   intact). Apply tiered transition restraint: reserve silent section-title bumpers (~1.2–2.2s after
   a ~0.4–0.6s settle) for major sections without sandwiching short shots, and use a ~0.8–1.0s
   silent lead-in with a lightweight top-bar banner inside continuous recordings. Shift all
   downstream video beats and subtitles to match the paced timeline; never cut inside spoken words,
   stretch speech, or insert silence mid-syllable.
3. **Combine `.fcgt` templates, authentic screen recordings, and VectorCraft diagrams:**
   - Apply shared `.fcgt` templates for recurring titles, section-title bumpers (and optional subtle
     running section pills), concept flows, light-mode code blocks, comparison cards, and summaries,
     setting each clip's exposed text/color/state properties from `storyboard.md` and declared
     sources. Do not fork ad-hoc styling when a shared `.fcgt` template already covers the role.
   - Place real IDE, terminal, debugger, or profiler screen recordings (such as JetBrains Rider
     Light) directly on the timeline instead of faking complex software UI with graphics. Keep
     learner-repeated steps at `1x` while speed-ramping idle waits and using freeze-frame holds for
     in-place state comparisons, and replace illegible webpage
     captures with native showcase cards per
     [FilmCraft production craft](../../references/filmcraft-production-craft.md). Keep brightness
     and framing cohesive with the series visual kit.
   - Import VectorCraft SVG/PNG diagrams for complex structural or geometric explanations.
   - Apply purposeful FilmCraft native keyframed motion, restrained transitions, and post-speed
     frame-boundary snapping per
     [FilmCraft production craft](../../references/filmcraft-production-craft.md) so graphic
     cards never present as static slide decks.
   - On multi-card or multi-step graphics (3-column flows, 4- or 6-card grids, lists), highlight the
     active item currently being spoken with clear visual contrast (distinct tint, bold border, muted
     inactive items) synchronized to spoken cue timestamps rather than leaving a static highlight on
     one card.
   - Do not apply continuous camera zoom (Ken Burns) over dense code or IDE captures while viewers
     are reading code; keep the code frame steady and animate attention cues (highlight bands or
     callouts) cleanly instead.
   - Implement every audio-anchored visual beat inside a shot: reveal results only when narration
     reaches them, keep exact code/outputs stable for reading, and preserve prior states when
     comparison matters.
4. **Build integrated burned-in subtitles directly on the timeline:**
   - Keep subtitle wording word-for-word faithful to the spoken `narration.wav`; never paraphrase,
     rewrite, or summarize spoken sentences into different wording, and never dump an unbroken
     multi-sentence paragraph of `narration.txt` into one subtitle block. Keep a complete sentence
     on one subtitle clip whenever possible: split primarily at sentence-ending punctuation
     (`。！？` / `.!?`), fall back to semicolons (`；` / `;`) only if a single sentence exceeds
     comfortable single-line width, and avoid splitting ordinary sentences at commas (`，`) or
     leaving dangling trailing commas (use commas only as a last resort when a semicolon-free
     clause would overflow the safe area). Apply only written-form normalization (e.g., `C Sharp`
     to `C#`, spoken digits to `0`/`1`, `Program.cs`, `.NET 10`) and omit non-spoken Fish cues
     while keeping exact phrasing, claims, and negations intact.
   - Anchor every subtitle's start and end timestamps to measured audio speech/silence boundaries
     (such as `ffmpeg silencedetect`) mapped onto the paced `A1` timeline
     (`tlStart + (relIn - srcIn)`), never word-count ratios or rough guesses.
   - Place subtitles on a dedicated FilmCraft subtitle graphics track (or styled native caption
     track) using the series-approved burned-in subtitle appearance from `video-style.md` (such as
     an integrated translucent surface pill or clean frameless typography) so subtitles blend with
     the canvas and remain individually draggable and editable in the FilmCraft GUI.
   - Do not deliver a VTT, SRT, ASS, `captions.txt`, or separate MP4 subtitle stream.

## Stage B: Hand off for human GUI refinement and export

FilmCraft's core advantage is that AI and the human author share the same timeline. After
assembling the rough cut:

1. **Render quick spot-check frames** across key shots (opening, code/evidence reveal, subtitle
   clearance, and closing) so obvious layout or clipping issues are fixed before handoff.
2. **Present the editable `.fcproj` to the user** with a brief summary of tracks, applied `.fcgt`
   templates, screen-recording slots, and subtitle count so the user can open it in the FilmCraft
   GUI (or reload it via MCP `file.open` and verify `missingMedia: 0`), audition against
   `narration.wav`, drag cut points, adjust pauses/holds, and fine-tune graphic text or subtitle
   placement directly. When `.fcproj` files live in Git, ensure `*.fcproj.lock` is ignored in
   `.gitignore`.
3. **Export the formal `lessons/<lesson-id>/video.mp4`** (either triggered by the user in FilmCraft
   GUI or headlessly via `filmcraft-cli` after the user's edits) using the course's declared
   export preset (`1920x1080`, `30 fps`, H.264 `yuv420p`, AAC `48 kHz`) with subtitles burned into
   the pixels.
4. **Reconcile minor human timing tweaks cleanly:** If human GUI refinement nudges cut points or
   holds without changing approved spoken words or teaching meaning, update `storyboard.md` ranges
   to match the refined timeline (and re-record `storyboard-final` if needed) rather than
   regenerating narration or rebuilding from scratch.

## Stage C: Verify the encoded video and deliver

Before recording `video-verified`:

1. **Inspect encoded frames and audio-visual sync:**
   - Check representative frames at the start, middle, and end of each shot, around transitions, and
     at subtitle starts/ends/line breaks at the intended embedded-player size.
   - Verify burned-in subtitles are crisp, legible over light/dark/recording backgrounds, clear of
     essential code and native player controls, and that `video.mp4` has **no separate subtitle
     stream**.
   - Check encoded properties (dimensions, integer fps, MP4/H.264/yuv420p, AAC 48 kHz) against
     `course.config.json`.
   - For new or re-recorded final storyboards, run the packaged `prepare-video-review.mjs` to
     generate input-bound beat clips and before/cue/after frames, inspect them at normal speed,
     and complete `video-shot-review.md` with one `Shot S01` row per storyboard shot in order
     (`HH:MM:SS.mmm`, `Pass`, and observed match or justified difference) plus beat observations.
2. **Author and verify `lessons/<lesson-id>/description.txt`:**
   - Write UTF-8 plain text per the
     [tutorial video description contract](../../references/tutorial-video-description.md), ready
     for Bilibili/YouTube copy-paste and offline packaging:
     - 1–2 sentence above-the-fold opening stating the concrete problem and takeaway (no greetings
       or engagement asks);
     - 3–6 semantic teaching chapters starting at `00:00` in strictly ascending `MM:SS` (or
       `HH:MM:SS`) order derived from the **verified final `video.mp4`** (never invented before
       export and never mechanically dumping raw `Shot S01` or `P01` IDs);
     - 3–5 concise key takeaways (reusable conclusions, criteria, tradeoffs, or essential commands);
     - the exact learner-facing text of `## Post-lesson question` from `lesson.md` (no answer
       reveal or scoring);
     - optional prerequisites and companion resource/repository pointers.
   - Keep it free of Markdown ATX headings (`#`), fenced code blocks (` ``` `), HTML tags, and
     internal authoring IDs.
3. **Route upstream defects cleanly:**
   - Fix timeline, template-property, subtitle-placement, or export issues in the FilmCraft
     project here.
   - Route shared visual defects to the owning `.fcgt` template / `video-style.md` (or
     `design-tutorial-visual-system` for series-wide changes).
   - Route spoken-content changes back to `design-tutorial` → `review-tutorial-script` →
     `generate-tutorial-narration`.
4. **Record verification:**
   - Confirm `lessons/<lesson-id>/video.mp4`, `lessons/<lesson-id>/description.txt`,
     `lessons/<lesson-id>/video-source.json`, and `lessons/<lesson-id>/video-shot-review.md` (plus
     `video-review.json` when beat review is required) pass every check.
   - Call `record-course-stage.mjs` for `video-verified` and re-run `validate-course.mjs`.
   - Report the editable `.fcproj` path, `video.mp4` path, `description.txt` path, verification
     performed, whether any representative learner trial occurred, and any remaining limitation. Keep
     `video-shot-review.md`, `video-review/`, `video-source.json`, and `filmcraft/` out of the
     learner release, while keeping `description.txt` in the learner release.
