/* 去重：同一小节里重复追加的块与练习只保留第一次出现 */
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const root = path.resolve(__dirname, "..");
const key = process.argv[2];
if (!key) throw new Error("用法：node tools/dedupe.js types");

const files = ["course.js", "think.js", "io.js", "types.js", "control.js", "functions.js", "files.js", "gui.js", "ai.js", "papers.js"];
const ctx = { console };
ctx.window = ctx;
vm.createContext(ctx);
files.forEach((file) => vm.runInContext(fs.readFileSync(path.join(root, "content", file), "utf8"), ctx));

const topics = ctx.PY_COURSE.topics[key];
topics.forEach((topic) => {
  const seenBlocks = new Set();
  topic.blocks = (topic.blocks || []).filter((block) => {
    const mark = block.h + "|" + (block.code || "").slice(0, 40);
    if (seenBlocks.has(mark)) return false;
    seenBlocks.add(mark);
    return true;
  });
  const seenExercises = new Set();
  topic.exercises = (topic.exercises || []).filter((exercise) => {
    if (seenExercises.has(exercise.prompt)) return false;
    seenExercises.add(exercise.prompt);
    return true;
  });
});

const body = JSON.stringify(topics, null, 2);
const out = `/* ${key}：内容数据 */\n(function () {\n  const C = window.PY_COURSE;\n\n  C.register("${key}", ${body});\n})();\n`;
fs.writeFileSync(path.join(root, "content", `${key}.js`), out, "utf8");
console.log(topics.map((topic) => `${topic.blocks.length}/${topic.exercises.length}`).join(" "));