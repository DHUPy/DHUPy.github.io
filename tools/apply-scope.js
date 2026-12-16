/* 按期末范围调整：删除“类与对象”小节；计算思维章只保留选择题；删除流程图内容 */
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const root = path.resolve(__dirname, "..");
const files = ["course.js", "think.js", "io.js", "types.js", "control.js", "functions.js", "files.js", "gui.js", "ai.js", "papers.js"];

function load() {
  const ctx = { console };
  ctx.window = ctx;
  vm.createContext(ctx);
  files.forEach((file) => vm.runInContext(fs.readFileSync(path.join(root, "content", file), "utf8"), ctx));
  return ctx;
}

function save(key, topics) {
  const body = JSON.stringify(topics, null, 2);
  const out = `/* ${key}：内容数据 */\n(function () {\n  const C = window.PY_COURSE;\n\n  C.register("${key}", ${body});\n})();\n`;
  fs.writeFileSync(path.join(root, "content", `${key}.js`), out, "utf8");
}

const ctx = load();
const C = ctx.PY_COURSE;

/* ---------- 1. 函数章：删除“类与对象入门” ---------- */
C.topics.functions = C.topics.functions.filter((topic) => !/类与对象/.test(topic.title));
save("functions", C.topics.functions);

/* ---------- 2. 计算思维章：全部改成单选题 ---------- */
const think = C.topics.think;

const makeChoice = (prompt, options, answer, explain, code) => {
  const item = { kind: "choice", prompt, options, answer, explain };
  if (code) item.code = code;
  return item;
};

