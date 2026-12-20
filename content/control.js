/* control：内容数据 */
(function () {
  const C = window.PY_COURSE;

  C.register("control", [
  {
    "title": "三种基本结构",
    "lead": "再复杂的程序，也只是三种结构的嵌套：顺序、分支、循环。期末是上机考试，重点不在画图，而在看到一段代码能判断：哪几句属于分支、哪几句在循环里、缩进决定了谁属于谁。",
    "goals": [
      "说清顺序、分支、循环三种结构的作用",
      "能在代码中识别出三种基本结构",
      "理解缩进在 Python 中的语法地位",
      "能把自然语言描述转成结构化的步骤"
    ],
    "blocks": [
      {
        "h": "一、顺序结构：默认的执行路线",
        "p": [
          "程序从上到下逐条执行，每条语句执行完再执行下一条，这就是顺序结构。它是默认状态，不需要任何关键字。",
          "注意 Python 的语句边界不靠分号而靠换行。写在同一行的多条语句虽然能用分号隔开，但不推荐，读起来很费劲。"
        ],
        "code": "print(\"第一步：读入数据\")\nr = 2\narea = 3.14159 * r ** 2\nprint(\"第二步：算出面积\", area)\nprint(\"第三步：输出结果\")"
      },
      {
        "h": "二、分支结构：选择性地执行",
        "p": [
          "当某段代码“可能执行、也可能不执行”时，就需要分支。Python 用 if 表达：条件为真执行一段，为假则跳过或执行 else 那一段。",
          "分支的关键在条件表达式，而不在 if 本身。所以第二节先把关系运算和逻辑运算讲清楚，再回来看 if 就顺了。"
        ]
      },
      {
        "h": "三、循环结构：重复性地执行",
        "p": [
          "当同一段代码要执行多次时，用循环。已知次数用 for（遍历一个序列或 range），未知次数、靠条件控制用 while。",
          "循环必须有两个要素：能进入循环的初始状态，以及能让条件最终为假的推进语句。少了后者就是死循环。"
        ]
      },
      {
        "h": "四、缩进就是语法",
        "p": [
          "Python 用缩进表示代码的从属关系，而不是用大括号。同一代码块必须保持相同的缩进量，通常用 4 个空格。缩进错了，要么报 IndentationError，要么逻辑跑到别的地方去。",
          "常见错误：if 后面那行忘了缩进；把本应在循环里的语句写到了循环外；混用 Tab 和空格。这三类错误在考试的程序填空里都是扣分点。"
        ],
        "code": "score = 85\n\nif score >= 60:\n    print(\"及格\")        # 缩进 4 格，属于 if\n    print(\"可以继续下一门\")\nprint(\"统计结束\")        # 不缩进，属于最外层，一定执行"
      },
      {
        "h": "五、拿到一道题，先做 IPO 三问",
        "p": [
          "任何一道编程题都可以先问三个问题：输入是什么（Input）、要算什么（Process）、输出什么格式（Output）。这三问答清楚，代码骨架自然就出来了。",
          "以“输入圆的半径，输出面积，保留两位小数”为例：输入是一个浮点数，处理是 πr²，输出是带两位小数的字符串。三段一一对应三行代码。"
        ],
        "code": "# ① Input：读入半径\nr = float(input(\"半径：\"))\n\n# ② Process：算面积\narea = 3.14159 * r * r\n\n# ③ Output：按格式输出\nprint(\"面积：{:.2f}\".format(area))",
        "note": "考场上先写这三个注释，再填代码。哪怕中间算法写错，结构分也能拿到。"
      }
    ],
    "pitfalls": [
      "把该在循环体内的语句写到了循环外，导致只执行一次。",
      "冒号忘记写：if、for、while、def 的末尾都要有冒号。",
      "同一代码块里混用 Tab 与空格，报 TabError；缩进量不统一会报 IndentationError。",
      "以为分号是必须的，把语句都写成一行，可读性变差。"
    ],
    "memory": "顺序默认走，分支看条件，循环看边界；冒号管开口，缩进管归属。",
    "exercises": [
      {
        "kind": "choice",
        "prompt": "下列关于 Python 缩进的说法，正确的是：",
        "options": [
          "缩进只是为了好看，不影响运行",
          "缩进表示代码块的从属关系，是语法的一部分",
          "缩进必须用 Tab，不能用空格",
          "缩进量必须固定为 2 个空格"
        ],
        "answer": 1,
        "explain": "Python 用缩进划分代码块，属于语法。缩进量没有强制规定，但同一代码块必须一致，业界惯例是 4 个空格。"
      },
      {
        "kind": "output",
        "prompt": "运行下面的程序，输出什么？",
        "code": "x = 5\nif x > 3:\n    print(\"A\")\nprint(\"B\")",
        "expected": "A\nB",
        "explain": "print(\"A\") 缩进在 if 内部，条件成立才执行；print(\"B\") 没有缩进，属于最外层，无论条件如何都执行。"
      },
      {
        "kind": "choice",
        "prompt": "下列 Python 代码中，属于循环结构的是：",
        "options": [
          "for i in range(3):",
          "if x > 0:",
          "x = x + 1",
          "def f():"
        ],
        "answer": 0,
        "explain": "for 与 while 是循环结构；if 是分支结构；x = x + 1 是顺序执行的赋值语句；def 是函数定义。"
      },
      {
        "kind": "choice",
        "prompt": "关于顺序、分支、循环三种基本结构，下列说法正确的是：",
        "options": [
          "任何程序都可以只用顺序结构完成",
          "三种结构可以互相嵌套，组合出任意复杂的程序",
          "分支结构只能出现一次",
          "循环结构里不能再写分支结构"
        ],
        "answer": 1,
        "explain": "顺序、分支、循环是三种基本结构，可以任意嵌套：循环里可以写 if，if 里可以写 for，分支也可以连续出现多次。只靠顺序结构无法实现“根据条件选择”和“重复执行”。"
      }
    ]
  },
  {
    "title": "关系运算与逻辑运算",
    "lead": "条件的本质是一个布尔值。比较运算符产出 True 或 False，逻辑运算符把多个条件拼起来。这里最常见的坑有三个：= 与 ==、浮点数比较、and/or 的短路。",
    "goals": [
      "掌握六种比较运算符与链式比较",
      "理解 and、or、not 的真值规则与短路求值",
      "分清 = 与 ==",
      "知道哪些值在条件里被视为“假”"
    ],
    "blocks": [
      {
        "h": "一、比较运算符：结果是 True 或 False",
        "p": [
          "六个比较运算符：== 等于、!= 不等于、> 大于、>= 大于等于、< 小于、<= 小于等于。它们的结果是布尔值，可以直接放进 if。",
          "注意 == 是比较，= 是赋值。写 if x = 5 是语法错误，这是新手最常见的笔误。",
          "Python 支持链式比较：0 < x < 100 等价于 0 < x and x < 100，而且只计算一次 x。写区间判断时优先用链式写法，简洁又不易错。"
        ],
        "code": "x = 75\nprint(x == 75, x != 75, x >= 60)\nprint(0 < x < 100)          # 链式比较\nprint(\"a\" < \"b\", \"A\" < \"a\") # 字符串按编码比大小"
      },
      {
        "h": "二、and、or、not 的真值规则",
        "p": [
          "and：两个都为真才为真。or：只要有一个为真就为真。not：取反。三者的优先级是 not > and > or，不确定就加括号。",
          "更实用的一点：and 和 or 返回的不一定是 True/False，而是“能决定结果的那个操作数”。比如 3 and 5 返回 5，0 and 5 返回 0，\"\" or \"默认\" 返回 \"默认\"。这个特性常用来设置默认值，也是输出题的陷阱。"
        ],
        "table": {
          "head": [
            "表达式",
            "结果",
            "原因"
          ],
          "rows": [
            [
              "True and False",
              "False",
              "有一个为假"
            ],
            [
              "True or False",
              "True",
              "有一个为真"
            ],
            [
              "not True",
              "False",
              "取反"
            ],
            [
              "3 and 5",
              "5",
              "左侧为真，返回右侧"
            ],
            [
              "0 and 5",
              "0",
              "左侧为假，直接返回左侧"
            ],
            [
              "0 or \"默认\"",
              "'默认'",
              "左侧为假，返回右侧"
            ]
          ]
        }
      },
      {
        "h": "三、短路求值：后面的可能根本不执行",
        "p": [
          "and 遇到左侧为假就停下，or 遇到左侧为真就停下。这叫短路求值，它既是效率优化，也是常考的行为细节。",
          "利用这一点可以写安全的条件：if lst and lst[0] > 0，当 lst 为空时，左侧为假，右侧根本不会执行，从而避免 IndexError。"
        ],
        "code": "def check(n):\n    print(\"执行了 check\")\n    return n > 0\n\nprint(False and check(1))   # 不打印“执行了 check”\nprint(True or check(1))     # 同样不执行"
      },
      {
        "h": "四、什么算“假”",
        "p": [
          "在条件判断里，以下值都被视为假：False、None、0、0.0、空字符串 \"\"、空列表 []、空元组 ()、空字典 {}、空集合 set()。其余都算真。",
          "这条规则让代码可以写得很短：if lst: 等价于 if len(lst) > 0；if name: 等价于 if name != \"\"。写程序填空时看到 if not answer，就要想到“用户什么都没输入”。"
        ],
        "code": "values = [0, \"\", [], {}, None, False, \"0\", [0]]\nfor v in values:\n    print(repr(v), \"→\", bool(v))",
        "note": "注意 \"0\" 和 [0] 都是真，因为它们不是空对象。这一点经常被拿来设陷阱。"
      },
      {
        "h": "五、链式比较：1 < x < 10 为什么合法",
        "p": [
          "Python 允许把比较连起来写：1 < x < 10 等价于 1 < x and x < 10，而且 x 只求值一次。C 语言里这样写是错的，Python 里是推荐写法。",
          "注意它不能和 == 混着乱用：1 < x == 5 也是合法的，含义是 1 < x and x == 5，读起来容易误解，考试不会这样出，但读源码时会遇到。"
        ],
        "code": "x = 5\nprint(1 < x < 10)        # True\nprint(1 < x < 5)         # False\n\nscore = 85\nprint(60 <= score < 70)  # False\nprint(0 <= score <= 100) # True"
      },
      {
        "h": "六、and 与 or 返回的不一定是布尔值",
        "p": [
          "这是 Python 与很多语言不同的地方：a and b 在 a 为假时返回 a，否则返回 b；a or b 在 a 为真时返回 a，否则返回 b。也就是说，它们返回的是“决定结果的那个操作数”。",
          "这个特性常被用来写默认值：name = input() or \"匿名\"。输入为空字符串时（假值），结果取后面的默认值。"
        ],
        "code": "print(0 or \"默认\")        # 默认\nprint(\"\" or \"空串兜底\")   # 空串兜底\nprint(\"a\" and 3)          # 3\nprint(3 and 0)            # 0\nprint(None or [])         # []\n\nname = \"\" or \"匿名\"\nprint(name)",
        "note": "如果只想得到 True/False，用 bool(a and b) 包一层；如果拿它当默认值，就保持原样。"
      }
    ],
    "pitfalls": [
      "把 = 当 == 用，或在 if 条件里赋值。",
      "以为 and 一定返回 True/False，实际返回操作数。",
      "用 == 比较两个浮点数。",
      "把 \"0\"、[0] 当成假值。"
    ],
    "memory": "比较六个符号，=== 才是判断；and 全真才真，or 一真就真；零、空、None 都是假，短路之后不执行。",
    "exercises": [
      {
        "kind": "choice",
        "prompt": "执行下面的代码，输出结果是：",
        "code": "a = True\nb = False\nprint(not (a and b), (not a) or (not b))",
        "options": [
          "True True",
          "True False",
          "False True",
          "False False"
        ],
        "answer": 0,
        "explain": "a and b 为 False，not False 得到 True；not a 为 False，not b 为 True，or 只要有一边为真就返回 True，因此两个输出都是 True。"
      },
      {
        "kind": "choice",
        "prompt": "执行下面的代码，输出分别是：",
        "code": "print(0 or \"默认\")\nprint(3 and 5)",
        "options": [
          "默认 与 5",
          "True 与 True",
          "默认 与 True",
          "0 与 5"
        ],
        "answer": 0,
        "explain": "or 遇到 0（假）就返回右侧的“默认”；and 遇到 3（真）就继续看右侧，返回 5。两者返回的都是操作数本身，不一定是布尔值。"
      },
      {
        "kind": "output",
        "prompt": "运行下面的程序，输出什么？",
        "code": "x = 10\nprint(0 < x < 20)\nprint(bool(\"0\"), bool([]), bool([0]))\nprint(not (x == 10))",
        "expected": "True\nTrue False True\nFalse",
        "explain": "链式比较等价于 0 < x and x < 20；字符串 \"0\" 非空为真，空列表为假，[0] 非空为真；x 确实等于 10，取反后为 False。"
      },
      {
        "kind": "fill",
        "prompt": "补全条件，判断成绩 score 是否在 60 到 100 之间（含两端），用链式比较：",
        "code": "score = 85\nif ______:\n    print(\"有效成绩\")",
        "answers": [
          "60 <= score <= 100",
          "60<=score<=100"
        ],
        "display": "60 <= score <= 100",
        "explain": "链式比较一次写成区间，等价于 60 <= score and score <= 100。若想包含 0 分，则写 0 <= score <= 100。"
      }
    ]
  },
  {
    "title": "分支结构：if / elif / else",
    "lead": "分支有三种形态：单分支、二分支、多分支。判断一个分支题，关键看两点：条件是不是互斥、elif 有没有必要。",
    "goals": [
      "掌握三种分支的语法形式",
      "理解 elif 的“互斥”含义与执行顺序",
      "会写成绩等级这种多段判断",
      "知道三元表达式与条件赋值的写法"
    ],
    "blocks": [
      {
        "h": "一、单分支与二分支",
        "p": [
          "单分支只有 if：条件为真执行，为假跳过。二分支加了 else：两条路必走一条。注意 else 后面不能跟条件，也不能再写冒号。",
          "条件成立和不成立时各做一件事，这是分支最基本的形态；如果只需要在其中一条路上做操作，也可以省略 else。"
        ],
        "code": "score = 58\n\nif score >= 60:\n    print(\"及格\")\nelse:\n    print(\"不及格\")"
      },
      {
        "h": "二、多分支：elif 是按顺序筛的",
        "p": [
          "多分支用 elif 串联：从上到下依次判断，一旦某个条件成立，执行对应代码块，后面的分支全部跳过。所以条件的顺序会直接影响结果——范围大的条件必须放在后面。",
          "经典错误：先写 if score >= 60: 及格，再写 elif score >= 85: 优秀。因为 90 分也满足第一个条件，第二个分支永远走不到。正确顺序是从严到宽：>= 90、>= 80、>= 60、else。"
        ],
        "code": "score = 92\n\nif score >= 90:\n    level = \"优秀\"\nelif score >= 80:\n    level = \"良好\"\nelif score >= 60:\n    level = \"及格\"\nelse:\n    level = \"不及格\"\n\nprint(level)",
        "note": "另一种写法是把条件写成互斥区间：if 80 <= score < 90。虽然啰嗦，但不会因为顺序写错而出问题，检查时更不容易漏。"
      },
      {
        "h": "三、分支嵌套与提前返回",
        "p": [
          "分支里可以再写分支，这叫嵌套。嵌套超过三层就该考虑换写法：要么把条件合并成一个复合条件，要么用函数 + 提前 return 拆平。",
          "写程序填空时看到 else 里又是一个完整的 if，往往可以用 elif 化简。判卷看的是结果，化简后的代码更不容易出错。"
        ],
        "code": "age = 20\nmember = True\n\nif age >= 18:\n    if member:\n        print(\"成人会员票 80 元\")\n    else:\n        print(\"成人票 100 元\")\nelse:\n    print(\"儿童票 50 元\")"
      },
      {
        "h": "四、条件写不清楚时，先写表格",
        "p": [
          "遇到“根据分数段给等级”“按里程分段计费”这种题，先画一张表，把每个区间的条件和结果写清楚，再翻译成代码。表写对了，代码只是誊抄。"
        ],
        "table": {
          "head": [
            "分数区间",
            "等级",
            "条件写法"
          ],
          "rows": [
            [
              "90 ~ 100",
              "优秀",
              "score >= 90"
            ],
            [
              "80 ~ 89",
              "良好",
              "score >= 80"
            ],
            [
              "60 ~ 79",
              "及格",
              "score >= 60"
            ],
            [
              "0 ~ 59",
              "不及格",
              "else"
            ]
          ]
        }
      },
      {
        "h": "五、三元表达式：一行的 if-else",
        "p": [
          "当分支里只有一句赋值时，可以写成 A if 条件 else B，读作“条件成立取 A，否则取 B”。它是表达式，能直接放在 print 或赋值右边。",
          "三元表达式不能带 elif，也不能执行多条语句。复杂逻辑还是老老实实写 if，别为了短牺牲可读性。"
        ],
        "code": "score = 58\n\nresult = \"及格\" if score >= 60 else \"不及格\"\nprint(result)\n\nprint(\"偶数\" if score % 2 == 0 else \"奇数\")\n\n# 等价于\nif score >= 60:\n    result = \"及格\"\nelse:\n    result = \"不及格\""
      }
    ],
    "pitfalls": [
      "多分支条件顺序写反，导致后面的分支永远不执行。",
      "在 else 后面又写条件，比如 else score < 60:，语法错误。",
      "忘记冒号或缩进。",
      "把 = 写进条件，或在三元表达式里漏掉 else。"
    ],
    "memory": "单分支一条路，二分支两条路，多分支按顺序筛；范围从严到宽，else 兜底不加条件。",
    "exercises": [
      {
        "kind": "choice",
        "prompt": "下面的多分支代码存在什么问题？",
        "code": "if s >= 60:\n    print(\"及格\")\nelif s >= 85:\n    print(\"优秀\")",
        "options": [
          "没有语法错误，逻辑也正确",
          "s 为 90 时只会输出“及格”，“优秀”永远不执行",
          "elif 不能写两个条件",
          "必须先写 else"
        ],
        "answer": 1,
        "explain": "条件从上到下依次判断，90 已满足 >= 60，直接执行第一个分支并跳过后续。应把 >= 85 的判断放在前面，或写成互斥区间。"
      },
      {
        "kind": "choice",
        "prompt": "下面表达式的值是：",
        "code": "\"及格\" if 75 >= 60 else \"不及格\"",
        "options": [
          "'及格'",
          "'不及格'",
          "True",
          "报错"
        ],
        "answer": 0,
        "explain": "三元表达式的形式是“值1 if 条件 else 值2”，条件为真取前面的值。这里 75 >= 60 为真，所以结果是 '及格'。"
      },
      {
        "kind": "output",
        "prompt": "运行下面的程序，输出什么？",
        "code": "for score in [95, 85, 72, 40]:\n    if score >= 90:\n        print(score, \"优秀\")\n    elif score >= 80:\n        print(score, \"良好\")\n    elif score >= 60:\n        print(score, \"及格\")\n    else:\n        print(score, \"不及格\")",
        "expected": "95 优秀\n85 良好\n72 及格\n40 不及格",
        "explain": "四个分数分别落在四个区间，触发四个不同分支。注意每个分数只打印一次，因为多分支是互斥的。"
      },
      {
        "kind": "coding",
        "prompt": "输入一个百分制成绩，输出等级：90 及以上优秀、80~89 良好、70~79 中等、60~69 及格、60 以下不及格。同时处理非法输入（小于 0 或大于 100）。",
        "code": "score = eval(input(\"请输入成绩：\"))\n# 先判断合法性，再分等级\n",
        "stdin": "85",
        "reference": "score = eval(input(\"请输入成绩：\"))\n\nif score < 0 or score > 100:\n    print(\"成绩无效\")\nelif score >= 90:\n    print(\"优秀\")\nelif score >= 80:\n    print(\"良好\")\nelif score >= 70:\n    print(\"中等\")\nelif score >= 60:\n    print(\"及格\")\nelse:\n    print(\"不及格\")",
        "checklist": [
          "先排除非法值，避免后面逻辑混乱",
          "条件从高到低排列，else 兜底",
          "每个分支只输出一个结果"
        ],
        "explain": "把合法性检查放在最前面，是工程上常用的“守卫子句”写法。输入 85 时输出“良好”。"
      }
    ]
  },
  {
    "title": "for 循环与 range",
    "lead": "for 是“遍历”：从一个序列里挨个取元素。range 是最常用的序列生成器，三个参数的含义、右端点的开闭，是程序填空的第一道坎。",
    "goals": [
      "掌握 for 遍历字符串、列表、字典的写法",
      "准确说出 range 三种形式的取值范围",
      "会用 range 配合 len 做下标遍历",
      "理解 for-else 的含义"
    ],
    "blocks": [
      {
        "h": "一、for 的基本形式：从序列里挨个取",
        "p": [
          "语法是 for 循环变量 in 可迭代对象:，每一轮把一个元素赋给循环变量，执行一次循环体。循环次数等于元素的个数。",
          "可以被遍历的对象包括字符串（每次一个字符）、列表与元组（每次一个元素）、字典（每次一个键）、文件（每次一行）、range（每次一个整数）。"
        ],
        "code": "for ch in \"DHU\":\n    print(ch)\n\nfor name in [\"小林\", \"小周\"]:\n    print(\"你好，\", name)\n\nfor k in {\"a\": 1, \"b\": 2}:\n    print(k)          # 遍历字典默认拿到键"
      },
      {
        "h": "二、range 的三种写法与边界",
        "p": [
          "range(n) 生成 0 到 n-1，共 n 个数；range(m, n) 生成 m 到 n-1；range(m, n, k) 从 m 开始，每次加 k，仍然不含 n。k 为负数时倒着数。",
          "关键记忆：range 是“含左不含右”。range(1, 5) 是 1、2、3、4 四个数，不是五个。range(5, 0, -1) 是 5、4、3、2、1。"
        ],
        "table": {
          "head": [
            "写法",
            "生成的数",
            "个数"
          ],
          "rows": [
            [
              "range(5)",
              "0 1 2 3 4",
              "5"
            ],
            [
              "range(1, 5)",
              "1 2 3 4",
              "4"
            ],
            [
              "range(0, 10, 3)",
              "0 3 6 9",
              "4"
            ],
            [
              "range(5, 0, -1)",
              "5 4 3 2 1",
              "5"
            ],
            [
              "range(0)",
              "空",
              "0"
            ]
          ]
        },
        "note": "range 返回的是一个“范围对象”，不是列表。想看内容要 list(range(5))，想算和直接用 sum(range(5))。"
      },
      {
        "h": "三、下标遍历 vs 元素遍历",
        "p": [
          "只需要元素时，直接 for x in lst 最简洁。需要下标，或者需要在循环中修改元素时，用 for i in range(len(lst))，通过 lst[i] 访问。",
          "注意：在 for x in lst 里修改 x 不会改到列表本身，因为 x 只是元素的一个副本引用。要改列表必须用下标。这是程序填空的高频失分点。"
        ],
        "code": "scores = [59, 72, 88]\n\nfor s in scores:\n    s = s + 1          # 只改了临时变量，列表不变\nprint(scores)          # [59, 72, 88]\n\nfor i in range(len(scores)):\n    scores[i] = scores[i] + 1\nprint(scores)          # [60, 73, 89]"
      },
      {
        "h": "四、for-else 与嵌套的写法",
        "p": [
          "for 后面可以跟 else，含义是“循环正常跑完（没有 break）就执行 else”。它常用来写“查找某个元素，找不到就提示”。",
          "嵌套循环时，外层跑一轮，内层跑完整一轮。打印九九乘法表就是最典型的例子：外层管行，内层管列。"
        ],
        "code": "target = 7\nfor n in [2, 4, 6, 8]:\n    if n == target:\n        print(\"找到了\", n)\n        break\nelse:\n    print(\"没找到\", target)\n\nfor i in range(1, 4):\n    for j in range(1, i + 1):\n        print(\"{}*{}={}\".format(j, i, i * j), end=\" \")\n    print()"
      },
      {
        "h": "五、三个循环模板：累加、计数、找最值",
        "p": [
          "循环题看起来花样多，其实骨架就三个。把这三个背熟，考试时只需要往里面填“算什么东西”。"
        ],
        "list": [
          "累加：total = 0，循环里 total += x，结束后输出 total。",
          "计数：count = 0，循环里满足条件就 count += 1。",
          "找最值：先假设第一个是最大，循环里遇到更大的就替换。"
        ],
        "code": "nums = [72, 95, 88, 60]\n\ntotal = 0\ncount = 0\nbiggest = nums[0]\n\nfor n in nums:\n    total += n\n    if n >= 60:\n        count += 1\n    if n > biggest:\n        biggest = n\n\nprint(total, count, biggest)",
        "note": "找最值时，初值不要写 0：如果所有数都是负数，0 会变成“最大值”。要么用 nums[0]，要么用 None 判断。"
      },
      {
        "h": "六、遍历不同对象时的取到的东西",
        "p": [
          "for 后面跟什么，循环变量就拿什么。同一个语法，遍历字符串拿到字符，遍历列表拿到元素，遍历字典拿到键——这三者的区别必须清楚。"
        ],
        "table": {
          "head": [
            "被遍历对象",
            "循环变量得到",
            "示例结果"
          ],
          "rows": [
            [
              "字符串 \"abc\"",
              "单个字符",
              "a / b / c"
            ],
            [
              "列表 [10, 20]",
              "元素",
              "10 / 20"
            ],
            [
              "元组 (1, 2)",
              "元素",
              "1 / 2"
            ],
            [
              "字典 {\"a\": 1}",
              "键（不是值）",
              "a"
            ],
            [
              "字典 .items()",
              "键值对元组",
              "(\"a\", 1)"
            ],
            [
              "range(3)",
              "整数 0、1、2",
              "0 / 1 / 2"
            ]
          ]
        },
        "note": "遍历字典想要值是 for v in d.values()，想同时拿键和值是 for k, v in d.items()。写成 for k in d 只拿键。"
      }
    ],
    "pitfalls": [
      "把 range(1, 5) 当成 1 到 5 五个数。",
      "在 for x in lst 里给 x 赋值，以为改了列表。",
      "range 的步长写 0，报 ValueError。",
      "嵌套循环里把内层变量与外层变量混用。"
    ],
    "memory": "for 遍历给元素，range 含左不含右；三步长：起点、终点、每次加几；要改列表用下标。",
    "exercises": [
      {
        "kind": "choice",
        "prompt": "下面表达式的结果是：",
        "code": "list(range(2, 10, 3))",
        "options": [
          "[2, 5, 8]",
          "[2, 5, 8, 11]",
          "[3, 6, 9]",
          "[2, 4, 6, 8]"
        ],
        "answer": 0,
        "explain": "从 2 开始，每次加 3，且不含右端点 10：2、5、8，下一个 11 已超出，停止。"
      },
      {
        "kind": "choice",
        "prompt": "执行下面的代码后，lst 的值是：",
        "code": "lst = [1, 2, 3]\nfor x in lst:\n    x = x * 2",
        "options": [
          "[2, 4, 6]",
          "[1, 2, 3]",
          "[1, 2, 3, 6]",
          "报错"
        ],
        "answer": 1,
        "explain": "for x in lst 每次把元素复制给 x，修改 x 不影响列表。要修改列表必须写成 for i in range(len(lst)): lst[i] = lst[i] * 2。"
      },
      {
        "kind": "output",
        "prompt": "运行下面的程序，输出什么？",
        "code": "total = 0\nfor i in range(1, 6):\n    total += i\nprint(total)\n\nfor i in range(3, 0, -1):\n    print(i, end=\" \")",
        "expected": "15\n3 2 1 ",
        "explain": "1+2+3+4+5 = 15；range(3, 0, -1) 生成 3、2、1，用 end=\" \" 让它们排在一行。"
      },
      {
        "kind": "coding",
        "prompt": "输入一个正整数 n，输出 1 到 n 之间所有能被 3 整除但不能被 5 整除的整数，并统计个数。",
        "code": "n = eval(input(\"请输入 n：\"))\n# 遍历 1..n，按条件筛选并统计\n",
        "stdin": "20",
        "reference": "n = eval(input(\"请输入 n：\"))\n\ncount = 0\nfor i in range(1, n + 1):\n    if i % 3 == 0 and i % 5 != 0:\n        print(i, end=\" \")\n        count += 1\n\nprint()\nprint(\"个数：\", count)",
        "checklist": [
          "range 右端点要写 n + 1，才能包含 n",
          "两个条件用 and 连接",
          "不能被 5 整除写成 i % 5 != 0",
          "计数器在满足条件时加 1"
        ],
        "explain": "输入 20 时输出 3、6、9、12、18，个数 5。注意 15 同时被 3 和 5 整除，被排除。"
      }
    ]
  },
  {
    "title": "while 循环与死循环",
    "lead": "while 适合“不知道要跑几次，只知道什么时候停”的场景。它的难点不在语法，而在三个问题：初始值在哪、条件怎么写、什么时候更新。",
    "goals": [
      "掌握 while 的语法与执行流程",
      "能判断一段 while 会循环几次",
      "会用 while True + break 写菜单循环",
      "识别并避免死循环"
    ],
    "blocks": [
      {
        "h": "一、while 的执行流程",
        "p": [
          "while 先判断条件，为真就执行循环体，执行完再回到条件处判断，如此往复；条件第一次为假时，循环体一次都不执行。",
          "与 for 的差别：for 的次数由序列长度决定，while 的次数由条件何时变假决定。写“输入密码直到正确”“累加到超过 1000”这类题，用 while 更自然。"
        ],
        "code": "i = 1\nwhile i <= 5:\n    print(i, end=\" \")\n    i += 1\nprint()\nprint(\"循环结束时 i =\", i)",
        "note": "循环结束后 i 的值是 6，不是 5。这个“多走一步”的细节常被拿来考，尤其是循环后还要用 i 的时候。"
      },
      {
        "h": "二、三个要素缺一不可",
        "p": [
          "① 初始值：i = 1，决定从哪开始；② 条件：i <= 5，决定什么时候停；③ 更新：i += 1，决定如何靠近终点。三个要素里最容易漏的是第三个。",
          "漏掉更新，条件永远为真，程序就卡死在那里，这就是死循环。做题时如果发现程序“没有输出”，先检查 while 里的变量有没有变化。"
        ],
        "code": "# 死循环示例（不要运行）\n# i = 1\n# while i <= 5:\n#     print(i)        # i 一直是 1，永远停不下来"
      },
      {
        "h": "三、while True + break：菜单式循环",
        "p": [
          "交互程序常写成 while True，在循环体里判断退出条件，用 break 跳出。这样“是否继续”的判断可以放在中间，比把条件写在 while 后面更灵活。",
          "这种写法在期末的程序填空题里出现率很高，比如“输入 q 退出”“猜数字直到猜对”。记住：break 只跳出当前这一层循环。"
        ],
        "code": "total = 0\nwhile True:\n    s = input(\"输入数字（直接回车结束）：\")\n    if s == \"\":\n        break\n    total += eval(s)\n\nprint(\"合计：\", total)"
      },
      {
        "h": "四、常见计数题型",
        "p": [
          "① 累加累乘：准备 total = 0 或 product = 1，循环里累加或累乘。② 数位拆分：while n > 0 里不断 n //= 10，可以逐位处理。③ 判断素数：从 2 试到 n-1，看有没有因子。",
          "这三种模板覆盖了绝大多数 while 题。写的时候先把“循环不变式”想清楚：每一轮结束时，哪个变量代表什么，别把含义搞混。"
        ],
        "code": "n = 1234\nwhile n > 0:\n    print(n % 10, end=\" \")   # 从个位开始逐位输出\n    n //= 10\n\ncount = 0\nwhile count < 3:\n    count += 1\nprint(\"\\ncount =\", count)"
      },
      {
        "h": "五、while 与 for 的取舍",
        "p": [
          "次数已知、或者在遍历一个容器，用 for；次数未知、要靠条件停下来，用 while。这是最实用的判断标准。",
          "典型场景：读文件直到读完、让用户反复输入直到输入 q、做除法直到商为 0——这些都不知道要循环几次，只能 while。"
        ],
        "table": {
          "head": [
            "场景",
            "更适合",
            "原因"
          ],
          "rows": [
            [
              "遍历 1 到 100",
              "for + range",
              "次数已知"
            ],
            [
              "遍历列表每个元素",
              "for",
              "容器可直接迭代"
            ],
            [
              "反复输入直到 q",
              "while True + break",
              "结束条件在循环内部"
            ],
            [
              "不断除以 10 拆数位",
              "while n > 0",
              "次数由数值决定"
            ],
            [
              "随机抽奖直到中奖",
              "while",
              "次数完全不确定"
            ]
          ]
        }
      },
      {
        "h": "六、经典模板：数位拆解",
        "p": [
          "“输入一个正整数，求各位数字之和”这类题，标准解法是 while 加 % 和 // 反复剥位。每轮取出最后一位，再把数缩小十倍，直到数为 0。"
        ],
        "code": "n = 12345\ntotal = 0\ncount = 0\n\nwhile n > 0:\n    digit = n % 10      # 取最后一位\n    total += digit\n    count += 1\n    n = n // 10         # 去掉最后一位\n\nprint(total, count)     # 15 5",
        "note": "循环条件写 n > 0 而不是 n != 0，是为了防止负数陷入死循环（负数 // 10 会一直趋向 -1）。"
      }
    ],
    "pitfalls": [
      "漏写更新语句，造成死循环。",
      "循环结束后误以为计数器等于终值（实际多 1）。",
      "在 while 里用 input 但忘了转数值，累加变成字符串拼接。",
      "break 写在 if 外面，导致第一轮就退出。"
    ],
    "memory": "while 先判断后执行；初始值、条件、更新，三样都要有；循环结束多走一步，计数器要看清。",
    "exercises": [
      {
        "kind": "choice",
        "prompt": "执行下面的代码后，i 的值是：",
        "code": "i = 0\nwhile i < 3:\n    i += 1",
        "options": [
          "2",
          "3",
          "4",
          "0"
        ],
        "answer": 1,
        "explain": "i 依次变为 1、2、3。当 i = 3 时条件 3 < 3 为假，退出循环，此时 i 的值是 3。"
      },
      {
        "kind": "choice",
        "prompt": "下列关于 while 循环的说法，错误的是：",
        "options": [
          "条件一开始为假时，循环体一次也不执行",
          "while 循环必须有循环体",
          "循环体内必须修改循环变量的值，否则一定死循环",
          "while 与 for 可以互相改写"
        ],
        "answer": 2,
        "explain": "不一定。如果循环体内有 break，或条件依赖外部输入（如 input），即使不修改循环变量也能正常结束。所以“必须修改”说得太绝对。"
      },
      {
        "kind": "output",
        "prompt": "运行下面的程序，输出什么？",
        "code": "n = 100\ncount = 0\nwhile n > 1:\n    n = n // 2\n    count += 1\nprint(count, n)",
        "expected": "6 1",
        "explain": "100→50→25→12→6→3→1，共 6 次，结束时 n = 1。这是“折半次数”的典型题，相当于求以 2 为底的对数下取整。"
      },
      {
        "kind": "coding",
        "prompt": "输入一个正整数，用 while 循环判断它是不是素数（只能被 1 和自身整除），并输出判断结果。",
        "code": "n = eval(input(\"请输入一个正整数：\"))\n# 用 while 从 2 试到 n-1\n",
        "stdin": "97",
        "reference": "n = eval(input(\"请输入一个正整数：\"))\n\nif n < 2:\n    print(n, \"不是素数\")\nelse:\n    i = 2\n    is_prime = True\n    while i < n:\n        if n % i == 0:\n            is_prime = False\n            break\n        i += 1\n\n    if is_prime:\n        print(n, \"是素数\")\n    else:\n        print(n, \"不是素数\")",
        "checklist": [
          "先处理小于 2 的特殊情况",
          "i 从 2 开始，条件是 i < n",
          "找到因子就把标志设为 False 并 break",
          "循环结束后根据标志输出结论"
        ],
        "explain": "输入 97 时输出“97 是素数”。优化写法是把条件改成 i * i <= n，试到根号即可，效率高得多。"
      }
    ]
  },
  {
    "title": "break、continue 与循环嵌套",
    "lead": "break 是“整个循环不干了”，continue 是“这一轮不干了，下一轮继续”。两个关键字只差一个词，行为差很多，是程序填空最爱的考点。",
    "goals": [
      "准确区分 break 与 continue 的作用范围",
      "会写双层循环并正确使用 end 参数",
      "理解嵌套循环的执行次数",
      "掌握常见的嵌套模式：乘法表、图形、查找"
    ],
    "blocks": [
      {
        "h": "一、break：立即结束整个循环",
        "p": [
          "break 执行后，当前这一层循环立刻终止，跳到循环后面的语句继续执行。它常用于“找到了就不用再找”的场景。",
          "在嵌套循环里，break 只跳出它所在的那一层，外层的循环照旧。想让两层都停，需要设置标志变量或在函数里直接 return。"
        ],
        "code": "for i in range(1, 10):\n    if i == 4:\n        break\n    print(i, end=\" \")     # 1 2 3\nprint(\"\\n循环结束\")"
      },
      {
        "h": "二、continue：跳过本轮剩余语句",
        "p": [
          "continue 执行后，本轮循环体剩下的语句不再执行，直接进入下一轮。循环本身不结束。",
          "典型用法是“过滤”：遍历 1 到 20，遇到偶数就跳过，只处理奇数。用 continue 比写一层缩进更清爽。"
        ],
        "code": "for i in range(1, 10):\n    if i % 2 == 0:\n        continue\n    print(i, end=\" \")     # 1 3 5 7 9\n\ntotal = 0\nfor i in range(1, 101):\n    if i % 3 == 0 or i % 5 == 0:\n        continue\n    total += i\nprint(\"\\n不被 3 或 5 整除的数之和：\", total)"
      },
      {
        "h": "三、嵌套循环：外层一轮，内层一轮",
        "p": [
          "嵌套循环的总执行次数是两层次数的乘积。比如 for i in range(3) 里套 for j in range(4)，内层语句一共执行 12 次。",
          "打印图形题的关键是搞清楚两个变量各管什么：通常外层管行号，内层管这一行有几个字符。再配合 print(..., end=\"\") 不换行、循环末尾 print() 换行。"
        ],
        "code": "for i in range(1, 6):\n    for j in range(i):\n        print(\"*\", end=\"\")\n    print()          # 每行结束换行\n\nfor i in range(1, 10):\n    for j in range(1, i + 1):\n        print(\"{}*{}={:<3}\".format(j, i, i * j), end=\"\")\n    print()"
      },
      {
        "h": "四、什么时候该用嵌套",
        "p": [
          "需要“两两比较”时用嵌套：找出一组数中的重复项、求两个列表的交集（不用集合的情况下）、冒泡排序。需要“按行按列”处理时也用嵌套：矩阵的遍历、成绩表的统计。",
          "嵌套超过两层就要警惕效率问题。两层的复杂度是 n²，三层的 n³，数据量一大就慢得不能接受。考试里如果数据量小（几十个），不用太纠结。"
        ],
        "code": "matrix = [[1, 2], [3, 4]]\nfor row in matrix:\n    for value in row:\n        print(value, end=\" \")\n    print()\n\nnums = [3, 5, 3, 7, 5]\nfor i in range(len(nums)):\n    for j in range(i + 1, len(nums)):\n        if nums[i] == nums[j]:\n            print(\"重复：\", nums[i])"
      },
      {
        "h": "五、break 只跳出一层",
        "p": [
          "break 结束的是“它所在的那个循环”，不是所有循环。双层循环里在内层 break，外层照样继续跑。",
          "要在内层跳出全部循环，常用两种办法：设一个标志变量，外层每轮检查它；或者把循环包进函数，用 return 直接离开。"
        ],
        "code": "for i in range(3):\n    for j in range(3):\n        if j == 1:\n            break\n        print(i, j)\n# 输出 (0,0) (1,0) (2,0)：内层每次都在 j=1 时退出，\n# 但外层三轮照样跑完",
        "note": "想“找到一个就整体停”，写 flag = False，找到后 flag = True 并在外层判断 if flag: break。"
      },
      {
        "h": "六、continue 与 else 的配合",
        "p": [
          "continue 跳过本轮剩下的语句，直接进入下一轮。它最常用于“过滤不合格的数据”，让后面的主逻辑只处理合法数据。",
          "for-else 是个冷门但好用的结构：循环正常结束（没有被 break 打断）时才执行 else。判断“有没有找到”时，它比标志变量更干净。"
        ],
        "code": "nums = [3, -1, 8, -5, 6]\ntotal = 0\n\nfor n in nums:\n    if n < 0:\n        continue        # 跳过负数\n    total += n\nprint(total)            # 17\n\nfor n in nums:\n    if n == 100:\n        print(\"找到了\")\n        break\nelse:\n    print(\"没找到 100\")"
      }
    ],
    "pitfalls": [
      "以为 break 能跳出两层循环，实际只跳一层。",
      "在 while 里用 continue 之前忘了更新变量，造成死循环。",
      "打印图形时忘记 print() 换行，所有内容挤在一行。",
      "嵌套时内外层用了同一个变量名，互相覆盖。"
    ],
    "memory": "break 一刀两断，continue 过门不入；嵌套只跳一层，图形靠 end 拼、靠 print 换行。",
    "exercises": [
      {
        "kind": "choice",
        "prompt": "下面的循环输出是什么？",
        "code": "for i in range(1, 6):\n    if i == 3:\n        continue\n    print(i, end=\" \")",
        "options": [
          "1 2 3 4 5",
          "1 2 4 5",
          "1 2",
          "3"
        ],
        "answer": 1,
        "explain": "continue 只是跳过 i == 3 这一轮，其余照常输出，所以是 1 2 4 5。若把 continue 换成 break，输出就只有 1 2。"
      },
      {
        "kind": "choice",
        "prompt": "关于嵌套循环中的 break，正确的说法是：",
        "options": [
          "跳出所有层的循环",
          "只跳出最近的一层循环",
          "跳出 if 语句",
          "结束整个程序"
        ],
        "answer": 1,
        "explain": "break 只作用于它所在的那一层循环。要让外层也结束，需要额外的标志变量，或把逻辑写进函数用 return。"
      },
      {
        "kind": "output",
        "prompt": "运行下面的程序，输出什么？",
        "code": "count = 0\nfor i in range(3):\n    for j in range(3):\n        if j == 2:\n            break\n        count += 1\nprint(count)",
        "expected": "6",
        "explain": "外层 3 轮，每轮内层在 j 为 0、1 时各加 1，j 等于 2 时 break 跳出内层，所以每轮加 2，共 6。"
      },
      {
        "kind": "coding",
        "prompt": "输出一个由 * 组成的直角三角形，共 5 行：第 1 行 1 个，第 5 行 5 个。再输出一个倒三角。",
        "code": "# 正三角\nfor i in range(1, 6):\n    pass\n",
        "reference": "for i in range(1, 6):\n    print(\"*\" * i)\n\nfor i in range(5, 0, -1):\n    print(\"*\" * i)",
        "checklist": [
          "行号就是这一行的星号个数",
          "字符串乘法比内层循环更简洁",
          "倒三角用 range 反向递减"
        ],
        "explain": "字符串乘法是最省事的写法。如果题目限定必须用内层循环，就把 print(\"*\" * i) 换成 for j in range(i): print(\"*\", end=\"\") 再补一个 print()。"
      }
    ]
  },
  {
    "title": "错误、异常与调试",
    "lead": "看懂报错信息，比背语法更有用。这一节把三类错误、常见异常名和 try/except 的用法理清，再给一套“从报错到定位”的排查顺序。",
    "goals": [
      "区分语法错误、运行时错误、逻辑错误",
      "记住 ValueError、TypeError、IndexError、KeyError 的触发条件",
      "会写 try/except/else/finally",
      "掌握四步调试法"
    ],
    "blocks": [
      {
        "h": "一、三类错误",
        "p": [
          "语法错误（SyntaxError）：代码不符合语法规则，比如漏冒号、括号不配对、中文标点。这类错误程序根本跑不起来，解释器会直接指出行号。",
          "运行时错误（异常）：语法没问题，但执行到某一步出错，比如除以 0、下标越界、类型不匹配。程序会在出错处中断。",
          "逻辑错误：程序和语法都没问题，但结果不对。这类错误最难查，只能靠对比预期结果、打印中间变量来定位。"
        ],
        "table": {
          "head": [
            "异常类型",
            "触发场景",
            "例子"
          ],
          "rows": [
            [
              "ValueError",
              "值不合法",
              "int(\"abc\")"
            ],
            [
              "TypeError",
              "类型不匹配",
              "\"3\" + 3"
            ],
            [
              "IndexError",
              "下标越界",
              "[1, 2][5]"
            ],
            [
              "KeyError",
              "字典键不存在",
              "{\"a\": 1}[\"b\"]"
            ],
            [
              "ZeroDivisionError",
              "除数为 0",
              "1 / 0"
            ],
            [
              "NameError",
              "名字未定义",
              "print(abc)"
            ],
            [
              "AttributeError",
              "对象没有该属性",
              "\"abc\".push(\"d\")"
            ]
          ]
        }
      },
      {
        "h": "二、try/except：给程序留一条退路",
        "p": [
          "把可能出错的语句放进 try，出错时跳到 except 处理，程序不会崩。except 后面可以指定异常类型，只捕获这一类；也可以写 except Exception 捕获所有。",
          "else 在 try 没有出错时执行，finally 无论是否出错都会执行（常用来关闭文件）。这四个块组合起来，就是完整的异常处理结构。"
        ],
        "code": "try:\n    n = eval(input(\"请输入一个整数：\"))\n    print(100 / n)\nexcept ZeroDivisionError:\n    print(\"除数不能为 0\")\nexcept (ValueError, NameError):\n    print(\"输入的不是数字\")\nexcept Exception as e:\n    print(\"其他错误：\", e)\nelse:\n    print(\"计算完成\")\nfinally:\n    print(\"程序结束\")",
        "note": "考试写题时，如果题目没有明确要求处理异常，不要主动加 try，会让代码变长且容易出错。异常处理是“需要时才用”的工具。"
      },
      {
        "h": "三、四步调试法",
        "p": [
          "第一步，读报错：看最后一行是什么异常，往上看行号，定位到具体语句。第二步，缩小范围：把可疑代码单独拿出来跑。第三步，打印中间值：在循环里 print 关键变量，看它何时偏离预期。第四步，对照预期：把输入、预期输出、实际输出写在一起比对。",
          "最有效的技巧是“二分排查”：把代码一半注释掉，看错误是否还在，一步步缩小到几行。比盯着屏幕干想快得多。"
        ]
      },
      {
        "h": "四、assert 与主动抛错",
        "p": [
          "assert 条件, 提示 用于断言：条件为假时抛 AssertionError。它适合在开发阶段检查前提，比如“列表不能为空”。",
          "主动抛错用 raise。写函数时如果参数不合法，raise ValueError(\"参数必须为正\") 比默默返回错误结果更清晰。这两样在课程里出现不多，但读别人的代码时会遇到。"
        ],
        "code": "def average(nums):\n    assert len(nums) > 0, \"列表不能为空\"\n    return sum(nums) / len(nums)\n\nprint(average([1, 2, 3]))\n# print(average([]))   # AssertionError: 列表不能为空"
      },
      {
        "h": "五、异常类型对照表：报错信息就是答案",
        "p": [
          "卷子上的选择题常给一段代码问“会报什么错”。认清异常名字，比通读代码更快。"
        ],
        "table": {
          "head": [
            "异常",
            "什么时候出现",
            "典型例子"
          ],
          "rows": [
            [
              "SyntaxError",
              "语法写错，程序根本跑不起来",
              "if x > 1 少了冒号"
            ],
            [
              "IndentationError",
              "缩进不合法",
              "if 下面没缩进"
            ],
            [
              "NameError",
              "用了没定义的名字",
              "print(y) 而 y 未赋值"
            ],
            [
              "TypeError",
              "类型不匹配",
              "\"1\" + 1"
            ],
            [
              "ValueError",
              "类型对但值不对",
              "int(\"abc\")"
            ],
            [
              "IndexError",
              "下标越界",
              "[1, 2][5]"
            ],
            [
              "KeyError",
              "字典里没有这个键",
              "{\"a\": 1}[\"b\"]"
            ],
            [
              "ZeroDivisionError",
              "除数为 0",
              "1 / 0"
            ],
            [
              "AttributeError",
              "对象没有这个属性或方法",
              "\"abc\".push(\"d\")"
            ]
          ]
        },
        "note": "IndexError 与 KeyError 要分清：列表、字符串、元组用下标 -> IndexError；字典用键 -> KeyError。"
      },
      {
        "h": "六、完整的 try 结构：else 与 finally",
        "p": [
          "try 后面除了 except，还可以跟 else 和 finally。else 在“没出异常”时执行，finally 无论出不出异常都会执行——常用于关闭文件。",
          "考试里以 try/except 为主，但读懂 else/finally 能帮你判断输出顺序题。"
        ],
        "code": "try:\n    n = int(\"12\")\nexcept ValueError:\n    print(\"转换失败\")\nelse:\n    print(\"转换成功\", n)      # 会执行\nfinally:\n    print(\"无论如何都执行\")    # 一定执行\n\ntry:\n    n = int(\"abc\")\nexcept ValueError as error:\n    print(\"出错：\", error)",
        "note": "except 后面不写异常类型会捕获所有异常（包括键盘中断），调试时方便，正式代码里要写具体类型。"
      }
    ],
    "pitfalls": [
      "把 = 与 == 混用，产生语法错误或逻辑错误。",
      "用中文标点写代码（中文逗号、引号），触发 SyntaxError。",
      "except 写得太宽，把所有错误都吞掉，反而掩盖真正的问题。",
      "以为 finally 只在出错时执行，其实无论成败都执行。"
    ],
    "memory": "语法错跑不起来，运行错中途断，逻辑错结果偏；异常名看场景，try 里放风险，finally 一定跑。",
    "exercises": [
      {
        "kind": "choice",
        "prompt": "执行下面的代码，会抛出什么异常？",
        "code": "int(\"3.5\")",
        "options": [
          "TypeError",
          "ValueError",
          "IndexError",
          "SyntaxError"
        ],
        "answer": 1,
        "explain": "int 无法解析带小数点的字符串，值不合法，抛 ValueError。类型没问题（是字符串），所以不是 TypeError。"
      },
      {
        "kind": "choice",
        "prompt": "关于 try/except/else/finally，下列说法正确的是：",
        "options": [
          "else 块在 try 出错时执行",
          "finally 块只在出错时执行",
          "else 块在 try 没有出错时执行，finally 无论是否出错都执行",
          "except 后面必须写异常类型"
        ],
        "answer": 2,
        "explain": "else 是“没出错时的补充”，finally 是“收尾”，一定会执行。except 可以省略类型，写成裸 except，但不推荐。"
      },
      {
        "kind": "output",
        "prompt": "运行下面的程序，输出什么？",
        "code": "try:\n    print(10 / 0)\nexcept ZeroDivisionError:\n    print(\"除数不能为 0\")\nfinally:\n    print(\"结束\")",
        "expected": "除数不能为 0\n结束",
        "explain": "10/0 抛 ZeroDivisionError，被 except 捕获并打印提示；finally 无论是否出错都执行，所以最后再打印“结束”。"
      },
      {
        "kind": "fill",
        "prompt": "补全代码，使输入非数字时不崩溃，而是提示“输入无效”：",
        "code": "try:\n    age = int(input(\"请输入年龄：\"))\nexcept ______:\n    print(\"输入无效\")",
        "answers": [
          "ValueError"
        ],
        "display": "ValueError",
        "explain": "int(\"abc\") 抛 ValueError，捕获它即可。若想让空输入也不崩，还可以同时捕获 EOFError，但课程范围内写 ValueError 足够。"
      },
      {
        "kind": "choice",
        "prompt": "执行下面的代码，会抛出什么异常？",
        "code": "[1, 2, 3][5]",
        "options": [
          "KeyError",
          "IndexError",
          "ValueError",
          "TypeError"
        ],
        "answer": 1,
        "explain": "列表用整数下标访问，下标超出范围抛 IndexError。KeyError 是字典找不到键时抛的，两者不要混。"
      }
    ]
  }
]);
})();
