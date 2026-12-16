"""执行 tests/verify-course.js 生成的 _jobs.json：语法检查 + 运行核对预期输出。"""
import json
import os
import re
import subprocess
import sys
import tempfile

HERE = os.path.dirname(os.path.abspath(__file__))
JOBS = os.path.join(HERE, "_jobs.json")

with open(JOBS, encoding="utf-8") as fp:
    jobs = json.load(fp)

problems = []
skipped = []


def normalize(text):
    lines = [line.rstrip() for line in str(text).replace("\r\n", "\n").split("\n")]
    while lines and not lines[-1]:
        lines.pop()
    while lines and not lines[0]:
        lines.pop(0)
    return "\n".join(lines)


for job in jobs:
    code = job["code"]
    try:
        compile(code, job["name"], "exec")
    except SyntaxError as error:
        problems.append((job["name"], f"语法错误：{error}"))
        continue

    if job["kind"] != "run":
        continue

    with tempfile.TemporaryDirectory() as tmp:
        for name, content in (job.get("files") or {}).items():
            with open(os.path.join(tmp, name), "w", encoding="utf-8") as fp:
                fp.write(content)
        env = dict(os.environ, PYTHONIOENCODING="utf-8", PYTHONDONTWRITEBYTECODE="1")
        try:
            result = subprocess.run(
                [sys.executable, "-c", code],
                input=job.get("stdin", ""),
                capture_output=True,
                text=True,
                encoding="utf-8",
                timeout=8,
                cwd=tmp,
                env=env,
            )
        except subprocess.TimeoutExpired:
            problems.append((job["name"], "运行超时，可能存在死循环"))
            continue

        if result.returncode != 0:
            last = (result.stderr or "").strip().split("\n")[-1]
            if "EOFError" in last:
                skipped.append((job["name"], "需要交互输入，已跳过运行"))
            elif job.get("optional"):
                skipped.append((job["name"], f"运行中断：{last}"))
            else:
                problems.append((job["name"], f"运行报错：{last}"))
            continue

        expected = job.get("expected")
        if expected is None:
            continue
        actual = normalize(result.stdout)
        if actual != normalize(expected):
            problems.append(
                (job["name"], f"输出不符\n     预期: {normalize(expected)!r}\n     实际: {actual!r}")
            )

print(f"共 {len(jobs)} 条任务，失败 {len(problems)} 条，跳过 {len(skipped)} 条")
for name, message in problems:
    print(f"[FAIL] {name}\n   {message}")
for name, message in skipped:
    print(f"[SKIP] {name} —— {message}")

sys.exit(1 if problems else 0)