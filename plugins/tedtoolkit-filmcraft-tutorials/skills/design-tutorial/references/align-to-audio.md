# Align storyboard to final narration

## Align and finalize after narration generation

When generated narration is available, read `lesson.md`, `narration.txt`, the provisional
`storyboard.md`, `narration.wav`, every declared demonstration source, and the course's visual
constraints. For a course lesson, require effective `narration-final` state before finalization.
Use the installed `media-use` workflow when available to inspect or transiently align the actual
`narration.wav`. Compare the spoken content with `narration.txt`, but do not save a separate
transcript artifact. Surface missing, added, or meaning-changing speech instead of animating a false
step.
Listen for the intended delivery at each consequential Fish cue. Align the visual change to what
the generated voice actually does, not the cue's position in the text alone. If the voice ignores
a cue or performs it in a way that conflicts with the lesson, return the wording or cue to script
review and regenerate approved narration; do not hide a delivery mismatch with expressive motion.
Revisit consequential pause intents using the shared
[intentional pause guide](../../../references/intentional-pauses.md). Verify whether the recorded
voice and visible state give the learner usable time to predict, compare, or inspect. Mark a short
gap for measured production editing without revising script punctuation to create the pause.
If `build-tutorial` returns a measured pause map for editing room, use the paced audio asset and
its cumulative offsets as the timing source for the final storyboard. When `build-tutorial` splits
`A1` narration to insert breathing pauses or silent section-title bumpers, update `storyboard.md`
to those paced timeline ranges (recording silent bumpers as explicit shots/beats) while leaving
`narration.txt` and original `narration.wav` untouched. Preserve the original Fish WAV, verify that
each added silence falls at a speech boundary, and retime affected shots and beats before recording
`storyboard-final` again. Do not change the approved spoken words just to make the timestamps fit.
When handing off timed subtitle cues from audio alignment, derive intervals from measured
silence/speech boundaries in `narration.wav` mapped onto the paced `A1` timeline and keep wording
verbatim to speech (written-form normalization only).

Replace provisional timing notes with the actual audio range and spoken cue for every shot. Write
each range in `HH:MM:SS.mmm --> HH:MM:SS.mmm` form. Keep the ranges ordered and non-overlapping, and
make their paragraph IDs and cues cover every approved spoken paragraph. Use the
speaker's pauses, emphasis, and delivery to split or combine provisional shots, while preserving the
approved teaching purpose and visual evidence. Confirm that on-screen text and source material remain
readable for their real durations. If the generated narration exceeds the outline's estimated
duration, report the actual duration without splitting or shortening a clear explanation solely to
match that estimate. If the user set a hard final-video limit, surface the conflict and identify a
coherent split point or script revision rather than compressing instructional visuals or speeding up
speech.
Keep each surviving `Shot S01` identifier from the reviewed provisional storyboard. When real audio
requires a shot split, merge, or reorder, update `storyboard-preview.md` to the resulting shot
sequence and review the changed visual states before recording `storyboard-final`; do not reuse one
identifier for a different teaching claim. The validator compares timed shot IDs with the preview.
If that change alters the approved explanation or evidence, return to the script review gate.
Also check whether the actual delivery leaves time to inspect essential code, labels, and state
changes at the intended playback size. If the audio is shorter than estimated and compresses that
reading or the learner's chance to predict, hold a useful state where possible; otherwise return the
affected script or narration to its owning stage instead of packing more content into each frame.
When a learner must compare two states, keep both or a compact trace available after the transition;
do not make them reconstruct a vanished state from memory. Check a normal-speed preview rather than
using a universal seconds-per-line rule.

Within each shot, map every materially different spoken claim or action to a visual beat anchored to
the corresponding phrase in the generated audio. Follow the shared
[audio-visual beat contract](../../../references/audio-visual-beat-verification.md) for the timed
nine-cell Beat rows: cue, target, before, change, after, and observable check. Preserve exact
on-screen text or its declared source beside the beat. A paragraph-level shot boundary alone does not
establish audio-visual alignment: for example, a code change should appear when the narration reaches
the change, and a test result should appear when the narration reaches verification. Keep the beat
ranges ordered and gapless across the shot; explicitly hold an existing visual when the voice does
not call for a new state. Put each beat range on its own line or table row beginning with `Beat`,
directly after its parent shot; label the shot row `Shot` for clarity. This format lets the course
validator distinguish an internal beat from another shot. Check the plan at each semantic change
against `narration.wav`, and revise
the affected beats before calling the storyboard final. A cue that refers to a filename or symbol
needs that exact target visible and locatable as it is heard; an action cue needs its actual process
or state change, not a label naming the action. Finalizing or re-recording the storyboard enables
the corresponding encoded beat-evidence requirement for production.

Mark `storyboard.md` final only when every spoken paragraph is covered, every shot has a verified
audio range, every declared source exists, no critical visual contradicts the narration, and the
overall pace follows `narration.wav`. The final storyboard must still specify paragraph IDs,
narration cues, visual states, motion, exact on-screen text, source paths, and transitions. After it
passes these checks, record `storyboard-final` with the packaged recorder and re-run the validator.
Preserve the reviewed preview's shared visual rules while adapting shots to the final timing. Hand
off `video-style.md`, its shared FilmCraft kit (`.fcgt` and `.fcproj` templates), and the current
preview with the final storyboard so `build-tutorial` can assemble the editable FilmCraft timeline
for human GUI refinement and export.

## Deliver and hand off

After final audio alignment, deliver the final `storyboard.md` with its verified ranges and unresolved
feasibility questions, then hand `lesson.md`, `narration.txt`, `narration.wav`, the final storyboard,
and all referenced source files to `build-tutorial`.
