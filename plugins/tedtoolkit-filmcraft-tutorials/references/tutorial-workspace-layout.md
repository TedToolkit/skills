# Tutorial workspace contract

Use this layout for a file-based tutorial course. Keep stable lesson IDs and canonical filenames so
every workflow stage can discover its inputs without guessing.

When several course roots form one planned series, keep their portfolio-level outcomes, course
tiers, prerequisite capabilities, briefs, and release waves in the sibling
[tutorial series contract](tutorial-series-contract.md). Do not copy series planning state into each
course's production state. Treat the series README as the authority for information shared unchanged
by every course. A course README, when present, links to it and contains only course-specific facts
and explicit exceptions; downstream work reads the shared series README before applying the local
delta.

```text
<course-root>/
├── README.md
├── course.config.json
├── course-state.json
├── <course-outline>.md
├── course-description.txt
├── practice.md
├── video-style.md
├── visual/                         # standalone course; series courses share ../series-standards/filmcraft-kit/
│   ├── templates/
│   │   ├── <reusable>.fcgt
│   │   └── <series-or-course-template>.fcproj
│   ├── specimens/
│   │   └── <native-rendered-frame>.png
│   └── fonts/
│       └── <font files and source/license records>
├── cover-system.md
├── course-cover.png
├── tools/
│   ├── build-course-player.mjs
│   └── package-course.mjs
├── lessons/
│   └── <lesson-id>/
│       ├── lesson-outline.md
│       ├── lesson.md
│       ├── narration.txt
│       ├── narration.wav
│       ├── narration.wav.fish-request.json
│       ├── storyboard.md
│       ├── storyboard-preview.md
│       ├── storyboard-preview/     # native-rendered preview frames or reference captures
│       ├── video-shot-review.md
│       ├── video-review.json
│       ├── video-review/           # author-only encoded beat clips and frame evidence
│       ├── video-source.json
│       ├── filmcraft/              # editable FilmCraft project (.fcproj) and lesson-local timeline assets
│       │   └── <lesson-id>.fcproj
│       ├── cover.png
│       ├── sources/
│       │   └── <lesson evidence files, screen recordings, VectorCraft diagrams>
│       ├── description.txt
│       └── video.mp4
└── <generated-release>/
    ├── index.html
    └── <learner-facing course files>
```

The outline filename and generated-release directory are project choices. The lesson filenames above
are canonical. A standalone course README may be self-contained. A series course README follows the
inheritance rule above and must not duplicate the shared charter. Create an artifact only when its
owning stage has real content; do not create empty placeholders.
For new courses, `practice.md` carries chapter Core checkpoints and the final Core completion task,
and `course-description.txt` provides the concise plain-text course/collection description (listed
in `course.config.json` under `learnerDocuments` alongside `practice.md`);
an existing course may retain a differently named learner-facing practice document listed in
`course.config.json` under `learnerDocuments`.

Use the [course state contract](tutorial-course-state.md) for the production lifecycle, dependency
graph, fingerprints, and stale-artifact handling. `course-state.json` is the only mutable production
status source; lesson cards must not maintain another status field.

## Artifact ownership

