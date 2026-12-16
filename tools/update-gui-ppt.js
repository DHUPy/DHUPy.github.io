/**
 * 把 GUI 章（content/gui.js）的代码示例统一成课件《期末复习 (1).pptx》第 6 节风格：
 * from tkinter import *、Tk()、Label(root, ...)、ent1.get()、END，
 * 并按课件第 68 / 70 页的单选、复选示例重写 pack 布局示例。
 * 用法：node tools/update-gui-ppt.js
 */
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const root = path.join(__dirname, "..");
const file = path.join(root, "content", "gui.js");

const sandbox = { window: {} };
let topics = null;
sandbox.window.PY_COURSE = {
  register(key, data) {
    if (key === "gui") topics = data;
  },
};
vm.createContext(sandbox);
vm.runInContext(fs.readFileSync(file, "utf8"), sandbox, { filename: "gui.js" });
if (!topics) throw new Error("未能从 gui.js 读取内容");

// 1. 代码字段统一成课件写法（from tkinter import *，去掉 tk. 前缀，END）
const convertCode = (code) => {
  if (typeof code !== "string") return code;
  let out = code.replace(/import tkinter as tk\s*\n?/g, "from tkinter import *\n");
  out = out.replace(/\btk\./g, "");
  return out;
};

topics.forEach((topic) => {
  (topic.blocks || []).forEach((block) => {
    if (block.code && !block.plain) block.code = convertCode(block.code);
  });
  (topic.exercises || []).forEach((ex) => {
    if (ex.code) ex.code = convertCode(ex.code);
    if (ex.reference) ex.reference = convertCode(ex.reference);
  });
});

// 2. gui[0]：窗口骨架与正文改为课件用法
const gui0 = topics[0];
gui0.blocks[1].p = [
  "这六行是期末 GUI 题的“起手式”。写不出别的可以，这六行不能丢：它们决定了程序能不能跑起来。",
  "课件第 63 页给的就是这段最小骨架：from tkinter import * 导入画图库；root = Tk() 创建根窗体（第 1 个 T 大写，第 2 个 k 小写）；root.title() 设标题；root.geometry(\"320x240\") 设大小（中间是小写字母 x 表示乘）；最后 root.mainloop() 进入主循环。",
];
gui0.blocks[1].code = [
  "from tkinter import *      # 导入画图库",
  "root = Tk()                # 创建一个根窗体，第1个T大写，第2个k小写",
  "root.title(\"我的第一个Python窗体\")",
  "root.geometry(\"320x240\")   # 注意中间是小写字母x表示乘",
  "root.mainloop()",
].join("\n");
gui0.blocks[1].note =
  "课件一律用 from tkinter import *，后面直接写 Tk()、Label(...)、Button(...)；也可以写成 import tkinter as tk 再用 tk.Tk()，两种写法等价，本讲义按课件的写法统一。顺序不能乱：控件必须在 mainloop 之前创建，写在 mainloop 之后的代码要等窗口关闭才执行。";
gui0.blocks[2].p[0] =
  "root = Tk() 创建的是根窗体（也叫主窗口），它是整个程序的根容器，所有控件都直接或间接放在它里面。它是 tkinter 底层控件的实例。";
gui0.blocks[2].code = [
  "from tkinter import *",
  "",
  "root = Tk()",
  "root.title(\"体温筛查\")",
  "root.geometry(\"360x240\")",
  "root.configure(bg=\"#eef7fb\")",
  "root.resizable(False, False)",
  "",
  "root.mainloop()",
].join("\n");
gui0.blocks[3].p[0] =
  "每个控件创建时都要指定“父容器”：Label(root, ...) 表示这个标签放在 root 里。如果用 Frame 分块，父子关系就变成 Frame 在前、控件挂在 Frame 上。";
gui0.blocks[3].table.rows = [
  ["导入", "from tkinter import *", "引入 GUI 库"],
  ["根窗体", "root = Tk()", "创建主窗口"],
  ["标题 / 尺寸", "root.title(); root.geometry()", "外观设置"],
  ["控件", "Label(root, ...)", "界面元素"],
  ["布局", "pack() / grid()", "决定摆放位置"],
  ["主循环", "root.mainloop()", "让窗口保持响应"],
];
gui0.blocks[4].code = [
  "from tkinter import *",
  "",
  "root = Tk()",
  "root.title(\"控件树\")",
  "",
  "top = Frame(root)          # 上区",
  "top.pack()",
  "Label(top, text=\"上区标题\").pack()",
  "",
  "bottom = Frame(root)       # 下区",
  "bottom.pack()",
  "Label(bottom, text=\"下区标题\").pack()",
  "",
  "root.mainloop()",
].join("\n");
gui0.blocks[5].code = [
  "root = Tk()",
  "root.title(\"游乐园售票系统\")",
  "root.geometry(\"420x320\")",
  "root.resizable(False, False)",
].join("\n");

