import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";

import {
  checkFingerprintRecord,
  fingerprintVideoSources,
  videoSourceIssues,
} from "../../plugins/tedtoolkit-filmcraft-tutorials/scripts/course-state-lib.mjs";

async function withSource(callback) {
  const tempRoot = fs.realpathSync(os.tmpdir());
  const root = fs.mkdtempSync(path.join(tempRoot, "tedtoolkit-video-source-"));
  if (path.dirname(fs.realpathSync(root)) !== tempRoot) throw new Error("test fixture escaped temp root");
  const lesson = path.join(root, "lessons", "one");
  const source = path.join(lesson, "filmcraft");
  fs.mkdirSync(source, { recursive: true });
  fs.mkdirSync(path.join(root, "visual", "templates"), { recursive: true });
  fs.mkdirSync(path.join(lesson, "sources"), { recursive: true });
  fs.writeFileSync(path.join(root, "video-style.md"),
    "[Title template](visual/templates/title.fcgt)\n[Course template](visual/templates/course.fcproj)\n");
  fs.writeFileSync(path.join(root, "visual", "templates", "title.fcgt"), '{"name":"title"}\n');
  fs.writeFileSync(path.join(root, "visual", "templates", "course.fcproj"), '{"version":1}\n');
  fs.writeFileSync(path.join(lesson, "sources", "rider-demo.mp4"), "screen recording fixture");
  fs.writeFileSync(path.join(lesson, "video-source.json"), JSON.stringify({
    project: "filmcraft/one.fcproj",
    templates: ["visual/templates/title.fcgt"],
    media: ["lessons/one/sources/rider-demo.mp4"],
  }, null, 2) + "\n");
  fs.writeFileSync(path.join(lesson, "storyboard.md"), "| Shot S01 | P01 | 00:00:00.000 --> 00:00:01.000 | Lesson |\n");
  fs.writeFileSync(path.join(source, "one.fcproj"), '{"timeline":"lesson-one"}\n');
  try {
    return await callback({ root, lesson, source });
  } finally {
    if (path.dirname(fs.realpathSync(root)) !== tempRoot) throw new Error("test cleanup escaped temp root");
    fs.rmSync(root, { recursive: true });
  }
}

test("editable FilmCraft source fingerprints project, templates, and local media", async () => {
  await withSource(async ({ root, source }) => {
    assert.deepEqual(videoSourceIssues(root, "one"), []);
    const before = await fingerprintVideoSources(root, "one");
    assert.equal(before.workspace, ".");
    assert.deepEqual(Object.keys(before.fingerprints), [
      "lessons/one/filmcraft/one.fcproj",
      "lessons/one/sources/rider-demo.mp4",
      "lessons/one/video-source.json",
      "visual/templates/title.fcgt",
    ]);
    fs.appendFileSync(path.join(source, "one.fcproj"), "/* human GUI tweak */\n");
    const after = await fingerprintVideoSources(root, "one");
    assert.notEqual(
      before.fingerprints["lessons/one/filmcraft/one.fcproj"],
      after.fingerprints["lessons/one/filmcraft/one.fcproj"],
    );
  });
});

test("editable FilmCraft source rejects non-fcproj entries, unknown fields, and outside project paths", async () => {
  await withSource(({ root, lesson }) => {
    const manifestPath = path.join(lesson, "video-source.json");
    fs.writeFileSync(manifestPath, '{"htmlEntries":["composition/index.html"]}\n');
    assert.match(videoSourceIssues(root, "one").join(" "), /allows only project, templates, and media/);
    fs.writeFileSync(manifestPath, '{"project":"filmcraft/one.html"}\n');
    assert.match(videoSourceIssues(root, "one").join(" "), /requires a lesson-relative FilmCraft .fcproj/);
    fs.writeFileSync(manifestPath, '{"project":"outside.fcproj"}\n');
    assert.match(videoSourceIssues(root, "one").join(" "), /must be inside the editable FilmCraft directory/);
  });
});

test("editable FilmCraft source rejects missing templates and missing media", async () => {
  await withSource(({ root, lesson }) => {
    const manifestPath = path.join(lesson, "video-source.json");
    fs.writeFileSync(manifestPath, JSON.stringify({
      project: "filmcraft/one.fcproj",
      templates: ["visual/templates/missing.fcgt"],
    }));
    assert.match(videoSourceIssues(root, "one").join(" "), /declared FilmCraft template is missing or empty/);
    fs.writeFileSync(manifestPath, JSON.stringify({
      project: "filmcraft/one.fcproj",
      media: ["lessons/one/sources/missing.mp4"],
    }));
    assert.match(videoSourceIssues(root, "one").join(" "), /declared FilmCraft media source is missing or empty/);
  });
});

test("malformed visual dependency records become stale without crashing validation", async () => {
  await withSource(async ({ root, lesson }) => {
    fs.writeFileSync(path.join(lesson, "storyboard-preview.md"), "# Shot preview\n\n## Shot S01\n\nLesson\n");
    const checked = await checkFingerprintRecord(root,
      { fingerprints: {}, visualDependencies: null }, [],
      { id: "one", type: "core", requires: [], sourcePaths: [], records: {} }, {}, "video-verified");
    assert.equal(checked.fresh, false);
    assert(checked.errors.includes("visual dependency set or workspace changed"));
  });
});