| Artifact | Owner and meaning |
| --- | --- |
| `course-state.json` | `plan-tutorial-course` initializes identity and dependencies; stage owners advance it only through the packaged recorders. |
| `course-description.txt` | `plan-tutorial-course`; concise plain-text course/collection description (ready for Bilibili/YouTube collections and course landing copy). See the [video description contract](tutorial-video-description.md). |
| `video-style.md` | `design-tutorial` drafts or maintains the course video identity, inherited series rules, lesson variation, motion vocabulary, and visual references; `design-tutorial-visual-system` may seed selected course style drafts when a series visual request explicitly includes them. Review the contract with the first script and shot preview. See the [video style contract](tutorial-video-style.md). |
| Shared FilmCraft kit (`.fcgt` templates, `.fcproj` template, presets, specimens, fonts) | `design-tutorial-visual-system` owns the series bundle in `series-standards/filmcraft-kit/` (or another declared path under `series-standards/`) when visual work is requested; `design-tutorial` reuses it or maintains `visual/` for a standalone course. Each course's `video-style.md` links the shared assets. See the [video style contract](tutorial-video-style.md). |
| `cover-system.md` | `create-tutorial-cover`; reproducible course-wide layout, typography, palette, safe-area, and variation rules. |
| `course-cover.png` | `create-tutorial-cover`; course-level visual anchor used by the learner page and cover family. |
| `lesson-outline.md` | `outline-tutorial-lesson`; the separately reviewable narrative spine approved before scripting. |
| `lesson.md` | `design-tutorial`; stable production card carrying the approved teaching arc, paragraph map, sources, one `## Post-lesson question`, and conditional learner-facing `## Visual descriptions`; no mutable status. |
| `narration.txt` | `design-tutorial`; approved spoken words and intentional non-spoken Fish expression and pause cues. |
| `narration.wav` | `generate-tutorial-narration`; Fish Audio output generated directly from the approved `narration.txt`. |
| `narration.wav.fish-request.json` | `fish-tts.mjs`; local attempt history that prevents blind duplicate requests and contains no narration or voice ID. Keep with its WAV; it is not published or a course stage record. |
| `storyboard.md` | `design-tutorial`; the provisional visual plan created with the script and later finalized against verified generated narration. |
| `storyboard-preview.md` and `storyboard-preview/` | `design-tutorial`; locally viewable, untimed shot preview index listing `Shot S01`, `Shot S02`, ... in storyboard order with native FilmCraft frames, VectorCraft diagrams, or screen-recording references, reviewed with the script before narration. |
| `video-shot-review.md` | `build-tutorial`; author-only mapping from every stable shot ID to an inspected encoded frame, moving interval, and preview comparison for new productions. |
| `video-review.json` and `video-review/` | `prepare-video-review.mjs` generates input-bound clips, frames, media hashes, and an Unverified review template; `build-tutorial` inspects them and records beat observations in `video-shot-review.md`. These are production evidence, not another course state or timing plan. |
| `video-source.json` and `filmcraft/` | `build-tutorial`; declares the editable FilmCraft project (`project`: `filmcraft/<lesson-id>.fcproj`), used shared `.fcgt`/`.fcproj` `templates`, and local `media` (screen recordings, VectorCraft SVGs/PNGs) for fingerprinting. |
| `video.mp4` | `build-tutorial`; formal FilmCraft export with burned-in subtitles and the packaging workflow's publication signal. |
| `description.txt` | `build-tutorial`; plain-text learner-facing video description (above-the-fold summary, verified `00:00` semantic chapter timestamps from `video.mp4`, key takeaways, exact `## Post-lesson question` from `lesson.md`, and optional prerequisites/resources) for video platforms and offline packaging. See the [video description contract](tutorial-video-description.md). |
| `cover.png` | `create-tutorial-cover`; verified lesson-level poster created from the current formal video and lesson identity. |

Starting at `script-draft`, the validator requires each `lesson.md` to contain exactly one non-empty
`## Post-lesson question` section. This is a hard authoring gate for every lesson, including an
introduction or extension. The question stays outside the narration and video. A finished offline
release must render its text visibly and identify its static container with
`data-post-lesson-question="<lesson-id>"`; missing or duplicated authoring content and missing release
content both fail validation.
When essential visual meaning is absent from narration, fix the narration before approval. For
necessary exact visual details that should remain on screen rather than in speech, use one optional
`## Visual descriptions` section in `lesson.md`. Write it in the learner's language and scene order,
without production IDs. `package-tutorial-course` extracts this section near the video;
the rest of the production card remains author-only. Mark the rendered section with
`data-visual-descriptions="<lesson-id>"` so release validation can check the handoff. Burned-in
subtitles repeat speech and do not describe visual-only facts.
The validator rejects duplicate or empty authored sections and checks that a packaged lesson
shows the current text inside its marked section. Keep essential meaning in the main narration;
the page section is not a substitute for an audio-description review when one is required.
Keep `lessons/<lesson-id>/description.txt` (the learner-facing video description authored at
`video-verified` and published in releases) distinct from `## Visual descriptions` (an optional
accessibility supplement in `lesson.md`).

Do not create a canonical `demo.md`. Record the teaching purpose and paths to demonstration evidence
in `lesson.md`. Put short, exact learner-facing text or illustrative snippets directly in
`storyboard.md`. Keep runnable code, substantial command output, real screen recordings, VectorCraft
diagrams, screenshots, and other large or independently verified evidence in their real project or
asset files; the storyboard references those paths and the exact state or range to show. Final
storyboarding and rendering stop when a declared source is missing or unverified.

