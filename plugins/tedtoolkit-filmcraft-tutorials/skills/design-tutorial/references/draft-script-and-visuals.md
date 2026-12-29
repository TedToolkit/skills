# Draft script, provisional storyboard, and visual preview

## Establish the lesson

Read the approved `lesson-outline.md` when one exists, the course outline, the user's sources,
intended audience, desired outcome, prerequisites, and constraints. Select one lesson and preserve
its place in the course.
Carry forward the course's selected tools, framework, and episode duration when specified.
When the course belongs to a series, read the series README first as the shared charter, then read the
course README as its course-specific delta. Also read the course's audience and voice brief when
present. Apply explicit local exceptions without expecting the course README to duplicate shared
audience, terminology, teaching, case, or viewing rules. These artifacts define this course's tone
and examples, not a universal tone for other tutorials. A learner may be new to the target language
while already fluent in programming; avoid teaching beneath that stated baseline.
Read the course's ordering model as well as its outline order. Lesson IDs and file order identify
content; they do not by themselves define what the learner takes next. When the course is organized
by prerequisites, waves, optional branches, or another non-linear model, keep navigation choices in
the course interface or lesson card. For any course order, keep references to other lessons and
their content out of the spoken script and on-screen teaching sequence. A direct entry into this
lesson must make its question and required starting conditions clear without assuming the viewer
watched a particular video. If essential background is too large to recap briefly, state the
required capability and let the learner page route to it. Do not create or plan a future lesson
while drafting this one.
Follow the course's chosen demonstration medium. If it names an IDE, explain the actions needed
to run, observe, or verify this lesson. Show required menu choices in the video when learners must
repeat them; a separate tool guide may retain version-specific details for later reference.
When a video-led course requires setup before a later lesson, make the preparation video's spoken
script and synchronized storyboard show the required actions, success check, and failure route.
For `00.01+`, demonstrate the learner's actual choice and result instead of a generic installation
montage; explain any platform branch needed to reach the common check without making every viewer
perform every branch. Keep the video's single readiness outcome distinct from the course overview
in `00.00` and the subject teaching in Chapter 01.
Keep a companion setup page for changing links or platform detail, never as the only place a viewer
can discover a required step. In the first video that uses the tool, state the ready starting
condition before the demonstration without referring back to the preparation video.
If it supplies demonstration files, keep exact code, diagrams, commands, and observable results in
their real source files and align the spoken explanation to them. Make source files and results understandable
without prior expertise in the example's business domain; define any new rule before relying on it.
For a standalone tutorial, define the outcome directly with the user-supplied brief. Check
source-dependent commands, UI steps, facts, and terminology against authoritative material when
they matter to the lesson. Mark uncertain or version-specific details rather than inventing them.

Before writing, check that the user approved this lesson's current narrative spine. For a new
file-based lesson, require a fresh `outline-approved` stage record; for a standalone lesson, use the
approved outline supplied in the conversation or at the selected location. A direct request to
create or update a named script authorizes that draft write, but does not approve an unreviewed
outline. If the outline is missing or changed, return to `outline-tutorial-lesson` for review.
Existing lessons that predate this stage may continue final audio alignment without retroactively
creating an outline. Carry the approved promise, audience assumptions, connected beats, decisive
evidence, and learner check into the script, lesson card, and provisional storyboard. Wording,
composition, motion, and a supporting example may change as the explanation develops when the
approved reasoning path still holds. If scripting changes the central problem, inference, promised
outcome, or teaching sequence, return the revised spine to `outline-tutorial-lesson` for review
before continuing the draft.
Ask only when a missing fact would change the teaching content or make a demonstration incorrect.
Derive one sentence that joins the title to the observable outcome: after the lesson, what question
named or implied by the title can the learner answer or act on? Treat that sentence as the lesson's
primary promise. When the outline lists several outcomes, identify which one is primary and which
ones are supporting tools, examples, or navigation guidance. If two independent outcomes both need
to dominate, narrow or split the lesson; if the title and required outcome disagree, surface the
conflict before drafting instead of choosing one silently. In `lesson.md`, make the primary outcome
and any supporting outcomes distinguishable rather than hiding them in one compound objective.
When the user or course brief calls for a long-form, lecture-like, or chaptered episode, or the
lesson deliberately combines several conceptual sections into one continuous episode, read and
apply the [long-form spoken lesson guide](../../../references/long-form-lesson-script.md). Do not use a
minute threshold to classify the format or shorten the learning outcome merely to imitate
short-video conventions.

