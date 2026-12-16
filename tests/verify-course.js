/**
 * 内容自检：结构校验 + 生成 Python 运行任务。
 * 用法：node tests/verify-course.js
 */
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const root = path.join(__dirname, "..");
const contentDir = path.join(root, "content");

const sandbox = { window: {} };
const context = vm.createContext(sandbox);

["course.js", "think.js", "io.js", "types.js", "control.js", "functions.js", "files.js", "gui.js", "ai.js", "papers.js"].forEach(
  (file) => {
    const code = fs.readFileSync(path.join(contentDir, file), "utf8");
    vm.runInContext(code, context, { filename: file });
  }
);

const C = sandbox.window.PY_COURSE;
const PAPERS = sandbox.window.PY_PAPERS || [];
const errors = [];
const jobs = [];
let topicCount = 0;
let exerciseCount = 0;
let blockCodeCount = 0;

const fail = (message) => errors.push(message);

if (!C) fail("未注册 PY_COURSE");
if (C.sections.length !== 8) fail(`章节数量应为 8，实际 ${C.sections.length}`);

C.sections.forEach((section) => {
  const topics = C.topics[section.key];
  if (!Array.isArray(topics) || topics.length === 0) {
    fail(`章节 ${section.key} 没有小节内容`);
    return;
  }
  if (!section.summary || !section.tags || !section.tags.length) fail(`章节 ${section.key} 缺少描述或标签`);

  topics.forEach((topic, topicIndex) => {
    topicCount += 1;
    const tag = `${section.key}[${topicIndex}] ${topic.title}`;
    if (!topic.title) fail(`${tag} 缺少标题`);
    if (!topic.lead || topic.lead.length < 20) fail(`${tag} 导语过短`);
    if (!topic.goals || topic.goals.length < 3) fail(`${tag} 学习目标少于 3 条`);
    if (!topic.blocks || topic.blocks.length < 3) fail(`${tag} 知识块少于 3 个`);
    if (!topic.pitfalls || topic.pitfalls.length < 2) fail(`${tag} 易错点少于 2 条`);
    if (!topic.memory) fail(`${tag} 缺少口诀`);
    if (!topic.exercises || topic.exercises.length < 2) fail(`${tag} 练习少于 2 题`);
    if (/类与对象|面向对象/.test(topic.title)) fail(`${tag}：期末不考类与对象，不应出现在讲义中`);
    if (/流程图/.test(topic.title) || (topic.blocks || []).some((block) => /流程图/.test(block.h || ""))) {
      fail(`${tag}：已删去流程图相关内容`);
    }
    if (section.key === "think") {
      (topic.exercises || []).forEach((exercise, ei) => {
        if (exercise.kind !== "choice") fail(`${tag} 练习${ei + 1}：计算思维章只考选择题，不应出现 ${exercise.kind}`);
      });
    }

    (topic.blocks || []).forEach((block, bi) => {
      if (!block.h) fail(`${tag} 第 ${bi + 1} 块缺少小标题`);
      if (!block.p || !block.p.length) fail(`${tag} 第 ${bi + 1} 块缺少正文`);
      if (block.code) {
        if (block.plain) {
          blockCodeCount += 1;
        } else {
          blockCodeCount += 1;
          const isStatic = section.key === "gui" || section.key === "ai" || block.static;
          if (!isStatic) {
            jobs.push({ kind: "compile", name: `${tag} 代码块${bi + 1}`, code: block.code });
            jobs.push({
              kind: "run",
              name: `${tag} 代码块${bi + 1}（试跑）`,
              code: block.code,
              stdin: block.stdin || "",
              expected: null,
              files: block.files || {},
              optional: true,
            });
          } else {
            jobs.push({ kind: "compile", name: `${tag} 代码块${bi + 1}（静态）`, code: block.code, allowRuntime: true });
          }
        }
      }
      if (block.table) {
        if (!Array.isArray(block.table.head) || !Array.isArray(block.table.rows)) fail(`${tag} 第 ${bi + 1} 块表格结构错误`);
        block.table.rows.forEach((row) => {
          if (row.length !== block.table.head.length) fail(`${tag} 第 ${bi + 1} 块表格列数不齐`);
        });
      }
    });

    (topic.exercises || []).forEach((exercise, ei) => {
      exerciseCount += 1;
      const etag = `${tag} 练习${ei + 1}`;
      if (!exercise.prompt) fail(`${etag} 缺少题干`);
      if (exercise.kind === "choice") {
        if (!Array.isArray(exercise.options) || exercise.options.length !== 4) fail(`${etag} 选项不是 4 个`);
        const answers = Array.isArray(exercise.answer) ? exercise.answer : [exercise.answer];
        answers.forEach((answer) => {
          if (typeof answer !== "number" || answer < 0 || answer > 3) fail(`${etag} 答案下标越界`);
        });
        if (!exercise.explain) fail(`${etag} 缺少解析`);
        if (exercise.code) jobs.push({ kind: "compile", name: etag, code: exercise.code });
      } else if (exercise.kind === "fill") {
        if (!exercise.code || !/【\d】|_{3,}/.test(exercise.code)) fail(`${etag} 缺少空位标记`);
        if (!Array.isArray(exercise.answers) || !exercise.answers.length) fail(`${etag} 缺少答案`);
        if (!exercise.display) fail(`${etag} 缺少展示答案`);
      } else if (exercise.kind === "output") {
        if (!exercise.expected) fail(`${etag} 缺少预期输出`);
        jobs.push({
          kind: "run",
          name: etag,
          code: exercise.code,
          stdin: exercise.stdin || "",
          expected: exercise.expected,
          files: exercise.files || {},
        });
      } else if (exercise.kind === "coding") {
        if (!exercise.reference) fail(`${etag} 缺少参考实现`);
        if (!exercise.checklist || !exercise.checklist.length) fail(`${etag} 缺少评分要点`);
        jobs.push({
          kind: "run",
          name: `${etag}（参考实现）`,
          code: exercise.reference,
          stdin: exercise.stdin || "",
          files: exercise.files || {},
          optional: true,
        });
      } else {
        fail(`${etag} 未知题型 ${exercise.kind}`);
      }
    });

    if (topic.files) {
      Object.keys(topic.files).forEach((name) => {
        if (typeof topic.files[name] !== "string") fail(`${tag} 示例文件 ${name} 内容不是字符串`);
      });
    }
  });
});