const replacements = {
  0: [
    makeChoice(
      "计算思维解决问题的流程是：描述问题 → ______ → 选择算法 → 编程实现 → 评价结果。空白处应填：",
      ["抽象", "排序", "遍历", "编译"],
      0,
      "抽象（抽象与建模）承上启下：把现实问题去掉无关细节、提炼成可用符号表达的模型，之后才能选择算法去处理它。排序、遍历只是具体算法动作，编译是语言处理步骤。"
    ),
    makeChoice(
      "要把“挑出 18 岁及以上且已交费的同学”写成程序，下面这段代码的输出是：",
      ["['小林', '小吴']", "['小林', '小周', '小吴']", "['小林']", "['小周', '小吴']"],
      0,
      "“18 岁及以上”对应 age >= 18，“且已交费”对应 and paid。小周 17 岁不满足年龄，小郑 paid 为 False 不满足交费，只剩小林和小吴。把自然语言条件翻译成逻辑表达式，正是抽象之后的一步。",
      `students = [
    {"name": "小林", "age": 19, "paid": True},
    {"name": "小周", "age": 17, "paid": True},
    {"name": "小郑", "age": 20, "paid": False},
    {"name": "小吴", "age": 22, "paid": True},
]
result = [s["name"] for s in students if s["age"] >= 18 and s["paid"]]
print(result)`
    ),
  ],
  1: [
    makeChoice(
      "第一台机械式计算器“加法器”的发明者是：",
      ["帕斯卡", "莱布尼茨", "巴贝奇", "图灵"],
      0,
      "1642 年法国物理学家帕斯卡（Blaise Pascal）造出只能做加减的手摇加法器；莱布尼茨 1673 年把它改进成能做四则运算的乘法机；巴贝奇设计差分机与分析机；图灵提出图灵机模型。"
    ),
  ],
  2: [
    makeChoice(
      "要输出整数 10 的二进制字符串表示（带 0b 前缀），应使用的内置函数是：",
      ["bin()", "oct()", "hex()", "int()"],
      0,
      "bin() 返回带 0b 前缀的二进制串，bin(10) 得 \"0b1010\"；oct() 是八进制（0o 前缀），hex() 是十六进制（0x 前缀），int() 是把字符串或数字转成整数。",
      `print(bin(10))`
    ),
    makeChoice(
      "运行下面的程序，输出怎样排列（分两行）？",
      [
        "第一行 5 9 16，第二行 0b101 7",
        "第一行 5 9 16，第二行 101 7",
        "第一行 101 11 10，第二行 0b101 7",
        "第一行 5 9 16，第二行 0b101 0b111",
      ],
      0,
      "0b101 = 5，0o11 = 9，0x10 = 16；bin(5) 返回字符串 \"0b101\"（带前缀），int(\"111\", 2) 把二进制串 111 按二进制解析为十进制 7。",
      `print(0b101, 0o11, 0x10)
print(bin(5), int("111", 2))`
    ),
  ],
  3: [
    makeChoice(
      "已知 n 是十进制整数，要得到它不带 0b 前缀的二进制字符串，正确的写法是：",
      ["bin(n)[2:]", "bin(n)[1:]", "oct(n)[2:]", "hex(n)[2:]"],
      0,
      "bin(n) 得到形如 \"0b10010\" 的字符串，前两个字符是 0b，所以用切片 [2:] 把它们切掉；oct 是八进制、hex 是十六进制。",
      `n = 18
print(bin(n)[2:])`
    ),
    makeChoice(
      "运行下面的程序，三行依次输出什么？",
      ["2、6、2", "2、2、6", "0、6、2", "2、6、0"],
      0,
      "2026 // 1000 = 2（千位）；2026 % 10 = 6（个位）；2026 // 10 = 202，202 % 10 = 2（十位）。// 取整、% 取余，是拆分任意整数各位的通用工具。",
      `x = 2026
print(x // 1000)
print(x % 10)
print(x // 10 % 10)`
    ),
    makeChoice(
      "已知 x = 1314，表达式 x // 10 % 10 的值是：",
      ["1", "3", "4", "13"],
      0,
      "先算 //：1314 // 10 = 131，把个位 4 去掉；再算 %：131 % 10 = 1，得到原来的十位。这个“先整除后取余”的写法是取任意一位的标准公式。",
    ),
  ],
  4: [
    makeChoice(
      "要得到字符 'A' 的 Unicode 编码，应使用的函数是：",
      ["ord(\"A\")", "chr(65)", "len(\"A\")", "bin(\"A\")"],
      0,
      "ord() 把字符转成编码（ord(\"A\") 得 65）；chr() 反过来把编码转成字符（chr(65) 得 \"A\"）；len 求长度，bin 只接受整数。",
      `print(ord("A"))
print(chr(65))`
    ),
    makeChoice(
      "运行下面的程序，两行依次输出什么？",
      ["EIV 和 4", "EIV 和 8", "IFT 和 4", "DHU 和 4"],
      0,
      "每个字母的编码加 1：D→E、H→I、U→V，得到 EIV。Python 3 中字符串按字符计数，len(\"东华大学\") 是 4（UTF-8 编码占 12 字节，但 len 数的是字符）。",
      `word = "DHU"
result = ""
for ch in word:
    result += chr(ord(ch) + 1)
print(result)
print(len("东华大学"))`
    ),
    makeChoice(
      "用凯撒密码把大写字母向后移动 3 位（Z 之后回到 A），字符串 \"PYTHON\" 加密后的结果是：",
      ["SBWKRQ", "SBWKQR", "RCXJQP", "SBVKRQ"],
      0,
      "逐字符后移 3 位：P→S、Y→B（超出 Z 后绕回）、T→W、H→K、O→R、N→Q，得到 SBWKRQ。代码里用 chr(ord(\"A\") + (ord(ch) - ord(\"A\") + 3) % 26) 实现“绕回”。",
      `plain = "PYTHON"
password = ""
for ch in plain:
    password += chr(ord("A") + (ord(ch) - ord("A") + 3) % 26)
print(password)`
    ),
  ],
};

think.forEach((topic, index) => {
  const list = replacements[index] || [];
  const kept = (topic.exercises || []).filter((exercise) => exercise.kind === "choice");
  let extraIndex = 0;
  const rebuilt = (topic.exercises || []).map((exercise) => {
    if (exercise.kind === "choice") return exercise;
    if (extraIndex < list.length) return list[extraIndex++];
    return null;
  }).filter(Boolean);
  // 若原有非选择题次数与补充列表长度不一致，把剩余补充题追加到末尾
  while (extraIndex < list.length) rebuilt.push(list[extraIndex++]);
  topic.exercises = rebuilt;
  topic.practiceNote = "本章只以选择题形式考查（单选 2 分），练习全部为单选题；知识点读懂、能辨析即可，不需要动手写程序。";
  if (/流程图/.test(JSON.stringify(topic))) {
    // 仅替换导语中的比喻，避免与已删去的流程图小节混淆
    topic.blocks.forEach((block) => {
      block.p = (block.p || []).map((text) =>
        text.replace("课堂 PPT 里那张流程图", "课堂 PPT 里那张步骤图")
      );
    });
  }
});
save("think", think);

