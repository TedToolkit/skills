# Video and collection description contract

Use this contract for learner-facing, plain-text-first descriptions ready for video platforms
(such as Bilibili and YouTube) and directly consumable by `package-tutorial-course` for offline
course releases (`index.html`).

## Artifact roles

| Artifact | Scope & owner | Purpose |
| --- | --- | --- |
| `lessons/<lesson-id>/description.txt` | Per-lesson (`build-tutorial` at `video-verified`) | Plain-text video description with opening summary, verified `00:00` chapter timestamps, key takeaways, exact post-lesson question, and optional prerequisites/resources. |
| `course-description.txt` | Per-course (`plan-tutorial-course`) | Concise plain-text course/collection description (合集简介) for Bilibili collections, YouTube playlists, and course landing copy. |
| `series-description.txt` | Optional per-series (`plan-tutorial-series`) | Concise plain-text multi-course series collection description derived from the series `README.md`. |

Keep these artifacts distinct from internal or accessibility-only files:

- `lesson.md` `## Visual descriptions` is an optional accessibility supplement for exact on-screen
  visual details omitted from speech; it is not the video description.
- `narration.txt` is the authoring TTS source and is never published in learner releases.

## Per-lesson `lessons/<lesson-id>/description.txt`

Write `lessons/<lesson-id>/description.txt` as UTF-8 plain text ready to copy-paste directly into
a Bilibili or YouTube video description box:

1. **Above-the-fold opening (1–2 sentences):** State the concrete problem solved and the
   observable takeaway immediately. Do not start with greetings, welcomes, or engagement asks
   (such as "大家好", "欢迎来到", or "记得一键三连").
2. **Timestamped chapter outline:** List 3–6 semantic teaching sections using `MM:SS` (or
   `HH:MM:SS` for hour-plus videos) at the start of each line, for example:

   ```text
   00:00 问题场景：……
   01:35 核心机制：……
   04:10 实操验证：……
   06:20 边界与代价：什么时候不该用
   ```

   - Must contain at least two chapter lines.
   - Must start at `00:00` (or `00:00:00`) and stay strictly ascending.
   - Must reflect the **verified final `video.mp4`** after FilmCraft GUI refinement and intentional
     pauses. Never invent timestamps before final export, and never mechanically dump every
     `Shot S01` or paragraph `P01`.
3. **Key takeaways:** Add 3–5 concise bullet points capturing reusable conclusions, decision
   criteria, tradeoffs, or essential commands/symbols for quick review. Do not transcribe or
   paraphrase every spoken paragraph.
4. **Post-lesson question:** Include the exact learner-facing text from `lesson.md`'s single
   `## Post-lesson question` section (`lesson.md` remains the single source of truth). Keep it
   static: no answer reveal, no confidence check, and no scoring/submission wording. It may also be
   reused directly as a pinned comment on Bilibili/YouTube.
5. **Prerequisites & resources (optional when applicable):** State required starting capability or
   prerequisite title, recommended next step, and companion code/practice/reference names or paths.
   Because external URLs in Bilibili descriptions are often non-clickable, prefer repository names,
   document paths, or search keywords over raw URL walls.

### Plain-text & length hygiene

- **No Markdown ATX headings (`#`):** Do not use `#`, `##`, `###` headings. Use plain section
  markers such as `【本节目录】`, `【核心要点】`, `【课后思考】`, `【前置与资源】` (or localized
  plain-text labels in `contentLanguage`).
- **No fenced code blocks (` ``` `), Markdown tables, or HTML tags.**
- **No internal authoring IDs:** Keep `P01`, `S01`, `LO-01`, `Beat S01.1`, and production notes out
  of learner-facing descriptions.
- **Length:** Aim for roughly 300–800 Chinese characters (or concise equivalent in `contentLanguage`),
  well below platform limits such as Bilibili's 2000-character cap.

## Course collection description (`course-description.txt`)

Create `course-description.txt` at `<course-root>/course-description.txt` during course planning
(and list it in `course.config.json` `learnerDocuments` alongside `practice.md` for new courses):

- Concise plain text (~200–400 Chinese characters or equivalent in `contentLanguage`), with no
  Markdown headings (`#`), fenced code blocks (` ``` `), or internal planning audits/tables.
- Covers: intended learners and problem space, Core completion outcome and observable proof,
  optional Extension routes (when present) and what each adds, concise chapter/route rhythm with
  useful stopping points, and companion practice/code pointer (`practice.md` or repository).
- Derived from the approved course outline and `README.md`; excludes dependency audits, visual
  mode specs, and unresolved planning notes.

## Series collection description (`series-description.txt`)

Optionally create `series-description.txt` at `<series-root>/series-description.txt` during series
planning:

- Concise plain text (~200–400 Chinese characters or equivalent in `contentLanguage`), with no
  Markdown headings (`#`) or fenced code blocks (` ``` `).
- Derived from the series `README.md`: series audience, minimum graduation route vs. optional
  extension courses, and entry wave.

## Ownership and timing gates

- **`lessons/<lesson-id>/description.txt`:** Authored and verified by `build-tutorial` in Stage C
  after `video.mp4` export and review, before recording `video-verified`. Fingerprinted into
  `video-verified` (and cumulative `cover-verified`) for new records. Editing `description.txt`
  later marks `video-verified` stale without invalidating approved narration or final audio timing.
- **`course-description.txt`:** Created/updated by `plan-tutorial-course` and bundled by
  `package-tutorial-course`.
- **`series-description.txt`:** Optionally created/updated by `plan-tutorial-series`.
