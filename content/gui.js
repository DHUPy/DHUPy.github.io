/* 第 7 章：GUI 窗口程序：内容数据（由 tools/update-gui-ppt.js 生成，示例对齐课件第 6 节） */
(function () {
  const C = window.PY_COURSE;

  C.register("gui", [
  {
    "title": "事件驱动与窗口骨架",
    "lead": "GUI 程序和我们之前写的程序完全不同：它不按顺序从头跑到尾，而是“摆好界面，然后等用户点”。mainloop 就是那个“一直等”的循环。期末 GUI 题的第一分，就看骨架写没写全。",
    "goals": [
      "说清事件驱动与顺序执行的区别",
      "背下六行窗口骨架：导入、根窗体、标题、尺寸、控件、mainloop",
      "理解控件、容器、主循环三者的关系",
      "知道 pack 与 grid 的区别"
    ],
    "blocks": [
      {
        "h": "一、事件驱动：程序在等你的动作",
        "p": [
          "命令行程序是“我写什么它做什么”，从头到尾一条线。GUI 程序反过来：先把窗口和按钮摆好，然后进入 mainloop 无限循环，等用户点击、输入、关闭。用户每做一个动作，就触发一次事件，调用对应的函数。",
          "所以 GUI 程序的结构永远是三段：① 搭建界面（创建控件、布局）；② 绑定事件（按钮点击调用哪个函数）；③ 启动主循环（root.mainloop()）。少了第三步，窗口一闪就消失。"
        ]
      },
      {
        "h": "二、六行骨架，必须背下来",
        "p": [
          "这六行是期末 GUI 题的“起手式”。写不出别的可以，这六行不能丢：它们决定了程序能不能跑起来。",
          "课件第 63 页给的就是这段最小骨架：from tkinter import * 导入画图库；root = Tk() 创建根窗体（第 1 个 T 大写，第 2 个 k 小写）；root.title() 设标题；root.geometry(\"320x240\") 设大小（中间是小写字母 x 表示乘）；最后 root.mainloop() 进入主循环。"
        ],
        "code": "from tkinter import *      # 导入画图库\nroot = Tk()                # 创建一个根窗体，第1个T大写，第2个k小写\nroot.title(\"我的第一个Python窗体\")\nroot.geometry(\"320x240\")   # 注意中间是小写字母x表示乘\nroot.mainloop()",
        "note": "课件一律用 from tkinter import *，后面直接写 Tk()、Label(...)、Button(...)；也可以改用 import tkinter as tk 的写法，两者等价，本讲义按课件的写法统一。顺序不能乱：控件必须在 mainloop 之前创建，写在 mainloop 之后的代码要等窗口关闭才执行。"
      },
      {
        "h": "三、根窗体：一切的父容器",
        "p": [
          "root = Tk() 创建的是根窗体（也叫主窗口），它是整个程序的根容器，所有控件都直接或间接放在它里面。它是 tkinter 底层控件的实例。",
          "常用设置：title() 设标题，geometry(\"宽x高\") 设初始尺寸，resizable(False, False) 禁止缩放，configure(bg=\"#f0f0f0\") 设背景色。"
        ],
        "code": "from tkinter import *\n\nroot = Tk()\nroot.title(\"体温筛查\")\nroot.geometry(\"360x240\")\nroot.configure(bg=\"#eef7fb\")\nroot.resizable(False, False)\n\nroot.mainloop()",
        "note": "geometry() 还能写 \"400x300+200+100\" 把窗口放到指定位置；中间一定是小写字母 x，写成 * 或大写 X 会报 TclError。这几行是 GUI 题的门面分。"
      },
      {
        "h": "四、控件与容器的关系",
        "p": [
          "每个控件创建时都要指定“父容器”：Label(root, ...) 表示这个标签放在 root 里。如果用 Frame 分块，父子关系就变成 Frame 在前、控件挂在 Frame 上。",
          "布局方法有两种主流写法：pack() 按顺序自上而下（或左右）排列，简单但不精确；grid(row=, column=) 按网格排列，像 Excel 一样定位，适合表单式界面。两者不要混用在同一个容器里。"
        ],
        "table": {
          "head": [
            "要素",
            "代码",
            "作用"
          ],
          "rows": [
            [
              "导入",
              "from tkinter import *",
              "引入 GUI 库"
            ],
            [
              "根窗体",
              "root = Tk()",
              "创建主窗口"
            ],
            [
              "标题 / 尺寸",
              "root.title(); root.geometry()",
              "外观设置"
            ],
            [
              "控件",
              "Label(root, ...)",
              "界面元素"
            ],
            [
              "布局",
              "pack() / grid()",
              "决定摆放位置"
            ],
            [
              "主循环",
              "root.mainloop()",
              "让窗口保持响应"
            ]
          ]
        }
      },
      {
        "h": "五、控件树：谁装在谁里面",
        "p": [
          "tkinter 的界面是一棵树：Tk() 是根，Frame 是中间的分组容器，Label、Button 这些是叶子。创建控件时第一个参数写父容器，写错就会出现“控件跑到另一个窗口里”的怪现象。",
          "平时可以不建 Frame，所有控件直接挂在 root 上，简单题够用。界面复杂时加一层 Frame 分块，布局会好控制得多。"
        ],
        "code": "from tkinter import *\n\nroot = Tk()\nroot.title(\"控件树\")\n\ntop = Frame(root)          # 上区\ntop.pack()\nLabel(top, text=\"上区标题\").pack()\n\nbottom = Frame(root)       # 下区\nbottom.pack()\nLabel(bottom, text=\"下区标题\").pack()\n\nroot.mainloop()"
      }
    ],
    "pitfalls": [
      "忘了写 root.mainloop()，窗口一闪而过。",
      "在 mainloop 之后写控件代码，界面不显示。",
      "同一个容器里混用 pack 和 grid，界面错乱或卡死。",
      "几何尺寸写成 300*200，必须是字符串 \"300x200\"（小写字母 x）。"
    ],
    "memory": "导入、根窗体、标题、尺寸、控件、主循环——六行起手式；控件必须先于 mainloop。",
    "exercises": [
      {
        "kind": "choice",
        "prompt": "创建 tkinter 根窗体的语句是：",
        "options": [
          "root = Window()",
          "root = Tk()",
          "root = Frame()",
          "root = Root()"
        ],
        "answer": 1,
        "explain": "Tk() 创建根窗体；Frame 是容器控件，要放在某个父容器里；Window 与 Root 都不是 tkinter 的类。"
      },
      {
        "kind": "choice",
        "prompt": "如果程序中漏写了 root.mainloop()，运行结果通常是：",
        "options": [
          "窗口正常显示",
          "窗口一闪而过或根本不出现",
          "报语法错误",
          "程序进入死循环"
        ],
        "answer": 1,
        "explain": "mainloop 让程序持续等待事件。没有它，程序执行完最后一行就退出，窗口来不及显示或瞬间消失。"
      },
      {
        "kind": "fill",
        "prompt": "补全代码，设置窗口大小为 400×300：",
        "code": "from tkinter import *\nroot = Tk()\nroot.______(\"400x300\")\nroot.mainloop()",
        "answers": [
          "geometry"
        ],
        "display": "geometry",
        "explain": "geometry(\"宽x高\") 设置初始尺寸，中间是小写字母 x，不能写乘号。"
      },
      {
        "kind": "coding",
        "prompt": "写一个最简单的窗口程序：标题为“测试窗口”，大小 300×120，窗口中显示一行文字“Hello GUI”。",
        "code": "from tkinter import *\n# 创建根窗体、设置标题与大小、添加一个 Label、启动主循环\n",
        "reference": "from tkinter import *\nroot = Tk()\nroot.title(\"测试窗口\")\nroot.geometry(\"300x120\")\n\nlb = Label(root, text=\"Hello GUI\")\nlb.pack()\n\nroot.mainloop()",
        "checklist": [
          "from tkinter import *",
          "root = Tk() 创建根窗体",
          "title 与 geometry 都要设",
          "Label 的父容器写 root",
          "最后一行 root.mainloop()"
        ],
        "explain": "这是所有 GUI 题的最小骨架。考试时先默写这六行，再往里加控件和逻辑，能保证程序一定跑得起来。"
      },
      {
        "kind": "choice",
        "prompt": "下列代码中，能让窗口大小为 400×300 的是：",
        "options": [
          "root.geometry(\"400*300\")",
          "root.geometry(\"400x300\")",
          "root.size(400, 300)",
          "root.config(width=400, height=300)"
        ],
        "answer": 1,
        "explain": "geometry 的参数是字符串，格式为“宽x高”，中间是小写字母 x。config 改的是控件自身属性，不能改整个窗口大小。"
      }
    ]
  },
  {
    "title": "常用控件：Label、Entry、Button、Text",
    "lead": "五个控件覆盖了 90% 的考题：Label 显示、Entry 输入、Button 触发、Text 多行、Listbox 列表。每个控件都有一批属性，其中 Text 与 StringVar 是重点。",
    "goals": [
      "掌握五个常用控件的创建方式",
      "记住 bg、fg、font、width 等通用属性",
      "会用 StringVar 关联输入框与标签",
      "分清 Entry 与 Text 的取值方式"
    ],
    "blocks": [
      {
        "h": "一、通用属性：所有控件都有",
        "p": [
          "创建控件的统一写法是 <控件实例名> = 控件(父容器, 属性1=值1, 属性2=值2, ...)。属性里最常用的是 bg（背景色）、fg（前景色/字体颜色）、font（字体字号）、width / height（宽高）、text（显示的文字）。",
          "颜色可以写英文名（\"red\"、\"white\"）或十六进制（\"#2b7bb9\"）。字体写成元组：font=(\"微软雅黑\", 12)。"
        ],
        "code": "lb = Label(root, text=\"提示\", bg=\"#eaf6ff\", fg=\"#1c6ea4\",\n              font=(\"微软雅黑\", 12), width=20, height=2)"
      },
      {
        "h": "二、Label：显示文字或图片",
        "p": [
          "Label 是最简单的控件，用来显示不可编辑的文字。课件第 65 页给的做法是：用控件实例的 configure() 方法改变属性 text 的值——lb.configure(text=s)。这是“结果标签”的标准做法。",
          "也可以一开始就用 textvariable 绑定一个 StringVar，之后改变量的值，标签自动更新。两种写法都对，configure 更直观。"
        ],
        "code": "lb = Label(root, text=\"请输入姓名\")\nlb.pack()\n\nlb.configure(text=\"已提交\")     # 运行时修改显示内容"
      },
      {
        "h": "三、Entry 与 Text：单行与多行输入",
        "p": [
          "Entry 是单行输入框：课件示例用 ent1.get() 取值、ent1.delete(0, END) 清空；Text 是多行文本框：课件示例用 txt.insert(END, s) 每次从文本框尾部（END）追加文本，取全部内容写 txt.get(\"1.0\", END)。",
          "注意 Text 的索引是“行.列”的字符串格式，1.0 表示第 1 行第 0 列。这是它最容易记错的地方。"
        ],
        "table": {
          "head": [
            "控件",
            "取值",
            "赋值 / 追加",
            "清空"
          ],
          "rows": [
            [
              "Entry",
              "ent.get()",
              "ent.insert(0, s)",
              "ent.delete(0, END)"
            ],
            [
              "Text",
              "txt.get(\"1.0\", END)",
              "txt.insert(END, s)",
              "txt.delete(\"1.0\", END)"
            ],
            [
              "Label",
              "lb[\"text\"]",
              "lb.configure(text=s)",
              "—"
            ],
            [
              "Listbox",
              "lbx.get(active/curselection)",
              "lbx.insert(END, s)",
              "lbx.delete(0, END)"
            ]
          ]
        }
      },
      {
        "h": "四、Button：绑定一个函数",
        "p": [
          "Button 的属性里最重要的是 command，参数表达式为 command=函数名，注意函数名后面不能加括号。加了括号会在创建时就执行，而不是点击时执行。",
          "如果确实需要传参数，用 lambda：command=lambda: show(1)。这是 tkinter 里最常见的进阶写法。"
        ],
        "code": "def on_click():\n    print(\"被点击了\")\n\nbtn = Button(root, text=\"确定\", command=on_click)\nbtn.pack()",
        "note": "把这句记住：command=函数名，不加括号。考试里写成 command=on_click() 是典型失分点。"
      },
      {
        "h": "五、通用属性速查：所有控件都认这几条",
        "p": [
          "不同控件有各自专属的参数，但下面这几个是通用的。写界面时先把这些填上，界面的可读性立刻不一样。"
        ],
        "table": {
          "head": [
            "属性",
            "作用",
            "常用取值"
          ],
          "rows": [
            [
              "text",
              "显示的文字",
              "任意字符串"
            ],
            [
              "width / height",
              "宽高（Label 按字符数算）",
              "整数"
            ],
            [
              "fg / bg",
              "前景色 / 背景色",
              "\"red\"、\"#1f6feb\""
            ],
            [
              "font",
              "字体",
              "(\"微软雅黑\", 12)"
            ],
            [
              "state",
              "状态",
              "\"normal\" / \"disabled\""
            ],
            [
              "padx / pady",
              "内边距",
              "整数（像素）"
            ]
          ]
        },
        "note": "改属性有两个入口：创建时当参数传，或用控件.config(...) / 控件.configure(...) 事后改。界面上要刷新文字，只能走 configure。"
      },
      {
        "h": "六、取值代码对照：别把两个 get 写混",
        "p": [
          "把 Entry 和 Text 放进同一段程序对比：Entry 取单行值只写 get()，清空写 delete(0, END)；Text 取内容必须给起止位置 get(\"1.0\", END)，起始位置 \"1.0\" 表示第 1 行第 0 列。",
          "这是 GUI 题最容易混的一处：对 Text 写 get() 会报错（缺少参数），对 Entry 写 get(\"1.0\", \"end\") 也会报错。"
        ],
        "code": "from tkinter import *\nroot = Tk()\n\nent = Entry(root)\nent.pack()\nent.insert(0, \"默认文字\")        # 预填内容\n\ntxt = Text(root, height=4)\ntxt.pack()\ntxt.insert(\"1.0\", \"第一行\\n第二行\")\n\ndef show():\n    print(\"Entry：\", ent.get())\n    print(\"Text：\", txt.get(\"1.0\", END).strip())\n\nButton(root, text=\"读取\", command=show).pack()\nroot.mainloop()"
      }
    ],
    "pitfalls": [
      "command=on_click() 加了括号，创建时就执行、点击时无反应。",
      "Entry 忘记 get()，把控件当字符串拼接。",
      "Text 用 get() 不带参数，报 TypeError。",
      "用 pack 和 grid 混合布局，界面卡死。"
    ],
    "memory": "Label 显示、Entry 单行、Text 多行、Button 触发；command 后面不加括号，Text 索引写 1.0。",
    "exercises": [
      {
        "kind": "choice",
        "prompt": "要让按钮被点击时调用函数 show，正确的写法是：",
        "options": [
          "Button(root, text=\"确定\", command=show())",
          "Button(root, text=\"确定\", command=show)",
          "Button(root, text=\"确定\", command=\"show\")",
          "Button(root, text=\"确定\", onclick=show)"
        ],
        "answer": 1,
        "explain": "command 接收函数对象本身，不能加括号（否则立即执行），也不能写成字符串。tkinter 没有 onclick 这个属性。"
      },
      {
        "kind": "choice",
        "prompt": "获取 Entry 控件 ent 中输入的内容，正确的方法是：",
        "options": [
          "ent.text",
          "ent.get()",
          "ent.value()",
          "ent.read()"
        ],
        "answer": 1,
        "explain": "Entry 用 get() 取值，返回字符串。Text 要用 get(\"1.0\", END)；Label 用 configure 设置、用 cget 读取。"
      },
      {
        "kind": "fill",
        "prompt": "补全代码，清空输入框 ent1 中的内容：",
        "code": "ent1.______(0, END)",
        "answers": [
          "delete"
        ],
        "display": "delete",
        "explain": "Entry 的 delete(起始, 结束) 删除指定范围，0 到 END 就是全部内容。Text 则写 delete(\"1.0\", END)。"
      },
      {
        "kind": "coding",
        "prompt": "写一个窗口：一个输入框、一个按钮、一个标签。点击按钮后，把输入框里的内容显示到标签上；输入为空时提示“请输入内容”。",
        "code": "from tkinter import *\n# 输入框 + 按钮 + 标签，点击后同步文字\n",
        "reference": "from tkinter import *\nroot = Tk()\nroot.title(\"文字同步\")\nroot.geometry(\"320x160\")\n\nent = Entry(root)\nent.pack(pady=8)\n\nlb = Label(root, text=\"等待输入\", fg=\"blue\")\nlb.pack(pady=8)\n\ndef show_text():\n    s = ent.get()\n    if s == \"\":\n        lb.configure(text=\"请输入内容\")\n    else:\n        lb.configure(text=s)\n\nbtn = Button(root, text=\"显示\", command=show_text)\nbtn.pack(pady=8)\n\nroot.mainloop()",
        "checklist": [
          "三个控件都要指定父容器 root",
          "按钮 command 不加括号",
          "回调函数里先用 ent.get() 取值",
          "用 lb.configure(text=...) 更新标签"
        ],
        "explain": "这是 GUI 题的万能骨架：取输入、判空、显示结果。所有“计算器”“换算器”题目都是在这个骨架上加一段运算。"
      },
      {
        "kind": "choice",
        "prompt": "要读取 Text 控件 txt 中的全部内容，正确写法是：",
        "options": [
          "txt.get()",
          "txt.get(\"1.0\", END)",
          "txt.read()",
          "txt.value"
        ],
        "answer": 1,
        "explain": "Text 的 get 必须给起止位置，\"1.0\" 表示第 1 行第 0 列，END 表示末尾。Entry 才是不带参数的 get()。"
      }
    ]
  },
  {
    "title": "布局：pack 与 grid",
    "lead": "界面好不好看，多半取决于布局。课件里直接用单选窗口和复选窗口两个完整例子演示了 pack：控件从上往下依次排队；grid 则是课件说的“网格排列，类似于 excel”。两种方法不能混用在同一个容器里——这是 GUI 题最常见的“界面出不来”原因。",
    "goals": [
      "能照着课件的单选、复选示例写出 pack 布局",
      "掌握 pack 的 side、fill、padx、pady",
      "掌握 grid 的 row、column、sticky",
      "知道为什么不能混用布局，会先用 Frame 分区"
    ],
    "blocks": [
      {
        "h": "一、pack：课件的单选窗口示例",
        "p": [
          "pack() 是最简单的布局方法：谁先调用 pack()，谁就排在最上面，后面的控件依次往下排。课件第 68 页的“单选 GUI”就是标准示范——一个标签 lb、三个单选按钮 rd1~rd3，每个控件创建后紧跟一句 .pack()，窗口里就从上到下排成一列。",
          "注意课件的书写顺序：先 from tkinter import *，再 root = Tk() 建根窗体、设标题和 200x200 尺寸；然后创建 lb、var、rd1~rd3，每个控件创建后立刻调用 pack()；最后 root.mainloop()。Mysel 里用 lb.configure(text = s) 把选中的结果显示到标签上。"
        ],
        "code": "from tkinter import *\n\ndef Mysel():\n    choice = var.get()\n    choice_dict = {0: '甲', 1: '乙', 2: '丙'}\n    s = \"您选了{}项\".format(choice_dict[choice])\n    lb.configure(text = s)\n\nroot = Tk()\nroot.title(\"单选GUI\")\nroot.geometry(\"200x200\")\n\nlb = Label(root)\nlb.pack()\n\nvar = IntVar()\n\nrd1 = Radiobutton(root, text=\"甲\", variable=var, value=0, command = Mysel)\nrd1.pack()\n\nrd2 = Radiobutton(root, text=\"乙\", variable=var, value=1, command = Mysel)\nrd2.pack()\n\nrd3 = Radiobutton(root, text=\"丙\", variable=var, value=2, command = Mysel)\nrd3.pack()\n\nroot.mainloop()",
        "note": "课件这一页的关键写法：每个控件单独一行创建，下一行紧跟“控件实例名.pack()”；command 只写函数名 Mysel，不加括号；用 lb.configure(text = s) 更新标签文字。"
      },
      {
        "h": "二、pack：课件的复选窗口示例",
        "p": [
          "同一个 pack 套路，换成复选按钮 Checkbutton 同样适用。课件第 70 页的“复选 GUI”里，标题标签 lb、四个复选按钮 ch1~ch4、确认按钮 btn、结果标签 lb2 依次 .pack()，全部自上而下排好。",
          "四个复选按钮各用各的变量 CheckVar1~CheckVar4（IntVar()），onvalue = 1、offvalue = 0；点击 OK 调用 run1，逐个判断 CheckVar.get() 是否为 1，把勾选项拼成字符串后用 lb2.configure(text = s) 显示。"
        ],
        "code": "from tkinter import *\n\ndef run1():\n    if CheckVar1.get() == 0 and CheckVar2.get() == 0 and CheckVar3.get() == 0 and CheckVar4.get() == 0:\n        s = \"您没有选择任何爱好项目\"\n    else:\n        s1 = s2 = s3 = s4 = \"\"\n        if CheckVar1.get() == 1:\n            s1 = '足球'\n        if CheckVar2.get() == 1:\n            s2 = '篮球'\n        if CheckVar3.get() == 1:\n            s3 = '游泳'\n        if CheckVar4.get() == 1:\n            s4 = '田径'\n        s = '您选择了{}{}{}{}'.format(s1, s2, s3, s4)\n    lb2.configure(text = s)\n\nroot = Tk()\nroot.title(\"复选GUI\")\n\nlb = Label(root, text = \"请选择您的爱好项目：\")\nlb.pack()\n\nCheckVar1 = IntVar()\nCheckVar2 = IntVar()\nCheckVar3 = IntVar()\nCheckVar4 = IntVar()\n\nch1 = Checkbutton(root, text = \"足球\", variable = CheckVar1, onvalue = 1, offvalue = 0)\nch1.pack()\n\nch2 = Checkbutton(root, text = \"篮球\", variable = CheckVar2, onvalue = 1, offvalue = 0)\nch2.pack()\n\nch3 = Checkbutton(root, text = \"游泳\", variable = CheckVar3, onvalue = 1, offvalue = 0)\nch3.pack()\n\nch4 = Checkbutton(root, text = \"田径\", variable = CheckVar4, onvalue = 1, offvalue = 0)\nch4.pack()\n\nbtn = Button(root, text = \"OK\", command = run1)\nbtn.pack()\n\nlb2 = Label(root, text = \"\")\nlb2.pack()\n\nroot.mainloop()",
        "note": "“您没有选择任何爱好项目”和“您选择了____”两个分支最后都要落到 lb2.configure(text = s)，所以代码把显示语句放在 if/else 之后统一执行。"
      },
      {
        "h": "三、grid：课件的网格排列，类似 Excel",
        "p": [
          "课件对 grid 的原话是“网格排列，类似于 excel”：窗口像表格一样被分成一行一行的格子，用 row（第几行）和 column（第几列）指定控件放哪一格，行号、列号都从 0 开始。",
          "课件没有给 grid 的完整程序，下面按课件的控件命名习惯（lb、ent1、btn）和同样的 from tkinter import * 写法补一个两行表单：第 0 行放“姓名”标签和输入框，第 1 行放“年龄”标签和输入框，第 2 行放按钮并用 columnspan=2 横跨两列。"
        ],
        "code": "from tkinter import *\n\nroot = Tk()\nroot.title(\"grid 表单\")\nroot.geometry(\"260x160\")\n\nlb1 = Label(root, text=\"姓名：\")\nlb1.grid(row=0, column=0, sticky=\"e\", padx=6, pady=4)\n\nent1 = Entry(root)\nent1.grid(row=0, column=1, padx=6, pady=4)\n\nlb2 = Label(root, text=\"年龄：\")\nlb2.grid(row=1, column=0, sticky=\"e\", padx=6, pady=4)\n\nent2 = Entry(root)\nent2.grid(row=1, column=1, padx=6, pady=4)\n\nbtn = Button(root, text=\"提交\")\nbtn.grid(row=2, column=0, columnspan=2, pady=8)\n\nroot.mainloop()",
        "note": "sticky=\"e\" 让标签靠格子右侧（东面）对齐，后面的输入框自然就排成一列；columnspan=2 让按钮跨两列，这是表单底部按钮的常用写法。"
      },
      {
        "h": "四、不要混用：这是硬规则",
        "p": [
          "同一个父容器里，要么全用 pack，要么全用 grid。混用会让 tkinter 反复计算布局，界面可能卡死或完全不显示。",
          "如果确实想“上面一排按钮用 pack、下面表单用 grid”，就把它们放进不同的 Frame：root 里 pack 两个 Frame，每个 Frame 内部各用一种布局。这是标准解法。"
        ],
        "code": "from tkinter import *\n\nroot = Tk()\n\ntop = Frame(root)\ntop.pack(fill=\"x\")\n\nButton(top, text=\"A\").pack(side=\"left\")\nButton(top, text=\"B\").pack(side=\"left\")\n\nform = Frame(root)\nform.pack(pady=10)\n\nLabel(form, text=\"姓名：\").grid(row=0, column=0)\nent1 = Entry(form)\nent1.grid(row=0, column=1)\n\nroot.mainloop()"
      },
      {
        "h": "五、grid 的四个参数：定位、跨格、对齐、间距",
        "p": [
          "grid 把窗口当表格，用 row 和 column 定位，从 0 开始。columnspan 让控件横跨几列，sticky 控制控件在格子里的贴边方向，padx/pady 加间距。",
          "sticky 的取值像指南针：n 上、s 下、w 左、e 右，可以组合成 \"we\"（左右拉伸）、\"nsew\"（四边撑满）。"
        ],
        "code": "from tkinter import *\n\nroot = Tk()\n\nlb1 = Label(root, text=\"姓名\")\nlb1.grid(row=0, column=0, sticky=\"e\", padx=6, pady=6)\nent1 = Entry(root)\nent1.grid(row=0, column=1, sticky=\"we\")\n\nlb2 = Label(root, text=\"备注\")\nlb2.grid(row=1, column=0, sticky=\"e\", padx=6)\nent2 = Entry(root)\nent2.grid(row=1, column=1, columnspan=2, sticky=\"we\")\n\nbtn = Button(root, text=\"提交\")\nbtn.grid(row=2, column=0, columnspan=2, pady=10)\n\nroot.mainloop()"
      },
      {
        "h": "六、pack 与 grid 怎么选",
        "p": [
          "一句话：从上往下一列排，用 pack（课件的单选、复选窗口都是这样）；要左右对齐成表格，用 grid。简单题里 pack 足够，需要“标签 + 输入框 + 按钮”对齐时 grid 更整齐。",
          "同一个父容器里只能选一种，混用会卡死。但不同容器可以各用各的：外层 pack 分块，块内用 grid 排表。"
        ],
        "table": {
          "head": [
            "场景",
            "推荐",
            "理由"
          ],
          "rows": [
            [
              "标题 + 若干控件竖排",
              "pack",
              "一行一个，代码最短，和课件单选/复选示例一致"
            ],
            [
              "标签与输入框左右对齐",
              "grid",
              "列宽自动对齐，像 Excel 表格"
            ],
            [
              "按钮横排一行",
              "pack(side=LEFT)",
              "顺序摆开"
            ],
            [
              "表单式界面",
              "grid",
              "行列关系清晰"
            ]
          ]
        }
      }
    ],
    "pitfalls": [
      "同一容器混用 pack 与 grid，界面不显示。",
      "grid 的行列号写重复，控件叠在一起。",
      "忘了给控件调用布局方法，控件创建了但看不见。",
      "geometry 尺寸太小，控件被裁掉。"
    ],
    "memory": "pack 排队，grid 定位；同一容器只用一种；要混用就先开 Frame。",
    "exercises": [
      {
        "kind": "choice",
        "prompt": "在同一个父容器中同时使用 pack() 和 grid() 布局，可能导致：",
        "options": [
          "界面更美观",
          "程序报错或界面无法正常显示",
          "自动切换为 place 布局",
          "控件自动隐藏"
        ],
        "answer": 1,
        "explain": "tkinter 要求同一容器内只用一种几何管理器，混用会导致布局冲突，界面卡死或不显示。要混用就先分成不同 Frame。"
      },
      {
        "kind": "choice",
        "prompt": "要让控件在网格单元格中靠右对齐，sticky 应设为：",
        "options": [
          "\"w\"",
          "\"e\"",
          "\"n\"",
          "\"s\""
        ],
        "answer": 1,
        "explain": "sticky 用东南西北的首字母：w 左、e 右、n 上、s 下，组合如 \"we\" 表示左右拉伸。"
      },
      {
        "kind": "fill",
        "prompt": "补全代码，让按钮横向填满父容器：",
        "code": "Button(root, text=\"确定\").pack(______=\"x\")",
        "answers": [
          "fill"
        ],
        "display": "fill",
        "explain": "fill=\"x\" 表示横向填满，fill=\"both\" 表示两个方向都填满。配合 padx 可以留出边距。"
      },
      {
        "kind": "coding",
        "prompt": "用 grid 布局做一个两行表单：第一行“用户名”+ 输入框，第二行“密码”+ 输入框，最后一行一个“登录”按钮（跨两列）。",
        "code": "from tkinter import *\nroot = Tk()\nroot.title(\"登录\")\nroot.geometry(\"300x160\")\n\n# 用 grid 布置两行表单和一个按钮\n",
        "reference": "from tkinter import *\nroot = Tk()\nroot.title(\"登录\")\nroot.geometry(\"300x160\")\n\nLabel(root, text=\"用户名：\").grid(row=0, column=0, sticky=\"e\", padx=6, pady=6)\nEntry(root).grid(row=0, column=1, padx=6, pady=6)\n\nLabel(root, text=\"密码：\").grid(row=1, column=0, sticky=\"e\", padx=6, pady=6)\nEntry(root, show=\"*\").grid(row=1, column=1, padx=6, pady=6)\n\nButton(root, text=\"登录\").grid(row=2, column=0, columnspan=2, pady=10)\n\nroot.mainloop()",
        "checklist": [
          "标签用 sticky=\"e\" 右对齐",
          "输入框放第 1 列",
          "密码框加 show=\"*\" 隐藏内容",
          "按钮用 columnspan=2 跨两列"
        ],
        "explain": "columnspan 让控件横跨多列，是表单底部按钮的标准写法。密码框的 show 属性也是常考点。"
      },
      {
        "kind": "choice",
        "prompt": "关于 pack 与 grid，下列说法正确的是：",
        "options": [
          "同一个父容器里可以同时使用 pack 和 grid",
          "grid 的 row、column 从 1 开始编号",
          "同一个父容器里只能选一种布局方式",
          "grid 必须配合 Frame 才能用"
        ],
        "answer": 2,
        "explain": "混用会让窗口卡住不显示，这是 tkinter 的硬规则。grid 的行列从 0 开始，不需要 Frame 也能直接用。"
      }
    ]
  },
  {
    "title": "事件回调与控件取值",
    "lead": "GUI 的核心是“点击之后发生什么”。回调函数的写法、取值的时机、结果的显示，这三步决定了程序能不能用。这一节把完整的“计算器”流程走一遍。",
    "goals": [
      "会写不带参数与带参数的回调函数",
      "掌握 get / configure / delete 三件套",
      "会处理输入非法的情况",
      "理解 lambda 在 command 中的作用"
    ],
    "blocks": [
      {
        "h": "一、回调函数：点击时被调用的函数",
        "p": [
          "回调函数就是普通函数，只是它由事件触发，而不是你主动调用。写法上要注意：函数定义必须在创建 Button 之前（或至少在点击前已经定义）。",
          "回调函数不需要参数时，直接 command=函数名。需要传参时，用 lambda 包一层：command=lambda: calc(\"+\")。"
        ],
        "code": "def greet():\n    lb.configure(text=\"你好，欢迎使用\")\n\nbtn = Button(root, text=\"打招呼\", command=greet)"
      },
      {
        "h": "二、完整的计算流程：取 → 算 → 显示",
        "p": [
          "所有计算类 GUI 题都是三步：从 Entry 取值（字符串），转成数值并计算，把结果 configure 到 Label。中间必须处理转换失败的情况，否则用户输入字母程序就崩。",
          "try/except 在这里非常合适：把 eval 或 float 转换放进 try，出错就在标签上提示“请输入数字”。"
        ],
        "code": "def calc():\n    try:\n        a = float(ent1.get())\n        b = float(ent2.get())\n        result = a + b\n        lb.configure(text=\"结果是：{:.2f}\".format(result))\n    except ValueError:\n        lb.configure(text=\"请输入数字\")\n\nButton(root, text=\"相加\", command=calc).pack()"
      },
      {
        "h": "三、用 StringVar 做数据绑定",
        "p": [
          "StringVar 是一个“会通知界面”的变量。控件设置 textvariable=var 后，改变量的值，界面自动更新；反之用户在输入框里打字，变量也会跟着变。",
          "取值写 var.get()，赋值写 var.set(值)。它常见于单选按钮和复选按钮，因为那两种控件需要共享一个变量来表示“当前选中项”。"
        ],
        "code": "var = StringVar()\nvar.set(\"默认内容\")\n\nent = Entry(root, textvariable=var)\nent.pack()\n\nlb = Label(root, textvariable=var)\nlb.pack()\n\ndef change():\n    var.set(\"被修改了\")\n\nButton(root, text=\"修改\", command=change).pack()"
      },
      {
        "h": "四、一个能跑的加法器（完整代码）",
        "p": [
          "把上面几块拼起来，就是一道标准的 15 分 GUI 题。注意它的结构：界面搭建 → 回调函数 → 主循环，三段清清楚楚。"
        ],
        "code": "from tkinter import *\nroot = Tk()\nroot.title(\"加法器\")\nroot.geometry(\"320x220\")\n\nLabel(root, text=\"第一个数：\").pack(pady=3)\nent1 = Entry(root)\nent1.pack()\n\nLabel(root, text=\"第二个数：\").pack(pady=3)\nent2 = Entry(root)\nent2.pack()\n\nresult = Label(root, text=\"等待计算\", fg=\"blue\")\nresult.pack(pady=10)\n\ndef add():\n    try:\n        a = float(ent1.get())\n        b = float(ent2.get())\n        result.configure(text=\"结果：{:.2f}\".format(a + b))\n    except ValueError:\n        result.configure(text=\"请输入数字\")\n\nButton(root, text=\"计算\", command=add).pack()\n\nroot.mainloop()"
      },
      {
        "h": "五、取值的三条通道：get、insert、configure",
        "p": [
          "GUI 程序里数据只有三条路：从控件取出来（get）、把值放进控件（insert 或 set）、改控件的外观文字（configure）。任何一道题都是这三件事的组合。",
          "记住分工：Entry/Text 用 get 与 insert/delete，Label 用 configure(text=...)，变量类控件（Radiobutton、Checkbutton）用 get() 取当前值。"
        ],
        "table": {
          "head": [
            "控件",
            "取值",
            "赋值 / 刷新"
          ],
          "rows": [
            [
              "Entry",
              "ent.get()",
              "ent.insert(0, s) / ent.delete(0, END)"
            ],
            [
              "Text",
              "txt.get(\"1.0\", END)",
              "txt.insert(\"1.0\", s) / txt.delete(\"1.0\", END)"
            ],
            [
              "Label",
              "一般不取",
              "lb.configure(text=s)"
            ],
            [
              "Radiobutton / Checkbutton",
              "var.get()",
              "var.set(值)"
            ]
          ]
        }
      },
      {
        "h": "六、输入不是数字怎么办",
        "p": [
          "用户可能在数量框里输入“abc”或留空。直接 int() 会抛 ValueError，程序崩在回调里，界面上什么都不显示——这是 GUI 题最常见的丢分点。",
          "标准写法是 try/except 加一句提示，或者提前判断空字符串。有兜底的代码，评分点通常单独给分。"
        ],
        "code": "def calc():\n    text = num_ent.get().strip()\n    if not text:\n        result.configure(text=\"请输入数量\")\n        return\n    try:\n        n = int(text)\n    except ValueError:\n        result.configure(text=\"数量必须是整数\")\n        return\n\n    result.configure(text=\"总价：{} 元\".format(n * 50))",
        "note": "回调函数里出错，异常会打印到控制台，界面上往往毫无反应。所以每道 GUI 题都值得写一个 except。"
      }
    ],
    "pitfalls": [
      "取值后忘记转数值，字符串相加变成拼接（\"1\"+\"2\"=\"12\"）。",
      "回调函数里直接 print，界面上看不到任何变化。",
      "输入非法时不处理，程序直接抛异常。",
      "在回调函数里重新创建控件，导致界面不断叠加。"
    ],
    "memory": "取（get）→ 算（转数值）→ 显（configure）；出错用 try，别让窗口崩。",
    "exercises": [
      {
        "kind": "choice",
        "prompt": "在按钮回调函数里，要把结果显示到标签 lb 上，正确的写法是：",
        "options": [
          "lb.text = \"结果\"",
          "lb.configure(text=\"结果\")",
          "lb.set(\"结果\")",
          "print(lb, \"结果\")"
        ],
        "answer": 1,
        "explain": "Label 用 configure(text=...) 修改显示内容。lb.set 是 StringVar 的方法；直接给 lb.text 赋值不会刷新界面。"
      },
      {
        "kind": "choice",
        "prompt": "需要给回调函数传参数时，正确的写法是：",
        "options": [
          "command=calc(1)",
          "command=lambda: calc(1)",
          "command=calc 1",
          "command=(calc, 1)"
        ],
        "answer": 1,
        "explain": "command 需要函数对象。calc(1) 会立即执行并把返回值（可能是 None）交给 command；lambda 则创建了一个无参函数，点击时才调用 calc(1)。"
      },
      {
        "kind": "output",
        "prompt": "若输入框 ent 中用户输入了 12，执行下列回调后标签显示什么？",
        "code": "entry_text = \"12\"      # 用户在 Entry 里输入的内容\nlabel_text = \"\"\n\ndef show():\n    global label_text\n    s = entry_text      # 相当于 ent.get()\n    label_text = \"长度：\" + str(len(s))\n\nshow()                  # 相当于用户点击按钮\nprint(label_text)",
        "expected": "长度：2",
        "explain": "ent.get() 返回字符串 \"12\"，len 得到 2。如果写成 text=\"长度：\" + len(s) 会报 TypeError，必须用 str 转换。"
      },
      {
        "kind": "coding",
        "prompt": "做一个 BMI 计算器：输入身高（米）与体重（公斤），点击按钮后输出 BMI 值（保留一位小数）与等级（<18.5 偏瘦，18.5~23.9 正常，≥24 偏胖）。",
        "code": "from tkinter import *\n# 两个输入框 + 一个按钮 + 一个结果标签\n",
        "reference": "from tkinter import *\nroot = Tk()\nroot.title(\"BMI 计算器\")\nroot.geometry(\"320x260\")\n\nLabel(root, text=\"身高（米）：\").pack(pady=3)\nent_h = Entry(root)\nent_h.pack()\n\nLabel(root, text=\"体重（公斤）：\").pack(pady=3)\nent_w = Entry(root)\nent_w.pack()\n\nresult = Label(root, text=\"等待计算\", fg=\"blue\")\nresult.pack(pady=12)\n\ndef calc():\n    try:\n        h = float(ent_h.get())\n        w = float(ent_w.get())\n        bmi = w / (h ** 2)\n        if bmi < 18.5:\n            level = \"偏瘦\"\n        elif bmi < 24:\n            level = \"正常\"\n        else:\n            level = \"偏胖\"\n        result.configure(text=\"BMI：{:.1f}　{}\".format(bmi, level))\n    except ValueError:\n        result.configure(text=\"请输入数字\")\n    except ZeroDivisionError:\n        result.configure(text=\"身高不能为 0\")\n\nButton(root, text=\"计算\", command=calc).pack()\n\nroot.mainloop()",
        "checklist": [
          "两个 Entry 分别取身高体重",
          "float 转换放在 try 中",
          "BMI = 体重 / 身高²",
          "用 if-elif 判等级，保留一位小数"
        ],
        "explain": "这是期末 GUI 题的常见变体：多输入 + 分段判断 + 格式化输出。把“计算器”模板换掉中间的公式，就能应付大多数同类题。"
      },
      {
        "kind": "choice",
        "prompt": "用户在某输入框里输入了 abc，程序执行 int(entry.get()) 时会：",
        "options": [
          "得到 0",
          "抛出 ValueError",
          "抛出 TypeError",
          "自动忽略这次点击"
        ],
        "answer": 1,
        "explain": "get() 返回字符串 \"abc\"，int(\"abc\") 抛 ValueError。要避免崩溃，必须用 try/except 包住并提示用户。"
      }
    ]
  },
  {
    "title": "单选、复选与综合项目",
    "lead": "Radiobutton 与 Checkbutton 是期末 GUI 题的常客：一个“多选一”，一个“可多选”。它们的难点在 variable、value、onvalue 这三个属性，理清之后，售票系统这类题就是送分题。",
    "goals": [
      "掌握 Radiobutton 的 variable 与 value",
      "掌握 Checkbutton 的 onvalue 与 offvalue",
      "会用 IntVar / StringVar 读取选中状态",
      "能独立完成一个带单选复选的计算程序"
    ],
    "blocks": [
      {
        "h": "一、Radiobutton：一组里只能选一个",
        "p": [
          "单选按钮的关键是“同组共享一个变量”。课件第 68 页的单选示例里，rd1、rd2、rd3 三个 Radiobutton 绑定同一个 var = IntVar()，各自的 value 是 0、1、2，command 都写 Mysel；Mysel 里用 var.get() 取到被选中项的 value，再查表显示。",
          "读取时用 var.get()，得到的是被选中那个按钮的 value。所以 value 既是标识，也是数据——如果 value 直接设成票价，读取后就能直接参与计算。"
        ],
        "code": "var = IntVar()\nvar.set(1)\n\nRadiobutton(root, text=\"成人票 100 元\", variable=var, value=100).pack()\nRadiobutton(root, text=\"学生票 50 元\", variable=var, value=50).pack()\n\ndef show():\n    print(\"单价：\", var.get())"
      },
      {
        "h": "二、Checkbutton：可以多选",
        "p": [
          "复选按钮每个都要独立变量（通常是 IntVar），onvalue 表示勾选时变量的值，offvalue 表示未勾选时的值。课件第 69 页的标准写法是 ch1 = Checkbutton(root, text = \"足球\", variable = CheckVar1, onvalue = 1, offvalue = 0)，第 70 页再把 ch1~ch4 逐个 pack() 排成一列。",
          "常见错误是多个 Checkbutton 共用一个变量，结果勾一个全部联动。每个选项必须有自己的一对变量与 onvalue/offvalue。"
        ],
        "code": "vip = IntVar()\nins = IntVar()\n\nCheckbutton(root, text=\"快速通道 +40\", variable=vip,\n              onvalue=40, offvalue=0).pack()\nCheckbutton(root, text=\"购买保险 +5\", variable=ins,\n              onvalue=5, offvalue=0).pack()\n\ndef show():\n    print(\"附加费：\", vip.get() + ins.get())"
      },
      {
        "h": "三、综合项目：游乐园售票系统",
        "p": [
          "这是模拟卷的原题，也是期末 GUI 题的标准形态。需求是：单选门票类型、复选附加服务、输入购票数量、点击计算后在标签显示类型、数量与总费用。",
          "计算公式：总费用 = （门票单价 + 选中的附加服务费）× 数量。实现要点是把单价与服务费都放进 value / onvalue，读取后直接相加相乘，避免一大堆 if。"
        ],
        "code": "from tkinter import *\nroot = Tk()\nroot.title(\"游乐园售票系统\")\nroot.geometry(\"330x420\")\n\nLabel(root, text=\"请选择门票类型：\").pack(pady=6)\n\nprice_var = IntVar()\nprice_var.set(100)\n\nRadiobutton(root, text=\"成人票（100 元）\", variable=price_var, value=100).pack(anchor=\"w\", padx=40)\nRadiobutton(root, text=\"学生票（50 元）\", variable=price_var, value=50).pack(anchor=\"w\", padx=40)\nRadiobutton(root, text=\"儿童票（30 元）\", variable=price_var, value=30).pack(anchor=\"w\", padx=40)\n\nLabel(root, text=\"附加服务：\").pack(pady=6)\n\nvip_var = IntVar()\nins_var = IntVar()\n\nCheckbutton(root, text=\"快速通道（+40 元）\", variable=vip_var, onvalue=40, offvalue=0).pack(anchor=\"w\", padx=40)\nCheckbutton(root, text=\"购买保险（+5 元）\", variable=ins_var, onvalue=5, offvalue=0).pack(anchor=\"w\", padx=40)\n\nLabel(root, text=\"购票数量：\").pack(pady=6)\nnum_ent = Entry(root, width=12)\nnum_ent.pack()\nnum_ent.insert(0, \"1\")\n\nresult = Label(root, text=\"\", fg=\"blue\")\nresult.pack(pady=12)\n\ndef calc():\n    try:\n        n = int(num_ent.get())\n    except ValueError:\n        result.configure(text=\"请输入整数数量\")\n        return\n\n    if n <= 0:\n        result.configure(text=\"数量必须大于 0\")\n        return\n\n    unit = price_var.get() + vip_var.get() + ins_var.get()\n    total = unit * n\n\n    names = {100: \"成人票\", 50: \"学生票\", 30: \"儿童票\"}\n    result.configure(\n        text=\"类型：{}\\n数量：{}张\\n总费用：{}元\".format(names.get(price_var.get(), \"未知\"), n, total)\n    )\n\nButton(root, text=\"计算费用\", command=calc).pack(pady=6)\n\nroot.mainloop()",
        "note": "注意两个细节：① 数量用 int() 转换，转换失败要提示而不是崩溃；② Label 里换行要用 \\n，tkinter 的原生 Label 支持多行文本。"
      },
      {
        "h": "四、GUI 题的评分点自查",
        "p": [
          "期末 GUI 题通常 20 分，改卷按点给分。交卷前按这份清单核对，能稳住大部分分数。"
        ],
        "list": [
          "有 from tkinter import *、有 root = Tk()、有 mainloop（缺一扣分）。",
          "有标题与窗口尺寸。",
          "控件齐全：单选、复选、输入框、按钮、结果标签。",
          "单选按钮共享同一个 variable，value 各不相同。",
          "复选按钮各自独立变量，onvalue / offvalue 正确。",
          "command 绑定的是函数名，不带括号。",
          "回调里有取值、有计算、有 configure 显示结果。",
          "有基本的输入校验（空值、非数字）。"
        ]
      },
      {
        "h": "五、IntVar 与 StringVar：什么时候需要变量类",
        "p": [
          "Radiobutton 与 Checkbutton 必须绑定一个变量（IntVar、StringVar、BooleanVar），因为“选中了哪个”这件事存在变量里，不在控件里。",
          "变量要先创建再传进去。取值统一用 var.get()，设值用 var.set(...)。默认选中就是把变量的初值设成某个按钮的 value。"
        ],
        "code": "from tkinter import *\nroot = Tk()\nchoice = IntVar(value=1)      # 默认选中 value 为 1 的那一项\n\nRadiobutton(root, text=\"A\", variable=choice, value=1).pack()\nRadiobutton(root, text=\"B\", variable=choice, value=2).pack()\n\nprint(choice.get())              # 1\n\nroot.mainloop()",
        "note": "同一组单选按钮必须绑定同一个变量，否则会出现“两个都能选”的错误效果。这是评分点之一。"
      },
      {
        "h": "六、把售票题拆成五步",
        "p": [
          "综合题看着复杂，其实固定五步：建窗口 → 建变量 → 摆控件 → 写回调（取值、算、显示）→ mainloop。按这五步写，20 分能拿到 15 分以上。",
          "费用公式一定要先写在纸上：总费用 =（单价 + 附加项之和）× 数量。单价来自单选按钮的 value，附加项来自复选按钮的 onvalue。"
        ],
        "list": [
          "① 单价：Radiobutton 的 value 直接写金额（100 / 50 / 30），取值后不用再 if 判断。",
          "② 附加：Checkbutton 的 onvalue 写金额（40 / 5），offvalue 写 0，勾不勾都能直接相加。",
          "③ 数量：Entry.get() 后 int() 转换，失败要提示。",
          "④ 合计：unit = 单价 + 附加1 + 附加2，total = unit × 数量。",
          "⑤ 显示：Label.configure(text=...) 输出类型、数量、总费用三行。"
        ]
      }
    ],
    "pitfalls": [
      "多个 Radiobutton 用不同变量，结果能同时选中多个。",
      "Checkbutton 忘记设 onvalue，勾选后变量值不是预期的数字。",
      "把 value 设成文字（如 \"成人票\"）却拿去做乘法，报 TypeError。",
      "数量输入框为空时 int(\"\") 报错，程序崩溃。"
    ],
    "memory": "单选共变量、各给 value；复选各自变量、on/off 定值；取值相加乘数量，结果 configure。",
    "exercises": [
      {
        "kind": "choice",
        "prompt": "要使三个 Radiobutton 成为互斥的一组，必须：",
        "options": [
          "给它们相同的 text",
          "给它们相同的 variable，不同的 value",
          "给它们不同的 variable，相同的 value",
          "把它们放在同一个 Frame 里就行"
        ],
        "answer": 1,
        "explain": "同组共享一个 variable，各自的 value 不同，选中某项时变量就等于该项的 value。variable 不同就会变成三组独立的选择。"
      },
      {
        "kind": "choice",
        "prompt": "关于 Checkbutton 的 onvalue 与 offvalue，正确的说法是：",
        "options": [
          "分别表示选中与未选中时变量的值",
          "分别表示控件的宽和高",
          "表示文字的颜色",
          "必须都设为 1 和 0，不能改"
        ],
        "answer": 0,
        "explain": "onvalue 是勾选时变量的取值，offvalue 是未勾选时的取值，可以自定义，比如设成 40 和 0，读取后直接当费用使用。"
      },
      {
        "kind": "output",
        "prompt": "若三个 Rebiobutton 分别 value=100/50/30，当前选中 50；两个 Checkbutton 的 onvalue 为 40 与 5，且都被勾选；数量输入 2。总费用是多少？",
        "code": "price = 50      # Radiobutton 当前选中项的 value\nvip = 40        # 第一个 Checkbutton 勾选，onvalue=40\nins = 5         # 第二个 Checkbutton 勾选，onvalue=5\n\nunit = price + vip + ins\nprint(unit * 2)",
        "expected": "190",
        "explain": "单价 50 + 40 + 5 = 95，乘 2 得 190。这就是把金额直接放进 value / onvalue 的好处：不用写一堆 if 判断。"
      },
      {
        "kind": "coding",
        "prompt": "做一个自习室打印计费器：单选打印类型（黑白打印 1 元 / 彩色打印 3 元 / 照片打印 8 元），复选附加服务（装订 2 元、塑封 5 元），输入打印份数，点击后显示总价。",
        "code": "from tkinter import *\n# 单选打印类型 + 复选附加服务 + 数量输入 + 计算按钮 + 结果标签\n",
        "reference": "from tkinter import *\nroot = Tk()\nroot.title(\"打印计费器\")\nroot.geometry(\"340x400\")\n\nLabel(root, text=\"选择打印类型：\").pack(pady=5)\n\nmain_var = IntVar()\nmain_var.set(1)\nRadiobutton(root, text=\"黑白打印 1 元\", variable=main_var, value=1).pack(anchor=\"w\", padx=40)\nRadiobutton(root, text=\"彩色打印 3 元\", variable=main_var, value=3).pack(anchor=\"w\", padx=40)\nRadiobutton(root, text=\"照片打印 8 元\", variable=main_var, value=8).pack(anchor=\"w\", padx=40)\n\nLabel(root, text=\"附加服务：\").pack(pady=5)\n\nbind_var = IntVar()\nseal_var = IntVar()\nCheckbutton(root, text=\"装订 +2 元\", variable=bind_var, onvalue=2, offvalue=0).pack(anchor=\"w\", padx=40)\nCheckbutton(root, text=\"塑封 +5 元\", variable=seal_var, onvalue=5, offvalue=0).pack(anchor=\"w\", padx=40)\n\nLabel(root, text=\"份数：\").pack(pady=5)\nnum = Entry(root, width=10)\nnum.pack()\nnum.insert(0, \"1\")\n\nresult = Label(root, text=\"\", fg=\"navy\")\nresult.pack(pady=10)\n\ndef calc():\n    try:\n        n = int(num.get())\n    except ValueError:\n        result.configure(text=\"请输入整数份数\")\n        return\n    if n <= 0:\n        result.configure(text=\"份数必须大于 0\")\n        return\n\n    unit = main_var.get() + bind_var.get() + seal_var.get()\n    result.configure(text=\"单价 {} 元\\n共 {} 份\\n合计 {} 元\".format(unit, n, unit * n))\n\nButton(root, text=\"计算\", command=calc).pack()\n\nroot.mainloop()",
        "checklist": [
          "打印类型三个单选共享 main_var",
          "附加服务两个复选各自独立变量",
          "数量转换失败要 return，避免继续执行",
          "结果用 \\n 分行显示"
        ],
        "explain": "结构与售票类题目一致：单选定基础价、复选定附加价、数量做乘法。把这道题掌握后，同类题只需换数值与文案。"
      },
      {
        "kind": "choice",
        "prompt": "一组 Radiobutton 要实现“只能选一个”，必须满足：",
        "options": [
          "它们的 text 相同",
          "它们绑定同一个 variable，且 value 各不相同",
          "它们都用 pack 布局",
          "它们都放在同一个 Frame 里"
        ],
        "answer": 1,
        "explain": "单选的分组靠 variable：同一个变量的多个按钮互斥，value 决定选中时变量的值。放在同一个 Frame 里只是视觉分组，不影响互斥。"
      }
    ]
  }
]);
})();
