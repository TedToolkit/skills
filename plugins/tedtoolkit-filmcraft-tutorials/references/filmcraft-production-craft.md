# FilmCraft production craft

Use this reference when assembling, animating, automating, or exporting videos in FilmCraft (`filmcraft-cli` and the FilmCraft MCP server). Keep visual tokens (palette hex values, fonts, brand marks) in each project's own style contract.

## Native motion and transitions

Avoid static graphic cards joined by hard cuts. Use FilmCraft's native per-layer keyframed animation (`graphics.set` with `keyframe: true` and `time`) and transitions (`sequence.applyVideoTransition`):

- **Three-step ease-out reveal**: Animate opacity and a short offset across three keyframes (`t0 -> t0 + 0.55 * dur -> t0 + dur`, e.g., `0 -> 88% -> 100%` opacity and `100% -> 14% -> 0%` offset) instead of stiff linear slides.
- **Staggered cascade & audio-locked reveals**: Stagger multi-part card elements by ~`0.08–0.12s`, and reveal code highlights, badges, or multi-column mechanism cards at the exact spoken cues where narration introduces them.
- **Emphasis pulse, clean fade-out, and ambient drift**: Briefly pulse active comparison frames or key badges (`100% -> 40–55% -> 100%` over ~`0.35–0.40s`), fade temporary callout overlays out ~`0.22–0.26s` before a freeze-frame hold ends, and add subtle slow drift on opening/closing accents when compatible with the project's visual system.
- **Critical keyframe timing rule**: `graphics.set` `time` is in **sequence timeline ticks** (not clip-relative seconds). Any layer revealing after `clipStartSec` **must** receive an initial `opacity: 0` keyframe at `clipStartSec`, or it will render visible before its cue.
- **Transitions**: Use short `cross_dissolve` (~`10` frames, `edge: "in"`) on major card cuts and a canvas-matched fade-out (such as `dip_to_white` ~`18` frames, `edge: "out"`) at a lesson's closing fade-out when compatible with the style contract.

## Screen-recording pacing

Prefer one continuous forward pass over replaying the same footage, and replace stale or illegible webpage/README captures with clean native FilmCraft showcase cards while preserving real source links. Keep actions the learner must repeat at normal readable speed (`1x`), compress idle wait periods (such as builds, installs, or downloads) with `clip.speedDuration` paired with a compact speed pill, and pause at comparison or evidence frames using `clip.frameHoldOptions({ enabled: true, holdOn: "in" })` with staggered callouts.

## CLI, MCP, GUI, and headless export mechanics

- **Frame-boundary snap after speed changes**: `clip.speedDuration` can leave `V1` ending on a non-integer frame tick, causing `graphics.newRectangle` at `curTicks` to fail with `V1 is not free here`. Snap the next card's start up (`Math.ceil(curTicks / TICKS_PER_FRAME) * TICKS_PER_FRAME`) and floor overlay durations to whole frames (`Math.max(1, Math.floor((endTicks - startTicks) / TICKS_PER_FRAME)) / fps`).
- **Two-phase JSONL batching**: Send base-clip creation commands (`graphics.newRectangle`, etc.) in one `filmcraft-cli ... run -` JSONL batch to capture `clip` IDs, then populate child layers, character styles, and keyframes in a second batch.
- **Live GUI + MCP sync**: On Windows, launch `filmcraft.exe` detached / as a daemon with its control port and token so shell job exit does not kill the GUI process. After rebuilding `.fcproj` via CLI, reload in the running GUI via MCP `file.open` and verify `missingMedia: 0` (do not assume an undocumented `playback.seek` command exists).
- **Git hygiene**: Add `*.fcproj.lock` to `.gitignore` when `.fcproj` files live in Git.
- **Headless export & `ffprobe` checks**: Resolve `filmcraft-cli` and `ffprobe` from `PATH`, environment variables, or explicit arguments (never hardcoded personal paths). Export with `filmcraft-cli --project <project.fcproj> export <output.mp4> --format h264 --quality 80` and verify dimensions, fps, `h264`/`yuv420p`, `aac`/`48000 Hz`, `0` external subtitle streams, and any duration cap.
