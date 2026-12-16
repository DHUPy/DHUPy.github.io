/* 给引用了示例文件的代码块补上 files，让浏览器里点“运行”能跑通 */
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const root = path.resolve(__dirname, "..");
const files = ["course.js", "think.js", "io.js", "types.js", "control.js", "functions.js", "files.js", "gui.js", "ai.js", "papers.js"];
const ctx = { console };
ctx.window = ctx;
vm.createContext(ctx);
files.forEach((file) => vm.runInContext(fs.readFileSync(path.join(root, "content", file), "utf8"), ctx));

const sample = "小林,92\n小周,88\n小吴,95\n";
const topics = ctx.PY_COURSE.topics.files;

topics.forEach((topic) => {
  (topic.blocks || []).forEach((block) => {
    if (!block.code) return;
    if (!/open\("data\.txt"/.test(block.code)) return;
    if (block.files && Object.keys(block.files).length) return;
    block.files = { "data.txt": sample };
    console.log("补充 files：", block.h);
  });
});

const body = JSON.stringify(topics, null, 2);
const out = `/* 第 6 章：文件与数据分析：内容数据 */\n(function () {\n  const C = window.PY_COURSE;\n\n  C.register("files", ${body});\n})();\n`;
fs.writeFileSync(path.join(root, "content", "files.js"), out, "utf8");