// 3. gui[1]：控件说明对齐课件第 65 页
const gui1 = topics[1];
gui1.blocks[1].p[0] =
  "Label 是最简单的控件，用来显示不可编辑的文字。课件第 65 页给的做法是：用控件实例的 configure() 方法改变属性 text 的值——lb.configure(text=s)。这是“结果标签”的标准做法。";
gui1.blocks[2].p[0] =
  "Entry 是单行输入框：课件示例用 ent1.get() 取值、ent1.delete(0, END) 清空；Text 是多行文本框：课件示例用 txt.insert(END, s) 每次从文本框尾部（END）追加文本，取全部内容写 txt.get(\"1.0\", END)。";
gui1.blocks[3].p[0] =
  "Button 的属性里最重要的是 command，参数表达式为 command=函数名，注意函数名后面不能加括号。加了括号会在创建时就执行，而不是点击时执行。";

// 4. gui[2]：布局章按课件单选（第 68 页）、复选（第 70 页）示例重写
const gui2 = topics[2];
gui2.lead =
  "界面好不好看，多半取决于布局。课件里直接用单选窗口和复选窗口两个完整例子演示了 pack：控件从上往下依次排队；grid 则是课件说的“网格排列，类似于 excel”。两种方法不能混用在同一个容器里——这是 GUI 题最常见的“界面出不来”原因。";
