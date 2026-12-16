/*
 * 把 tools/additions/<key>.js 里的补充讲解与补充练习，合并进 content/<key>.js。
 * 用法：node tools/augment.js io types control
 */
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const root = path.resolve(__dirname, "..");
const contentDir = path.join(root, "content");
const addDir = path.join(__dirname, "additions");

const files = [
  "course.js",
  "think.js",
  "io.js",
  "types.js",
  "control.js",
  "functions.js",
  "files.js",
  "gui.js",
  "ai.js",
  "papers.js",
];

const targets = process.argv.slice(2);
if (!targets.length) {
  console.error("请给出要合并的 section key，例如：node tools/augment.js io types");
  process.exit(1);
}

targets.forEach((target) => {
  const [key, addName] = target.split(":");
  const addFile = path.join(addDir, `${addName || key}.js`);
  delete require.cache[require.resolve(addFile)];
  const spec = require(addFile);
  const fileName = spec.file || `${key}.js`;

  const ctx = { console };
  ctx.window = ctx;
  vm.createContext(ctx);
  files.forEach((file) => vm.runInContext(fs.readFileSync(path.join(contentDir, file), "utf8"), ctx));
  const C = ctx.PY_COURSE;

  const topics = C.topics[key];
  if (!topics) throw new Error(`${key} 不存在`);

  (spec.topics || []).forEach((entry) => {
    const topic = topics[entry.index];
    if (!topic) throw new Error(`${key}[${entry.index}] 不存在`);
    topic.blocks = topic.blocks || [];
    topic.exercises = topic.exercises || [];
    (entry.blocks || []).forEach((block) => topic.blocks.push(block));
    (entry.exercises || []).forEach((exercise) => topic.exercises.push(exercise));
  });

  const body = JSON.stringify(topics, null, 2);
  const header = `/* ${spec.title || key}：内容数据（由 tools/augment.js 写过，修改请同步 additions） */\n`;
  const out = `${header}(function () {\n  const C = window.PY_COURSE;\n\n  C.register("${key}", ${body});\n})();\n`;
  fs.writeFileSync(path.join(contentDir, fileName), out, "utf8");

  const blocks = topics.reduce((sum, topic) => sum + (topic.blocks || []).length, 0);
  const exercises = topics.reduce((sum, topic) => sum + (topic.exercises || []).length, 0);
  console.log(`${fileName}: ${topics.length} 节 / ${blocks} 块 / ${exercises} 题`);
});