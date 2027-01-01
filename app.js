(function () {
  "use strict";

  const C = window.PY_COURSE;
  const PAPERS = window.PY_PAPERS || [];
  const STORE_KEY = "py-learn-dhu-v2";
  const main = document.getElementById("mainContent");
  const navList = document.getElementById("navList");
  const crumb = document.getElementById("breadcrumbCurrent");
  const toastEl = document.getElementById("toast");

  const state = {
    view: "overview",
    section: null,
    topic: 0,
    paperId: null,
    expanded: new Set(),
    progress: loadProgress(),
  };

  const editorInstances = new Map();
  let editorSequence = 0;
  let pythonWorker = null;
  let pythonWorkerUrl = null;
  let runnerActive = false;

  /* ---------------- 基础工具 ---------------- */

  const escapeHtml = (value) =>
    String(value == null ? "" : value)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");

  const codeBlock = (code, label = "PYTHON") => `
    <div class="code-block">
      <div class="code-bar"><span class="code-language">${label}</span><button class="copy-code" data-code="${escapeHtml(code)}">复制</button></div>
      <pre><code>${escapeHtml(code)}</code></pre>
    </div>`;

  function loadProgress() {
    try {
      const raw = JSON.parse(localStorage.getItem(STORE_KEY) || "{}");
      return {
        done: new Set(Array.isArray(raw.done) ? raw.done : []),
        papers: raw.papers || {},
      };
    } catch (_) {
      return { done: new Set(), papers: {} };
    }
  }

  function persist() {
    try {
      localStorage.setItem(
        STORE_KEY,
        JSON.stringify({ done: Array.from(state.progress.done), papers: state.progress.papers })
      );
    } catch (_) {
      /* 隐私模式忽略 */
    }
  }

  function totalExercises() {
    return C.sections.reduce((sum, section) => {
      const list = C.topics[section.key] || [];
      return sum + list.reduce((n, topic) => n + (topic.exercises ? topic.exercises.length : 0), 0);
    }, 0);
  }

  function updateProgressBars() {
    const total = totalExercises();
    const done = state.progress.done.size;
    const percent = total ? Math.round((done / total) * 100) : 0;
    const text = document.getElementById("progressText");
    const bar = document.getElementById("progressBar");
    const topLabel = document.getElementById("topProgressLabel");
    const topBar = document.getElementById("topProgressBar");
    if (text) text.textContent = `${done} / ${total}`;
    if (bar) bar.style.width = `${percent}%`;
    if (topLabel) topLabel.textContent = `总进度 ${percent}%`;
    if (topBar) topBar.style.width = `${percent}%`;
  }

  let toastTimer = null;
  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add("show");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toastEl.classList.remove("show"), 2400);
  }

  function markDone(id) {
    if (!id) return;
    state.progress.done.add(id);
    persist();
    updateProgressBars();
  }

  /* ---------------- 双主题切换 ---------------- */

  const THEME_KEY = "py-learn-dhu-theme";

  function getTheme() {
    return document.documentElement.dataset.theme === "projection" ? "projection" : "paper";
  }

  function applyTheme(theme, shouldPersist) {
    const next = theme === "projection" ? "projection" : "paper";
    const isProjection = next === "projection";
    document.documentElement.dataset.theme = next;
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", isProjection ? "#f4f8fd" : "#f2ede3");
    const button = document.getElementById("themeToggle");
    const label = document.getElementById("themeToggleLabel");
    const icon = document.getElementById("themeToggleIcon");
    if (button) {
      button.setAttribute("aria-pressed", isProjection ? "true" : "false");
      button.setAttribute(
        "title",
        isProjection ? "当前教室投影模式 · 点击切换回暖纸模式" : "当前暖纸模式 · 点击切换到教室投影模式"
      );
      button.setAttribute("aria-label", isProjection ? "切换到暖纸模式" : "切换到教室投影模式");
    }
    if (label) label.textContent = isProjection ? "暖纸模式" : "投影模式";
    if (icon) icon.textContent = isProjection ? "◑" : "◐";
    if (shouldPersist) {
      try {
        localStorage.setItem(THEME_KEY, next);
      } catch (_) {
        /* 隐私模式忽略 */
      }
    }
  }

  /* ---------------- 代码运行器 ---------------- */

  function defaultStdinFor(code) {
    const text = String(code);
    if (/姓名：/.test(text) && /年龄：/.test(text)) return "小林\n18";
    if (/半径/.test(text)) return "2";
    if (/四个数/.test(text)) return "1314";
    if (/请输入 n/.test(text)) return "20";
    if (/正整数/.test(text)) return "97";
    if (/两个整数/.test(text)) return "8 3";
    if (/大写字母/.test(text)) return "PYTHON";
    if (/一句英文/.test(text)) return "hello python world";
    if (/若干整数/.test(text)) return "5 3 5 7 3 9";
    if (/句英文/.test(text)) return "the cat and the dog and the bird";
    if (/数字/.test(text)) return "10\n20";
    return "";
  }

  function runnerBlock(code, label = "PYTHON", stdin = "", files = {}) {
    const id = `python-editor-${++editorSequence}`;
    const acceptsInput = /\binput\s*\(/.test(code);
    const preparedStdin = stdin || (acceptsInput ? defaultStdinFor(code) : "");
    return `
      <div class="run-card" data-run-files="${escapeHtml(JSON.stringify(files))}">
        <div class="run-card-heading"><span>${label}</span><span>Python 3 · 浏览器运行</span></div>
        <textarea class="python-source" id="${id}" spellcheck="false" aria-label="可编辑的 Python 代码">${escapeHtml(code)}</textarea>
        ${acceptsInput ? `<label class="stdin-field"><span>程序输入 <small>每行对应一次 input()，可按需修改</small></span><textarea data-stdin-for="${id}" rows="2" spellcheck="false">${escapeHtml(preparedStdin)}</textarea></label>` : ""}
        <div class="run-toolbar">
          <button class="run-button" data-run-python="${id}"><span aria-hidden="true">▶</span>运行代码</button>
          <button class="run-utility" data-reset-python="${id}" title="恢复初始代码">恢复示例</button>
          <button class="run-utility" data-copy-python="${id}" title="复制编辑器中的代码">复制代码</button>
          <span class="run-status" id="status-${id}" aria-live="polite"></span>
        </div>
        <div class="run-output" id="output-${id}" role="status" aria-live="polite">运行结果会显示在这里。</div>
      </div>`;
  }

  const PYODIDE_CDNS = [
    "https://cdn.jsdelivr.net/pyodide/v0.25.1/full/",
    "https://fastly.jsdelivr.net/pyodide/v0.25.1/full/",
    "https://unpkg.com/pyodide@0.25.1/",
    "https://gcore.jsdelivr.net/pyodide/v0.25.1/full/",
  ];
  const PYTHON_LOAD_TIMEOUT = 90000;
  const PYTHON_RUN_TIMEOUT = 15000;

  function workerSource() {
    return `
      const PYODIDE_CDNS = ${JSON.stringify(PYODIDE_CDNS)};
      let pyodidePromise;
      const getPyodide = () => {
        if (pyodidePromise) return pyodidePromise;
        pyodidePromise = (async () => {
          let lastError;
          for (const base of PYODIDE_CDNS) {
            try {
              importScripts(base + "pyodide.js");
              return await loadPyodide({ indexURL: base });
            } catch (error) {
              lastError = error;
            }
          }
          pyodidePromise = null;
          throw new Error("Python 运行环境加载失败，请检查网络后重试。" + (lastError ? "（" + (lastError.message || lastError) + "）" : ""));
        })();
        return pyodidePromise;
      };
      self.onmessage = async (event) => {
        const { id, code, stdin, files } = event.data;
        let py;
        try {
          py = await getPyodide();
        } catch (error) {
          self.postMessage({ id, ok: false, fatal: true, stdout: "", stderr: String(error && (error.message || error) || "Python 运行环境加载失败") });
          return;
        }
        self.postMessage({ id, stage: "ready" });
        try {
          let stdout = "", stderr = "";
          const stdoutDecoder = new TextDecoder("utf-8");
          const stderrDecoder = new TextDecoder("utf-8");
          py.setStdout({ raw: (byte) => { stdout += stdoutDecoder.decode(new Uint8Array([byte]), { stream: true }); } });
          py.setStderr({ raw: (byte) => { stderr += stderrDecoder.decode(new Uint8Array([byte]), { stream: true }); } });
          const input = JSON.stringify(String(stdin || ""));
          const prefix = "import sys, io, builtins\\nsys.stdin = io.StringIO(" + input + ")\\nbuiltins.input = lambda prompt='': sys.stdin.readline().strip()\\n";
          Object.entries(files || {}).forEach(([path, contents]) => py.FS.writeFile(path, contents));
          await py.runPythonAsync(prefix + code);
          stdout += stdoutDecoder.decode();
          stderr += stderrDecoder.decode();
          self.postMessage({ id, ok: true, stdout, stderr });
        } catch (error) {
          self.postMessage({ id, ok: false, stdout: "", stderr: String(error && (error.message || error) || "运行失败") });
        }
      };
    `;
  }

  function resetPythonWorker() {
    if (pythonWorker) {
      try {
        pythonWorker.terminate();
      } catch (_) {
        /* 已终止 */
      }
      pythonWorker = null;
    }
    if (pythonWorkerUrl) {
      try {
        URL.revokeObjectURL(pythonWorkerUrl);
      } catch (_) {
        /* 忽略释放失败 */
      }
      pythonWorkerUrl = null;
    }
  }

  function ensurePythonWorker() {
    if (pythonWorker) return pythonWorker;
    if (!window.Worker || !window.Blob || !window.URL) throw new Error("当前浏览器不支持安全的代码运行器");
    pythonWorkerUrl = URL.createObjectURL(new Blob([workerSource()], { type: "text/javascript" }));
    let worker;
    try {
      worker = new Worker(pythonWorkerUrl);
    } catch (error) {
      resetPythonWorker();
      throw new Error("无法启动 Python 运行环境：" + (error.message || error));
    }
    worker.pending = new Map();
    worker.onmessage = (event) => {
      const pending = worker.pending.get(event.data.id);
      if (!pending) return;
      if (event.data.stage === "ready") {
        pending.markReady();
        return;
      }
      worker.pending.delete(event.data.id);
      pending.resolve(event.data);
    };
    worker.onerror = (event) => {
      const error = new Error(event.message || "Python 运行环境加载失败");
      worker.pending.forEach((pending) => pending.reject(error));
      worker.pending.clear();
      if (pythonWorker === worker) resetPythonWorker();
    };
    pythonWorker = worker;
    return worker;
  }

  function runPython(code, stdin = "", files = {}, onReady) {
    if (runnerActive) return Promise.reject(new Error("已有代码正在运行，请稍候"));
    runnerActive = true;
    let worker;
    try {
      worker = ensurePythonWorker();
    } catch (error) {
      runnerActive = false;
      return Promise.reject(error);
    }
    return new Promise((resolve, reject) => {
      const id = `run-${Date.now()}-${Math.random().toString(16).slice(2)}`;
      let settled = false;
      let loadTimer = null;
      let runTimer = null;
      const finish = (callback, shouldReset) => {
        if (settled) return;
        settled = true;
        window.clearTimeout(loadTimer);
        window.clearTimeout(runTimer);
        worker.pending.delete(id);
        runnerActive = false;
        if (shouldReset) resetPythonWorker();
        callback();
      };
      loadTimer = window.setTimeout(() => {
        finish(
          () => reject(new Error("Python 环境加载超时：网络较慢或 CDN 无法访问，请检查网络后重试。")),
          true
        );
      }, PYTHON_LOAD_TIMEOUT);
      worker.pending.set(id, {
        markReady: () => {
          if (settled) return;
          window.clearTimeout(loadTimer);
          if (typeof onReady === "function") onReady();
          runTimer = window.setTimeout(() => {
            finish(
              () => reject(new Error("运行超时：请检查是否存在死循环。")),
              true
            );
          }, PYTHON_RUN_TIMEOUT);
        },
        resolve: (result) => {
          finish(() => resolve(result), Boolean(result && result.fatal));
        },
        reject: (error) => {
          finish(() => reject(error), true);
        },
      });
      worker.postMessage({ id, code, stdin, files });
    });
  }

  function hydrateEditors(root) {
    root.querySelectorAll(".python-source").forEach((textarea) => {
      const original = textarea.value;
      if (window.CodeMirror) {
        const editor = window.CodeMirror.fromTextArea(textarea, {
          mode: "python",
          theme: "dracula",
          lineNumbers: true,
          lineWrapping: false,
          indentUnit: 4,
          tabSize: 4,
        });
        editor.setSize(null, "auto");
        editorInstances.set(textarea.id, { editor, original });
      } else {
        editorInstances.set(textarea.id, { editor: null, textarea, original });
      }
    });
  }

  function disposeEditors() {
    editorInstances.forEach((entry) => {
      try {
        entry.editor && entry.editor.toTextArea();
      } catch (_) {
        /* 已卸载 */
      }
    });
    editorInstances.clear();
  }

  function editorValue(id) {
    const entry = editorInstances.get(id);
    if (!entry) return document.getElementById(id)?.value || "";
    return entry.editor ? entry.editor.getValue() : entry.textarea.value;
  }

  async function handleRunPython(button) {
    const id = button.dataset.runPython;
    const output = document.getElementById(`output-${id}`);
    const status = document.getElementById(`status-${id}`);
    const stdin = document.querySelector(`[data-stdin-for="${id}"]`)?.value || "";
    const files = JSON.parse(button.closest(".run-card")?.dataset.runFiles || "{}");
    const code = editorValue(id);
    button.disabled = true;
    if (status) status.textContent = "正在加载 Python 环境…";
    output.className = "run-output is-running";
    output.textContent = "首次运行需要下载 Python 运行时，网络较慢时请稍等一会儿。";
    try {
      const result = await runPython(code, stdin, files, () => {
        if (status) status.textContent = "正在运行代码…";
      });
      if (result.fatal) {
        output.className = "run-output is-error";
        output.textContent = result.stderr || "Python 运行环境加载失败";
        if (status) status.textContent = "无法运行";
        return;
      }
      const combined = [result.stdout, result.stderr ? `错误：${result.stderr}` : ""].filter(Boolean).join("\n");
      output.className = `run-output ${result.stderr ? "is-error" : "is-success"}`;
      output.textContent = combined || "程序运行结束，但没有输出。";
      if (status) status.textContent = result.stderr ? "运行完成 · 有错误" : "运行完成";
    } catch (error) {
      output.className = "run-output is-error";
      output.textContent = error.message || String(error);
      if (status) status.textContent = "无法运行";
    } finally {
      button.disabled = false;
    }
  }

  /* ---------------- 内容渲染工具 ---------------- */

  function paragraph(text) {
    return `<p>${escapeHtml(text)}</p>`;
  }

  function bulletList(items) {
    return `<ul class="topic-points">${items.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>`;
  }

  function dataTable(table) {
    if (!table) return "";
    const head = table.head || [];
    const rows = table.rows || [];
    const headHtml = head.length
      ? `<thead><tr>${head.map((cell) => `<th>${escapeHtml(cell)}</th>`).join("")}</tr></thead>`
      : "";
    const bodyHtml = rows
      .map((row) => `<tr>${row.map((cell) => `<td>${escapeHtml(cell)}</td>`).join("")}</tr>`)
      .join("");
    return `<div class="data-table-wrap"><table class="data-table">${headHtml}<tbody>${bodyHtml}</tbody></table></div>`;
  }

  const BROWSER_BLOCKED = /(^|\n)\s*(import|from)\s+(tkinter|sklearn|pandas|requests|matplotlib|openai|PIL|numpy\.random)/;

  function isRunnable(code) {
    return !BROWSER_BLOCKED.test(String(code || ""));
  }

  function codeOrRunner(code, options) {
    const opts = options || {};
    if (opts.static || !isRunnable(code)) {
      return codeBlock(code, opts.label || "PYTHON · 示意代码（在本地环境运行）");
    }
    return runnerBlock(code, opts.label || "PYTHON", opts.stdin || "", opts.files || {});
  }

  function filePanel(files) {
    if (!files || !Object.keys(files).length) return "";
    return Object.keys(files)
      .map((name) => {
        const body = files[name];
        const href = `data:text/plain;charset=utf-8,${encodeURIComponent(body)}`;
        return `
          <details class="file-card">
            <summary><span class="file-name">${escapeHtml(name)}</span><span class="file-hint">点击预览 / 下载</span></summary>
            <pre class="file-body">${escapeHtml(body)}</pre>
            <a class="file-download" href="${href}" download="${escapeHtml(name)}">下载示例文件</a>
          </details>`;
      })
      .join("");
  }

  /* ---------------- 侧边导航 ---------------- */

  function renderNav() {
    const sections = C.sections;
    const items = [];
    items.push(`
      <button class="nav-item ${state.view === "overview" ? "active" : ""}" data-go="overview">
        <span class="nav-index">01</span><span>课程首页</span>
      </button>
      <button class="nav-item ${state.view === "exam" ? "active" : ""}" data-go="exam">
        <span class="nav-index">✎</span><span>考试蓝图</span>
      </button>`);

    sections.forEach((section) => {
      const topics = C.topics[section.key] || [];
      const expanded = state.expanded.has(section.key);
      const active = state.section === section.key && state.view === "lesson";
      items.push(`
        <div class="nav-section ${expanded ? "expanded" : ""}" data-section="${section.key}">
          <div class="nav-section-head">
            <button class="nav-item ${active ? "active" : ""}" data-go="section" data-section-key="${section.key}">
              <span class="nav-index">${section.no}</span><span>${escapeHtml(section.title)}</span>
            </button>
            <button class="nav-chevron" data-toggle-section="${section.key}" aria-label="展开小节">›</button>
          </div>
          <div class="nav-sublist">
            ${topics
              .map(
                (topic, index) => `
              <button class="nav-subitem ${active && state.topic === index ? "active" : ""}"
                      data-go="topic" data-section-key="${section.key}" data-topic="${index}">
                ${index + 1}. ${escapeHtml(topic.title)}
              </button>`
              )
              .join("")}
          </div>
        </div>`);
    });

    items.push(`
      <div class="nav-group-label">PRACTICE</div>
      <button class="nav-item ${state.view === "papers" || state.view === "paper" ? "active" : ""}" data-go="papers">
        <span class="nav-index">10</span><span>模拟练习</span>
      </button>`);

    navList.innerHTML = items.join("");
    updateProgressBars();
  }

  /* ---------------- 练习渲染 ---------------- */

  function exerciseShell(sectionKey, topicIndex, exercise, index) {
    const id = `${sectionKey}-${topicIndex}-${index}`;
    const tagMap = {
      choice: ["选择", "green"],
      fill: ["填空", "amber"],
      output: ["输出", "blue"],
      coding: ["编程", "purple"],
    };
    const [tag, cls] = tagMap[exercise.kind] || ["练习", "green"];
    const done = state.progress.done.has(id);
    const body = (() => {
      if (exercise.kind === "choice") {
        const multi = Array.isArray(exercise.answer);
        return `
          ${exercise.code ? codeBlock(exercise.code, "PYTHON") : ""}
          <div class="choice-grid">
            ${exercise.options
              .map(
                (option, i) =>
                  `<button class="choice-button" data-choice-id="${id}" data-option="${i}">
                    <span class="choice-letter">${String.fromCharCode(65 + i)}</span><span>${escapeHtml(option)}</span>
                  </button>`
              )
              .join("")}
          </div>
          ${multi ? `<p class="multi-choice-hint">本题为多选，选择完成后点击下方按钮提交。</p><button class="check-button multi-choice-submit" data-multi-id="${id}">提交答案</button>` : ""}
          <button class="check-button" data-check-id="${id}" style="margin-top:10px">对答案</button>`;
      }
      if (exercise.kind === "fill") {
        return `
          ${codeBlock(exercise.code, "PYTHON · 补全代码")}
          <div class="fill-row" style="margin-top:10px">
            <input class="fill-input" data-fill-id="${id}" placeholder="填写空【1】" aria-label="填空答案" />
            <button class="check-button" data-check-id="${id}">检查</button>
          </div>`;
      }
      if (exercise.kind === "output") {
        return `
          ${
            isRunnable(exercise.code)
              ? runnerBlock(exercise.code, "PYTHON", exercise.stdin || "", exercise.files || {})
              : codeBlock(exercise.code, "PYTHON · 示意代码（在本地环境运行）")
          }
          <div class="output-answer-actions">
            <button class="check-button" data-check-id="${id}">对照预期输出</button>
          </div>`;
      }
      return `
        ${
          isRunnable(exercise.code)
            ? runnerBlock(exercise.code, "PYTHON · 动手写", exercise.stdin || "", exercise.files || {})
            : codeBlock(exercise.code, "PYTHON · 起始代码（在本地环境运行）")
        }
        ${
          exercise.checklist
            ? `<div class="checklist"><strong>评分要点</strong>${exercise.checklist
                .map((point) => `<label><input type="checkbox" />${escapeHtml(point.replace(/^[①-⑩]\s*/, ""))}</label>`)
                .join("")}</div>`
            : ""
        }
        <div class="coding-actions" style="margin-top:12px">
          <button class="check-button" data-reveal-id="${id}">查看参考答案</button>
          <span>先自己写完，再对照参考。</span>
        </div>`;
    })();

    return `
      <div class="chapter-exercise ${done ? "completed" : ""}" id="exercise-${id}" data-exercise-id="${id}">
        <div class="exercise-top">
          <span class="exercise-number">${String(index + 1).padStart(2, "0")}</span>
          <span class="quiz-type ${cls}">${tag}题</span>
          ${done ? `<span class="completion-mark">已完成</span>` : ""}
        </div>
        <h3>${escapeHtml(exercise.prompt)}</h3>
        ${body}
        <div class="answer-panel" id="answer-${id}"></div>
      </div>`;
  }

  function normalizeAnswer(text) {
    return String(text == null ? "" : text)
      .replace(/\s+/g, "")
      .replace(/[“”"']/g, "")
      .replace(/[（）()]/g, "")
      .toLowerCase();
  }

  function checkFill(id, answers, display, explain) {
    const input = document.querySelector(`[data-fill-id="${id}"]`);
    if (!input) return;
    const user = normalizeAnswer(input.value);
    const ok = answers.some((answer) => normalizeAnswer(answer) === user);
    input.classList.remove("correct", "wrong");
    input.classList.add(ok ? "correct" : "wrong");
    const panel = document.getElementById(`answer-${id}`);
    panel.className = "answer-panel visible";
    panel.innerHTML = `
      <div class="answer-state ${ok ? "is-correct" : "is-wrong"}">
        <strong>${ok ? "填写正确" : "再看看"}</strong>
        <span>参考答案：${escapeHtml(display || answers[0])}</span>
      </div>
      <p>${escapeHtml(explain || "")}</p>`;
    if (ok) markDone(id);
  }

  function revealAnswer(id, html) {
    const panel = document.getElementById(`answer-${id}`);
    panel.className = "answer-panel visible";
    panel.innerHTML = html;
  }

  /* ---------------- 页面：首页 ---------------- */

  function renderOverview() {
    const exerciseCount = totalExercises();
    const sectionCards = C.sections
      .map(
        (section) => `
        <button class="module-card" data-go="section" data-section-key="${section.key}">
          <span class="module-card-head">
            <span class="module-card-icon">${section.no}</span>
            <span class="module-card-title">${escapeHtml(section.title)}${section.note ? ` <em class="title-note">${escapeHtml(section.note)}</em>` : ""}</span>
          </span>
          <span class="module-card-copy">${escapeHtml(section.summary)}</span>
          <span class="module-card-link">${(C.topics[section.key] || []).length} 个小节 · 进入学习 →</span>
        </button>`
      )
      .join("");

    main.innerHTML = `
      <section class="hero-section">
        <div class="hero-copy">
          <div class="eyebrow"><span class="eyebrow-dot"></span>2026 秋季学期 · 期末复习站</div>
          <h1>把 0 和 1，<br /><em>读成</em>你的分数。</h1>
          <p class="hero-lead">
            这是一份为《计算思维与人工智能（Python 语言程序与设计）》准备的期末复习站。八个板块按知识脉络展开，
            每个知识点都从“为什么”讲到“怎么写”，配可直接运行的示例、可下载的示例文件与逐题详解的练习。
            最后用四套整卷模拟检验成果。
          </p>
          <div class="hero-actions">
            <button class="primary-button" data-go="section" data-section-key="io">从第一章开始 <span>→</span></button>
            <button class="text-button" data-go="papers">直接做模拟练习</button>
          </div>
          <p class="hero-note"><span>●</span>示例代码可在浏览器里直接运行，不需要安装 Python</p>
        </div>
        <div class="hero-terminal">
          <div class="terminal-top">
            <div class="terminal-dots"><i></i><i></i><i></i></div>
            <span>review.py</span>
            <span class="terminal-status">● ready</span>
          </div>
          <div class="terminal-body">
            <div class="terminal-line"><span class="line-no">1</span><span><span class="syntax-key">for</span> chapter <span class="syntax-key">in</span> syllabus:</span></div>
            <div class="terminal-line"><span class="line-no">2</span><span>    understand(chapter)</span></div>
            <div class="terminal-line"><span class="line-no">3</span><span>    practice(chapter)</span></div>
            <div class="terminal-line"><span class="line-no">4</span><span><span class="syntax-key">print</span>(<span class="syntax-string">"稳了"</span>)</span></div>
            <div class="terminal-output">稳了<span>▍</span></div>
          </div>
        </div>
      </section>

      <div class="stat-strip">
        <div class="stat-item"><span class="stat-number">${C.sections.length}<span>&nbsp;章</span></span><span class="stat-label">覆盖课程核心内容</span></div>
        <div class="stat-divider"></div>
        <div class="stat-item"><span class="stat-number">${totalTopics()}<span>&nbsp;节</span></span><span class="stat-label">知识点逐条拆解</span></div>
        <div class="stat-divider"></div>
        <div class="stat-item"><span class="stat-number">${exerciseCount}<span>&nbsp;题</span></span><span class="stat-label">随学随练 + 模拟卷</span></div>
        <div class="stat-divider"></div>
        <div class="stat-item"><span class="stat-number">${PAPERS.length}<span>&nbsp;套</span></span><span class="stat-label">整卷模拟</span></div>
        <button class="stat-cta" data-go="exam">查看考试结构 →</button>
      </div>

      <section class="section-block">
        <div class="section-heading">
          <div><div class="eyebrow"><span class="eyebrow-dot"></span>COURSE MAP</div><h2>八个板块，一条主线</h2></div>
          <p>从计算思维讲到 GUI 与大模型，按由浅入深的学习顺序展开。每节都有“为什么—怎么写—容易错在哪”三层。</p>
        </div>
        <div class="module-grid">${sectionCards}</div>
      </section>

      <section class="section-block">
        <div class="section-heading">
          <div><div class="eyebrow"><span class="eyebrow-dot"></span>HOW TO USE</div><h2>怎么用这个复习站</h2></div>
        </div>
        <div class="bottom-grid">
          <div class="feature-card feature-card-green">
            <div class="feature-card-icon">①</div>
            <div>
              <h3>先读“为什么”，再看代码</h3>
              <p>每个知识点的开头都在解释它解决什么问题。跳过这段直接抄代码，考试换个场景就不会了。</p>
            </div>
          </div>
          <div class="feature-card feature-card-amber">
            <div class="feature-card-icon">②</div>
            <div>
              <h3>示例要亲手改一次</h3>
              <p>运行只是第一步。改一个数字、换一个条件、删一行看它怎么崩，才算真的理解。</p>
            </div>
          </div>
        </div>
        <div class="bottom-grid">
          <div class="feature-card">
            <div class="feature-card-icon">③</div>
            <div>
              <h3>练习题先做后看</h3>
              <p>每题都有“对答案”，先写下自己的判断再点，效率比直接看解析高一倍。</p>
            </div>
          </div>
          <div class="feature-card feature-card-green">
            <div class="feature-card-icon">④</div>
            <div>
              <h3>考前用模拟练习计时</h3>
              <p>90 分钟闭卷，题型与分值和真卷一致。做完按大题统计失分，再回到对应章节补。</p>
            </div>
          </div>
        </div>
      </section>`;
  }

  function totalTopics() {
    return C.sections.reduce((sum, section) => sum + (C.topics[section.key] || []).length, 0);
  }

  /* ---------------- 页面：考试蓝图 ---------------- */

  function renderExam() {
    main.innerHTML = `
      <section class="page-intro">
        <div class="eyebrow"><span class="eyebrow-dot"></span>EXAM BLUEPRINT · 闭卷 90 分钟</div>
        <h1>先把规则看清楚，再开始复习。</h1>
        <p>考试是闭卷，题型只有三种：单选、程序填空、编程。分值分布极不均匀——编程题占 35 分，其中 GUI 一道就 20 分。这意味着“会写窗口”比“背概念”更值钱。</p>
      </section>

      <section class="exam-layout">
        <div class="exam-ratio-card">
          <div class="ratio-ring">
            <div><strong>70<span>%</span></strong><small>动手写代码</small></div>
          </div>
          <div class="ratio-copy">
            <div class="eyebrow"><span class="eyebrow-dot"></span>SCORE MAP</div>
            <h2>80 分靠写，<span>20 分靠认</span></h2>
            <p>程序填空与编程题合计 80 分，都在考“能不能写出正确的代码”。选择题只有 20 分，且大半是概念辨析。</p>
          </div>
        </div>
        <div class="exam-types">
          <div class="exam-type-card">
            <span class="exam-type-no">1</span>
            <div><span class="exam-type-tag">20 分 · 10 题 × 2 分</span><h3>单项选择题</h3><p>计算思维、进制与编码、类型与容器、函数、AI 概念。四个选项里通常有两个是“背反了”的干扰项。</p></div>
            <span class="exam-type-mark">选择</span>
          </div>
          <div class="exam-type-card">
            <span class="exam-type-no">2</span>
            <div><span class="exam-type-tag">45 分 · 15 空 × 3 分</span><h3>程序填空</h3><p>给一段能跑的代码，挖掉 15 个空。考的是 range 边界、条件表达式、累加器初始化、格式字符串。</p></div>
            <span class="exam-type-mark">填空</span>
          </div>
          <div class="exam-type-card">
            <span class="exam-type-no">3</span>
            <div><span class="exam-type-tag">35 分 · GUI 20 + 文件 15</span><h3>编程题</h3><p>一道 tkinter 界面题，一道文件处理题。按点给分，骨架写全就有基础分。</p></div>
            <span class="exam-type-mark">编程</span>
          </div>
        </div>
      </section>

      <section class="exam-strategy">
        <div class="section-heading">
          <div><div class="eyebrow"><span class="eyebrow-dot"></span>STRATEGY</div><h2>三条拿分策略</h2></div>
          <p>时间只有 90 分钟，先把稳的分拿到，再攻难题。</p>
        </div>
        <div class="strategy-grid">
          <div class="strategy-card">
            <div class="strategy-card-head"><span>01</span><h3>选择填空控制在 30 分钟</h3></div>
            <p>选择题 10 题不超过 10 分钟；填空 15 空平均每空 1 分钟。不会的先标记跳过，别在一道题上耗 5 分钟。</p>
          </div>
          <div class="strategy-card">
            <div class="strategy-card-head"><span>02</span><h3>GUI 题先默写骨架</h3></div>
            <p>import、Tk()、title、geometry、控件、mainloop——六行写完就有了基本分，再补控件与回调。</p>
          </div>
          <div class="strategy-card">
            <div class="strategy-card-head"><span>03</span><h3>文件题先想三步</h3></div>
            <p>open + readlines、strip 后 split、累加后格式化输出。三步写对，中间加什么统计都不慌。</p>
          </div>
        </div>
      </section>`;
  }

  /* ---------------- 页面：章节总览 ---------------- */

  function renderSection(sectionKey) {
    const section = C.sections.find((item) => item.key === sectionKey);
    if (!section) return renderOverview();
    const topics = C.topics[sectionKey] || [];
    main.innerHTML = `
      <section class="page-intro module-intro">
        <div class="eyebrow"><span class="eyebrow-dot"></span>第 ${section.no} 章 · ${section.group}</div>
        <h1>${escapeHtml(section.title)}${section.note ? ` <em class="title-note">${escapeHtml(section.note)}</em>` : ""}</h1>
        <p>${escapeHtml(section.summary)}</p>
        <div class="tag-row">${(section.tags || []).map((tag) => `<span>${escapeHtml(tag)}</span>`).join("")}</div>
      </section>
      <div class="content-card">
        <div class="card-heading">
          <span class="card-kicker">${topics.length} SECTIONS</span>
          <h2>本章小节</h2>
        </div>
        <div class="lesson-grid">
          ${topics
            .map(
              (topic, index) => `
            <button class="lesson-card lesson-card-button" data-go="topic" data-section-key="${sectionKey}" data-topic="${index}">
              <span class="lesson-card-number">${String(index + 1).padStart(2, "0")}</span>
              <span>
                <h3>${escapeHtml(topic.title)}</h3>
                <p>${escapeHtml(topic.lead || "")}</p>
              </span>
            </button>`
            )
            .join("")}
        </div>
      </div>
      ${renderPager(sectionKey, -1)}`;
  }

  /* ---------------- 页面：单节课程 ---------------- */

  function renderTopic(sectionKey, topicIndex) {
    const section = C.sections.find((item) => item.key === sectionKey);
    const topics = C.topics[sectionKey] || [];
    const topic = topics[topicIndex];
    if (!section || !topic) return renderOverview();

    const isStatic = sectionKey === "gui" || sectionKey === "ai";
    const blocks = (topic.blocks || [])
      .map((block) => {
        const parts = [];
        parts.push(`<div class="lesson-block"><h3>${escapeHtml(block.h)}</h3>`);
        (block.p || []).forEach((text) => parts.push(paragraph(text)));
        if (block.list) parts.push(bulletList(block.list));
        if (block.code) {
          parts.push(
            codeOrRunner(block.code, {
              static: isStatic || block.static,
              files: block.files,
              label: block.plain
                ? "PROMPT · 提示词模板"
                : sectionKey === "gui"
                ? "PYTHON · 桌面 GUI 模板"
                : "PYTHON",
            })
          );
        }
        if (block.table) parts.push(dataTable(block.table));
        if (block.files) parts.push(`<div class="lesson-files">${filePanel(block.files)}</div>`);
        if (block.note) parts.push(`<p class="lesson-note"><strong>提示</strong>${escapeHtml(block.note)}</p>`);
        parts.push(`</div>`);
        return parts.join("");
      })
      .join("");

    const exercises = (topic.exercises || [])
      .map((exercise, index) => exerciseShell(sectionKey, topicIndex, exercise, index))
      .join("");

    main.innerHTML = `
      <section class="page-intro topic-page-intro">
        <div class="eyebrow">
          <span class="eyebrow-dot"></span>第 ${section.no} 章 · ${escapeHtml(section.title)}
          <span class="topic-breadcrumb-separator">/</span> 第 ${topicIndex + 1} 节
        </div>
        <h1>${escapeHtml(topic.title)}${section.note ? ` <em class="title-note">${escapeHtml(section.note)}</em>` : ""}</h1>
        <p>${escapeHtml(topic.lead || "")}</p>
      </section>

      <div class="goal-strip">
        <div class="card-heading"><span class="card-kicker">GOALS</span><h2 class="goal-title">学完这节，你应该能</h2></div>
        <div class="goal-list">
          ${(topic.goals || [])
            .map((goal, index) => `<div><span>${index + 1}</span><p>${escapeHtml(goal)}</p></div>`)
            .join("")}
        </div>
      </div>

      <div class="module-layout topic-page-layout">
        <div class="module-main">
          <article class="content-card topic-study-card">${blocks}</article>
          ${
            topic.files
              ? `<section class="content-card"><div class="card-heading"><span class="card-kicker">SAMPLE FILES</span><h2>本节示例文件</h2><p class="card-subtitle">点开可预览，也可以下载到本机，用本地 Python 跑一遍。</p></div>${filePanel(
                  topic.files
                )}</section>`
              : ""
          }
          <section class="content-card topic-practice-page">
            <div class="topic-practice-heading"><h2>本节练习</h2><span>${(topic.exercises || []).length} 题 · 先做后看答案</span></div>
            <p class="topic-practice-intro">${escapeHtml(
              topic.practiceNote || "选择题可以直接点选项判对错；填空题先自己写；输出题请先在心里算一遍，再运行验证。"
            )}</p>
            <div class="chapter-practice-list">${exercises}</div>
          </section>
          ${renderPager(sectionKey, topicIndex)}
        </div>
        <aside class="module-side topic-page-side">
          ${
            topic.pitfalls
              ? `<div class="pitfall-card"><div class="card-heading"><span class="card-kicker amber-kicker">PITFALLS</span><h2>容易错的地方</h2></div>
                  <ul>${topic.pitfalls
                    .map((pitfall, index) => `<li><span>${index + 1}</span><p>${escapeHtml(pitfall)}</p></li>`)
                    .join("")}</ul></div>`
              : ""
          }
          ${
            topic.memory
              ? `<div class="content-card memory-card"><div class="card-heading"><span class="card-kicker">MNEMONIC</span><h2>一句话记住</h2></div><p>${escapeHtml(
                  topic.memory
                )}</p></div>`
              : ""
          }
        </aside>
      </div>`;

    hydrateEditors(main);
  }

  function flatTopics() {
    const flat = [];
    C.sections.forEach((section) => {
      (C.topics[section.key] || []).forEach((topic, index) => {
        flat.push({ sectionKey: section.key, section, topic, index });
      });
    });
    return flat;
  }

  function renderPager(sectionKey, topicIndex) {
    const flat = flatTopics();
    const current = flat.findIndex((item) => item.sectionKey === sectionKey && item.index === topicIndex);
    const prev = current > 0 ? flat[current - 1] : null;
    const next = current >= 0 && current < flat.length - 1 ? flat[current + 1] : null;
    if (!prev && !next) return "";
    return `
      <nav class="chapter-nav topic-pagination" aria-label="切换小节">
        ${
          prev
            ? `<button class="chapter-nav-button" data-go="topic" data-section-key="${prev.sectionKey}" data-topic="${prev.index}">← ${escapeHtml(
                prev.topic.title
              )}</button>`
            : `<span></span>`
        }
        ${
          next
            ? `<button class="chapter-nav-button chapter-nav-next" data-go="topic" data-section-key="${next.sectionKey}" data-topic="${next.index}">${escapeHtml(
                next.topic.title
              )} →</button>`
            : `<button class="chapter-nav-button chapter-nav-next" data-go="papers">去做模拟练习 →</button>`
        }
      </nav>`;
  }

  /* ---------------- 页面：模拟练习列表 ---------------- */

  function paperScore(paper) {
    const record = state.progress.papers[paper.id];
    return record && typeof record.score === "number" ? record.score : null;
  }

  function renderPapers() {
    const cards = PAPERS.map((paper) => {
      const score = paperScore(paper);
      return `
        <div class="paper-card">
          <div class="paper-card-top">
            <span class="paper-badge">${escapeHtml(paper.code || paper.id)}</span>
            <span class="paper-score">${score == null ? "未作答" : `${score} / 100`}</span>
          </div>
          <h3>${escapeHtml(paper.title)}</h3>
          <div class="paper-meta-row">
            <span>${paper.minutes} 分钟</span><span>10 选择</span><span>15 空</span><span>2 编程</span>
          </div>
          <button class="primary-button paper-start" data-go="paper" data-paper="${paper.id}">${score == null ? "开始答题" : "再做一次"} <span>→</span></button>
        </div>`;
    }).join("");

    main.innerHTML = `
      <section class="quiz-intro">
        <div class="quiz-title-row">
          <div>
            <div class="eyebrow"><span class="eyebrow-dot"></span>MOCK EXAM · 模拟练习</div>
            <h1>整卷模拟，按真卷计时。</h1>
          </div>
          <div class="quiz-score"><strong>${PAPERS.length}<span>套</span></strong><small>题型与分值同真卷</small></div>
        </div>
        <p>每套试卷均为 10 道单选（20 分）、15 个空（45 分）、2 道编程（35 分），总分 100 分，建议限时 90 分钟完成。</p>
      </section>
      <div class="practice-tip"><strong>用法</strong><span>先按 90 分钟完整做一套，再对照答案统计每类题失分。错在哪一章，就回哪一章补——比反复刷同一套更有用。</span></div>
      <div class="paper-grid">${cards}</div>`;
  }

  /* ---------------- 页面：单套试卷 ---------------- */

  function paperItemId(paper, partIndex, itemIndex) {
    return `paper-${paper.id}-${partIndex}-${itemIndex}`;
  }

  function renderPaper(paperId) {
    const paper = PAPERS.find((item) => item.id === paperId);
    if (!paper) return renderPapers();
    const record = state.progress.papers[paper.id] || { answers: {}, score: 0 };

    const partsHtml = paper.parts
      .map((part, partIndex) => {
        const items = part.items
          .map((item, itemIndex) => {
            const id = paperItemId(paper, partIndex, itemIndex);
            if (part.type === "choice") {
              const stored = record.answers[id];
              return `
                <div class="chapter-exercise" id="paper-item-${id}">
                  <div class="exercise-top"><span class="exercise-number">${itemIndex + 1}</span><span class="quiz-type green">${part.score} 分</span></div>
                  <h3>${escapeHtml(item.q)}</h3>
                  ${item.code ? codeBlock(item.code, "PYTHON") : ""}
                  <div class="choice-grid">
                    ${item.options
                      .map(
                        (option, i) => `
                      <button class="choice-button ${stored === i ? "selected" : ""}" data-paper-choice="${id}" data-option="${i}">
                        <span class="choice-letter">${String.fromCharCode(65 + i)}</span><span>${escapeHtml(option)}</span>
                      </button>`
                      )
                      .join("")}
                  </div>
                  <div class="answer-panel ${stored != null ? "visible" : ""}" id="answer-${id}">${
                    stored != null ? choiceFeedback(item, stored) : ""
                  }</div>
                </div>`;
            }
            if (part.type === "fill") {
              const blanks = item.blanks || [];
              return `
                <div class="chapter-exercise" id="paper-item-${id}">
                  <div class="exercise-top"><span class="exercise-number">${partIndex === 1 ? itemIndex + 1 : itemIndex + 1}</span><span class="quiz-type amber">${blanks.length} 空 × ${part.score} 分</span></div>
                  <h3>${escapeHtml(item.q)}</h3>
                  ${codeBlock(item.code, "PYTHON · 补全代码")}
                  <div class="blank-inputs">
                    ${blanks
                      .map(
                        (blank, blankIndex) => `
                      <label class="blank-row">
                        <span class="blank-label">空 ${blankIndex + 1}</span>
                        <input class="fill-input" data-paper-fill="${id}" data-blank="${blankIndex}"
                               value="${escapeHtml((record.answers[id] || {})[blankIndex] || "")}"
                               placeholder="${escapeHtml(blank.hint || "填写代码")}" />
                      </label>`
                      )
                      .join("")}
                  </div>
                  <div class="output-answer-actions">
                    <button class="check-button" data-paper-check-fill="${id}">检查这几个空</button>
                    <button class="run-utility paper-reveal" data-paper-reveal="${id}">看答案</button>
                  </div>
                  <div class="answer-panel" id="answer-${id}"></div>
                </div>`;
            }
            return `
              <div class="chapter-exercise" id="paper-item-${id}">
                <div class="exercise-top"><span class="exercise-number">${itemIndex + 1}</span><span class="quiz-type purple">${item.score} 分</span></div>
                <h3>${escapeHtml(item.q)}</h3>
                ${item.req ? bulletList(item.req) : ""}
                ${item.files ? `<div class="lesson-files">${filePanel(item.files)}</div>` : ""}
                ${item.hint ? `<p class="lesson-note"><strong>提示</strong>${escapeHtml(item.hint)}</p>` : ""}
                <div class="coding-actions" style="margin-top:12px">
                  <button class="check-button" data-paper-reveal="${id}">看参考答案</button>
                  <span>先在纸上或本地写好，再对照。</span>
                </div>
                <div class="answer-panel" id="answer-${id}">
                  <div class="reference-label">REFERENCE</div>
                  ${codeBlock(item.reference, "PYTHON · 参考实现")}
                  ${item.explain ? `<p>${escapeHtml(item.explain)}</p>` : ""}
                </div>
              </div>`;
          })
          .join("");

        return `
          <section class="content-card paper-part">
            <div class="card-heading">
              <span class="card-kicker">PART ${partIndex + 1}</span>
              <h2>${escapeHtml(part.name)}</h2>
              <p class="card-subtitle">${escapeHtml(part.hint || "")}</p>
            </div>
            <div class="chapter-practice-list">${items}</div>
          </section>`;
      })
      .join("");

    main.innerHTML = `
      <section class="page-intro quote-intro paper-intro">
        <div class="eyebrow"><span class="eyebrow-dot"></span>MOCK EXAM · ${escapeHtml(paper.code || paper.id)}</div>
        <h1>${escapeHtml(paper.title)}</h1>
        <div class="tag-row"><span>${paper.minutes} 分钟</span><span>选择 20 分</span><span>填空 45 分</span><span>编程 35 分</span><span>满分 100</span></div>
      </section>
      <div class="paper-toolbar">
        <button class="check-button" data-paper-total="${paper.id}">统计当前得分</button>
        <button class="run-utility paper-reset" data-paper-reset="${paper.id}">清空本卷作答</button>
        <span id="paper-total-${paper.id}" class="paper-total-note">选择题与填空题会自动计分，编程题按参考答案自评。</span>
      </div>
      ${partsHtml}
      <nav class="chapter-nav topic-pagination">
        <button class="chapter-nav-button" data-go="papers">← 返回模拟练习</button>
        <button class="chapter-nav-button chapter-nav-next" data-go="section" data-section-key="io">回到第一章 →</button>
      </nav>`;

    hydrateEditors(main);
  }

  function choiceFeedback(item, selected) {
    const ok = selected === item.answer;
    return `
      <div class="answer-state ${ok ? "is-correct" : "is-wrong"}">
        <strong>${ok ? "回答正确" : "回答错误"}</strong>
        <span>正确答案：${String.fromCharCode(65 + item.answer)}</span>
      </div>
      <p>${escapeHtml(item.explain || "")}</p>`;
  }

  /* ---------------- 纸张作答逻辑 ---------------- */

  function savePaperAnswer(paperId, id, value) {
    const record = state.progress.papers[paperId] || { answers: {}, score: 0 };
    if (typeof value === "object") {
      record.answers[id] = Object.assign({}, record.answers[id] || {}, value);
    } else {
      record.answers[id] = value;
    }
    state.progress.papers[paperId] = record;
    persist();
  }

  function scorePaper(paper) {
    const record = state.progress.papers[paper.id] || { answers: {}, score: 0 };
    let score = 0;
    paper.parts.forEach((part, partIndex) => {
      part.items.forEach((item, itemIndex) => {
        const id = paperItemId(paper, partIndex, itemIndex);
        const answer = record.answers[id];
        if (part.type === "choice") {
          if (answer === item.answer) score += part.score;
        } else if (part.type === "fill") {
          const given = answer || {};
          (item.blanks || []).forEach((blank, blankIndex) => {
            const user = normalizeAnswer(given[blankIndex] || "");
            const ok = (blank.answers || []).some((candidate) => normalizeAnswer(candidate) === user);
            if (user && ok) score += part.score;
          });
        }
      });
    });
    record.score = score;
    state.progress.papers[paper.id] = record;
    persist();
    return score;
  }

  /* ---------------- 路由 ---------------- */

  function go(view, options) {
    const opts = options || {};
    state.view = view;
    if (opts.sectionKey) state.section = opts.sectionKey;
    if (typeof opts.topic === "number") state.topic = opts.topic;
    if (opts.paper) state.paperId = opts.paper;
    if (state.section) state.expanded.add(state.section);
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function render() {
    disposeEditors();
    renderNav();

    if (state.view === "overview") {
      crumb.textContent = "课程首页";
      renderOverview();
    } else if (state.view === "exam") {
      crumb.textContent = "考试蓝图";
      renderExam();
    } else if (state.view === "papers") {
      crumb.textContent = "模拟练习";
      renderPapers();
    } else if (state.view === "paper") {
      const paper = PAPERS.find((item) => item.id === state.paperId) || PAPERS[0];
      crumb.textContent = paper ? paper.title : "模拟练习";
      renderPaper(paper ? paper.id : null);
    } else if (state.view === "lesson") {
      const section = C.sections.find((item) => item.key === state.section) || C.sections[0];
      const topics = C.topics[section.key] || [];
      const topic = topics[state.topic] || topics[0];
      crumb.textContent = `${section.title} / ${topic ? topic.title : ""}`;
      renderTopic(section.key, topics.indexOf(topic));
    } else {
      crumb.textContent = "课程首页";
      renderOverview();
    }

    if (window.innerWidth <= 820) {
      document.getElementById("sidebar").classList.remove("open");
    }
  }

  function handleNavClick(target) {
    const goTarget = target.dataset.go;
    if (!goTarget) return false;
    const sectionKey = target.dataset.sectionKey;
    if (goTarget === "overview") go("overview");
    else if (goTarget === "exam") go("exam");
    else if (goTarget === "papers") go("papers");
    else if (goTarget === "paper") go("paper", { paper: target.dataset.paper });
    else if (goTarget === "section") go("lesson", { sectionKey, topic: 0 });
    else if (goTarget === "topic") go("lesson", { sectionKey, topic: Number(target.dataset.topic) || 0 });
    else return false;
    return true;
  }

  /* ---------------- 事件绑定 ---------------- */

  document.addEventListener("click", (event) => {
    const target = event.target.closest(
      "[data-go],[data-toggle-section],[data-run-python],[data-reset-python],[data-copy-python],[data-choice-id],[data-check-id],[data-multi-id],[data-reveal-id],[data-paper-choice],[data-paper-check-fill],[data-paper-reveal],[data-paper-total],[data-paper-reset],.copy-code"
    );
    if (!target) return;

    if (target.dataset.go !== undefined && target.dataset.go !== "") {
      if (handleNavClick(target)) return;
    }

    if (target.dataset.toggleSection) {
      const key = target.dataset.toggleSection;
      if (state.expanded.has(key)) state.expanded.delete(key);
      else state.expanded.add(key);
      renderNav();
      return;
    }

    if (target.dataset.runPython) {
      handleRunPython(target);
      return;
    }

    if (target.dataset.resetPython) {
      const id = target.dataset.resetPython;
      const entry = editorInstances.get(id);
      if (entry) {
        if (entry.editor) entry.editor.setValue(entry.original);
        else entry.textarea.value = entry.original;
      }
      return;
    }

    if (target.dataset.copyPython) {
      const id = target.dataset.copyPython;
      navigator.clipboard?.writeText(editorValue(id));
      showToast("代码已复制");
      return;
    }

    if (target.classList.contains("copy-code")) {
      navigator.clipboard?.writeText(target.dataset.code || "");
      showToast("代码已复制");
      return;
    }

    if (target.dataset.choiceId) {
      const id = target.dataset.choiceId;
      const sectionKey = id.split("-")[0];
      const topicIndex = Number(id.split("-")[1]);
      const exerciseIndex = Number(id.split("-")[2]);
      const exercise = (C.topics[sectionKey] || [])[topicIndex]?.exercises?.[exerciseIndex];
      if (!exercise) return;
      if (Array.isArray(exercise.answer)) {
        target.classList.toggle("selected");
        return;
      }
      const selected = Number(target.dataset.option);
      document.querySelectorAll(`[data-choice-id="${id}"]`).forEach((button) => {
        button.classList.remove("selected", "correct", "wrong");
      });
      target.classList.add(selected === exercise.answer ? "correct" : "wrong");
      const ok = selected === exercise.answer;
      revealAnswer(
        id,
        `<div class="answer-state ${ok ? "is-correct" : "is-wrong"}">
           <strong>${ok ? "回答正确" : "回答错误"}</strong>
           <span>正确答案：${String.fromCharCode(65 + exercise.answer)}</span>
         </div><p>${escapeHtml(exercise.explain || "")}</p>`
      );
      if (ok) markDone(id);
      return;
    }

    if (target.dataset.multiId) {
      const id = target.dataset.multiId;
      const [sectionKey, topicIndexText, exerciseIndexText] = id.split("-");
      const exercise = (C.topics[sectionKey] || [])[Number(topicIndexText)]?.exercises?.[Number(exerciseIndexText)];
      if (!exercise) return;
      const chosen = Array.from(document.querySelectorAll(`[data-choice-id="${id}"].selected`)).map((button) =>
        Number(button.dataset.option)
      );
      const expected = exercise.answer.slice().sort().join(",");
      const actual = chosen.slice().sort().join(",");
      const ok = expected === actual && chosen.length === exercise.answer.length;
      revealAnswer(
        id,
        `<div class="answer-state ${ok ? "is-correct" : "is-wrong"}">
           <strong>${ok ? "回答正确" : "回答不完整"}</strong>
           <span>正确答案：${exercise.answer.map((index) => String.fromCharCode(65 + index)).join("、")}</span>
         </div><p>${escapeHtml(exercise.explain || "")}</p>`
      );
      if (ok) markDone(id);
      return;
    }

    if (target.dataset.checkId) {
      const id = target.dataset.checkId;
      const [sectionKey, topicIndexText, exerciseIndexText] = id.split("-");
      const exercise = (C.topics[sectionKey] || [])[Number(topicIndexText)]?.exercises?.[Number(exerciseIndexText)];
      if (!exercise) return;
      if (exercise.kind === "fill") {
        checkFill(id, exercise.answers || [], exercise.display, exercise.explain);
      } else if (exercise.kind === "output") {
        revealAnswer(
          id,
          `<div class="answer-state is-correct"><strong>预期输出</strong><span>请与你运行的结果逐字比对</span></div>
           <pre class="expected-output">${escapeHtml(exercise.expected || "")}</pre>
           <p>${escapeHtml(exercise.explain || "")}</p>`
        );
        markDone(id);
      }
      return;
    }

    if (target.dataset.revealId) {
      const id = target.dataset.revealId;
      const [sectionKey, topicIndexText, exerciseIndexText] = id.split("-");
      const exercise = (C.topics[sectionKey] || [])[Number(topicIndexText)]?.exercises?.[Number(exerciseIndexText)];
      if (!exercise) return;
      revealAnswer(
        id,
        `<div class="reference-label">REFERENCE</div>${codeBlock(exercise.reference || "", "PYTHON · 参考实现")}
         <p>${escapeHtml(exercise.explain || "")}</p>`
      );
      markDone(id);
      return;
    }

    if (target.dataset.paperChoice) {
      const id = target.dataset.paperChoice;
      const selected = Number(target.dataset.option);
      const paper = PAPERS.find((item) => state.view === "paper" && item.id === state.paperId);
      if (!paper) return;
      savePaperAnswer(paper.id, id, selected);
      document.querySelectorAll(`[data-paper-choice="${id}"]`).forEach((button) => {
        button.classList.remove("selected", "correct", "wrong");
      });
      target.classList.add("selected");
      // 找到对应题目以给出反馈
      let found = null;
      paper.parts.forEach((part, partIndex) => {
        if (part.type !== "choice") return;
        part.items.forEach((entry, itemIndex) => {
          if (paperItemId(paper, partIndex, itemIndex) === id) found = entry;
        });
      });
      if (found) {
        const panel = document.getElementById(`answer-${id}`);
        if (panel) {
          panel.className = "answer-panel visible";
          panel.innerHTML = choiceFeedback(found, selected);
        }
      }
      return;
    }

    if (target.dataset.paperCheckFill) {
      const id = target.dataset.paperCheckFill;
      const paper = PAPERS.find((item) => item.id === state.paperId);
      if (!paper) return;
      let found = null;
      paper.parts.forEach((part, partIndex) => {
        if (part.type !== "fill") return;
        part.items.forEach((entry, itemIndex) => {
          if (paperItemId(paper, partIndex, itemIndex) === id) found = { entry, part, partIndex, itemIndex };
        });
      });
      if (!found) return;
      const inputs = document.querySelectorAll(`[data-paper-fill="${id}"]`);
      const answers = {};
      let correct = 0;
      inputs.forEach((input, index) => {
        const blank = found.entry.blanks[index] || {};
        const ok = (blank.answers || []).some((candidate) => normalizeAnswer(candidate) === normalizeAnswer(input.value));
        input.classList.remove("correct", "wrong");
        input.classList.add(ok ? "correct" : "wrong");
        if (ok) correct += 1;
        answers[index] = input.value;
      });
      savePaperAnswer(paper.id, id, answers);
      revealAnswer(
        id,
        `<div class="answer-state ${correct === inputs.length ? "is-correct" : "is-wrong"}">
           <strong>本小题答对 ${correct} / ${inputs.length} 空</strong>
           <span>参考答案逐空见下</span>
         </div>
         <p>${found.entry.blanks
           .map((blank, index) => `空 ${index + 1}：${escapeHtml(blank.display || blank.answers[0])}`)
           .join("　｜　")}</p>
         <p>${escapeHtml(found.entry.explain || "")}</p>`
      );
      return;
    }

    if (target.dataset.paperReveal) {
      const id = target.dataset.paperReveal;
      const panel = document.getElementById(`answer-${id}`);
      if (!panel) return;
      panel.className = "answer-panel visible";
      const paper = PAPERS.find((item) => item.id === state.paperId);
      if (!paper) return;
      paper.parts.forEach((part, partIndex) => {
        part.items.forEach((item, itemIndex) => {
          if (paperItemId(paper, partIndex, itemIndex) !== id) return;
          if (part.type === "fill") {
            panel.innerHTML = `<div class="reference-label">ANSWER</div>
              <p>${item.blanks
                .map((blank, index) => `空 ${index + 1}：${escapeHtml(blank.display || blank.answers[0])}`)
                .join("　｜　")}</p>
              ${codeBlock(item.full || item.code, "PYTHON · 完整代码")}
              <p>${escapeHtml(item.explain || "")}</p>`;
          }
        });
      });
      return;
    }

    if (target.dataset.paperTotal) {
      const paper = PAPERS.find((item) => item.id === target.dataset.paperTotal);
      if (!paper) return;
      const score = scorePaper(paper);
      const note = document.getElementById(`paper-total-${paper.id}`);
      if (note) {
        note.textContent = `当前得分：${score} / 100（客观题自动计分，编程题 35 分请自评）。`;
        note.classList.add("is-strong");
      }
      return;
    }

    if (target.dataset.paperReset) {
      const paperId = target.dataset.paperReset;
      state.progress.papers[paperId] = { answers: {}, score: 0 };
      persist();
      render();
      showToast("已清空本卷作答");
      return;
    }
  });

  document.addEventListener("input", (event) => {
    const input = event.target;
    if (input.dataset.paperFill) {
      const paper = PAPERS.find((item) => item.id === state.paperId);
      if (!paper) return;
      const inputs = document.querySelectorAll(`[data-paper-fill="${input.dataset.paperFill}"]`);
      const answers = {};
      inputs.forEach((entry, index) => {
        answers[index] = entry.value;
      });
      savePaperAnswer(paper.id, input.dataset.paperFill, answers);
    }
  });

  document.getElementById("menuToggle").addEventListener("click", () => {
    document.getElementById("sidebar").classList.add("open");
  });
  document.getElementById("sidebarClose").addEventListener("click", () => {
    document.getElementById("sidebar").classList.remove("open");
  });
  applyTheme(getTheme(), false);
  document.getElementById("themeToggle").addEventListener("click", () => {
    const next = getTheme() === "projection" ? "paper" : "projection";
    applyTheme(next, true);
    showToast(next === "projection" ? "已切换到教室投影模式" : "已切换回暖纸模式");
  });
  document.getElementById("resetProgress").addEventListener("click", () => {
    state.progress = { done: new Set(), papers: {} };
    persist();
    updateProgressBars();
    render();
    showToast("练习进度已清空");
  });

  render();
})();