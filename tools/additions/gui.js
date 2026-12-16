/* 第 7 章补充讲解：GUI 窗口程序 */
module.exports = {
  file: "gui.js",
  title: "第 7 章：GUI 窗口程序",
  topics: [
    {
      index: 0,
      blocks: [
        {
          h: "五、控件树：谁装在谁里面",
          p: [
            "tkinter 的界面是一棵树：Tk() 是根，Frame 是中间的分组容器，Label、Button 这些是叶子。创建控件时第一个参数写父容器，写错就会出现“控件跑到另一个窗口里”的怪现象。",
            "平时可以不建 Frame，所有控件直接挂在 root 上，简单题够用。界面复杂时加一层 Frame 分块，布局会好控制得多。",
          ],
          code: `import tkinter as tk

root = tk.Tk()
root.title("控件树")

top = tk.Frame(root)          # 上区
top.pack()
tk.Label(top, text="上区标题").pack()

bottom = tk.Frame(root)       # 下区
bottom.pack()
tk.Label(bottom, text="下区标题").pack()

root.mainloop()`,
        },
        {
          h: "六、窗口的三个常用设置",
          p: [
            "title 设标题，geometry 设大小与位置（格式是“宽x高+左边距+上边距”），resizable 控制能不能拖动改变大小。这三行是 GUI 题的“门面分”。",
            "geometry(\"400x300\") 只定大小；geometry(\"400x300+200+100\") 还能定位置。注意中间是小写字母 x，不是乘号。",
          ],
          code: `root = tk.Tk()
root.title("游乐园售票系统")
root.geometry("420x320")
root.resizable(False, False)`,
          note:
            "geometry 里的 x 是小写字母 x。写成 * 或大写 X 会报 TclError，这是手滑失分的典型。",
        },
      ],
      exercises: [
        {
          kind: "choice",
          prompt: "下列代码中，能让窗口大小为 400×300 的是：",
          options: [
            "root.geometry(\"400*300\")",
            "root.geometry(\"400x300\")",
            "root.size(400, 300)",
            "root.config(width=400, height=300)",
          ],
          answer: 1,
          explain:
            "geometry 的参数是字符串，格式为“宽x高”，中间是小写字母 x。config 改的是控件自身属性，不能改整个窗口大小。",
        },
      ],
    },
    {
      index: 1,
      blocks: [
        {
          h: "五、通用属性速查：所有控件都认这几条",
          p: [
            "不同控件有各自专属的参数，但下面这几个是通用的。写界面时先把这些填上，界面的可读性立刻不一样。",
          ],
          table: {
            head: ["属性", "作用", "常用取值"],
            rows: [
              ["text", "显示的文字", "任意字符串"],
              ["width / height", "宽高（Label 按字符数算）", "整数"],
              ["fg / bg", "前景色 / 背景色", "\"red\"、\"#1f6feb\""],
              ["font", "字体", "(\"微软雅黑\", 12)"],
              ["state", "状态", "\"normal\" / \"disabled\""],
              ["padx / pady", "内边距", "整数（像素）"],
            ],
          },
          note:
            "改属性有两个入口：创建时当参数传，或用控件.config(...) / 控件.configure(...) 事后改。界面上要刷新文字，只能走 configure。",
        },
        {
          h: "六、Entry 与 Text：取值的写法不一样",
          p: [
            "Entry 是单行输入框，用 get() 取、delete(0, tk.END) 清空；Text 是多行文本，取内容要写 get(\"1.0\", tk.END)，参数是“起始位置、结束位置”。",
            "这是 GUI 题最容易混的一处：对 Text 写 get() 会报错（缺少参数），对 Entry 写 get(\"1.0\", \"end\") 也会报错。",
          ],
          code: `import tkinter as tk

root = tk.Tk()

ent = tk.Entry(root)
ent.pack()
ent.insert(0, "默认文字")        # 预填内容

txt = tk.Text(root, height=4)
txt.pack()
txt.insert("1.0", "第一行\\n第二行")

def show():
    print("Entry：", ent.get())
    print("Text：", txt.get("1.0", tk.END).strip())

tk.Button(root, text="读取", command=show).pack()
root.mainloop()`,
        },
      ],
      exercises: [
        {
          kind: "choice",
          prompt: "要读取 Text 控件 txt 中的全部内容，正确写法是：",
          options: ["txt.get()", "txt.get(\"1.0\", tk.END)", "txt.read()", "txt.value"],
          answer: 1,
          explain:
            "Text 的 get 必须给起止位置，\"1.0\" 表示第 1 行第 0 列，tk.END 表示末尾。Entry 才是不带参数的 get()。",
        },
      ],
    },
    {
      index: 2,
      blocks: [
        {
          h: "五、grid 的四个参数：定位、跨格、对齐、间距",
          p: [
            "grid 把窗口当表格，用 row 和 column 定位，从 0 开始。columnspan 让控件横跨几列，sticky 控制控件在格子里的贴边方向，padx/pady 加间距。",
            "sticky 的取值像指南针：n 上、s 下、w 左、e 右，可以组合成 \"we\"（左右拉伸）、\"nsew\"（四边撑满）。",
          ],
          code: `import tkinter as tk

root = tk.Tk()

tk.Label(root, text="姓名").grid(row=0, column=0, sticky="e", padx=6, pady=6)
tk.Entry(root).grid(row=0, column=1, sticky="we")

tk.Label(root, text="备注").grid(row=1, column=0, sticky="e", padx=6)
tk.Entry(root).grid(row=1, column=1, columnspan=2, sticky="we")

tk.Button(root, text="提交").grid(row=2, column=0, columnspan=2, pady=10)

root.mainloop()`,
        },
        {
          h: "六、pack 与 grid 怎么选",
          p: [
            "一句话：从上往下一列排，用 pack；要左右对齐成表格，用 grid。简单题里 pack 足够，需要“标签 + 输入框 + 按钮”对齐时 grid 更整齐。",
            "同一个父容器里只能选一种，混用会卡死。但不同容器可以各用各的：外层 pack 分块，块内用 grid 排表。",
          ],
          table: {
            head: ["场景", "推荐", "理由"],
            rows: [
              ["标题 + 若干控件竖排", "pack", "一行一个，代码最短"],
              ["标签与输入框左右对齐", "grid", "列宽自动对齐"],
              ["按钮横排一行", "pack(side=LEFT)", "顺序摆开"],
              ["表单式界面", "grid", "行列关系清晰"],
            ],
          },
        },
      ],
      exercises: [
        {
          kind: "choice",
          prompt: "关于 pack 与 grid，下列说法正确的是：",
          options: [
            "同一个父容器里可以同时使用 pack 和 grid",
            "grid 的 row、column 从 1 开始编号",
            "同一个父容器里只能选一种布局方式",
            "grid 必须配合 Frame 才能用",
          ],
          answer: 2,
          explain:
            "混用会让窗口卡住不显示，这是 tkinter 的硬规则。grid 的行列从 0 开始，不需要 Frame 也能直接用。",
        },
      ],
    },
    {
      index: 3,
      blocks: [
        {
          h: "五、取值的三条通道：get、insert、configure",
          p: [
            "GUI 程序里数据只有三条路：从控件取出来（get）、把值放进控件（insert 或 set）、改控件的外观文字（configure）。任何一道题都是这三件事的组合。",
            "记住分工：Entry/Text 用 get 与 insert/delete，Label 用 configure(text=...)，变量类控件（Radiobutton、Checkbutton）用 get() 取当前值。",
          ],
          table: {
            head: ["控件", "取值", "赋值 / 刷新"],
            rows: [
              ["Entry", "ent.get()", "ent.insert(0, s) / ent.delete(0, tk.END)"],
              ["Text", "txt.get(\"1.0\", tk.END)", "txt.insert(\"1.0\", s) / txt.delete(\"1.0\", tk.END)"],
              ["Label", "一般不取", "lb.configure(text=s)"],
              ["Radiobutton / Checkbutton", "var.get()", "var.set(值)"],
            ],
          },
        },
        {
          h: "六、输入不是数字怎么办",
          p: [
            "用户可能在数量框里输入“abc”或留空。直接 int() 会抛 ValueError，程序崩在回调里，界面上什么都不显示——这是 GUI 题最常见的丢分点。",
            "标准写法是 try/except 加一句提示，或者提前判断空字符串。有兜底的代码，评分点通常单独给分。",
          ],
          code: `def calc():
    text = num_ent.get().strip()
    if not text:
        result.configure(text="请输入数量")
        return
    try:
        n = int(text)
    except ValueError:
        result.configure(text="数量必须是整数")
        return

    result.configure(text="总价：{} 元".format(n * 50))`,
          note:
            "回调函数里出错，异常会打印到控制台，界面上往往毫无反应。所以每道 GUI 题都值得写一个 except。",
        },
      ],
      exercises: [
        {
          kind: "choice",
          prompt: "用户在某输入框里输入了 abc，程序执行 int(entry.get()) 时会：",
          options: ["得到 0", "抛出 ValueError", "抛出 TypeError", "自动忽略这次点击"],
          answer: 1,
          explain:
            "get() 返回字符串 \"abc\"，int(\"abc\") 抛 ValueError。要避免崩溃，必须用 try/except 包住并提示用户。",
        },
      ],
    },
    {
      index: 4,
      blocks: [
        {
          h: "五、IntVar 与 StringVar：什么时候需要变量类",
          p: [
            "Radiobutton 与 Checkbutton 必须绑定一个变量（IntVar、StringVar、BooleanVar），因为“选中了哪个”这件事存在变量里，不在控件里。",
            "变量要先创建再传进去。取值统一用 var.get()，设值用 var.set(...)。默认选中就是把变量的初值设成某个按钮的 value。",
          ],
          code: `import tkinter as tk

root = tk.Tk()
choice = tk.IntVar(value=1)      # 默认选中 value 为 1 的那一项

tk.Radiobutton(root, text="A", variable=choice, value=1).pack()
tk.Radiobutton(root, text="B", variable=choice, value=2).pack()

print(choice.get())              # 1

root.mainloop()`,
          note:
            "同一组单选按钮必须绑定同一个变量，否则会出现“两个都能选”的错误效果。这是评分点之一。",
        },
        {
          h: "六、把售票题拆成五步",
          p: [
            "综合题看着复杂，其实固定五步：建窗口 → 建变量 → 摆控件 → 写回调（取值、算、显示）→ mainloop。按这五步写，20 分能拿到 15 分以上。",
            "费用公式一定要先写在纸上：总费用 =（单价 + 附加项之和）× 数量。单价来自单选按钮的 value，附加项来自复选按钮的 onvalue。",
          ],
          list: [
            "① 单价：Radiobutton 的 value 直接写金额（100 / 50 / 30），取值后不用再 if 判断。",
            "② 附加：Checkbutton 的 onvalue 写金额（40 / 5），offvalue 写 0，勾不勾都能直接相加。",
            "③ 数量：Entry.get() 后 int() 转换，失败要提示。",
            "④ 合计：unit = 单价 + 附加1 + 附加2，total = unit × 数量。",
            "⑤ 显示：Label.configure(text=...) 输出类型、数量、总费用三行。",
          ],
        },
      ],
      exercises: [
        {
          kind: "choice",
          prompt: "一组 Radiobutton 要实现“只能选一个”，必须满足：",
          options: [
            "它们的 text 相同",
            "它们绑定同一个 variable，且 value 各不相同",
            "它们都用 pack 布局",
            "它们都放在同一个 Frame 里",
          ],
          answer: 1,
          explain:
            "单选的分组靠 variable：同一个变量的多个按钮互斥，value 决定选中时变量的值。放在同一个 Frame 里只是视觉分组，不影响互斥。",
        },
      ],
    },
  ],
};