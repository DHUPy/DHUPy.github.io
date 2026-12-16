const assert = require("node:assert/strict");
const { spawnSync } = require("node:child_process");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const vm = require("node:vm");

const sandbox = { window: {} };
vm.runInNewContext(fs.readFileSync("topic-exercises.js", "utf8"), sandbox);
const practice = sandbox.window.PY_TOPIC_PRACTICE;
const kinds = ["choice", "fill", "output", "coding"];
const ids = new Set();
let topicCount = 0;
let runnableCount = 0;
const fixtureFiles = {
  "scores.txt": "48\n61\n92\n55\n76\n",
  "attendance.csv": "小林,出勤\n小周,缺勤\n小郑,缺勤\n",
  "data.csv": "小林,92\n小周,85\n小郑,76\n",
  "data.txt": "小林\n小周\n\n小郑\n",
};

const pythonHarness = [
  "import builtins, io, sys",
  "sys.stdin = io.StringIO(sys.argv[2])",
  "builtins.input = lambda prompt='': sys.stdin.readline().strip()",
  "source = open(sys.argv[1], encoding='utf-8').read()",
  "exec(compile(source, sys.argv[1], 'exec'))",
].join("\n");

function normalize(text) {
  return String(text || "").replace(/\r\n/g, "\n").trim();
}

function runSnippet(label, code, stdin = "", files = {}, expected) {
  assert.ok(code && typeof code === "string", `${label}: code is missing`);
  assert.doesNotMatch(code, /\bmap\s*\(/, `${label}: avoid map() outside the course scope`);
  assert.doesNotMatch(code, /\bwith\s+open\s*\(/, `${label}: use the taught open/process/close pattern`);

  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "py-learn-"));
  try {
    for (const [name, contents] of Object.entries({ ...fixtureFiles, ...files })) {
      fs.writeFileSync(path.join(dir, name), contents, "utf8");
    }
    const sourcePath = path.join(dir, "main.py");
    fs.writeFileSync(sourcePath, code, "utf8");
    const result = spawnSync(
      process.env.PYTHON || "python",
      ["-c", pythonHarness, sourcePath, stdin],
      {
        cwd: dir,
        encoding: "utf8",
        timeout: 4000,
        env: { ...process.env, PYTHONIOENCODING: "utf-8", PYTHONUTF8: "1" },
      },
    );
    assert.ifError(result.error);
    assert.equal(result.status, 0, `${label}: ${result.stderr || "Python process failed"}`);
    if (expected !== undefined) {
      assert.equal(normalize(result.stdout), normalize(expected), `${label}: output differs`);
    }
    runnableCount += 1;
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
}

for (const [section, topics] of Object.entries(practice)) {
  assert.ok(Array.isArray(topics), `${section}: topic list is invalid`);
  for (const [topicIndex, exerciseSet] of topics.entries()) {
    topicCount += 1;
    const expectedKinds = section === "ai" ? ["choice"] : kinds;
    for (const kind of expectedKinds) {
      const id = `topic-${section}-${topicIndex}-${kind}`;
      assert.ok(exerciseSet[kind], `${id}: exercise is missing`);
      assert.ok(!ids.has(id), `${id}: duplicate exercise id`);
      ids.add(id);
    }
    if (section === "ai") {
      assert.ok(!exerciseSet.fill && !exerciseSet.output && !exerciseSet.coding,
        `${section}/${topicIndex}: AI section should be concept-choice practice only`);
    }

    const choice = exerciseSet.choice;
    assert.ok(Array.isArray(choice[1]) && choice[1].length >= 2, `${section}/${topicIndex}: invalid options`);
    const choiceAnswers = Array.isArray(choice[2]) ? choice[2] : [choice[2]];
    assert.ok(choiceAnswers.length > 0, `${section}/${topicIndex}: answer cannot be empty`);
    assert.equal(new Set(choiceAnswers).size, choiceAnswers.length, `${section}/${topicIndex}: duplicate answer index`);
    for (const answerIndex of choiceAnswers) {
      assert.ok(Number.isInteger(answerIndex) && answerIndex >= 0 && answerIndex < choice[1].length,
        `${section}/${topicIndex}: answer index is outside options`);
    }
    if (choice[3] && section !== "gui") {
      runSnippet(`${section}/${topicIndex}/choice`, choice[3]);
    }

    const output = exerciseSet.output;
    if (output && section !== "gui") {
      runSnippet(`${section}/${topicIndex}/output`, output[1], output[3] || "", output[4] || {}, output[2]);
    }

    const coding = exerciseSet.coding;
    if (coding && section !== "gui") {
      runSnippet(`${section}/${topicIndex}/coding`, coding[2], coding[3] || "", coding[4] || {});
    }
  }
}

assert.equal(topicCount, 43, "expected 43 detailed knowledge points");
assert.equal(ids.size, 37 * kinds.length + 6, "all standard topics should have four exercises; AI topics should have one concept question");
assert.ok([...ids].some((id) => id.startsWith("topic-ai-")), "AI concept-choice exercises should be counted");
const application = fs.readFileSync("app.js", "utf8");
assert.match(application, /exercise\.code \? codeBlock\(exercise\.code, "PYTHON · 代码题干"\)/,
  "code-based multiple-choice prompts should render a separate code block");
assert.match(application, /selected\.length === expected\.length && selected\.every/,
  "multi-select grading must require the exact complete answer set");
assert.match(application, /CONCEPT · 概念关系/, "AI concept content should use a concept card");
assert.match(application, /#\/lesson\/\$\{section\}\/\$\{state\.topicIndex\}/,
  "each lesson should have a stable, directly addressable page URL");
assert.match(application, /window\.addEventListener\("hashchange", restoreRoute\)/,
  "lesson navigation should support browser history and direct links");
console.log(`Verified ${topicCount} topics, ${ids.size} exercise IDs, and ${runnableCount} runnable snippets.`);