## Write the lesson and spoken script

Follow the approved outline's teaching sequence while turning its beats into speakable prose. Make
each explanation earn its place against the learning objective. Give the learner enough context to
follow a procedure without padding the script with repeated introductions or decorative narration.
For each decisive beat, coordinate what the learner hears, what changes or remains visible, and
what they should infer. If the approved evidence proves difficult to show or verify, revise the
outline's reasoning path rather than compensating with a stronger claim in narration or an
illustration presented as proof.
For a high-school audience, let their real questions and prior knowledge set the problem's level
and spoken voice; avoid childish framing, forced slang, or a joke that needs its own explanation.
Keep the lesson's center of gravity on its primary promise. A hook, case, diagnostic method, or
demonstration is supporting material unless it is itself the promised outcome. Give supporting
material only the space needed to prove or illuminate the main idea; do not let an increasingly
detailed example become the topic learners are most likely to remember. The opening, largest
explanatory movement, closing, and post-lesson question should all point to the same primary promise.
Choose the smallest code slice that proves the mechanism. Reuse a course case only after showing
the exact starting state this lesson needs; do not require memory of another video's ending or
claim that all lessons modify one continuously growing codebase. Mark a pattern
comparison as an alternative implementation rather than silently folding it into the main example.
Set the amount of guidance from the audience's prior knowledge of this mechanism, not merely from
their familiarity with the programming language. When essential components or states are unfamiliar,
introduce them briefly before showing their interaction. For a new procedure, show a complete
inspectable example, then invite a local prediction or missing step and explain the observed result;
reduce scaffolding as the learner can account for more of the mechanism. Do not force this sequence
into a course guide or a lesson whose outcome does not involve practicing a procedure.
When the outcome asks a novice to repeat an operation, trace the handoff between files and tools:
where the learner opens the source, what changes, how it is saved, and where the next command runs.
A visual replacement of code does not by itself show how to perform the edit. If a command skips a
step, explain which prior state it reuses and what must happen after a source change before the
result can reflect that change. Connect a plausible stale result to a useful check without
expanding the lesson into a full tool model.

For a lesson that introduces a paradigm, principle, code smell, or design pattern, begin with the
concrete requirement change or failure. Show the old behavior and the smallest useful change,
then name the concept. Explain its benefit, implementation and maintenance cost, and a condition
where the simpler approach is preferable. Treat a code smell as a reason to inspect change cost,
not an automatic mandate to apply a pattern. Demonstrate the resulting behavior with the course's
selected test framework or another observable check; avoid a stand-alone terminology lecture.

Write the actual words to be synthesized, in natural spoken language. Give the lesson a coherent arc:
an opening question or concrete problem, the relevant mechanism and example, an observable check,
the limits or cost of the solution, and a natural closing takeaway. Close on the current lesson's
usable result, without a recap of another lesson or a preview of a future one. Adapt this arc to an
introduction or other non-procedural lesson rather than forcing a demonstration.

For the required `00.00` guide, make the whole course the subject. Narration and storyboard must
explain its problem, scope, audience fit and exclusions, prerequisites, Core result, each optional
Extension gain, distinctive teaching method, and how its parts, routes, and sustained case relate.
Give the parts context without reciting headings or lesson numbers; keep the guide concise without
turning it into a trailer or a compressed first technical lesson.
Open so a new listener recognizes the subject, meaningful starting point, and achievable destination.
An evocative scene alone cannot carry an unspecified promise; neither should the opening recite the
curriculum. If the course has a sustained case or progressive task, trace what new problem each part
addresses, what capability it adds, and what changes visibly. Otherwise use its actual organizing
logic, without inventing a continuous artifact. Explain optional routes by the learner's reason to
choose each and its added gain; names can remain on screen.
State any required setup's readiness condition and success check; link its preparation video from
the learner page. Keep dependency tables, evidence matrices, and production metadata on the course
page or card unless needed aloud. The post-lesson question should test the guide's actual scope,
audience, gains, features, or route. Show any claimed practice method through a small learner action
and observable feedback, without teaching a later lesson's rule. Close on attainable Core evidence
or a nearby use of it, not another list of opening promises.