/* ---------- 3. 控制结构章：删去流程图相关内容 ---------- */
const control = C.topics.control;
const first = control[0];
first.title = "三种基本结构";
first.lead = "再复杂的程序，也只是三种结构的嵌套：顺序、分支、循环。期末是上机考试，重点不在画图，而在看到一段代码能判断：哪几句属于分支、哪几句在循环里、缩进决定了谁属于谁。";
first.goals = [
  "说清顺序、分支、循环三种结构的作用",
  "能在代码中识别出三种基本结构",
  "理解缩进在 Python 中的语法地位",
  "能把自然语言描述转成结构化的步骤",
];
first.blocks = first.blocks
  .filter((block) => !/流程图/.test(block.h))
  .map((block) => {
    if (/缩进就是语法/.test(block.h)) block.h = "四、缩进就是语法";
    if (/IPO 三问/.test(block.h)) block.h = "五、拿到一道题，先做 IPO 三问";
    return block;
  });
first.pitfalls = first.pitfalls.map((item) =>
  item.replace("同一代码块里混用 Tab 与空格，报 TabError。", "同一代码块里混用 Tab 与空格，报 TabError；缩进量不统一会报 IndentationError。")
);
first.memory = "顺序默认走，分支看条件，循环看边界；冒号管开口，缩进管归属。";
first.exercises = first.exercises.filter((exercise) => !/流程图/.test(exercise.prompt));
first.exercises.push(
  {
    kind: "choice",
    prompt: "下列 Python 代码中，属于循环结构的是：",
    options: ["for i in range(3):", "if x > 0:", "x = x + 1", "def f():"],
    answer: 0,
    explain: "for 与 while 是循环结构；if 是分支结构；x = x + 1 是顺序执行的赋值语句；def 是函数定义。",
  },
  {
    kind: "choice",
    prompt: "关于顺序、分支、循环三种基本结构，下列说法正确的是：",
    options: [
      "任何程序都可以只用顺序结构完成",
      "三种结构可以互相嵌套，组合出任意复杂的程序",
      "分支结构只能出现一次",
      "循环结构里不能再写分支结构",
    ],
    answer: 1,
    explain:
      "顺序、分支、循环是三种基本结构，可以任意嵌套：循环里可以写 if，if 里可以写 for，分支也可以连续出现多次。只靠顺序结构无法实现“根据条件选择”和“重复执行”。",
  }
);
save("control", control);

/* ---------- 4. 更新章节描述 ---------- */
let courseSource = fs.readFileSync(path.join(root, "content", "course.js"), "utf8");
courseSource = courseSource
  .replace(
    "把重复逻辑封装成有名字的工具，用参数接收变化，用 return 把结果交还。再往前走一步，就是模块、包和类。",
    "把重复逻辑封装成有名字的工具，用参数接收变化，用 return 把结果交还。再往前走一步，就是模块、包的导入与第三方库的安装。"
  )
  .replace('"类与对象"', '"模块"')
  .replace(
    "先弄懂计算机在做什么：计算的本质、二进制的由来、数字和汉字怎样变成 0 和 1。这部分是选择题的稳定得分区。",
    "先弄懂计算机在做什么：计算的本质、二进制的由来、数字和汉字怎样变成 0 和 1。这部分只考选择题，是稳定得分区。"
  );
fs.writeFileSync(path.join(root, "content", "course.js"), courseSource, "utf8");

console.log("完成：functions 小节", C.topics.functions.length, "；think 练习", think.map((t) => t.exercises.length).join("/"), "；control[0] 块", first.blocks.length, "练习", first.exercises.length);