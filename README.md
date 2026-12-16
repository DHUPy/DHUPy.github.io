# Py-learn-for-dhu

面向东华大学《计算思维与人工智能（Python 语言程序与设计）》课程的本地交互式复习站。章节顺序、题型与分值口径来自课程课件、期末复习 PPT 与老师提供的模拟卷；讲解措辞延续自编讲义的口语化风格。

## 内容

- 8 章 47 个小节，逐条对应课件：计算思维与信息表示、输入输出与变量、数据类型与容器、程序控制结构、函数与模块、文件与数据分析、GUI 窗口、AI 与大模型。
- 每个小节 5~8 个知识块：先讲“为什么需要它”，再拆语法细节，配示例代码、对照表格与实练提示；侧栏另有“容易错的地方”和“一句话记住”。
- 小节内练习 4~6 题，含选择、填空、输出预测、编程四类；每题都有解析，编程题附参考实现与评分要点。计算思维一章按考试范围只出单选题（页面内有提示），不安排填空与编程。
- 按期末范围取舍：不收录“类与对象 / 面向对象”小节（函数章保留模块、包与第三方库）；不收录流程图符号与画图内容（上机考试不涉及）。
- 「模拟练习」收录 4 套整卷：B 卷为老师原卷，A、C、D 卷按同样的 10 选择 + 15 空 + 2 编程结构编写，覆盖不同考点。选择题与填空题自动计分，编程题对照参考答案自评。
- 代码可在浏览器内编辑运行（Pyodide），练习附带的样例文件会在运行时自动写入虚拟文件系统；GUI 与依赖第三方库的示例标注为“在本地环境运行”，只提供代码与复制。
- 学习进度与各卷作答保存在本机浏览器 `localStorage`，不需要登录。

## 本地运行

需要 Python 3。用 PowerShell 进入项目文件夹后运行：

```powershell
python -m http.server 4174
```

然后打开 <http://localhost:4174/>。首次运行在线代码示例需要联网加载浏览器端 Python 运行环境；没有网络时，讲解与练习仍可正常阅读。

## 项目文件

- `index.html`：页面入口，按顺序加载 `content/` 下的内容文件与 `app.js`
- `content/course.js`：章节元数据与内容注册接口
- `content/think.js`、`io.js`、`types.js`、`control.js`、`functions.js`、`files.js`、`gui.js`、`ai.js`：各章讲解、示例文件与练习
- `content/papers.js`：4 套模拟卷（题面、逐空答案、完整代码、参考实现）
- `app.js`：导航、页面渲染、作答反馈、计分与浏览器内 Python 运行
- `styles.css`：主题与响应式排版（中文黑体、英文 Times New Roman）
- `tests/verify-course.js`：结构校验，并导出 `tests/_jobs.json`
- `tests/run-jobs.py`：按 `_jobs.json` 逐条编译/运行所有示例与练习，核对输出
- `tools/augment.js`、`tools/additions/`：补充讲解的合并脚本与素材
- `tools/dedupe.js`、`tools/patch-files.js`：内容去重与示例文件补挂
- `data.js`、`topic-exercises.js`、`tests/verify-exercises.js`：早期单文件版本，已不被页面引用，仅作留档
- `reference-python-learn/`：用户提供的参考网页资源

## 自检

```powershell
node tests/verify-course.js   # 结构、题量、空位数、试卷配分
python tests/run-jobs.py      # 全部示例代码与练习的编译/运行核对
```

此目录是本地项目，不会自动向 GitHub 上传或部署。