For a light or game-like voice, let that progression carry the playfulness. Use a coherent metaphor
or brief joke only to illuminate a real obstacle or payoff; imply no points, rewards, or gates that
the course lacks. A novice should still be able to retell the literal route and outcome.

Start every spoken script directly with a recognizable consequence, question, result, or action that
begins the lesson. Do not add greetings, welcomes, or ceremonial lead-ins to `narration.txt`. Give
only the context needed to understand that opening. Use the learner's relevant knowledge as
context without claiming they watched a previous or next lesson.
Include an instructor name or role only when the brief requests it or it helps explain the content.
Keep agendas, design rationale, navigation, course metadata, repeated credentials, and manufactured
mystery from delaying the teaching point. Maintain a consistent course voice without forcing
identical opening wording.
When the lesson will test a claim or compare outcomes, leave the deciding evidence for the
demonstration instead of stating the whole procedure and conclusion in the opening. Give learners a
reason to inspect the next action or result without withholding facts they need to follow it.
Make the target of that comparison concrete before the result appears: what does the learner want to
make, explain, or check, and which observation would count? A success message alone is not a
meaningful problem until the desired behavior is clear. Keep the actual result unrevealed until the
lesson has established the expectation it will test.

Treat `narration.txt` as performance text, not as a lesson card read aloud. Write for comprehension
on the first viewing: use speakable sentences, plain transitions, concrete verbs, and one main idea
per paragraph. Before drafting, name each paragraph's distinct job for a first-time listener and
why the next paragraph follows from it. Make that turn audible through a brief natural bridge, a
question made necessary by the preceding result, or a change in what the learner will do. Do not
rely on blank lines, a visual cut, an emotion cue, or added silence to supply missing logic. When a
case returns after a necessary detour, explicitly reconnect it instead of introducing it again.
Draft for a single audio-only pass. With the paragraph map and storyboard hidden, read the
uncued narration at an ordinary speaking pace. After each paragraph, a first-time listener should
know which object or question is in focus and what changed; at the next paragraph, why the move
follows; after a list, what each item belongs to. Supply any premise that otherwise exists only in
a label or diagram. Introduce unfamiliar objects in everyday terms before their names matter, split
stacked new terms, and repeat a short noun when "this" or "it" could point to two things. Use
spoken order markers when sequence matters, without turning every paragraph into a heading.
Revise the line that causes a replay rather than compensating with pauses or repeated conclusions.
Keep the primary route more prominent in speech than optional inventories, without forcing
formulaic signposts or equal-length paragraphs. Do not mechanically convert every outline bullet,
production requirement, or paragraph-map row into narration. Keep planning metadata, inventory-like coverage, detailed course
statistics, dependency bookkeeping, source notes, and acceptance criteria out of the spoken text
unless the learner must hear them to understand or act. Material that is useful mainly when seen
belongs in `lesson.md` or `storyboard.md`. Let the storyboard carry exact labels, routes, code,
comparisons, and visible state changes while narration points to them and explains their significance.
Pair wording with a non-spoken Fish expression cue only when a real question, discovery, setback,
or payoff needs it. The default `s2.1-pro` accepts short cues such as `[curious]` or `[emphasis]` near
the affected words; check other models' syntax against Fish Audio's
[emotion-control guide](https://docs.fish.audio/developer-guide/core-features/emotions). Keep at most
one fitting emotion per sentence, with no conflicting, repeated, or unearned intensity; calm speech
needs no cue. Let the problem, evidence, and conclusion guide vocal energy and visual mood within
the established course voice and style.
For Fish S2 input, prefer one complete sentence per line and a blank line between coherent spoken
paragraphs. Review the intended delivery sentence by sentence in `lesson.md` or `storyboard.md`;
put a sentence-level emotion cue at the start of the affected sentence and `[emphasis]` immediately
before the stressed phrase. Leave ordinary sentences untagged instead of adding a cue to every line
or assuming that one cue controls a whole paragraph. Line breaks make the script easier to review;
they do not promise a particular audible gap.
Before script approval, review adjacent emotion changes for a coherent intended transition and
record the intended tone in the storyboard. Treat the actual delivery as unverified until approved
narration is generated. Then audition both sides of each consequential cue change together at normal
speed; a new cue may interrupt the flow, but may also make the transition more natural. Judge the
heard delivery rather than an ASR word gap or pitch measure. If a cue disrupts the transition,
revise the script through review and approval before regenerating. Do not try to repair a tonal reset
with a Fish pause tag.
Fish documents `[break]` and `[long-break]` as relative pause cues, but neither is a reliable
paragraph timer. Do not add them routinely to a full lesson: an audition can turn a cue into a long
breath, filler, or loss of continuity. For a needed section gap or learner thinking time, keep the
Fish delivery continuous, mark the spoken boundary in the storyboard, and add measured clean silence
after synthesis. Treat any Fish pause cue in the approved script as provisional until its sound in
the chosen voice and context has been checked after generation; revise and reapprove the script if
the cue harms the lesson.
Do not read every on-screen item aloud. Put the meaning of any visual fact needed for the primary
outcome in the narration so the spoken track can teach it. For a file-based course, when exact
visual details still matter but would burden the speech, put a concise learner-facing equivalent
in `lesson.md` under `## Visual descriptions` for the course page; identify the corresponding scene
in viewing order. For a standalone lesson, deliver equivalent learner-facing text with the video.
Do not rely on `storyboard.md` or author notes as the learner's alternative.

Do not invent context-free labels or arbitrary placeholder data merely to make an example feel
specific. Prefer familiar entities, values, objects, or actions whose differences matter to the
question being explored. Introduce every example rule before the result depends on it. When a
specialized term, notation, exact label, or number must be spoken, explain what it means and make
sure a listener can distinguish it without looking at the screen.
For a novice lesson, introduce a term or symbol when its visible use makes the explanation necessary;
do not recite several definitions before the learner encounters their purpose. Let the frame hold
exact syntax, filenames, and command spelling while the voice explains the action or distinction.
Keep spoken precision where a listener needs it to perform the step or understand the result.

Write exactly one post-lesson question that lets the learner recall, explain, choose, predict, or
apply the lesson outcome without merely reporting confidence. Keep it outside the spoken script so
the narration can end naturally. It is static learner-facing text for the course page, not a prompt
that requires an input, submission, answer reveal, score, or completion gate.

In a file-based course, save `lesson.md`, `narration.txt`, and `storyboard.md` inside
`lessons/<lesson-id>/`.
`lesson.md` is the production card: lesson ID and title, objective, audience assumptions,
prerequisites, the teaching arc carried forward from `lesson-outline.md`, paragraph map,
demonstrations, sources, and estimated
duration.
`narration.txt` is the sole TTS text source. Keep the spoken words and any intentional, non-spoken
Fish expression and pause cues together as plain text. Do not put a title, Markdown heading,
segment label, timestamp, citation, free-standing stage direction, pronunciation note, or production
instruction in that file. Keep voice and visual production notes in `lesson.md` or `storyboard.md`.
Never make the speaker read a heading simply because it appears on the lesson card or screen. Put
the exact question in a `## Post-lesson question` section of `lesson.md`, in the learner's language.
Do not copy it into
`narration.txt` or turn it into a spoken pause instruction.
Use a single `## Visual descriptions` section only when the video has necessary details that the
spoken track and captions do not convey. Write it as plain paragraphs or simple list lines for
learners, without production IDs or stage directions; keep it distinct from the post-lesson question.
Do not create a canonical `demo.md`. Record each demonstration's purpose and source path in
`lesson.md`. Keep runnable code, substantial commands and output, diagrams, screenshots, and other
independently verified evidence in their actual project or asset files. Label conceptual or partial
snippets and verify runnable claims with a project build or execution before using them as evidence.
Put short exact learner-facing text and the decision about what source state or range appears on
screen in `storyboard.md`; do not make the lesson card a duplicate visual script.

Assign stable paragraph identifiers such as P01, P02, ... in the `lesson.md` paragraph map, in the
same order as the blank-line-separated paragraphs in `narration.txt`. For each paragraph, note its
teaching purpose, any required demonstration or exact on-screen value, and the source for claims
that require verification. Keep these notes out of spoken text. Do not prescribe camera moves or
animation timing in the paragraph map; those belong in `storyboard.md`. Estimate total length only
from the words likely to be spoken, excluding Fish cues; the generated and verified master will
determine final timecodes.

Use the requested voice. Humor or allusions should suit the audience, clarify a real expectation,
surprise, or consequence, and leave the technical cause clear without the joke. Do not invent quotes,
imply a false mechanism, obscure a failure, set a joke quota, or force levity; one line or visual
reaction may suffice. Keep precision, cite concise primary sources in `lesson.md`, and vary spoken
rhythm through concrete problem, action, and payoff where apt. Connect or cut consecutive topic
recitals; return promptly to the explanation after humor.
When a prediction is part of the teaching, let the learner see the relevant source or prior state,
form an expectation, and inspect the actual result before narrating the inference. Do not pose a
prediction and answer it immediately in the next spoken line merely to check a script box. Plan a
brief visual beat for that thinking time without adding a forced quiz or pause instruction to
`narration.txt`. Do not fill an on-screen prediction with the intended answer before that thinking
beat has occurred. After the reveal, explain what the result proves once; revisit it only to draw a
new distinction or apply it to another case.
For prediction, comparison, or inspection beats that need quiet time, follow the shared
[intentional pause guide](../../../references/intentional-pauses.md). Record the cue, learner action,
stable visual state, and reveal or resumption in the provisional storyboard. Add the needed silence
during production editing instead of encoding its timing with punctuation.
Before handoff, read `narration.txt` alone and then with the storyboard, aloud where possible;
bracket cues are directions, not spoken words. Rewrite unclear referents, nested clauses, stacked
abstractions, and dense terms or numbers as conversational progression. Every name, acronym, identifier, notation, and numeral needs an obvious spoken form and a reason to be heard. Use the
course language for narration and learner-facing labels; preserve literal code, commands, source
strings, and needed terms, but translate ordinary descriptors and read mixed-language lines aloud.
For mixed-language TTS scripts (for example Chinese narration with English code or identifiers),
write TTS-safe spoken forms in `narration.txt` so the voice synthesizer does not mispronounce
compound tokens: never leave dotted, underscored, or hyphenated identifiers (`Boxer.Box`,
`AsConst.Local`, `TedToolkit.Assertions`, `dotnet-package-skills`, `ANNOTATIONS_MAINTENANCE`),
unsplit camelCase/PascalCase or interface-prefixed names (`IComparable`, `IDisposable`,
`IReadOnlyList`, `TechnicalDebt`, `Workaround`, `readonly`), unspaced diagnostic codes (`TAC300`,
`TAL003`), or raw symbols (`C#`, `.NET 6`, `4.7.2`) in `narration.txt`. Use their spaced or spoken
equivalents (`Boxer Box`, `As Const Local`, `I Comparable`, `T A C 三零零`, `C Sharp`, `dot net 六`,
`四点七点二`, `A P I`, `X M L`, `A I`) in `narration.txt`, while keeping exact written code
spellings on screen and in burned-in subtitles (via subtitle written-form normalization or a 1:1
display companion file).
- Do not read opaque diagnostic or error codes aloud (such as `TAC300`, `TAL003`, `TAB201`) in
  `narration.txt` when the IDE or terminal screen already shows them; state the concrete
  consequence ("编译器直接报错/报警告") and explain the underlying design mechanism or logic instead.
- Avoid formulaic AI copywriting structures (e.g., repetitive "问题不在 X，问题在于 Y",
  "这很重要", "好消息是", mechanical numbered-list recitations, or slogan-like three-part
  punchlines); write as a peer engineer explaining *why* the design works that way.
- Keep spoken sentences concise (preferring `。` and `；` over 80+ character comma-chained
  sentences) so Fish TTS breathes naturally and burned-in subtitles can display complete sentences
  without mid-sentence comma splits.
Give each paragraph one job; make the next answer, advance, test, or reframe it. Merge repeated
setup, definitions, and separately restarted examples; keep transitions that pose a real question,
not ones that announce another lesson. This audit stays out of `narration.txt`. Check that the
post-lesson question needs no untaught knowledge. Generated audio settles synchronization later.

Estimate a duration range from the script's language, density, counted unit, and natural speaking
rate, allowing for demonstrations, predictions, and silence. Report a likely overrun as planning
evidence, not by itself a reason to split, narrow, rush, or cut approved teaching beats; revise the
outline only when the outcome or reasoning path changes. Fish Audio determines actual duration.

Preserve exact commands, labels, and results when correctness depends on them. Do not generate
narration before the reviewed script receives explicit human approval.

## Design the provisional storyboard

Choose a visual language that fits this lesson and its audience before filling the storyboard with
screen text. Carry forward an established course identity when one exists, while allowing scene
palettes, illustration, diagrams, photographs, visual humor, and composition to change with the
subject. A course's main color is an anchor, not the only color permitted. Describe the recurring
objects and how their appearance or position can change across the lesson; use different spatial
arrangements when the explanation calls for them rather than making every beat another title and
two-column card. Do not impose a layout, asset, color, or animation quota.
For a course lesson, compare representative frames with `video-style.md`, its referenced series
visual system and FilmCraft kit when present, and prior lesson references at the intended viewing
size. Identify a deliberate difference that helps this lesson in the storyboard or style contract;
resolve an accidental mismatch before requesting script approval.
Plan each shot using the course's shared `.fcgt` templates, authentic IDE/terminal screen
recordings (such as JetBrains Rider Light), or VectorCraft diagrams as appropriate. If a required
shared type, reading-surface, or evidence treatment cannot be expressed by the current `.fcgt` kit,
revise its owning course or series template and inspect affected lesson previews instead of faking
a one-off override in this lesson alone. Check rendered CJK/Latin glyphs, card focus, Z-axis depth,
and the first reading target in native-rendered frames at the intended embedded-player size.
If a course-wide style revision is needed, update the contract and inspect earlier affected lessons.
Do not revise approved narration or regenerate audio for a visual-only change.
Before requesting script approval or generating narration, make the provisional storyboard visible
as `storyboard-preview.md` beside `storyboard.md` for a file-based lesson. List every shot
(`Shot S01`, `Shot S02`, ...) in storyboard order, with its paragraph ID, intended visual source
(`.fcgt` template, authentic screen recording, or VectorCraft diagram), and local links to
native-rendered FilmCraft frames, VectorCraft diagrams, or reference captures under
`storyboard-preview/` so the reviewer can judge framing, visual hierarchy, exact learner-facing
text, evidence, and the intended visual change. This is an untimed visual draft, not a timed
FilmCraft export or a substitute for the final render. Do not invent audio durations. For a
standalone lesson, provide an equivalently viewable shot sequence in the selected project. A short
moving clip may supplement frames when the motion itself needs review.
Give each file-based shot one stable `Shot S01`, `Shot S02`, ... identifier in `storyboard.md` and
one matching `Shot S01`, `Shot S02`, ... section or row in `storyboard-preview.md`, in the same
order. Show multiple states under that shot when it changes materially; do not repeat its shot ID.
The recorder checks identifiers, order, and local preview links for new drafts. Preserve the
identifiers through audio alignment and production. The preview is the reviewed visual contract for
the shot's teaching object, evidence, text, and intended change; production may adjust timing and
framing in FilmCraft for actual audio without silently changing that meaning.
Use FilmCraft native template renders, VectorCraft diagrams, and verified screen captures for the
draft wherever they communicate the shot. Generate a bitmap only when that specific shot needs
imagery those sources cannot provide. Keep approved local assets and reuse them in the FilmCraft
project; change an asset only when a content or visual review identifies a concrete problem.
Inspect the preview at the intended viewing size. Revise `narration.txt`, `storyboard.md`, and the
preview together when a visual problem changes what must be said or shown. Give the user the preview
alongside the script for review while the text can still change; the existing script approval covers
that reviewed pair, so this does not add a separate approval stage.

Design the visual explanation while the script is still editable. Every spoken paragraph must map
to one or more shots, and every shot must identify its paragraph IDs and narration cue. For each
shot, specify the learner-facing visual, initial and final states, motion sequence, exact on-screen
text, required asset or evidence source, and transition to the next shot. Split or revise narration
that cannot be visualized clearly, would overload the screen, or requires evidence that does not
exist; do not postpone those script defects until after narration generation.
For consequential beats, use the shared
[audio-visual beat contract](../../../references/audio-visual-beat-verification.md) to name the
spoken cue, exact target, before/change/after states, and observable check while these are still
untimed. For a procedure, preview its intermediate action; for a spoken reference, make the exact
referred-to object locatable. Final audio alignment supplies the verified ranges later.
At meaningful turns, align wording, Fish cue, and visible change around one teaching event. Name
the intended delivery and visual response in the storyboard and show that state in the preview.
Curiosity may hold a comparison until evidence appears; a conclusion may settle it for reading.
Revise unearned excitement or surprise, and review adjacent shots for motivated shifts in voice,
pacing, framing, color, and motion. Mood must not obscure evidence or require a reaction to every cue.
For moving objects and scene handoffs, describe what must remain readable as elements enter,
travel, and leave, including when an outgoing label or card gives way to its replacement. Reserve
space for essential text, captions, and connector paths; an arrow must remain legible between the
objects it relates while either object moves. Call out an overlap only when it is an intentional
part of the explanation. The provisional storyboard needs these relationships, not pixel coordinates
or invented timings; production must verify the actual trajectories against the final audio.
For a relationship or process, name the visible entities and show what their connection or state
change looks like. Labels can name things and arrows, paths, gestures, or motion can express actions;
use another visual form when it explains the idea better. Do not turn a spoken list into the same
list of large on-screen sentences by default. Let the case, diagram, image, code, or result carry
information the viewer can see rather than hear repeated.
Consider how an idea enters, develops, and settles on screen, as well as how the sequence feels to
watch. A path might draw itself while explained, a familiar object might change state, or a playful
reaction might mark a surprise. Keep the audience's prior knowledge and the actual visual material
in mind; neither progressive drawing nor constant motion is a universal teaching method.
Read the shots in order as a silent visual sequence. If several consecutive shots only replace a
label or card on the same layout, find a visible action or comparison in the lesson evidence that can
carry the change of thought. Let a recurring object change role, scale, or position as the learner's
understanding changes, and preserve a prior state when it makes the contrast legible. A small visual
reaction may add character at a real mismatch or payoff, but must not invent a result or crowd out
the evidence. Do not add motion just to satisfy this check.
For each teaching beat, decide what the learner hears, sees, and infers. Let a route map, trace, or
comparison show relationships that are cumbersome to say; use a short spoken cue to direct attention
and explain why the visible change matters. Reveal a result after the learner has a chance to predict
when prediction is part of the lesson. Avoid a full written duplicate of the narration over a moving
diagram, but retain short labels, exact code, and optional captions.
Where the lesson's thinking turn depends on a prediction or surprising observation, plan the
visible evidence before its explanatory label, then show enough of the prior state to compare with
the result. Let the narration ask or sharpen the question and explain the inference; let motion show
the process and a stable frame make the evidence inspectable. A reflective beat can be brief and
need not become a forced playback pause or a quiz in the synthesized narration.
Choose each shot's main evidence before adding titles or persistent chrome. A badge, step marker,
footer, progress spine, or ambient graphic may aid orientation, identity, mood, or rhythm if it
stays subordinate to code, diagrams, and results. Convey emphasis through typographic hierarchy,
semantic color, contrast, and spacing rather than self-labeling meta-tags (for example, avoid
printing literal slogan headers such as "Core Value" when layout and typography already make the
point stand out). Define the units and behavior of any progress
display; do not present shot timing as lesson progress or duplicate player controls. Keep navigation
and playback in the player unless they teach an in-video relationship. Cue the relevant line, state,
or relation as narration reaches it, then leave the evidence readable.
At each spoken cue, name the code line, label, object, or result the learner should find. Remove
simultaneous details that are not needed for that inference before adding a highlight; use a local
cue when the necessary display remains complex. Set no universal label count or visual-density quota.
Record the learner's relevant prior knowledge, intended inference, action if any, visible before and
after states, and evidence or feedback for a teaching beat. Use this as a drafting check, not as
required learner-facing metadata or a separate file; the paragraph map or storyboard can carry it.
When a prediction is included, make the feedback explain which
line, state, or rule accounts for the outcome; a bare right/wrong reveal leaves the mechanism hidden.
When a lesson uses a continuing case or staged artifact, carry recognizable inputs, entities, or
structure across the relevant shots. Show what remains, what new problem forces a change, and what
capability or evidence the change adds. A course guide may simplify this to a capability map; it
should still let a learner see how the same case develops instead of presenting unrelated chapter
cards. Do not imply that separate examples share one evolving codebase when they do not.

Mark the pre-generation storyboard as provisional. Preserve shot order and paragraph anchors, but do
not invent timestamps or precise durations. Use qualitative pacing only when it changes the teaching
intent, such as holding for a comparison or revealing a result after a prediction. Include a pause
intent at those beats when the learner needs time to act before speech or visuals advance. The generated
`narration.wav` and timing derived from it will determine final shot boundaries, reading time,
motion beats, and transitions.

Use motion to reveal relationships, sequence, state changes, or cause and effect, and also to give
the lesson rhythm, character, and moments of surprise. Expressive transitions and playful details
need not each encode a separate teaching fact. Give exact syntax and comparisons stable moments when
the learner needs to inspect them. Preserve recognizable before and after states and plan room to
inspect the result at the intended viewing size; verify the actual hold after audio exists.
Segment at a meaningful state or reasoning boundary without imposing a fixed shot length. Keep
code, labels, diagrams, and critical actions readable. Follow the course's chosen visual mode and
code-presentation medium. If none is recorded, select a mode from the audience, teaching material,
existing brand or verified course footage, and intended viewing context; record the choice in
`video-style.md` before the script-and-preview review. Authentic screenshots, applications, and
other evidence may retain their native appearance inside that course treatment.
Check the planned composition at the intended embedded-player size with a representative subtitle
specimen in the series or course visual treatment and native player controls in view. Preserve
enough area and time for the code, state, or comparison that teaches the shot; do not let persistent
chrome or an animated ornament become the strongest visual cue. Reserve
space so subtitles do not cover essential code, labels, or results, and plan readable contrast
against the actual background. The specimen demonstrates appearance and safe area; final text and
cue timing belong to the editable composition after audio verification. The final check belongs to the
rendered player.

Map every demonstration to visible evidence. Put short exact learner-facing text and illustrative
snippets directly in `storyboard.md`. For runnable code, substantial output, real screen recordings,
VectorCraft diagrams, screenshots, or other independently verified evidence, record the source path
and exact state or range to show rather than copying the whole source. Do not imply an unsupported
UI, output, or result. Note which shots use a shared `.fcgt` template, a real screen recording, or
a VectorCraft diagram when it guides production assembly.

Keep the post-lesson question out of the storyboard, narration, captions, and video. It remains
static course-page content owned by packaging; do not invent a pause or answer-reveal sequence for
it.

## Deliver and hand off

Before narration generation, return or save one lesson card, synthesis-ready script, provisional
storyboard, and viewable shot preview in the user-selected project. Check that the stated outcome is
taught, the example works from the
stated prerequisites, the teaching arc still matches the script's actual progression, every paragraph
has a clear reason to exist, the post-lesson question tests that outcome, and `narration.txt` contains
only spoken words and intentional Fish cues without the post-lesson question. Confirm that delivery
cues, wording, storyboard, and preview agree at consequential turns. Confirm that the storyboard covers
the script without fabricated timing. For each primary outcome, identify at least one beat whose
spoken cue and visible evidence let a learner explain or apply it; check that any necessary visual-only
fact has an accessible equivalent. Confirm that the preview covers every shot and matches the current
script and storyboard. For a course, confirm the preview uses the shared visual grammar and identify
any intentional lesson-specific variation. Then identify the exact script and preview versions
awaiting approval. The
next file-based stage sends that approved text and the environment-provided saved voice ID to
`generate-tutorial-narration`, which writes `narration.wav` directly. Pass the provisional
storyboard, visual preview, paragraph identifiers, required demonstrations, post-lesson question,
and sources with that handoff.

Before writing the `script-draft` stage record, apply a recall test: if a learner summarized the episode in one
sentence immediately after watching, would that sentence answer the title's primary promise? Also
check whether the post-lesson question can be answered while missing that promise. If the likely
summary names the example, method, or side topic instead, or the question tests only supporting
material, restructure the lesson before handoff.

For a course lesson, record `script-draft` only after these checks, the provisional storyboard,
and its visual preview pass. Re-recording `script-draft` after an approved or produced lesson
deliberately removes downstream records and resets release state; report that invalidation before
handing the revision to `review-tutorial-script`. Never record
`script-approved` from this skill. The course validator makes the single non-empty
`## Post-lesson question` section a hard `script-draft` gate. A validator pass proves structural
consistency only; it does not prove that the narration is natural, clear, or ready for synthesis.
When a rendered-video review or learner trial sends a lesson back, start from the observed answer,
confusion, and video moment rather than a general request to make it more engaging. Compare those
observations with the outline's intended reasoning and the rendered evidence. Revise the spoken and
visual explanation together when the reasoning is missing; return a changed primary promise or
teaching spine to `outline-tutorial-lesson` for review. Use the course state contract to invalidate
and rebuild affected downstream artifacts after a script or storyboard change.
