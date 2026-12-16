/* types：内容数据 */
(function () {
  const C = window.PY_COURSE;

  C.register("types", [
  {
    "title": "数字类型与算术运算",
    "lead": "Python 的数字类型只有四个：整数、浮点数、复数和布尔值。真正需要练熟的是 // 与 % 这对“去尾掐头”的搭档，以及运算符的优先级。",
    "goals": [
      "区分 int、float、complex、bool 四种数字类型",
      "掌握 + - * / // % ** 七种运算符的语义",
      "记住运算符优先级，会读混合表达式",
      "会用复合赋值简化代码"
    ],
    "blocks": [
      {
        "h": "一、四种数字类型",
        "p": [
          "整数 int：可以是任意大小，Python 不限制位数，所以 2**100 也能算。",
          "浮点数 float：带小数点的数，本质是二进制科学计数法，存在精度误差。",
          "复数 complex：形如 3+4j，课程里很少用。",
          "布尔值 bool：只有 True 与 False，本质是整数的子类，True 就是 1。",
          "写浮点数有两种方式：常规小数 3.14，或科学计数法 1.5e3（等于 1500）。整数的写法要留意进制前缀 0b、0o、0x，以及数字里的下划线分隔 1_000_000，后者只是为了好读。"
        ],
        "code": "print(2 ** 100)      # 整数不溢出\nprint(1.5e3, 1_000_000)\nprint(True + 1, False - 1)\nprint(type(3), type(3.0), type(3j), type(True))"
      },
      {
        "h": "二、七个运算符，重点在后三个",
        "p": [
          "加、减、乘、除四个不用多说，例外是 / 的结果永远是浮点数，哪怕整除也一样：4/2 得到 2.0 而不是 2。",
          "// 叫整除（向下取整），% 叫取余。两者关系是：a = (a // b) * b + a % b。特别注意负数的情况：-7 // 2 得 -4，因为向下取整；-7 % 2 得 1，余数的符号跟着除数走。这一条是选择题的常客。",
          "** 是幂运算，优先级高于乘除，而且右结合：2**3**2 等于 2**(3**2) = 512，不是 64。"
        ],
        "table": {
          "head": [
            "运算符",
            "名称",
            "示例",
            "结果"
          ],
          "rows": [
            [
              "/",
              "真除法",
              "7 / 2",
              "3.5"
            ],
            [
              "//",
              "整除（向下取整）",
              "7 // 2",
              "3"
            ],
            [
              "//",
              "整除（负数）",
              "-7 // 2",
              "-4"
            ],
            [
              "%",
              "取余",
              "7 % 2",
              "1"
            ],
            [
              "%",
              "取余（负数）",
              "-7 % 2",
              "1"
            ],
            [
              "**",
              "幂",
              "2 ** 10",
              "1024"
            ],
            [
              "**",
              "右结合",
              "2 ** 3 ** 2",
              "512"
            ]
          ]
        }
      },
      {
        "h": "三、优先级与括号",
        "p": [
          "记忆顺序：括号 → 幂 → 正负号 → 乘除整除取余 → 加减 → 比较 → not → and → or。同级从左到右，幂运算除外（右结合）。",
          "实战建议：凡是拿不准就加括号。加括号不扣分，写错优先级要扣分。"
        ],
        "code": "print(2 + 3 * 4)        # 14\nprint((2 + 3) * 4)      # 20\nprint(-2 ** 2)          # -4，幂先于正负号\nprint((-2) ** 2)        # 4\nprint(10 - 4 - 3)       # 3，同级从左到右"
      },
      {
        "h": "四、复合赋值与自增",
        "p": [
          "a += 1 等价于 a = a + 1，其余 -= *= /= //= %= **= 同理。注意 Python 没有 a++ 这种写法，写出来是语法错误。",
          "复合赋值对可变对象有微妙差别：列表用 += 是原地扩展（等价 extend），用 = a + b 则生成新列表。这个细节在“两个名字指向同一列表”的题目里会用到。"
        ],
        "code": "count = 0\ncount += 1\ncount *= 5\nprint(count)      # 5\n\nnums = [1, 2]\nalias = nums\nnums += [3]       # 原地扩展，alias 也变\nprint(alias)      # [1, 2, 3]"
      },
      {
        "h": "五、0.1 + 0.2 为什么不等于 0.3",
        "p": [
          "计算机用二进制存小数，0.1 这样的十进制小数在二进制里是无限循环的，只能截断保存。两个“近似值”相加，误差就露出来了：0.1 + 0.2 得到 0.30000000000000004。",
          "这不是 Python 的 bug，所有用 IEEE 754 双精度的语言都一样。判断浮点数是否相等，正确做法是比较差值：abs(a - b) < 1e-9；只想显示得好看，用 round(x, 2) 或 \"{:.2f}\".format(x)。"
        ],
        "code": "print(0.1 + 0.2)              # 0.30000000000000004\nprint(round(0.1 + 0.2, 2))    # 0.3\nprint(abs(0.1 + 0.2 - 0.3) < 1e-9)   # True\nprint(\"{:.2f}\".format(0.1 + 0.2))    # 0.30",
        "note": "判断题常写“浮点数可以直接用 == 比较大小”，这是错的；比较大小没问题，判断“相等”才需要容差。"
      }
    ],
    "pitfalls": [
      "把 / 的结果当整数用，导致输出 2.0 而非 2。",
      "负数整除记成向零截断：-7 // 2 是 -4，不是 -3。",
      "错误计算 -2 ** 2：先算幂再取负，结果是 -4。",
      "写 a++ 想自增，Python 不支持。"
    ],
    "memory": "斜杠出小数，双斜杠向下取整，百分号跟着除数走符号；幂右结合，正负号在幂之后。",
    "exercises": [
      {
        "kind": "choice",
        "prompt": "表达式 -7 // 2 与 -7 % 2 的值分别是：",
        "options": [
          "-3 和 -1",
          "-4 和 1",
          "-3 和 1",
          "-4 和 -1"
        ],
        "answer": 1,
        "explain": "// 是向下取整，-3.5 向下取到 -4；余数满足 a = (a//b)*b + a%b，-7 = -4*2 + 1，所以余数是 1。余数的符号与除数一致。"
      },
      {
        "kind": "choice",
        "prompt": "表达式 2 ** 3 ** 2 的值是：",
        "options": [
          "64",
          "512",
          "12",
          "36"
        ],
        "answer": 1,
        "explain": "幂运算右结合，先算 3**2 = 9，再算 2**9 = 512。如果从左往右算会错误地得到 64。"
      },
      {
        "kind": "output",
        "prompt": "运行下面的程序，输出什么？",
        "code": "print(7 / 2, 7 // 2, 7 % 2)\nprint(2 + 3 * 4 ** 2)\nprint(True * 3 + False)",
        "expected": "3.5 3 1\n50\n3",
        "explain": "第一行分别是真除、整除、取余；第二行先算 4**2=16，再 3*16=48，加 2 得 50；第三行 True 当 1、False 当 0，得 3。"
      },
      {
        "kind": "fill",
        "prompt": "补全代码，输出 1234 的个位数字：",
        "code": "n = 1234\nprint(n ______ 10)",
        "answers": [
          "%"
        ],
        "display": "%",
        "explain": "取个位用 % 10。要取十位写 n // 10 % 10，以此类推。"
      },
      {
        "kind": "output",
        "prompt": "运行下面的程序，输出什么？（第二行保留 Python 的默认显示）",
        "code": "print(0.1 + 0.2)\nprint(round(0.1 + 0.2, 2))",
        "expected": "0.30000000000000004\n0.3",
        "explain": "二进制无法精确表示 0.1 和 0.2，相加后误差以极小的尾数暴露出来；round 把它四舍五入到两位小数，才回到我们期待的 0.3。"
      }
    ]
  },
  {
    "title": "数值函数、math 与 random",
    "lead": "内置函数解决常用计算，math 处理精确的数学运算，random 负责随机。三个库的分工要分清，尤其 random 的几个函数常被拿来考“范围含不含端点”。",
    "goals": [
      "熟记 abs、pow、round、max、min、divmod 的作用",
      "知道 math 库常用函数与常量",
      "准确说出 random 五个函数的取值范围",
      "会写抽奖、验证码这类随机程序"
    ],
    "blocks": [
      {
        "h": "一、内置数值函数",
        "p": [
          "abs(x) 取绝对值；pow(x, y) 等价于 x**y，第三个参数可做取模；round(x, n) 四舍五入保留 n 位，不写 n 就取整；max() 与 min() 可以接收多个参数，也可以接收一个序列；divmod(a, b) 一次返回商和余数组成的元组。",
          "round 有一个反直觉的地方：它采用“银行家舍入”，遇到 .5 会向偶数靠拢。round(0.5) 是 0，round(1.5) 是 2，round(2.5) 是 2。考试里如果出现 .5 的情形，要按这个规则算。"
        ],
        "code": "print(abs(-3.5), pow(2, 5), pow(2, 5, 7))\nprint(round(3.14159, 2), round(3.6))\nprint(max(3, 9, 2), min([3, 9, 2]))\nprint(divmod(17, 5))       # (3, 2)"
      },
      {
        "h": "二、math 库：精确的数学工具",
        "p": [
          "用之前先 import math。常用函数有 sqrt 开方、fabs 绝对值（返回浮点）、ceil 向上取整、floor 向下取整、trunc 向零截断；三角函数 sin/cos/tan 接收弧度；常量 pi 与 e。",
          "注意 ceil 与 floor 返回的是整数，sqrt 返回浮点数。开方也可以用 ** 0.5 实现，两种写法等价。"
        ],
        "code": "import math\n\nprint(math.sqrt(16), 16 ** 0.5)\nprint(math.ceil(2.1), math.floor(2.9), math.trunc(-2.9))\nprint(round(math.pi, 4), round(math.e, 4))"
      },
      {
        "h": "三、random 库：五个函数的范围",
        "p": [
          "random 是考试出题率最高的库之一，因为“范围含不含端点”特别好设陷阱。先 from random import *，再调用。"
        ],
        "table": {
          "head": [
            "函数",
            "作用",
            "取值范围"
          ],
          "rows": [
            [
              "random()",
              "随机小数",
              "[0.0, 1.0) 左闭右开"
            ],
            [
              "randint(a, b)",
              "随机整数",
              "[a, b] 两端都含"
            ],
            [
              "randrange(a, b)",
              "随机整数",
              "[a, b) 含左不含右"
            ],
            [
              "choice(seq)",
              "从序列随机取一个元素",
              "序列中的某个元素"
            ],
            [
              "shuffle(seq)",
              "原地打乱序列",
              "返回 None，原列表被改"
            ],
            [
              "sample(seq, k)",
              "随机取 k 个不重复元素",
              "返回新列表"
            ]
          ]
        },
        "note": "最容易错的两点：randint 含右端点，randrange 不含右端点；shuffle 原地修改且返回 None，所以不能写 lst = shuffle(lst)。"
      },
      {
        "h": "四、两个典型用法",
        "p": [
          "验证码的本质是“从候选字符里随机抽 4 个再拼起来”，抽不重复用 sample，可重复就循环 choice。抽奖的本质是 randint 定一个号码区间，再和结果比对。"
        ],
        "code": "from random import *\n\nprint(randint(1, 6))                    # 掷骰子，可能是 6\nprint(randrange(1, 6))                  # 可能是 5，不会是 6\nprint(choice([\"红\", \"黄\", \"蓝\"]))\n\nchars = \"ABCDEFGHJKLMNPQRSTUVWXYZ23456789\"\ncode = \"\".join(sample(chars, 4))\nprint(\"验证码：\", code)"
      },
      {
        "h": "五、random 的可复现性：seed 与四种常用组合",
        "p": [
          "random 生成的是伪随机数：给同一个种子，序列完全一样。调试时先 random.seed(1) 固定种子，程序每次跑的结果就一致，出题和验算都靠它。",
          "四个最常用的函数各有边界差异：randint(a, b) 两头都包含；randrange(a, b) 左闭右开；choice(seq) 从序列里挑一个；shuffle(seq) 原地打乱、返回 None。"
        ],
        "code": "import random\n\nrandom.seed(1)                  # 固定种子，结果可复现\nprint(random.randint(1, 6))     # 1~6 都可能\nprint(random.randrange(1, 6))   # 1~5，不含 6\nprint(random.choice([\"石头\", \"剪刀\", \"布\"]))\n\ncards = [1, 2, 3, 4, 5]\nrandom.shuffle(cards)           # 原地打乱\nprint(cards)",
        "note": "shuffle 返回 None，写成 cards = random.shuffle(cards) 会把列表弄丢——这是填空题的高频坑。"
      },
      {
        "h": "六、内置函数与 math 的分工",
        "p": [
          "同样是“算数”，内置函数直接可用，math 要先 import。哪些归谁，看下面这张对照表就够应付选择题。"
        ],
        "table": {
          "head": [
            "需求",
            "写法",
            "要不要 import",
            "备注"
          ],
          "rows": [
            [
              "绝对值",
              "abs(-3)",
              "不要",
              "内置，任意数值类型"
            ],
            [
              "四舍五入",
              "round(3.14159, 2)",
              "不要",
              "内置，返回 float 或 int"
            ],
            [
              "最大最小值",
              "max(1, 5)、min([3, 2])",
              "不要",
              "可传多个参数或一个序列"
            ],
            [
              "求和",
              "sum([1, 2, 3])",
              "不要",
              "只对数值序列"
            ],
            [
              "平方根",
              "math.sqrt(9)",
              "要",
              "结果是 float，3.0"
            ],
            [
              "向上 / 向下取整",
              "math.ceil(3.2)、math.floor(3.8)",
              "要",
              "返回 int"
            ],
            [
              "幂与对数",
              "math.pow(2, 10)、math.log(100, 10)",
              "要",
              "log 默认以 e 为底"
            ],
            [
              "圆周率",
              "math.pi",
              "要",
              "3.141592653589793"
            ]
          ]
        }
      }
    ],
    "pitfalls": [
      "把 randint(1, 10) 的右端点排除，实际是包含 10 的。",
      "用 lst = shuffle(lst)，结果拿到 None，原列表却被打乱了。",
      "round(2.5) 期望得 3，实际得 2（银行家舍入）。",
      "忘记 import random 就直接调用 randint，报 NameError。"
    ],
    "memory": "randint 两头都含，randrange 不含右；shuffle 原地改、返回 None；round 遇 .5 靠偶数。",
    "exercises": [
      {
        "kind": "choice",
        "prompt": "要随机生成一个 1 到 100（含两端）的整数，正确的写法是：",
        "options": [
          "randrange(1, 100)",
          "randint(1, 100)",
          "random() * 100",
          "choice(range(1, 100))"
        ],
        "answer": 1,
        "explain": "randint(a, b) 两端都包含。randrange(1, 100) 与 choice(range(1, 100)) 都取不到 100，random()*100 得到的是浮点数。"
      },
      {
        "kind": "choice",
        "prompt": "执行下面的代码后，result 的值是：",
        "code": "from random import shuffle\n\nlst = [1, 2, 3, 4]\nresult = shuffle(lst)",
        "options": [
          "打乱后的列表",
          "原列表",
          "None",
          "报错"
        ],
        "answer": 2,
        "explain": "shuffle 是原地打乱，函数本身不返回新列表，所以 result 是 None，而 lst 已经被打乱。"
      },
      {
        "kind": "output",
        "prompt": "运行下面的程序，输出什么？",
        "code": "import math\n\nprint(math.floor(-2.5), math.ceil(-2.5), math.trunc(-2.5))\nprint(round(2.5), round(3.5))\nprint(divmod(23, 6))",
        "expected": "-3 -2 -2\n2 4\n(3, 5)",
        "explain": "floor 向下取整得 -3，ceil 向上得 -2，trunc 向零截断得 -2；round 遇 .5 向偶数靠拢，2.5→2、3.5→4；divmod 返回 (商, 余数)。"
      },
      {
        "kind": "coding",
        "prompt": "模拟掷骰子 100 次，统计每个点数出现的次数，并按 1~6 的顺序输出。",
        "code": "from random import *\n\ncounts = [0] * 6\n# 掷 100 次，统计每个点数\n",
        "reference": "from random import *\n\ncounts = [0] * 6\nfor i in range(100):\n    n = randint(1, 6)\n    counts[n - 1] += 1\n\nfor i in range(6):\n    print(\"{} 点出现了 {} 次\".format(i + 1, counts[i]))",
        "checklist": [
          "用长度为 6 的列表当计数器，下标 0 对应 1 点",
          "循环 100 次，每次 randint(1, 6)",
          "计数时下标要减 1",
          "输出时把下标还原成点数"
        ],
        "explain": "“用列表当计数器”是统计类题目的通用套路：下标存类别，元素值存次数。同样的结构可以统计成绩分布、字符出现次数。"
      },
      {
        "kind": "choice",
        "prompt": "关于 random.randint(1, 6)，下列说法正确的是：",
        "options": [
          "可能取到 0，共 7 种结果",
          "可能取到 1 到 6，共 6 种结果，两头都包含",
          "只能取 1 到 5，不含 6",
          "返回值是浮点数"
        ],
        "answer": 1,
        "explain": "randint 是闭区间，1 和 6 都能取到；想左闭右开要用 randrange(1, 7) 或 randrange(1, 6)。返回值是整数。"
      }
    ]
  },
  {
    "title": "字符串：索引、切片与转义",
    "lead": "字符串是“字符的序列”，所以序列能做的事它都能做：索引、切片、相加、相乘、成员判断。这一节把左闭右开、负索引和转义字符讲清楚。",
    "goals": [
      "掌握正负索引与左闭右开的切片规则",
      "会用步长做逆序与隔位取字符",
      "记住常用转义字符的含义",
      "区分字符串不可变带来的限制"
    ],
    "blocks": [
      {
        "h": "一、索引：从 0 开始，负数从右往左",
        "p": [
          "字符串里的每个字符都有一个位置编号，从 0 开始。也可以从右往左数，用负数：-1 是最后一个字符，-2 是倒数第二个。两种写法指向同一批字符，只是方向不同。",
          "索引越界会抛 IndexError。长度为 n 的字符串，合法索引是 0 到 n-1，或者 -1 到 -n。"
        ],
        "code": "s = \"Python\"\nprint(s[0], s[1], s[5])    # P y n\nprint(s[-1], s[-2])        # n o\nprint(len(s))              # 6"
      },
      {
        "h": "二、切片：左闭右开，步长可正可负",
        "p": [
          "切片写法是 s[开始:结束:步长]，包含开始位置，不包含结束位置。三个部分都可以省略：省略开始从头开始，省略结束一直取到末尾，省略步长默认为 1。",
          "步长为负表示从右往左取，这时开始要大于结束。最常用的两个技巧：s[::-1] 得到逆序字符串，s[::2] 得到所有偶数位字符。"
        ],
        "table": {
          "head": [
            "切片",
            "结果（s = \"Python\"）",
            "说明"
          ],
          "rows": [
            [
              "s[1:4]",
              "'yth'",
              "含 1 不含 4"
            ],
            [
              "s[:3]",
              "'Pyt'",
              "从头取 3 个"
            ],
            [
              "s[3:]",
              "'hon'",
              "从 3 取到末尾"
            ],
            [
              "s[-3:]",
              "'hon'",
              "取最后 3 个"
            ],
            [
              "s[::-1]",
              "'nohtyP'",
              "逆序"
            ],
            [
              "s[::2]",
              "'Pto'",
              "隔一个取一个"
            ],
            [
              "s[10:20]",
              "''",
              "越界不报错，返回空串"
            ]
          ]
        },
        "note": "切片越界不会报错，只会返回能取到的部分或空字符串；而索引越界一定报 IndexError。这是两者的关键区别。"
      },
      {
        "h": "三、字符串运算与成员判断",
        "p": [
          "+ 连接两个字符串，* 重复若干次，in 判断子串是否存在，not in 反之。注意 + 两侧必须都是字符串，混入数字要先用 str() 转。",
          "字符串是不可变对象：s[0] = 'J' 会直接报 TypeError。所谓“修改”，本质是生成一个新字符串再重新赋值。所有字符串方法，比如 upper、replace，都是返回新字符串而不改原串。"
        ],
        "code": "a = \"Py\"\nprint(a + \"thon\", a * 3)\nprint(\"th\" in \"Python\", \"z\" in \"Python\")\nprint(len(\"中文abc\"))       # 5，按字符计数"
      },
      {
        "h": "四、转义字符与原始字符串",
        "p": [
          "反斜杠开头的是转义字符，用来表示那些没法直接打出来的字符。最常用的四个：\\n 换行、\\t 制表符（对齐用）、\\\\ 反斜杠本身、\\' 单引号。",
          "如果字符串里反斜杠很多，比如 Windows 路径，可以在引号前加 r 变成原始字符串，里面的反斜杠不再转义：r\"C:\\data\\info.txt\"。注意原始字符串不能以单个反斜杠结尾。"
        ],
        "code": "print(\"第一行\\n第二行\")\nprint(\"姓名\\t成绩\")\nprint(\"C:\\\\data\\\\info.txt\")\nprint(r\"C:\\data\\info.txt\")\nprint(\"他说：\\\"你好\\\"\")",
        "note": "三引号 ''' 或 \"\"\" 可以写多行字符串，里面的换行会原样保留，写长文本或 SQL 时很方便。"
      },
      {
        "h": "五、切片的省略写法与边界",
        "p": [
          "切片有三个位置：起点、终点、步长。任何一个都能省略，省略起点表示从头开始，省略终点表示一直到末尾，省略步长表示 1。下面用 s = \"abcdef\" 逐个对照。"
        ],
        "table": {
          "head": [
            "写法",
            "结果",
            "说明"
          ],
          "rows": [
            [
              "s[1:3]",
              "'bc'",
              "含头不含尾"
            ],
            [
              "s[:3]",
              "'abc'",
              "省略起点，从 0 开始"
            ],
            [
              "s[3:]",
              "'def'",
              "省略终点，到末尾"
            ],
            [
              "s[-2:]",
              "'ef'",
              "负数从右数"
            ],
            [
              "s[::2]",
              "'ace'",
              "步长为 2，隔一个取一个"
            ],
            [
              "s[::-1]",
              "'fedcba'",
              "步长 -1，整体反转"
            ],
            [
              "s[5:1]",
              "''",
              "起点在终点右边，得到空串"
            ],
            [
              "s[100:]",
              "''",
              "越界不报错，返回空串"
            ]
          ]
        },
        "note": "索引越界会 IndexError，切片越界却只返回空串或截断结果——这个差别是判断题的常考点。"
      },
      {
        "h": "六、字符串不可变：所有“修改”都是新建",
        "p": [
          "字符串一旦创建就不能原地改动。s[0] = \"X\" 会直接报错，因为 Python 不允许给不可变对象的元素赋值。",
          "想在某个位置替换字符，只能拼一个新串；要做大量改动，通常先转成列表，改完再用 \"\".join() 合回去。"
        ],
        "code": "s = \"abc\"\n# s[0] = \"X\"          # TypeError: 'str' object does not support item assignment\n\nprint(\"X\" + s[1:])             # Xbc，拼接出新串\n\nchars = list(s)\nchars[0] = \"X\"\nprint(\"\".join(chars))          # Xbc"
      }
    ],
    "pitfalls": [
      "把切片 s[1:4] 当成 4 个字符，实际是 3 个（左闭右开）。",
      "以为 s[10:20] 会报错，实际返回空串。",
      "试图用 s[0] = 'J' 修改字符串，触发 TypeError。",
      "在 Windows 路径里只写一个反斜杠，被当成转义字符。"
    ],
    "memory": "索引从零起，负数倒数；切片左闭右开，步长负则反向；字符串不可改，改就生成新串。",
    "exercises": [
      {
        "kind": "choice",
        "prompt": "已知下面的字符串 s，两个表达式的结果分别是：",
        "code": "s = \"Python\"\ns[1:4]\ns[::-1]",
        "options": [
          "'yth' 与 'nohtyP'",
          "'ytho' 与 'nohtyP'",
          "'yth' 与 'Python'",
          "'yt' 与 'Pytho'"
        ],
        "answer": 0,
        "explain": "s[1:4] 取下标 1、2、3 三个字符，得 yth；s[::-1] 步长为 -1，从末尾取到开头，得到 nohtyP。"
      },
      {
        "kind": "choice",
        "prompt": "下列关于字符串的说法，错误的是：",
        "options": [
          "字符串是不可变类型，不能用下标赋值修改",
          "s[10] 会抛出 IndexError",
          "s[10:20] 会抛出 IndexError",
          "'a' * 3 的结果是 'aaa'"
        ],
        "answer": 2,
        "explain": "切片越界是安全的，返回空字符串 ''，不会报错；索引越界才会报 IndexError。这是两者的本质区别。"
      },
      {
        "kind": "output",
        "prompt": "运行下面的程序，输出什么？",
        "code": "s = \"东华大学\"\nprint(len(s))\nprint(s[0] + s[-1])\nprint(s[1:3])\nprint(s * 2)",
        "expected": "4\n东学\n华大\n东华大学东华大学",
        "explain": "Python 3 里汉字按字符计数，长度为 4；索引 0 是“东”，-1 是“学”；切片 1:3 取第 2、3 个字符；字符串乘 2 表示重复。"
      },
      {
        "kind": "fill",
        "prompt": "补全代码，判断字符串 s 是不是回文（正读反读相同）：",
        "code": "s = \"上海自来水来自海上\"\nprint(s ______ s[::-1])",
        "answers": [
          "=="
        ],
        "display": "==",
        "explain": "s[::-1] 是逆序字符串，与原串相等即为回文。注意用 == 比较内容，不能用 is（is 比较的是对象身份）。"
      }
    ]
  },
  {
    "title": "字符串处理方法",
    "lead": "字符串方法有几十个，但考试和编程题常用的只有十个左右：大小写、查找、拆分、替换、去空白、拼接。做题时最常卡住的其实是 split 和 join 的配合。",
    "goals": [
      "熟记 len、upper、lower、find、count 的返回值",
      "掌握 split 与 join 的互逆关系",
      "理解 strip 去掉的是“字符集合”而不是“固定子串”",
      "会做简单的文本清洗"
    ],
    "blocks": [
      {
        "h": "一、通用函数：len 与 str",
        "p": [
          "len(x) 返回字符个数，对字符串、列表、元组、字典、集合都适用；对字典返回键值对个数。str(x) 把任意对象转成字符串。",
          "还有两个字符与编码之间的函数：chr(u) 编码转字符，ord(x) 字符转编码，上一章已经用过。"
        ],
        "code": "print(len(\"Python\"), len(\"\"))\nprint(len([1, 2, 3]), len({\"a\": 1}))\nprint(str(3.14) + \" 分\")"
      },
      {
        "h": "二、五个高频方法",
        "p": [
          "这五个方法覆盖了大多数场景，注意它们都返回新值，原字符串不变。"
        ],
        "table": {
          "head": [
            "方法",
            "作用",
            "示例",
            "结果"
          ],
          "rows": [
            [
              "lower()",
              "全部转小写",
              "\"PyThon\".lower()",
              "'python'"
            ],
            [
              "upper()",
              "全部转大写",
              "\"PyThon\".upper()",
              "'PYTHON'"
            ],
            [
              "find(sub)",
              "返回首次出现下标",
              "\"Python\".find(\"th\")",
              "2"
            ],
            [
              "find(sub)",
              "找不到时",
              "\"Python\".find(\"z\")",
              "-1"
            ],
            [
              "count(sub)",
              "统计出现次数",
              "\"banana\".count(\"na\")",
              "2"
            ],
            [
              "replace(a, b)",
              "替换所有",
              "\"a-b-c\".replace(\"-\", \"+\")",
              "'a+b+c'"
            ],
            [
              "strip()",
              "去两端空白",
              "\"  hi  \".strip()",
              "'hi'"
            ]
          ]
        }
      },
      {
        "h": "三、split 与 join：一对互逆操作",
        "p": [
          "split(sep) 按分隔符把字符串切成列表；join(iterable) 把列表用某个字符串连起来。注意 join 的写法是“分隔符.join(列表)”，分隔符在前，这一点最容易写反。",
          "split 不带参数时，会把连续的空格、制表符、换行都当作一个分隔符，并自动忽略首尾空白，非常适合处理不规范的用户输入。带参数时则严格按那个分隔符切。"
        ],
        "code": "line = \"  苹果,香蕉,  梨  \"\nprint(line.strip().split(\",\"))     # ['苹果', '香蕉', '  梨']\nprint(\"  a b   c \".split())        # ['a', 'b', 'c']\n\nwords = [\"2026\", \"12\", \"15\"]\nprint(\"-\".join(words))             # 2026-12-15\nprint(\"\".join([\"a\", \"b\", \"c\"]))    # abc"
      },
      {
        "h": "四、strip 的真相：去掉的是字符集合",
        "p": [
          "strip() 不带参数时去掉两端所有空白字符（空格、\\n、\\r、\\t）。带参数时，strip(\"ab\") 去掉的是两端所有出现的 a 或 b，而不是“ab”这个子串。这是一个高频陷阱。",
          "lstrip 只去左边，rstrip 只去右边。读文件时最常用的就是 line.strip()，用来去掉行末的换行符。"
        ],
        "code": "print(\"  hi  \".strip() + \"|\")\nprint(\"xxhixx\".strip(\"x\"))        # hi\nprint(\"abchibca\".strip(\"abc\"))    # hi，两端所有 a/b/c 都被削掉\nprint(\"line\\n\".rstrip())"
      },
      {
        "h": "五、判断类方法：返回值全是布尔",
        "p": [
          "字符串还有一组“问句”方法，回答永远是 True 或 False。它们常出现在条件判断里，用来校验输入格式。"
        ],
        "table": {
          "head": [
            "方法",
            "回答的问题",
            "示例",
            "结果"
          ],
          "rows": [
            [
              "startswith(p)",
              "是不是以 p 开头",
              "'abc'.startswith('ab')",
              "True"
            ],
            [
              "endswith(p)",
              "是不是以 p 结尾",
              "'a.txt'.endswith('.txt')",
              "True"
            ],
            [
              "isalpha()",
              "是不是全是字母",
              "'abc'.isalpha()",
              "True"
            ],
            [
              "isdigit()",
              "是不是全是数字字符",
              "'123'.isdigit()",
              "True"
            ],
            [
              "isupper()",
              "是不是全大写",
              "'AB'.isupper()",
              "True"
            ],
            [
              "islower()",
              "是不是全小写",
              "'Ab'.islower()",
              "False"
            ]
          ]
        },
        "note": "isdigit() 只认 0~9 这类数字字符，\"3.5\" 因为含小数点会返回 False；要判断“能不能转成数字”，用 try/except 最稳。"
      },
      {
        "h": "六、链式调用：一行洗完一条数据",
        "p": [
          "方法可以一个接一个调用，因为每个方法都返回一个新字符串。处理“带空格、带换行、用逗号分隔”的一行数据，标准写法就是先 strip 再 split。",
          "记住顺序：strip() 去掉两端的空白（含换行），split(\",\") 按逗号切成列表，列表里的每一项可能还带空格，需要再 strip 一次。"
        ],
        "code": "line = \"  张三 , 92 \\n\"\n\nprint(line.strip())                  # \"张三 , 92\"\nparts = line.strip().split(\",\")\nprint(parts)                         # ['张三 ', ' 92']\n\nname = parts[0].strip()\nscore = int(parts[1].strip())\nprint(name, score)",
        "note": "写成 line.split(\",\") 而不先 strip，最后一项会带上 \\n，转 int 时报 ValueError——这是文件题最常见的错误。"
      }
    ],
    "pitfalls": [
      "把 \"-\".join(lst) 写成 lst.join(\"-\")，直接报错。",
      "以为 strip(\"ab\") 去掉的是子串 ab，实际是去掉两端的 a 和 b。",
      "用 find 的结果直接当下标用，忘了找不到时是 -1。",
      "以为 upper() 改动了原字符串；字符串不可变，必须接收返回值。"
    ],
    "memory": "len 数字符，find 找下标（找不到 -1），split 切列表，join 拼字符串（分隔符在前），strip 削两端。",
    "exercises": [
      {
        "kind": "choice",
        "prompt": "下面表达式的结果是：",
        "code": "\"-\".join([\"2026\", \"12\", \"15\"])",
        "options": [
          "'2026-12-15'",
          "'2026 12 15'",
          "'20261215'",
          "报错"
        ],
        "answer": 0,
        "explain": "join 用调用它的字符串作为分隔符，把列表元素连接起来，得到 2026-12-15。如果写成 [\"2026\",\"12\",\"15\"].join(\"-\") 就会报错。"
      },
      {
        "kind": "choice",
        "prompt": "下面表达式的结果是：",
        "code": "\"abchibca\".strip(\"abc\")",
        "options": [
          "'hi'",
          "'h'",
          "'h i'",
          "'abchibca'"
        ],
        "answer": 0,
        "explain": "strip 的参数被当作字符集合，从两端不断删除 a、b、c，直到遇到 h 和 i 为止，剩下 hi。它不是删除子串 abc。"
      },
      {
        "kind": "output",
        "prompt": "运行下面的程序，输出什么？",
        "code": "s = \" Hello, Python World \"\nprint(s.strip())\nprint(s.strip().split(\", \")[1].upper())\nprint(\"banana\".count(\"na\"), \"banana\".find(\"na\"))",
        "expected": "Hello, Python World\nPYTHON WORLD\n2 2",
        "explain": "strip 去掉两端空格；split(\", \") 得到 ['Hello', 'Python World']，取下标 1 再转大写；count 数出 2 次，find 返回首次出现的下标 2。"
      },
      {
        "kind": "coding",
        "prompt": "输入一句英文，输出其中单词的个数，并把每个单词首字母大写后用空格连接（可用 title 方法之外的写法）。",
        "code": "sentence = input(\"请输入一句英文：\")\n# 统计单词数，并把每个单词首字母大写后重新拼接\n",
        "stdin": "hello python world",
        "reference": "sentence = input(\"请输入一句英文：\")\n\nwords = sentence.split()\nprint(\"单词个数：\", len(words))\n\ncapitalized = []\nfor w in words:\n    capitalized.append(w[0].upper() + w[1:])\n\nprint(\" \".join(capitalized))",
        "checklist": [
          "split() 不带参数，能自动处理多个空格",
          "单词个数就是 len(words)",
          "首字母大写用 w[0].upper() + w[1:]",
          "最后用空格 join 回去"
        ],
        "explain": "输入 hello python world 时输出 3 和 Hello Python World。字符串本身有 title()，但考试常要求手写，逻辑就是“首字符转大写再拼上剩余部分”。"
      }
    ]
  },
  {
    "title": "列表：增删改查与排序",
    "lead": "列表是课程里最重要的容器：有序、可变、什么都能装。增删改查四类操作要分清“改原列表”和“返回新列表”，这是选择题和编程题共同的高频考点。",
    "goals": [
      "掌握 append、insert、extend 的区别",
      "分清 del、pop、remove 三种删除",
      "理解 sort 原地排序与 sorted 返回新列表",
      "会用下标、切片和遍历操作列表"
    ],
    "blocks": [
      {
        "h": "一、定义与索引",
        "p": [
          "列表用方括号定义，元素用逗号分隔，元素类型可以不同，也可以嵌套：matrix = [[1, 2], [3, 4]]。空列表写 [] 或 list()。",
          "列表的索引、切片规则与字符串完全一致：从 0 开始，支持负索引，切片左闭右开。区别在于列表可以修改：ls[0] = 99 是合法的，还可以直接给切片赋值，一次改一片。"
        ],
        "code": "scores = [88, 92, 75]\nprint(scores[0], scores[-1])\nprint(scores[0:2])\nscores[0] = 90\nscores[1:3] = [93, 80]     # 切片赋值，长度可变\nprint(scores)"
      },
      {
        "h": "二、增加元素：append、insert、extend",
        "p": [
          "append(x) 把 x 作为一个整体追加到末尾；insert(i, x) 在下标 i 处插入，原位置及之后的元素后移；extend(seq) 把另一个序列的每个元素逐个追加进来。",
          "最典型的区别：ls.append([4, 5]) 之后列表长度加 1，最后一个元素是列表；ls.extend([4, 5]) 之后长度加 2，多出 4 和 5 两个元素。也可以用 += 实现 extend 的效果。"
        ],
        "code": "nums = [1, 2, 3]\nnums.append([4, 5])\nprint(nums)          # [1, 2, 3, [4, 5]]\n\nnums = [1, 2, 3]\nnums.extend([4, 5])\nprint(nums)          # [1, 2, 3, 4, 5]\n\nnums.insert(1, 99)\nprint(nums)          # [1, 99, 2, 3, 4, 5]"
      },
      {
        "h": "三、删除元素：三种写法各有分工",
        "p": [
          "del ls[i] 按位置删除，del ls[i:j] 删除一段；pop() 删除并返回末尾元素，pop(i) 删除并返回指定位置元素；remove(x) 按值删除第一个匹配项，找不到会报 ValueError。",
          "要点：pop 有返回值，remove 没有；del 是语句不是函数，写 del(ls[0]) 虽然能跑但不合规范。清空列表用 ls.clear()。"
        ],
        "table": {
          "head": [
            "操作",
            "依据",
            "是否返回被删值",
            "找不到时"
          ],
          "rows": [
            [
              "del ls[i]",
              "位置",
              "否",
              "IndexError"
            ],
            [
              "ls.pop(i)",
              "位置",
              "是",
              "IndexError"
            ],
            [
              "ls.remove(x)",
              "值",
              "否",
              "ValueError"
            ]
          ]
        }
      },
      {
        "h": "四、排序与查找",
        "p": [
          "ls.sort() 原地排序，返回 None；sorted(ls) 返回排好序的新列表，原列表不变。两者都支持 reverse=True 实现降序，支持 key 指定排序依据。",
          "还有三个顺手的方法：reverse() 原地反转，index(x) 返回首次出现的下标（找不到报 ValueError），count(x) 统计次数。"
        ],
        "code": "nums = [3, 1, 4, 1, 5]\nnums.sort()\nprint(nums)                  # [1, 1, 3, 4, 5]\n\nnums.sort(reverse=True)\nprint(nums)                  # [5, 4, 3, 1, 1]\n\noriginal = [3, 1, 4]\nnew = sorted(original)\nprint(original, new)         # [3, 1, 4] [1, 3, 4]\n\nwords = [\"apple\", \"Pear\", \"banana\"]\nprint(sorted(words, key=str.lower))",
        "note": "一个经典的错误：print(nums.sort()) 输出 None，因为 sort 原地排序、不返回列表。要打印排序结果，先排序再 print，或直接用 sorted。另外 key 传的是函数名，不是调用结果：key=len 对，key=len() 错。"
      },
      {
        "h": "五、列表的复制：三种写法与深拷贝",
        "p": [
          "b = a 不是复制，只是多一个名字。真正的复制有三种常见写法：a[:]、list(a)、a.copy()，它们都是“浅拷贝”——只复制最外层。",
          "如果列表里还套着列表，浅拷贝会让内层列表仍然共享。要彻底独立，得用 copy.deepcopy()。考试一般不考 deepcopy，但会考“浅拷贝后改内层，原列表也变”这种输出题。"
        ],
        "code": "a = [1, 2]\nb = a[:]\nb.append(3)\nprint(a, b)          # [1, 2] [1, 2, 3]\n\nnested = [[1, 2], [3, 4]]\nshallow = nested[:]\nshallow[0].append(99)\nprint(nested)        # [[1, 2, 99], [3, 4]]，内层仍共享"
      }
    ],
    "pitfalls": [
      "把 sort() 的返回值当列表用，打印出 None。",
      "混淆 append 与 extend，嵌套出意料之外的结构。",
      "remove 删除的是第一个匹配项，不是所有。",
      "在遍历列表的同时删除元素，导致跳过元素。"
    ],
    "memory": "append 加一个，extend 摊开加，insert 插进去；del 按位删，pop 删并给，remove 按值删；sort 原地无返回，sorted 给新表。",
    "exercises": [
      {
        "kind": "choice",
        "prompt": "执行下面的代码，结果是：",
        "code": "ls = [1, 2]\nls.append([3, 4])\nprint(len(ls))",
        "options": [
          "2",
          "3",
          "4",
          "报错"
        ],
        "answer": 1,
        "explain": "append 把 [3, 4] 当成一个元素整体追加，列表变成 [1, 2, [3, 4]]，长度为 3。若要长度变 4，应使用 extend。"
      },
      {
        "kind": "choice",
        "prompt": "执行下面的代码后，result 与 ls 分别是：",
        "code": "ls = [3, 1, 2]\nresult = ls.sort()",
        "options": [
          "[1, 2, 3] 与 [1, 2, 3]",
          "None 与 [1, 2, 3]",
          "[1, 2, 3] 与 [3, 1, 2]",
          "None 与 [3, 1, 2]"
        ],
        "answer": 1,
        "explain": "sort() 原地排序并返回 None，所以 result 是 None，而 ls 已经被排成 [1, 2, 3]。想要新列表请用 sorted。"
      },
      {
        "kind": "output",
        "prompt": "运行下面的程序，输出什么？",
        "code": "ls = [10, 20, 30, 20]\nls.remove(20)\nprint(ls)\nprint(ls.pop(), ls)\nprint(ls.index(30))",
        "expected": "[10, 30, 20]\n20 [10, 30]\n1",
        "explain": "remove(20) 只删第一个 20，剩 [10, 30, 20]；pop() 删末尾并返回 20，剩 [10, 30]；此时 30 的下标是 1。补充一个易错点：如果这里写 index(20)，因为列表中已无 20，会抛 ValueError。"
      },
      {
        "kind": "coding",
        "prompt": "输入一串整数（空格分隔），去掉重复项并保持原有顺序，然后按降序输出。",
        "code": "nums = [int(x) for x in input(\"输入若干整数：\").split()]\n# 去重（保持顺序）后降序输出\n",
        "stdin": "5 3 5 7 3 9",
        "reference": "nums = [int(x) for x in input(\"输入若干整数：\").split()]\n\nunique = []\nfor n in nums:\n    if n not in unique:\n        unique.append(n)\n\nunique.sort(reverse=True)\nprint(unique)",
        "checklist": [
          "用 in 判断是否已经收集过，保证顺序",
          "不要直接用 set，因为 set 会打乱顺序",
          "sort(reverse=True) 实现降序"
        ],
        "explain": "输入 5 3 5 7 3 9 时输出 [9, 7, 5, 3]。如果要保持顺序又要去重，用“遍历 + in 判断”最稳妥；set 虽然能去重，但顺序不可控。"
      }
    ]
  },
  {
    "title": "元组与序列通用操作",
    "lead": "元组是“上了锁的列表”：一旦创建就不能改。它最适合承载一组固定搭配的数据，也常作为函数的多个返回值。这一节把序列的通用操作统一整理。",
    "goals": [
      "掌握元组的定义方式与单元素元组的写法",
      "说清可变与不可变的实际影响",
      "会用序列通用的 +、*、in、len、max、min、sum",
      "理解元组解包与函数返回多值的机制"
    ],
    "blocks": [
      {
        "h": "一、元组的定义：逗号才是关键",
        "p": [
          "元组用小括号定义，元素用逗号分隔。但真正决定它是元组的是逗号，不是括号：t = 1, 2 也是元组。单元素元组必须写成 (1,) 或 1,，写成 (1) 只是加了括号的整数。",
          "这一点在选择题里几乎必考：type((1)) 是 int，type((1,)) 才是 tuple。"
        ],
        "code": "t1 = (1, 2, 3)\nt2 = 1, 2, 3\nt3 = (1,)        # 单元素元组，逗号不能省\nt4 = (1)         # 这不是元组，是整数 1\n\nprint(type(t1), type(t3), type(t4))\nprint(len(t3), t1[0], t1[-1])",
        "note": "别写 type(1, 2, 3)：type 只接受一个参数，会报错。要看元组类型，先赋值再 type(t)；空元组只有一个写法：()。"
      },
      {
        "h": "二、不可变意味着什么",
        "p": [
          "元组创建后不能增删改元素：t[0] = 9 会报 TypeError。这带来两个好处：可以作为字典的键、可以作为集合的元素；也让数据更安全，避免被意外修改。",
          "但“不可变”只到第一层。如果元组里装着列表，列表本身仍然可以修改：t = ([1, 2], 3) 之后 t[0].append(3) 是合法的。这个细节常出现在判断题里。"
        ],
        "code": "t = (1, 2, 3)\n# t[0] = 9        # TypeError\n\nt2 = ([1, 2], 3)\nt2[0].append(99)\nprint(t2)         # ([1, 2, 99], 3)"
      },
      {
        "h": "三、序列的通用操作，一张表覆盖六种容器",
        "p": [
          "字符串、列表、元组都属于序列，共享同一批操作。集合与字典不支持索引和切片，但支持 len、in、遍历。"
        ],
        "table": {
          "head": [
            "操作",
            "含义",
            "示例"
          ],
          "rows": [
            [
              "x + y",
              "连接两个序列",
              "[1] + [2] → [1, 2]"
            ],
            [
              "x * n",
              "重复 n 次",
              "'ab' * 2 → 'abab'"
            ],
            [
              "x in s",
              "成员判断",
              "'th' in 'Python' → True"
            ],
            [
              "s[i]",
              "索引",
              "(1, 2)[1] → 2"
            ],
            [
              "s[i:j]",
              "切片",
              "[1, 2, 3][1:] → [2, 3]"
            ],
            [
              "len(s)",
              "长度",
              "len((1, 2)) → 2"
            ],
            [
              "max / min",
              "最大 / 最小",
              "max('abc') → 'c'"
            ],
            [
              "sum(s)",
              "求和（仅数值）",
              "sum([1, 2, 3]) → 6"
            ]
          ]
        }
      },
      {
        "h": "四、解包：元组最实用的地方",
        "p": [
          "把一个元组（或列表）直接拆给多个变量，叫解包。函数返回多个值时，本质上就是返回一个元组，调用处再解包。",
          "遍历字典的 items() 时写 for k, v in d.items()，也是解包在起作用；遍历二维列表写 for x, y in points，同理。"
        ],
        "code": "point = (3, 5)\nx, y = point\nprint(x, y)\n\ndef min_max(nums):\n    return min(nums), max(nums)\n\nlo, hi = min_max([4, 2, 9])\nprint(lo, hi)"
      },
      {
        "h": "五、元组的价值：能当字典的键",
        "p": [
          "元组不可变，所以它能做一件列表做不到的事：作为字典的键、作为集合的元素。",
          "只要元组里的每个元素都不可变，这个元组就可以当键；如果里面塞了列表，就不能再当键，这是选择题常设的陷阱。"
        ],
        "code": "pos = {(0, 0): \"原点\", (1, 2): \"点A\"}\nprint(pos[(1, 2)])\nprint((1, 2) in {(1, 2), (3, 4)})\n# bad = {[1, 2]: \"x\"}   # TypeError，列表不能作为集合元素"
      }
    ],
    "pitfalls": [
      "写 (1) 当作单元素元组，实际是整数。",
      "以为元组完全不可改，忽略内部可变元素。",
      "试图对元组 append，元组没有这个方法。",
      "sum() 用在字符串或含字符串的列表上，触发 TypeError。"
    ],
    "memory": "元组认逗号不认括号；单元素要写 (1,)；不可变到第一层，里面装列表照样能改；返回多值靠解包。",
    "exercises": [
      {
        "kind": "choice",
        "prompt": "执行下面的代码，输出结果是：",
        "code": "t = (2, 4, 6)\nt2 = t + (8,)\nprint(t2, t2[-1])",
        "options": [
          "(2, 4, 6, 8) 8",
          "(2, 4, 6) 6",
          "(2, 4, 6, 8) (8)",
          "报错"
        ],
        "answer": 0,
        "explain": "元组可以用 + 拼接成新元组，t + (8,) 得到 (2, 4, 6, 8)；t2[-1] 取最后一个元素 8。注意 (8,) 末尾的逗号表示单元素元组。"
      },
      {
        "kind": "choice",
        "prompt": "type((1)) 与 type((1,)) 的结果分别是：",
        "options": [
          "int 与 tuple",
          "tuple 与 tuple",
          "tuple 与 int",
          "int 与 int"
        ],
        "answer": 0,
        "explain": "(1) 只是加了括号的整数，类型是 int；(1,) 因为有逗号，才是单元素元组。"
      },
      {
        "kind": "output",
        "prompt": "运行下面的程序，输出什么？",
        "code": "t = (3, 1, 4, 1, 5)\nprint(len(t), t.count(1), t.index(4))\nprint(max(t), min(t), sum(t))\nprint(t[1:4])",
        "expected": "5 2 2\n5 1 14\n(1, 4, 1)",
        "explain": "长度 5，1 出现 2 次，4 首次出现在下标 2；最大 5、最小 1、和 14；切片 1:4 取下标 1~3，返回的仍是元组。"
      },
      {
        "kind": "fill",
        "prompt": "补全代码，用解包交换两个变量的值并输出：",
        "code": "a, b = 10, 20\n______\nprint(a, b)",
        "answers": [
          "a, b = b, a",
          "a,b=b,a"
        ],
        "display": "a, b = b, a",
        "explain": "右侧先组成元组 (20, 10)，再解包给 a、b。这是元组解包最经典的用法，不需要临时变量。"
      },
      {
        "kind": "choice",
        "prompt": "执行下面的代码，输出结果是：",
        "code": "t = (1, 2, 3, 4)\nprint(t[1:], len(t))",
        "options": [
          "(2, 3, 4) 4",
          "[2, 3, 4] 4",
          "(2, 3, 4) 3",
          "(1, 2, 3) 4"
        ],
        "answer": 0,
        "explain": "元组切片返回的仍是元组，t[1:] 取下标 1 及之后的元素，得到 (2, 3, 4)；len(t) 计算原元组长度，为 4。"
      }
    ]
  },
  {
    "title": "集合：去重与关系运算",
    "lead": "集合只有两个特点：元素不重复、无序。它不擅长“按位置取”，但特别擅长“去重”和“判断有没有”。并、交、差、对称差四个运算要分清。",
    "goals": [
      "掌握集合的定义与空集合的正确写法",
      "熟记并、交、差、对称差四个运算",
      "会用 add、remove、discard、pop 增删元素",
      "知道集合元素的类型限制"
    ],
    "blocks": [
      {
        "h": "一、定义：大括号 + 不重复 + 无序",
        "p": [
          "集合用大括号定义，元素不重复、无顺序，所以不能索引、不能切片。集合是无序的，打印顺序不一定与定义顺序一致，不要依赖它。",
          "空集合必须写 set()，因为 {} 是空字典。这是初学者最容易错的一处。"
        ],
        "code": "s = {1, 2, 3, 3, 2}\nprint(s)              # {1, 2, 3}\nprint(type(set()), type({}))\nprint(len(s), 2 in s)"
      },
      {
        "h": "二、四个集合运算",
        "p": [
          "并集 | 把两个集合的元素合起来（自动去重）；交集 & 取公共元素；差集 - 取“在左不在右”；对称差 ^ 取“只在其中一个集合里”的元素。",
          "对应的运算符和函数写法都有：union、intersection、difference、symmetric_difference。考试里见到 - 号要注意方向，A - B 与 B - A 结果不同。"
        ],
        "table": {
          "head": [
            "运算",
            "符号",
            "含义",
            "示例"
          ],
          "rows": [
            [
              "并集",
              "|",
              "两边的全部元素",
              "{1,2} | {2,3} = {1,2,3}"
            ],
            [
              "交集",
              "&",
              "两边都有的元素",
              "{1,2} & {2,3} = {2}"
            ],
            [
              "差集",
              "-",
              "在左不在右",
              "{1,2} - {2,3} = {1}"
            ],
            [
              "对称差",
              "^",
              "只在一侧出现",
              "{1,2} ^ {2,3} = {1,3}"
            ]
          ]
        }
      },
      {
        "h": "三、增删与判断",
        "p": [
          "add(x) 加一个元素；remove(x) 删指定元素，不存在会报 KeyError；discard(x) 删指定元素，不存在不报错；pop() 随机删一个并返回，集合为空时报 KeyError。",
          "判断关系用 <= 表示子集、>= 表示超集、isdisjoint 判断是否互斥（没有交集）。"
        ],
        "code": "s = {1, 2, 3}\ns.add(4)\ns.discard(99)          # 不报错\nprint(s, len(s))\n\na, b = {1, 2}, {1, 2, 3}\nprint(a <= b, a >= b, a.isdisjoint({9}))"
      },
      {
        "h": "四、集合的类型限制与去重技巧",
        "p": [
          "集合的元素必须是不可变类型：数字、字符串、元组可以，列表和字典不行。列表本身不能放进集合，但可以用 set(列表) 对列表里的元素去重。",
          "最常用的两个场景：用 set() 给列表去重；用集合做“两个名单的交集”这类匹配。注意去重后顺序丢失，如果要求保持原顺序，就得用“遍历 + in 判断”的老办法。"
        ],
        "code": "nums = [3, 1, 3, 2, 1]\nprint(set(nums))                 # 顺序不保证\nprint(sorted(set(nums)))         # 需要顺序就先排序\n\nteam_a = {\"小林\", \"小周\", \"小吴\"}\nteam_b = {\"小周\", \"小郑\"}\nprint(\"两个队都有的：\", team_a & team_b)",
        "note": "往集合里 add 列表会报 TypeError；集合元素必须是不可变类型，列表和字典都不行。"
      },
      {
        "h": "五、去重但保留顺序：集合做不到的事",
        "p": [
          "集合会自动去重，但它无序，用 set 去重后拿到的顺序不可控。题目要求“去重并保持原顺序”时，标准写法是借助字典：list(dict.fromkeys(ls))。",
          "原理很简单：字典的键唯一且保持插入顺序，把列表元素当键塞进去，再取出来就是去重保序的结果。"
        ],
        "code": "ls = [3, 1, 3, 2, 1]\nprint(list(set(ls)))                 # 顺序不可控\nprint(list(dict.fromkeys(ls)))       # [3, 1, 2]，保序去重\n\ns = set(ls)\nprint(len(s), 3 in s)",
        "note": "如果题目只要求“输出去重后的元素个数”，用 set 最省事：len(set(ls))。"
      }
    ],
    "pitfalls": [
      "用 {} 定义空集合，得到的是空字典。",
      "试图用 s[0] 取集合元素，集合不支持索引。",
      "把列表放进集合，会报 TypeError。",
      "以为 set 去重后还保持原顺序。"
    ],
    "memory": "空集合 set()，{} 是字典；并交差对称差 | & - ^；remove 找不到报错，discard 不报错。",
    "exercises": [
      {
        "kind": "choice",
        "prompt": "已知集合 A 和 B，下面两个表达式的结果分别是：",
        "code": "A = {1, 2, 3}\nB = {2, 3, 4}\nA - B\nA ^ B",
        "options": [
          "{1} 与 {1, 4}",
          "{4} 与 {1, 4}",
          "{1} 与 {2, 3}",
          "{1, 4} 与 {1}"
        ],
        "answer": 0,
        "explain": "差集 A - B 取在 A 中但不在 B 中的元素，得 {1}；对称差取只在一侧出现的元素，得 {1, 4}。"
      },
      {
        "kind": "choice",
        "prompt": "执行下面的代码，输出结果是：",
        "code": "s = {3, 1, 3, 2, 2}\ns.add(1)\nprint(len(s), sorted(s))",
        "options": [
          "3 [1, 2, 3]",
          "5 [1, 2, 2, 3, 3]",
          "4 [1, 1, 2, 3]",
          "报错"
        ],
        "answer": 0,
        "explain": "集合会自动去重，{3, 1, 3, 2, 2} 只有 3 个元素；add(1) 添加已存在的元素不会改变集合；sorted(s) 返回升序列表 [1, 2, 3]。"
      },
      {
        "kind": "output",
        "prompt": "运行下面的程序，输出什么？",
        "code": "a = {1, 2, 3, 4}\nb = {3, 4, 5}\nprint(len(a & b), len(a | b), len(a - b))\nprint(a.isdisjoint({7, 8}))",
        "expected": "2 5 2\nTrue",
        "explain": "交集 {3, 4} 有 2 个；并集 {1, 2, 3, 4, 5} 有 5 个；差集 {1, 2} 有 2 个；{7, 8} 与 a 无交集，isdisjoint 返回 True。"
      },
      {
        "kind": "coding",
        "prompt": "给定两个班级的报名名单（列表），输出同时报了名的人，以及只报了一个班的人。",
        "code": "class_a = [\"小林\", \"小周\", \"小吴\", \"小周\"]\nclass_b = [\"小周\", \"小郑\", \"小林\"]\n# 用集合求出交集与对称差\n",
        "reference": "class_a = [\"小林\", \"小周\", \"小吴\", \"小周\"]\nclass_b = [\"小周\", \"小郑\", \"小林\"]\n\na, b = set(class_a), set(class_b)\nprint(\"两个班都报：\", a & b)\nprint(\"只报一个班：\", a ^ b)\nprint(\"总人数：\", len(a | b))",
        "checklist": [
          "先把列表转成集合，自动去掉重复项",
          "交集 & 得到同时报名的人",
          "对称差 ^ 得到只报一个班的人",
          "并集 | 的长度就是总人数"
        ],
        "explain": "输出中集合的顺序不固定，写答案时要按元素本身核对，不要按顺序核对。这也是集合题最容易误判的地方。"
      },
      {
        "kind": "choice",
        "prompt": "执行下面的代码，输出结果是：",
        "code": "a = {1, 2, 3}\nb = {2, 3, 4}\nprint(a.issubset(b), a.isdisjoint({5, 6}))",
        "options": [
          "False True",
          "True False",
          "False False",
          "True True"
        ],
        "answer": 0,
        "explain": "a 中有元素 1 不在 b 中，所以 a 不是 b 的子集，issubset 返回 False；{5, 6} 与 a 没有公共元素，isdisjoint 返回 True。"
      }
    ]
  },
  {
    "title": "字典：键值映射与遍历",
    "lead": "字典是“按名字取值”的容器，一个键对一个值，查找速度几乎不受数据量影响。考试里最常见的两个坑：用不存在的键取值会报 KeyError，遍历时的顺序问题。",
    "goals": [
      "掌握字典的定义、访问、增改、删除",
      "分清 d[k] 与 d.get(k, 默认值)",
      "会用 keys、values、items 三种遍历",
      "知道字典键的类型限制与嵌套写法"
    ],
    "blocks": [
      {
        "h": "一、定义与基本操作",
        "p": [
          "字典是键值对的组合，写成 {键1: 值1, 键2: 值2}。键和值用冒号连接，键值对之间用逗号分隔。键必须唯一且不可变（字符串、数字、元组），值可以是任意类型。",
          "访问用 d[键]；赋值 d[键] = 值 时，键存在就修改，不存在就新增；删除用 del d[键] 或 d.pop(键)。空字典写 {}。"
        ],
        "code": "student = {\"181100001\": \"彭一\", \"181100002\": \"许二\"}\nprint(student[\"181100001\"])\n\nstudent[\"181100003\"] = \"王三\"     # 新增\nstudent[\"181100001\"] = \"彭一一\"   # 修改\nprint(student)\n\ndel student[\"181100002\"]\nprint(len(student))"
      },
      {
        "h": "二、d[k] 与 get 的区别",
        "p": [
          "用 d[键] 访问不存在的键，会抛 KeyError，程序直接中断。get(键, 默认值) 则安全得多：键存在返回对应值，不存在返回默认值，默认值不写就是 None。",
          "统计词频时这个区别非常关键：counts[word] = counts.get(word, 0) + 1 一行就能完成“有则加一、无则建一”，不需要先判断键是否存在。"
        ],
        "code": "d = {\"a\": 1}\nprint(d.get(\"a\"), d.get(\"b\"), d.get(\"b\", 0))\n\ncounts = {}\nfor ch in \"banana\":\n    counts[ch] = counts.get(ch, 0) + 1\nprint(counts)"
      },
      {
        "h": "三、三种遍历方式",
        "p": [
          "keys() 取所有键，values() 取所有值，items() 取所有键值对（每个元素是元组）。直接 for k in d 遍历的也是键。",
          "需要同时拿到键和值时，用 items() 配解包最自然：for k, v in d.items()。需要按值排序时，用 sorted(d.items(), key=lambda x: x[1])，这一句在成绩排名题里很好用。"
        ],
        "code": "score = {\"小林\": 92, \"小周\": 88, \"小吴\": 95}\n\nfor k in score:\n    print(k, end=\" \")\nprint()\n\nfor k, v in score.items():\n    print(k, v)\n\nprint(sorted(score.items(), key=lambda x: x[1], reverse=True))"
      },
      {
        "h": "四、字典的常用方法与嵌套",
        "p": [
          "in 判断的是键而不是值；update() 合并另一个字典；clear() 清空；setdefault(k, v) 在键不存在时设默认值。",
          "字典可以嵌套：班级 = {\"一班\": {\"人数\": 40, \"平均分\": 88}}。读取要一层层写，班级[\"一班\"][\"平均分\"]。JSON 数据、配置项都是这种结构。"
        ],
        "table": {
          "head": [
            "操作",
            "写法",
            "说明"
          ],
          "rows": [
            [
              "取值",
              "d[k]",
              "键不存在报 KeyError"
            ],
            [
              "安全取值",
              "d.get(k, 默认)",
              "键不存在返回默认值"
            ],
            [
              "增 / 改",
              "d[k] = v",
              "存在即改，不存在即增"
            ],
            [
              "删除",
              "del d[k] / d.pop(k)",
              "pop 可返回被删的值"
            ],
            [
              "判断键",
              "k in d",
              "判断的是键"
            ],
            [
              "遍历",
              "d.items()",
              "得到 (键, 值) 元组"
            ]
          ]
        }
      },
      {
        "h": "五、键必须是不可变类型：谁能当键",
        "p": [
          "字典的键必须是不可变数据类型：字符串、数字、元组都可以；列表、集合、字典等可变数据类型不行，因为它们在创建后还可以被修改。",
          "值没有任何限制，可以是列表、字典甚至函数。所以“字典套字典”“字典的值是列表”都很常见。"
        ],
        "code": "d = {\"name\": \"小林\", \"scores\": [90, 85]}\nd[(\"2026\", \"期末\")] = 92          # 元组做键\nprint(d[\"scores\"][0])\nprint(d[(\"2026\", \"期末\")])\n\n# d[[1, 2]] = 3                   # TypeError，列表不能作为键"
      },
      {
        "h": "六、计数套路：get 与“字典当计数器”",
        "p": [
          "统计词频、统计票数，标准写法是 d[k] = d.get(k, 0) + 1。get 的第二个参数是“键不存在时的默认值”，这样第一次遇到也能从 0 开始加。",
          "另一种更省事的写法是 collections.Counter，但它要 import，课程作业里用 get 的写法最稳、最容易看懂。"
        ],
        "code": "text = \"苹果 香蕉 苹果 梨 苹果\"\ncount = {}\n\nfor word in text.split():\n    count[word] = count.get(word, 0) + 1\n\nprint(count)\nprint(count.get(\"西瓜\", 0))\n\nfor k, v in count.items():\n    print(k, v)",
        "note": "不要写 count[word] += 1 就直接上：键不存在时 KeyError。要么先用 get 兜底，要么先 count[word] = 0。"
      }
    ],
    "pitfalls": [
      "用 d[不存在的键] 取值，直接 KeyError 中断程序。",
      "用 in 判断值是否存在，实际判断的是键。",
      "以为字典有序可用下标访问，d[0] 取的是键 0 而不是第一个元素。",
      "把列表当键，会报 TypeError。"
    ],
    "memory": "键值对用冒号，键唯一且不可变；取值怕报错就用 get；遍历 items 解包拿键值。",
    "exercises": [
      {
        "kind": "choice",
        "prompt": "执行下面的代码，输出是：",
        "code": "d = {\"a\": 1}\nprint(d.get(\"b\"))",
        "options": [
          "报错 KeyError",
          "None",
          "0",
          "''"
        ],
        "answer": 1,
        "explain": "get 在键不存在时返回默认值，没写默认值就是 None，不会报错。若写 d[\"b\"] 才会抛 KeyError。"
      },
      {
        "kind": "choice",
        "prompt": "下列不能作为字典键的是：",
        "options": [
          "字符串 'name'",
          "整数 101",
          "元组 (1, 2)",
          "列表 [1, 2]"
        ],
        "answer": 3,
        "explain": "字典的键必须是不可变数据类型。列表可变，不能作为键；元组不可变，可以作键。"
      },
      {
        "kind": "output",
        "prompt": "运行下面的程序，输出什么？",
        "code": "d = {\"a\": 1, \"b\": 2}\nd[\"c\"] = 3\nprint(len(d), \"a\" in d, 1 in d)\nprint(list(d.keys()))\n\ncounts = {}\nfor ch in \"hello\":\n    counts[ch] = counts.get(ch, 0) + 1\nprint(counts[\"l\"])",
        "expected": "3 True False\n['a', 'b', 'c']\n2",
        "explain": "新增 c 后长度为 3；in 判断键，所以 \"a\" 为 True、数字 1 为 False；letters 里 l 出现 2 次。"
      },
      {
        "kind": "coding",
        "prompt": "输入一句英文，统计每个单词出现的次数，按次数从高到低输出（次数相同按单词字母序）。",
        "code": "sentence = input(\"请输入一句英文：\")\n# 拆分单词、统计次数、排序输出\n",
        "stdin": "the cat and the dog and the bird",
        "reference": "sentence = input(\"请输入一句英文：\")\n\ncounts = {}\nfor word in sentence.split():\n    counts[word] = counts.get(word, 0) + 1\n\nitems = sorted(counts.items(), key=lambda x: (-x[1], x[0]))\nfor word, n in items:\n    print(word, n)",
        "checklist": [
          "split() 拆分单词",
          "get(word, 0) + 1 完成计数",
          "排序键写成 (-次数, 单词) 可同时满足“次数降序、字母升序”",
          "items() 配解包输出"
        ],
        "explain": "输入 the cat and the dog and the bird 时，the 与 and 各 3 次，and 的字母序在前，所以先输出 and。这种“双重排序”是词频题的进阶要求，用元组作排序键最简洁。"
      }
    ]
  }
]);
})();