The final `storyboard.md` is the production timing source for initial timeline assembly. Give every
shot one verified audio range in `HH:MM:SS.mmm --> HH:MM:SS.mmm` form, plus its paragraph IDs and
spoken cue. Keep ranges ordered and non-overlapping. Put each shot range on its own line or table
row. Put each internal range on a subsequent line or row beginning with `Beat` (for example,
`| Beat B01 | P01 | 00:00:00.000 --> 00:00:00.500 | Show the changed line |`). When beat rows are
used, every shot must have ordered, gapless beats that cover its full range; a hold is an explicit
beat. This label lets the validator distinguish nested beats from adjacent shots. Older shot-only
storyboards remain valid.
New or re-recorded final storyboards use the typed nine-cell Beat rows in the shared
[audio-visual beat contract](audio-visual-beat-verification.md). Existing records retain their
compatibility; the next final-storyboard verification adopts the new encoded evidence requirement.
Keep concise subtitle text and verified timing in the editable FilmCraft project (for example, on a
dedicated burned-in subtitle graphics track so it is both visually integrated and GUI-editable). The
text may differ from spoken wording in `narration.txt` while preserving meaning; omit Fish
expression and pause cues because they are not spoken. Burn the subtitles into `video.mp4` pixels
during FilmCraft export. Do not create or publish a VTT-like caption sidecar file or separate
subtitle track in the learner release.
Subtitle appearance comes from the applicable series visual system and course `video-style.md`;
the FilmCraft templates and timeline implement that visual contract.

## Production gates

The normal order is:

1. `lesson-outline.md` is drafted, reviewed, and explicitly approved.
2. Existing series visual system when present, course `video-style.md` and its reusable FilmCraft
   kit (`.fcgt` and `.fcproj` templates), then `lesson.md`, `narration.txt`, provisional
   `storyboard.md`, visual `storyboard-preview.md` (with linked native-rendered frames or captures),
   and all referenced demonstration sources. Review the script and shot visuals against the
   applicable style rules together before approval; inspect a short moving clip when movement itself
   defines the style or teaching relationship.
3. Fish Audio generates `narration.wav` from the approved text and saved voice model ID.
4. `design-tutorial` listens to that audio and writes verified shot ranges into `storyboard.md`.
5. `build-tutorial` assembles the editable FilmCraft project (`lessons/<lesson-id>/filmcraft/<lesson-id>.fcproj`)
   with `narration.wav`, `.fcgt` templates, real screen recordings / VectorCraft diagrams, and
   burned-in subtitle graphics; hands the `.fcproj` to the human editor for GUI timeline refinement
   (cut points, breathing pauses, text/subtitle tweaks); then exports formal `video.mp4` with
   burned-in subtitles, completes per-shot encoded review and input-bound beat evidence, writes
   `lessons/<lesson-id>/description.txt` from the verified `video.mp4` and `lesson.md`, and records
   `video-verified`.
6. Course `cover-system.md` and `course-cover.png`, plus a verified lesson `cover.png` based on the
   current formal video.
7. Generated offline learner release and ZIP.

A provisional storyboard is a normal part of lesson design. It must identify itself as provisional,
use paragraph anchors and narration cues without invented timestamps or precise durations, and
cannot unlock formal rendering. The same file is aligned and finalized after narration generation; do
not create a parallel draft-storyboard artifact. The visual preview (`storyboard-preview.md`) shows
actual frame compositions or capture references for every shot before the paid WAV step; it is an
author review artifact.
A final video requires `lesson.md`, `narration.txt`, `narration.wav`, and final `storyboard.md`,
plus every demonstration source declared by the lesson. A finished release also requires
`course-cover.png` and `cover.png` for every published lesson. A changed `cover-system.md` or course
cover requires lesson covers to be rechecked for continuity. Upstream changes invalidate affected
downstream timing, FilmCraft timeline subtitles, video, cover, and packaging artifacts; refresh them
in order rather than patching around the mismatch during rendering.

Keep the original Fish WAV and editable FilmCraft `.fcproj` project as production sources. The
formal `video.mp4` includes subtitles burned from the FilmCraft timeline. Preserve an uncaptioned
render as an optional project-local intermediate outside `filmcraft/` when useful, but do not
require a second published video variant.

Keep authoring sources and generated learner releases in separate directories. Never overwrite an
unknown output directory, and do not include internal production files, `.fcproj`, `.fcgt`, or
author-only assets in a release unless the user explicitly requests them.
