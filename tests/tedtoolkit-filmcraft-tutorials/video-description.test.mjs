import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";

import {
  parseLessonDescription,
  requiredLessonFiles,
  validateLessonArtifacts,
  validateLessonDescription,
  validatePlainTextCollectionDescription,
} from "../../plugins/tedtoolkit-filmcraft-tutorials/scripts/course-state-lib.mjs";

function withLesson(callback) {
  const tempRoot = fs.realpathSync(os.tmpdir());
  const root = fs.mkdtempSync(path.join(tempRoot, "tedtoolkit-video-desc-"));
  if (path.dirname(fs.realpathSync(root)) !== tempRoot) throw new Error("test fixture escaped temp root");
  const lessonRoot = path.join(root, "lessons", "one");
  fs.mkdirSync(lessonRoot, { recursive: true });
  const write = (name, contents) => fs.writeFileSync(path.join(lessonRoot, name), contents);
  const lesson = {
    id: "one",
    sourcePaths: [],
    records: {
      "video-verified": {
        videoDescriptionRequired: true,
      },
    },
  };
  write("lesson-outline.md", "# Lesson outline\n\nProblem leads to explicit config.\n");
  write("lesson.md", "# Lesson 01\n\n## Post-lesson question\n\n为什么这个示例要显式传入配置而不是隐式读取全局变量？\n");
  write("narration.txt", "今天看一个常见配置问题。\n");
  write("narration.wav", "fixture audio");
  write("storyboard.md", "| Shot S01 | P01 | 00:00:00.000 --> 00:00:01.000 | Problem |\n");
  write("video.mp4", "fixture video");
  write(
    "description.txt",
    [
      "这期解决配置隐式依赖导致测试难以隔离的问题，看完你能用显式参数替换全局读取。",
      "",
      "【本节目录】",
      "00:00 问题场景：为什么全局配置让测试互相污染",
      "01:35 核心机制：把依赖收口到显式参数",
      "04:10 实操验证：两种写法对比",
      "",
      "【核心要点】",
      "- 隐式全局变量会让测试顺序互相影响",
      "- 显式参数让依赖在调用点一眼可见",
      "",
      "【课后思考】",
      "为什么这个示例要显式传入配置而不是隐式读取全局变量？",
      "",
    ].join("\n"),
  );
  try {
    callback({ root, lessonRoot, lesson, write });
  } finally {
    if (path.dirname(fs.realpathSync(root)) !== tempRoot) throw new Error("test cleanup escaped temp root");
    fs.rmSync(root, { recursive: true });
  }
}

test("validates Bilibili-style Chinese and HH:MM:SS English lesson descriptions", () => {
  withLesson(({ root, lesson }) => {
    const parsed = validateLessonDescription(root, lesson);
    assert.equal(parsed.chapters.length, 3);
    assert.equal(parsed.chapters[0].seconds, 0);
    assert.equal(parsed.chapters[1].timecode, "01:35");
    assert(requiredLessonFiles(lesson, "video-verified").includes("lessons/one/description.txt"));
    assert.deepEqual(validateLessonArtifacts(root, lesson, "video-verified"), []);
  });

  const english = parseLessonDescription(
    [
      "Learn how explicit config parameters keep tests isolated.",
      "",
      "Chapters",
      "00:00:00 Problem setup",
      "01:02:15 Refactoring and verification",
      "",
      "Question",
      "Why pass config explicitly?",
    ].join("\n"),
  );
  assert.equal(english.chapters.length, 2);
  assert.equal(english.chapters[1].seconds, 3735);
});

test("rejects malformed lesson descriptions, bad timestamps, Markdown headings, and question mismatch", () => {
  withLesson(({ root, lessonRoot, lesson, write }) => {
    fs.rmSync(path.join(lessonRoot, "description.txt"));
    assert.match(
      validateLessonArtifacts(root, lesson, "video-verified").map((item) => item.message).join(" "),
      /missing required artifact: lessons\/one\/description\.txt/,
    );

    write("description.txt", "   \n");
    assert.throws(() => validateLessonDescription(root, lesson), /non-empty/);

    write("description.txt", "# Heading not allowed\n00:00 Intro\n01:00 End\n为什么这个示例要显式传入配置而不是隐式读取全局变量？\n");
    assert.throws(() => validateLessonDescription(root, lesson), /without Markdown ATX headings/);

    write("description.txt", "Intro\n```csharp\nvar x = 1;\n```\n00:00 Intro\n01:00 End\n");
    assert.throws(() => validateLessonDescription(root, lesson), /without fenced code blocks/);

    write("description.txt", "Intro\n00:00 Only one chapter\n");
    assert.throws(() => parseLessonDescription(fs.readFileSync(path.join(lessonRoot, "description.txt"), "utf8")), /at least two/);

    write("description.txt", "Intro\n00:10 Late start\n01:00 Next\n");
    assert.throws(() => parseLessonDescription(fs.readFileSync(path.join(lessonRoot, "description.txt"), "utf8")), /must start at 00:00/);

    write("description.txt", "Intro\n00:00 Start\n01:60 Invalid seconds\n");
    assert.throws(() => parseLessonDescription(fs.readFileSync(path.join(lessonRoot, "description.txt"), "utf8")), /invalid chapter timestamp/);

    write("description.txt", "Intro\n00:00 Start\n02:00 Middle\n01:30 Backwards\n");
    assert.throws(() => parseLessonDescription(fs.readFileSync(path.join(lessonRoot, "description.txt"), "utf8")), /strictly ascending/);

    write("description.txt", "Intro\n00:00 Start\n01:00 End\n\n【课后思考】\n不同的问题？\n");
    assert.throws(() => validateLessonDescription(root, lesson), /current ## Post-lesson question/);
  });
});

test("keeps legacy video-verified records valid without description.txt", () => {
  withLesson(({ root, lessonRoot, lesson }) => {
    delete lesson.records["video-verified"].videoDescriptionRequired;
    fs.rmSync(path.join(lessonRoot, "description.txt"));
    assert(!requiredLessonFiles(lesson, "video-verified").includes("lessons/one/description.txt"));
    assert.deepEqual(validateLessonArtifacts(root, lesson, "video-verified"), []);
  });
});

test("validates plain-text course collection descriptions", () => {
  const valid = validatePlainTextCollectionDescription(
    "面向有基础的开发者，带你从零搭建可测试的模块化工程。\nCore 路线完成即可交付完整示例；Extension 深入边界与扩展。\n",
  );
  assert(valid.includes("Core 路线"));
  assert.throws(() => validatePlainTextCollectionDescription(""), /non-empty/);
  assert.throws(() => validatePlainTextCollectionDescription("# 课程简介\n内容"), /without Markdown ATX headings/);
  assert.throws(() => validatePlainTextCollectionDescription("课程简介\n```sh\necho hi\n```"), /without fenced code blocks/);
});