PAPERS.forEach((paper) => {
  const ptag = `试卷 ${paper.id}`;
  if (!paper.title) fail(`${ptag} 缺少标题`);
  if (paper.intro) fail(`${ptag} 不应包含简介说明`);
  if (paper.parts.length !== 3) fail(`${ptag} 应为 3 个大题`);
  const [choicePart, fillPart, codingPart] = paper.parts;
  if (choicePart.type !== "choice" || choicePart.items.length !== 10) fail(`${ptag} 单选题应为 10 题`);
  if (fillPart.type !== "fill") fail(`${ptag} 第二大题应为填空`);
  if (codingPart.type !== "coding" || codingPart.items.length !== 2) fail(`${ptag} 编程题应为 2 题`);
  const blankTotal = fillPart.items.reduce((sum, item) => sum + (item.blanks || []).length, 0);
  if (blankTotal !== 15) fail(`${ptag} 填空应为 15 空，实际 ${blankTotal}`);

  choicePart.items.forEach((item, i) => {
    if (item.options.length !== 4) fail(`${ptag} 选择第 ${i + 1} 题选项数不对`);
    if (typeof item.answer !== "number" || item.answer < 0 || item.answer > 3) fail(`${ptag} 选择第 ${i + 1} 题答案越界`);
    if (!item.explain) fail(`${ptag} 选择第 ${i + 1} 题缺少解析`);
    if (item.code) jobs.push({ kind: "compile", name: `${ptag} 选择${i + 1}`, code: item.code });
  });

  fillPart.items.forEach((item, i) => {
    if (!item.code || !item.code.includes("【1】")) fail(`${ptag} 填空第 ${i + 1} 题缺少空位标记`);
    (item.blanks || []).forEach((blank, bi) => {
      if (!blank.answers || !blank.answers.length) fail(`${ptag} 填空第 ${i + 1} 题第 ${bi + 1} 空缺少答案`);
      if (!blank.display) fail(`${ptag} 填空第 ${i + 1} 题第 ${bi + 1} 空缺少展示答案`);
    });
    if (!item.full) fail(`${ptag} 填空第 ${i + 1} 题缺少完整代码`);
    else jobs.push({ kind: "compile", name: `${ptag} 填空${i + 1}完整代码`, code: item.full, allowRuntime: true });
  });

  codingPart.items.forEach((item, i) => {
    if (!item.reference) fail(`${ptag} 编程第 ${i + 1} 题缺少参考实现`);
    jobs.push({ kind: "compile", name: `${ptag} 编程${i + 1}`, code: item.reference, allowRuntime: true });
  });
});

fs.writeFileSync(path.join(__dirname, "_jobs.json"), JSON.stringify(jobs, null, 2), "utf8");

console.log(`章节 ${C.sections.length} 个，小节 ${topicCount} 个，练习 ${exerciseCount} 题，示例代码 ${blockCodeCount} 段，试卷 ${PAPERS.length} 套`);
console.log(`Python 校验任务 ${jobs.length} 条`);

if (errors.length) {
  console.error("\n结构问题：");
  errors.forEach((message) => console.error(" - " + message));
  process.exitCode = 1;
} else {
  console.log("结构校验通过");
}