gui2.goals = [
  "能照着课件的单选、复选示例写出 pack 布局",
  "掌握 pack 的 side、fill、padx、pady",
  "掌握 grid 的 row、column、sticky",
  "知道为什么不能混用布局，会先用 Frame 分区",
];
gui2.blocks = [
  {
    h: "一、pack：课件的单选窗口示例",
    p: [
      "pack() 是最简单的布局方法：谁先调用 pack()，谁就排在最上面，后面的控件依次往下排。课件第 68 页的“单选 GUI”就是标准示范——一个标签 lb、三个单选按钮 rd1~rd3，每个控件创建后紧跟一句 .pack()，窗口里就从上到下排成一列。",
      "注意课件的书写顺序：先 from tkinter import *，再 root = Tk() 建根窗体、设标题和 200x200 尺寸；然后创建 lb、var、rd1~rd3，每个控件创建后立刻调用 pack()；最后 root.mainloop()。Mysel 里用 lb.configure(text = s) 把选中的结果显示到标签上。",
    ],
    code: [
      "from tkinter import *",
      "",
      "def Mysel():",
      "    choice = var.get()",
      "    choice_dict = {0: '甲', 1: '乙', 2: '丙'}",
      "    s = \"您选了{}项\".format(choice_dict[choice])",
      "    lb.configure(text = s)",
      "",
      "root = Tk()",
      "root.title(\"单选GUI\")",
      "root.geometry(\"200x200\")",
      "",
      "lb = Label(root)",
      "lb.pack()",
      "",
      "var = IntVar()",
      "",
      "rd1 = Radiobutton(root, text=\"甲\", variable=var, value=0, command = Mysel)",
      "rd1.pack()",
      "",
      "rd2 = Radiobutton(root, text=\"乙\", variable=var, value=1, command = Mysel)",
      "rd2.pack()",
      "",
      "rd3 = Radiobutton(root, text=\"丙\", variable=var, value=2, command = Mysel)",
      "rd3.pack()",
      "",
      "root.mainloop()",
    ].join("\n"),
    note:
      "课件这一页的关键写法：每个控件单独一行创建，下一行紧跟“控件实例名.pack()”；command 只写函数名 Mysel，不加括号；用 lb.configure(text = s) 更新标签文字。",
  },
  {
    h: "二、pack：课件的复选窗口示例",
    p: [
      "同一个 pack 套路，换成复选按钮 Checkbutton 同样适用。课件第 70 页的“复选 GUI”里，标题标签 lb、四个复选按钮 ch1~ch4、确认按钮 btn、结果标签 lb2 依次 .pack()，全部自上而下排好。",
      "四个复选按钮各用各的变量 CheckVar1~CheckVar4（IntVar()），onvalue = 1、offvalue = 0；点击 OK 调用 run1，逐个判断 CheckVar.get() 是否为 1，把勾选项拼成字符串后用 lb2.configure(text = s) 显示。",
    ],
    code: [
      "from tkinter import *",
      "",
      "def run1():",
      "    if CheckVar1.get() == 0 and CheckVar2.get() == 0 and CheckVar3.get() == 0 and CheckVar4.get() == 0:",
      "        s = \"您没有选择任何爱好项目\"",
      "    else:",
      "        s1 = s2 = s3 = s4 = \"\"",
      "        if CheckVar1.get() == 1:",
      "            s1 = '足球'",
      "        if CheckVar2.get() == 1:",
      "            s2 = '篮球'",
      "        if CheckVar3.get() == 1:",
      "            s3 = '游泳'",
      "        if CheckVar4.get() == 1:",
      "            s4 = '田径'",
      "        s = '您选择了{}{}{}{}'.format(s1, s2, s3, s4)",
      "    lb2.configure(text = s)",
      "",
      "root = Tk()",
      "root.title(\"复选GUI\")",
      "",
      "lb = Label(root, text = \"请选择您的爱好项目：\")",
      "lb.pack()",
      "",
      "CheckVar1 = IntVar()",
      "CheckVar2 = IntVar()",
      "CheckVar3 = IntVar()",
      "CheckVar4 = IntVar()",
      "",
      "ch1 = Checkbutton(root, text = \"足球\", variable = CheckVar1, onvalue = 1, offvalue = 0)",
      "ch1.pack()",
      "",
      "ch2 = Checkbutton(root, text = \"篮球\", variable = CheckVar2, onvalue = 1, offvalue = 0)",
      "ch2.pack()",
      "",
      "ch3 = Checkbutton(root, text = \"游泳\", variable = CheckVar3, onvalue = 1, offvalue = 0)",
      "ch3.pack()",
      "",
      "ch4 = Checkbutton(root, text = \"田径\", variable = CheckVar4, onvalue = 1, offvalue = 0)",
      "ch4.pack()",
      "",
      "btn = Button(root, text = \"OK\", command = run1)",
      "btn.pack()",
      "",
      "lb2 = Label(root, text = \"\")",
      "lb2.pack()",
      "",
      "root.mainloop()",
    ].join("\n"),
    note:
      "“您没有选择任何爱好项目”和“您选择了____”两个分支最后都要落到 lb2.configure(text = s)，所以代码把显示语句放在 if/else 之后统一执行。",
  },
  {
    h: "三、grid：课件的网格排列，类似 Excel",
    p: [
      "课件对 grid 的原话是“网格排列，类似于 excel”：窗口像表格一样被分成一行一行的格子，用 row（第几行）和 column（第几列）指定控件放哪一格，行号、列号都从 0 开始。",
      "课件没有给 grid 的完整程序，下面按课件的控件命名习惯（lb、ent1、btn）和同样的 from tkinter import * 写法补一个两行表单：第 0 行放“姓名”标签和输入框，第 1 行放“年龄”标签和输入框，第 2 行放按钮并用 columnspan=2 横跨两列。",
    ],
    code: [
      "from tkinter import *",
      "",
      "root = Tk()",
      "root.title(\"grid 表单\")",
      "root.geometry(\"260x160\")",
      "",
      "lb1 = Label(root, text=\"姓名：\")",
      "lb1.grid(row=0, column=0, sticky=\"e\", padx=6, pady=4)",
      "",
      "ent1 = Entry(root)",
      "ent1.grid(row=0, column=1, padx=6, pady=4)",
      "",
      "lb2 = Label(root, text=\"年龄：\")",
      "lb2.grid(row=1, column=0, sticky=\"e\", padx=6, pady=4)",
      "",
      "ent2 = Entry(root)",
      "ent2.grid(row=1, column=1, padx=6, pady=4)",
      "",
      "btn = Button(root, text=\"提交\")",
      "btn.grid(row=2, column=0, columnspan=2, pady=8)",
      "",
      "root.mainloop()",
    ].join("\n"),
    note:
      "sticky=\"e\" 让标签靠格子右侧（东面）对齐，后面的输入框自然就排成一列；columnspan=2 让按钮跨两列，这是表单底部按钮的常用写法。",
  },
  {
    h: "四、不要混用：这是硬规则",
    p: [
      "同一个父容器里，要么全用 pack，要么全用 grid。混用会让 tkinter 反复计算布局，界面可能卡死或完全不显示。",
      "如果确实想“上面一排按钮用 pack、下面表单用 grid”，就把它们放进不同的 Frame：root 里 pack 两个 Frame，每个 Frame 内部各用一种布局。这是标准解法。",
    ],
    code: [
      "from tkinter import *",
      "",
      "root = Tk()",
      "",
      "top = Frame(root)",
      "top.pack(fill=\"x\")",
      "",
      "Button(top, text=\"A\").pack(side=\"left\")",
      "Button(top, text=\"B\").pack(side=\"left\")",
      "",
      "form = Frame(root)",
      "form.pack(pady=10)",
      "",
      "Label(form, text=\"姓名：\").grid(row=0, column=0)",
      "ent1 = Entry(form)",
      "ent1.grid(row=0, column=1)",
      "",
      "root.mainloop()",
    ].join("\n"),
  },
  {
    h: "五、grid 的四个参数：定位、跨格、对齐、间距",
    p: [
      "grid 把窗口当表格，用 row 和 column 定位，从 0 开始。columnspan 让控件横跨几列，sticky 控制控件在格子里的贴边方向，padx/pady 加间距。",
      "sticky 的取值像指南针：n 上、s 下、w 左、e 右，可以组合成 \"we\"（左右拉伸）、\"nsew\"（四边撑满）。",
    ],
    code: [
      "from tkinter import *",
      "",
      "root = Tk()",
      "",
      "lb1 = Label(root, text=\"姓名\")",
      "lb1.grid(row=0, column=0, sticky=\"e\", padx=6, pady=6)",
      "ent1 = Entry(root)",
      "ent1.grid(row=0, column=1, sticky=\"we\")",
      "",
      "lb2 = Label(root, text=\"备注\")",
      "lb2.grid(row=1, column=0, sticky=\"e\", padx=6)",
      "ent2 = Entry(root)",
      "ent2.grid(row=1, column=1, columnspan=2, sticky=\"we\")",
      "",
      "btn = Button(root, text=\"提交\")",
      "btn.grid(row=2, column=0, columnspan=2, pady=10)",
      "",
      "root.mainloop()",
    ].join("\n"),
  },
  {
    h: "六、pack 与 grid 怎么选",
    p: [
      "一句话：从上往下一列排，用 pack（课件的单选、复选窗口都是这样）；要左右对齐成表格，用 grid。简单题里 pack 足够，需要“标签 + 输入框 + 按钮”对齐时 grid 更整齐。",
      "同一个父容器里只能选一种，混用会卡死。但不同容器可以各用各的：外层 pack 分块，块内用 grid 排表。",
    ],
    table: {
      head: ["场景", "推荐", "理由"],
      rows: [
        ["标题 + 若干控件竖排", "pack", "一行一个，代码最短，和课件单选/复选示例一致"],
        ["标签与输入框左右对齐", "grid", "列宽自动对齐，像 Excel 表格"],
        ["按钮横排一行", "pack(side=LEFT)", "顺序摆开"],
        ["表单式界面", "grid", "行列关系清晰"],
      ],
    },
  },
];

// 5. gui[4]：补上课件单选/复选写法说明
const gui4 = topics[4];
gui4.blocks[0].p[0] =
  "单选按钮的关键是“同组共享一个变量”。课件第 68 页的单选示例里，rd1、rd2、rd3 三个 Radiobutton 绑定同一个 var = IntVar()，各自的 value 是 0、1、2，command 都写 Mysel；Mysel 里用 var.get() 取到被选中项的 value，再查表显示。";
gui4.blocks[1].p[0] =
  "复选按钮每个都要独立变量（通常是 IntVar），onvalue 表示勾选时变量的值，offvalue 表示未勾选时的值。课件第 69 页的标准写法是 ch1 = Checkbutton(root, text = \"足球\", variable = CheckVar1, onvalue = 1, offvalue = 0)，第 70 页再把 ch1~ch4 逐个 pack() 排成一列。";

// 输出
const header = `/* 第 7 章：GUI 窗口程序：内容数据（由 tools/update-gui-ppt.js 生成，示例对齐课件第 6 节） */\n(function () {\n  const C = window.PY_COURSE;\n\n  C.register("gui", ${JSON.stringify(topics, null, 2)});\n})();\n`;
fs.writeFileSync(file, header, "utf8");
console.log("已更新 content/gui.js");