/* functions：内容数据 */
(function () {
  const C = window.PY_COURSE;

  C.register("functions", [
  {
    "title": "函数：给逻辑一个名字",
    "lead": "函数是“一段有名字、能重复用的语句组”。它把“做什么”和“怎么做”分开：调用的人只关心名字和参数，不需要关心里面的细节。这就是抽象的第一次实践。",
    "goals": [
      "掌握 def 定义函数的语法",
      "说出函数调用的四个步骤",
      "分清有参数 / 无参数、有返回值 / 无返回值四种形态",
      "理解为什么要用函数而不是复制粘贴"
    ],
    "blocks": [
      {
        "h": "一、定义与调用：两件事必须分开",
        "p": [
          "定义函数用 def：def 函数名(参数列表): 换行缩进写函数体，需要返回结果时用 return。定义只是“登记”，不会执行里面的代码。",
          "调用函数写 函数名(参数列表)，这时才会真的执行函数体。这一条看着简单，但考试里常有“定义了却没调用，为什么没输出”的题。"
        ],
        "code": "def sing():\n    print(\"祝你生日快乐\")\n    print(\"祝你生日快乐\")\n\nsing()      # 调用才会执行\nsing()"
      },
      {
        "h": "二、调用的四个步骤",
        "p": [
          "PPT 里把调用过程拆成四步，很值得记住，因为它是理解参数传递和作用域的基础。"
        ],
        "list": [
          "① 调用程序在调用处暂停执行。",
          "② 把实参的值依次赋给函数的形参。",
          "③ 执行函数体语句。",
          "④ 遇到 return 或函数体结束，给出返回值，程序回到暂停处继续执行。"
        ],
        "note": "第 ② 步就是“传参”的本质：形参是一批新的局部变量，它们的初始值来自实参。所以函数内部改形参，改不到外面的实参（可变对象除外）。"
      },
      {
        "h": "三、四种形态：按“有没有参数、有没有返回值”组合",
        "p": [
          "这是最实用的分类法，因为调用写法完全由它决定。"
        ],
        "table": {
          "head": [
            "形态",
            "定义",
            "调用",
            "例子"
          ],
          "rows": [
            [
              "无参数无返回",
              "def f():",
              "f()",
              "打印一首诗"
            ],
            [
              "有参数无返回",
              "def f(x):",
              "f(3)",
              "打印温度是否正常"
            ],
            [
              "无参数有返回",
              "def f(): return 值",
              "r = f()",
              "生成随机验证码"
            ],
            [
              "有参数有返回",
              "def f(x, y): return 值",
              "r = f(3, 4)",
              "求两个数的和"
            ]
          ]
        },
        "code": "def hello():\n    print(\"你好\")\n\ndef greet(name):\n    print(\"你好，\" + name)\n\ndef get_pi():\n    return 3.14159\n\ndef add(a, b):\n    return a + b\n\nhello()\ngreet(\"小林\")\nprint(get_pi())\nprint(add(3, 4))"
      },
      {
        "h": "四、为什么必须用函数",
        "p": [
          "理由不只是“少写几行”。函数带来三个实际好处：可重用（写一次到处调）、可维护（改一处全局生效）、可测试（单独验证一小段逻辑）。",
          "期末的编程题里，凡是出现“编写一个函数实现……”，就一定要真的写 def，不能在主程序里直接算完。判卷会按“是否有函数定义、是否 return”给分。"
        ]
      },
      {
        "h": "五、函数名也是变量，可以当参数传递",
        "p": [
          "def 做的事和赋值很像：创建一个函数对象，再把名字绑上去。所以函数名可以当值传递，可以放进列表，也可以当参数交给别的函数。",
          "这也是后面 GUI 里 command=calc 能工作的原因——calc 是一个函数对象，不是调用结果。"
        ],
        "code": "def greet():\n    print(\"你好\")\n\nsay = greet        # 不起新名字，只是多一个标签\nsay()              # 你好\n\ndef run_twice(func):\n    func()\n    func()\n\nrun_twice(greet)   # 打印两次\n\nprint(type(greet)) # <class 'function'>",
        "note": "greet 是函数对象，greet() 是调用。写 command=greet 是交对象，写 command=greet() 是交返回值，后者通常在点击前就执行完了。"
      },
      {
        "h": "补充：lambda 匿名函数",
        "p": [
          "lambda 用来临时写一个没有名字的小函数，语法是 lambda 参数: 表达式。它和 def 一样会产生函数对象，可以赋给变量，也可以直接作为参数传给别的函数。",
          "lambda 冒号后面只能写一个表达式，不能放多行语句；适合只有一行的简单处理，逻辑稍复杂时用 def 定义普通函数会更清楚。"
        ],
        "code": "square = lambda x: x * x\nprint(square(5))                 # 25\n\ndef apply(func, value):\n    return func(value)\n\nprint(apply(lambda x: x + 10, 3))  # 13\n\nnums = [1, 3, 2]\nnums.sort(key=lambda x: -x)      # 按从大到小排序\nprint(nums)                      # [3, 2, 1]",
        "note": "看到 lambda 时，把它理解成“写在表达式里的小函数”即可；自己写代码时优先用 def，可读性更好。"
      },
      {
        "h": "六、文档字符串：写在 def 下面的第一行",
        "p": [
          "函数体第一行的三引号字符串叫文档字符串（docstring），它不参与执行，但会被保存下来，用 help() 就能看到。",
          "写清“做什么、参数是什么、返回什么”，是让别人（和几周后的自己）看懂函数的最低成本。考试不查格式，但写上一行能体现思路。"
        ],
        "code": "def area(r):\n    \"\"\"返回半径为 r 的圆面积。\"\"\"\n    return 3.14159 * r * r\n\nprint(area(2))\nprint(area.__doc__)"
      }
    ],
    "pitfalls": [
      "定义了函数但没调用，程序没有任何输出。",
      "def 那行忘了冒号，或函数体没缩进。",
      "把函数名当变量打印，输出的是内存地址而不是结果。",
      "在函数定义前就调用（其实 Python 允许，只要调用发生在定义执行之后）。"
    ],
    "memory": "def 登记，调用才跑；四步走：暂停、赋值、执行、返回；四形态：参数有无、返回有无。",
    "exercises": [
      {
        "kind": "choice",
        "prompt": "关于函数定义与调用，下列说法正确的是：",
        "options": [
          "定义函数时函数体立即执行",
          "函数定义后必须调用才会执行函数体",
          "函数名必须与文件名相同",
          "函数只能被调用一次"
        ],
        "answer": 1,
        "explain": "def 只是把函数体“登记”下来，不执行。只有调用（写函数名加括号）时才会执行函数体，且可以调用任意多次。"
      },
      {
        "kind": "choice",
        "prompt": "执行下面的代码，输出结果是：",
        "code": "def double(x):\n    return x * 2\n\nprint(double(3) + double(4))",
        "options": [
          "12",
          "14",
          "24",
          "报错"
        ],
        "answer": 1,
        "explain": "double(3) 返回 6，double(4) 返回 8，相加得到 14。函数调用出现在表达式里时，会先用返回值参与运算。"
      },
      {
        "kind": "output",
        "prompt": "运行下面的程序，输出什么？",
        "code": "def show(x):\n    print(\"执行\", x)\n\nprint(\"开始\")\nshow(1)\nshow(2)\nprint(\"结束\")",
        "expected": "开始\n执行 1\n执行 2\n结束",
        "explain": "顺序结构先打印“开始”，两次调用分别打印“执行 1”“执行 2”，最后打印“结束”。函数体的执行位置就在调用处。"
      },
      {
        "kind": "coding",
        "prompt": "定义一个函数 print_line(n)，打印 n 个短横线组成的一行；再在主程序里调用它打印分隔线。",
        "code": "def print_line(n):\n    pass   # 请补充函数体\n\nprint_line(20)\nprint(\"成绩单\")\nprint_line(20)",
        "reference": "def print_line(n):\n    print(\"-\" * n)\n\nprint_line(20)\nprint(\"成绩单\")\nprint_line(20)",
        "checklist": [
          "函数体要缩进",
          "字符串乘法生成 n 个短横线",
          "主程序里按顺序调用两次"
        ],
        "explain": "这是最基础的“有参数无返回”形态。如果希望函数返回字符串而不是直接打印，就写 return \"-\" * n，调用处再 print。"
      },
      {
        "kind": "choice",
        "prompt": "关于函数中的 return 语句，下列说法正确的是：",
        "options": [
          "函数中只能有一个 return 语句",
          "return 可以返回多个值，实际得到的是元组",
          "没有 return 的函数调用后会报错",
          "return 后面的代码仍会在本次调用中继续执行"
        ],
        "answer": 1,
        "explain": "一个函数可以有多个 return，但每次调用遇到 return 就结束并返回；返回多个值时，Python 会把它们打包成元组；没有 return 的函数返回 None，不会报错。"
      }
    ]
  },
  {
    "title": "参数：形参与实参",
    "lead": "形参是函数定义时的“占位符”，实参是调用时真正传进去的值。位置参数、关键字参数、默认参数、可变长参数，四种写法对应四种传参需求。",
    "goals": [
      "分清形参与实参",
      "掌握位置传参与关键字传参的规则",
      "知道默认参数为什么必须放最后",
      "会写 *args 与 **kwargs"
    ],
    "blocks": [
      {
        "h": "一、形参与实参：名字与值的对应",
        "p": [
          "定义 def area(r): 里的 r 是形参，它没有具体值，只表示“这里要接收一个参数”。调用 area(2) 时，2 是实参，调用瞬间把 2 赋给 r。",
          "所以函数内部的 r 是一个全新的局部变量。传整数、字符串这类不可变对象时，函数里怎么改都不影响外面；传列表、字典这类可变对象时，函数里 append 就会改到外面。"
        ],
        "code": "def add(a, b):\n    a = a + 1          # 只改形参，不影响外部\n    return a + b\n\nx = 10\nprint(add(x, 5), x)    # 16 10"
      },
      {
        "h": "二、位置传参与关键字传参",
        "p": [
          "位置传参按顺序一一对应：add(3, 4) 里 3 给 a、4 给 b。关键字传参按名字对应：add(b=4, a=3)，顺序可以打乱。",
          "两种可以混用，但位置参数必须写在关键字参数前面。写成 add(a=3, 4) 会报 SyntaxError。"
        ],
        "code": "def info(name, age, city):\n    print(name, age, city)\n\ninfo(\"小林\", 20, \"上海\")\ninfo(city=\"上海\", name=\"小林\", age=20)\ninfo(\"小林\", age=20, city=\"上海\")\n# info(age=20, \"小林\", \"上海\")   # 语法错误"
      },
      {
        "h": "三、默认参数：必须放在最后",
        "p": [
          "定义时给参数一个默认值，调用时就可以不传：def greet(name, msg=\"你好\")。不传 msg 时用默认值，传了就覆盖。",
          "为什么默认参数必须放最后？因为位置传参按顺序填，如果默认参数在前面，后面的参数就没法只传一部分。Python 直接把这个规定写进了语法：非默认参数不能跟在默认参数后面。",
          "还有一个陷阱：默认值只在定义时计算一次。如果默认值是列表，多次调用会共用同一个列表，导致结果累积。正确做法是用 None 占位，在函数里再创建。"
        ],
        "code": "def greet(name, msg=\"你好\"):\n    print(msg + \"，\" + name)\n\ngreet(\"小林\")\ngreet(\"小林\", \"早上好\")\n\ndef bad(item, box=[]):        # 不要这么写\n    box.append(item)\n    return box\n\nprint(bad(1), bad(2))          # [1, 2] [1, 2]，共用同一个列表\n\ndef good(item, box=None):\n    if box == None:\n        box = []\n    box.append(item)\n    return box\n\nprint(good(1), good(2))        # [1] [2]"
      },
      {
        "h": "四、可变长参数：*args 与 **kwargs",
        "p": [
          "参数名前加一个星号，表示它可以接收任意多个位置参数，函数内部把它当成元组。加两个星号，表示接收任意多个关键字参数，函数内部当成字典。",
          "规则只有一条：带星号的参数必须放在参数列表最后（*args 在 **kwargs 之前）。调用时，多余的位置参数进 args，多余的关键字参数进 kwargs。"
        ],
        "code": "def total(*args):\n    print(\"收到：\", args)\n    s = 0\n    for x in args:\n        s += x\n    return s\n\nprint(total(1, 2, 3))\nprint(total())\n\ndef show(**kwargs):\n    for k, v in kwargs.items():\n        print(k, \"=\", v)\n\nshow(name=\"小林\", age=20)\n\ndef mixed(a, *args, **kwargs):\n    print(a, args, kwargs)\n\nmixed(1, 2, 3, x=10, y=20)",
        "note": "期末题里出现过 pr_series(1,2,3,4,5,6,x=10,y=20,z=30) 这种调用，考的就是“位置参数进 args、关键字参数进 kwargs”。"
      },
      {
        "h": "五、参数传递：传的是引用",
        "p": [
          "Python 既不是“值传递”也不是“引用传递”，而是“传对象引用”。函数内重新赋值不会影响外面，但原地修改可变对象会影响外面。",
          "判断口诀：看到 x = ...（重新绑定名字）不影响外部；看到 x.append(...) / x[0] = ...（原地修改）会影响外部。"
        ],
        "code": "def rebind(n):\n    n = 100          # 只是让局部名字指向新对象\n\ndef mutate(ls):\n    ls.append(100)   # 原地修改，外部可见\n\na = 1\nrebind(a)\nprint(a)             # 1\n\nb = [1]\nmutate(b)\nprint(b)             # [1, 100]"
      }
    ],
    "pitfalls": [
      "把默认参数写在普通参数前面，直接语法错误。",
      "用列表当默认值，多次调用结果互相污染。",
      "位置参数写在关键字参数后面，报 SyntaxError。",
      "以为函数内修改形参能改到外部的整数或字符串。"
    ],
    "memory": "形参占位，实参给值；位置按顺序，关键字按名字；默认值靠后放，星号收多余。",
    "exercises": [
      {
        "kind": "choice",
        "prompt": "执行下面的代码，输出结果是：",
        "code": "def book(title, days=7, floor=\"3楼\"):\n    print(title, days, floor)\n\nbook(\"Python入门\", floor=\"5楼\")",
        "options": [
          "Python入门 7 3楼",
          "Python入门 7 5楼",
          "Python入门 5楼 3楼",
          "报错，缺少参数"
        ],
        "answer": 1,
        "explain": "没有传 days，所以使用默认值 7；floor 用关键字参数指定为“5楼”，覆盖默认值，输出 Python入门 7 5楼。"
      },
      {
        "kind": "choice",
        "prompt": "关于下面的函数定义，下列说法正确的是：",
        "code": "def f(*args, **kwargs):\n    pass",
        "options": [
          "args 是列表，kwargs 是字典",
          "args 是元组，kwargs 是字典",
          "args 是字典，kwargs 是元组",
          "两者都是列表"
        ],
        "answer": 1,
        "explain": "一个星号收集位置参数，得到元组；两个星号收集关键字参数，得到字典。这是 Python 的固定规则。"
      },
      {
        "kind": "output",
        "prompt": "运行下面的程序，输出什么？",
        "code": "def f(a, b=10, *args):\n    print(a, b, args)\n\nf(1)\nf(1, 2)\nf(1, 2, 3, 4)",
        "expected": "1 10 ()\n1 2 ()\n1 2 (3, 4)",
        "explain": "第一次只传 a，b 取默认值 10，args 为空元组；第二次 b 被覆盖为 2；第三次多出的 3、4 进入 args。"
      },
      {
        "kind": "coding",
        "prompt": "定义一个函数 stats(*nums)，返回这组数的个数、总和、平均值（保留两位小数）；没有传参时返回 0, 0, 0。",
        "code": "def stats(*nums):\n    pass\n\nprint(stats(1, 2, 3, 4))\nprint(stats())",
        "reference": "def stats(*nums):\n    if len(nums) == 0:\n        return 0, 0, 0\n    total = 0\n    for x in nums:\n        total += x\n    return len(nums), total, round(total / len(nums), 2)\n\nprint(stats(1, 2, 3, 4))\nprint(stats())",
        "checklist": [
          "用 *nums 接收任意个位置参数",
          "先处理空的情况，避免除以 0",
          "返回多个值时用逗号分隔，本质是元组",
          "平均值用 round 保留两位"
        ],
        "explain": "输出 (4, 10, 2.5) 与 (0, 0, 0)。这个函数同时演示了可变长参数和返回多值两个考点。"
      },
      {
        "kind": "output",
        "prompt": "运行下面的程序，输出什么？",
        "code": "def add(item, box=[]):\n    box.append(item)\n    return box\n\nprint(add(1))\nprint(add(2))",
        "expected": "[1]\n[1, 2]",
        "explain": "默认值 [] 只在定义时创建一次，两次调用共用同一个列表，所以第二次是在 [1] 的基础上再加 2。正确写法是默认值用 None。"
      }
    ]
  },
  {
    "title": "返回值与作用域",
    "lead": "return 有两个作用：把值交回调用处，并立即结束函数。作用域决定一个变量能被谁看见——理解这两件事，才能读懂稍微复杂一点的程序。",
    "goals": [
      "掌握 return 的返回值语义与提前结束特性",
      "知道没写 return 时函数返回 None",
      "分清局部变量与全局变量",
      "知道什么时候需要 global"
    ],
    "blocks": [
      {
        "h": "一、return：交回结果，同时结束函数",
        "p": [
          "return 后面的表达式会被求值并作为函数的结果。执行到 return，函数立刻结束，后面的语句不再执行。这一点常用来写“提前退出”的分支。",
          "如果没有 return，或者只写 return（不带值），函数返回 None。print 和 return 的区别要分清：print 是显示在屏幕上，return 是把值交给调用者，可以再参与计算。"
        ],
        "code": "def check(score):\n    if score < 0:\n        return \"无效\"\n    if score >= 60:\n        return \"及格\"\n    return \"不及格\"\n\nprint(check(-5), check(80), check(50))\n\ndef no_return():\n    print(\"只打印，不返回\")\n\nr = no_return()\nprint(r)          # None"
      },
      {
        "h": "二、返回多个值：本质是元组",
        "p": [
          "return a, b 返回的是一个元组，调用处可以用解包接收，也可以当元组整体使用。",
          "注意不要用 return a, b 又期望得到两个独立变量而不解包。x = f() 拿到的是元组，x[0]、x[1] 才是两个值。"
        ],
        "code": "def divmod_like(a, b):\n    return a // b, a % b\n\nq, r = divmod_like(17, 5)\nprint(q, r)          # 3 2\n\nresult = divmod_like(17, 5)\nprint(result, result[0])"
      },
      {
        "h": "三、作用域：谁能看见谁",
        "p": [
          "函数内部定义的变量是局部变量，只在函数内有效；函数外部定义的变量是全局变量，函数里可以读取，但直接赋值不会改到全局那个。",
          "规则叫 LEGB：局部（Local）→ 嵌套（Enclosing）→ 全局（Global）→ 内置（Built-in）。查找名字时按这个顺序，找不到就报 NameError。"
        ],
        "code": "count = 0\n\ndef show():\n    print(count)      # 可以读全局变量\n\ndef add_one():\n    count = 1         # 这里创建了一个新的局部变量\n    print(count)\n\nshow()\nadd_one()\nprint(count)          # 仍是 0"
      },
      {
        "h": "四、global：确实要改全局变量时",
        "p": [
          "如果函数内部确实要修改全局变量，必须用 global 声明。不声明就直接赋值，Python 会认为你要创建局部变量。",
          "编程题里更推荐的做法是“用参数传入、用返回值传出”，避免依赖全局状态。这样函数可以独立测试，也不容易出 bug。"
        ],
        "code": "total = 0\n\ndef add(n):\n    global total\n    total += n\n\nadd(5)\nadd(3)\nprint(total)          # 8"
      },
      {
        "h": "五、什么时候函数返回 None",
        "p": [
          "三种情况会拿到 None：函数体里根本没有 return；写了 return 但后面没跟值；执行路径没走到任何 return（比如 if 分支里才有 return）。",
          "看到题目问“这段代码输出什么”，而函数又忘了 return，答案往往是 None——这是输出题最常见的“陷阱答案”。"
        ],
        "code": "def f1():\n    pass\n\ndef f2():\n    return\n\ndef f3(n):\n    if n > 0:\n        return \"正数\"\n\nprint(f1())    # None\nprint(f2())    # None\nprint(f3(-1))  # None"
      }
    ],
    "pitfalls": [
      "在函数里 print 了结果却忘了 return，调用处拿到 None。",
      "return 之后还写语句，那些语句永远不会执行。",
      "在函数里给全局变量赋值却忘了 global，结果外面的值没变。",
      "把返回值当字符串直接拼接，忘了先 str()。"
    ],
    "memory": "return 交值又收工，没有 return 给 None；局部看不见外面，要改全局先声明。",
    "exercises": [
      {
        "kind": "choice",
        "prompt": "执行下面的代码后，输出是：",
        "code": "def f():\n    print(1)\n\nr = f()\nprint(r)",
        "options": [
          "1 与 1",
          "1 与 None",
          "None 与 None",
          "报错"
        ],
        "answer": 1,
        "explain": "函数里只有 print，没有 return，所以先打印 1，函数返回 None；随后 print(r) 输出 None。"
      },
      {
        "kind": "choice",
        "prompt": "关于函数作用域，下列说法正确的是：",
        "options": [
          "函数内部可以随意修改全局变量的值",
          "局部变量在函数外部也能访问",
          "函数内部可以读取全局变量，但要修改需用 global 声明",
          "global 声明的变量只在函数内有效"
        ],
        "answer": 2,
        "explain": "读取全局变量不需要声明；修改（赋值）才需要 global。局部变量出了函数就失效，global 声明的正是那个全局变量本身。"
      },
      {
        "kind": "output",
        "prompt": "运行下面的程序，输出什么？",
        "code": "x = 10\n\ndef change():\n    x = 20\n    return x\n\nprint(change())\nprint(x)\n\ny = [1, 2]\ndef modify():\n    y.append(3)\n\nmodify()\nprint(y)",
        "expected": "20\n10\n[1, 2, 3]",
        "explain": "函数内的 x = 20 是局部变量，返回 20 但不影响全局 x（仍是 10）。列表是可变对象，函数内 append 直接改的就是全局那个列表。"
      },
      {
        "kind": "fill",
        "prompt": "补全函数，使其返回两个数的较大值：",
        "code": "def bigger(a, b):\n    if a > b:\n        ______ a\n    return b",
        "answers": [
          "return"
        ],
        "display": "return",
        "explain": "满足条件就提前返回 a 并结束函数；否则执行到最后的 return b。这种“提前返回”的写法比嵌套 if-else 更清爽。"
      },
      {
        "kind": "output",
        "prompt": "运行下面的程序，输出什么？",
        "code": "def f(n):\n    if n > 0:\n        return \"正数\"\n\nprint(f(1))\nprint(f(-1))",
        "expected": "正数\nNone",
        "explain": "n = 1 时走 if 分支返回“正数”；n = -1 时没有分支命中，函数执行到末尾自然返回 None，所以打印 None。"
      }
    ]
  },
  {
    "title": "递归：函数调用自己",
    "lead": "递归是“把大问题交给同类的更小问题”，必须有终止条件，否则会无限调用直到栈溢出。课程里递归主要用于阶乘、斐波那契、汉诺塔这类天然自相似的问题。",
    "goals": [
      "写出含终止条件的递归函数",
      "说清递归的两要素：终止条件与递推关系",
      "会追踪递归调用过程",
      "知道递归的代价与替代方案"
    ],
    "blocks": [
      {
        "h": "一、递归的两个必备零件",
        "p": [
          "① 终止条件（基准情形）：什么时候直接给出答案，不再调用自己。② 递推关系：n 的问题如何化成 n-1 的问题。缺了第一个就是无限递归，Python 会抛 RecursionError。",
          "阶乘是最标准的例子：n! = n × (n-1)!，而 0! 和 1! 都等于 1，这就是终止条件。"
        ],
        "code": "def factorial(n):\n    if n == 0 or n == 1:      # 终止条件\n        return 1\n    return n * factorial(n - 1)  # 递推关系\n\nprint(factorial(5))            # 120"
      },
      {
        "h": "二、调用过程：先一路向下，再一路回填",
        "p": [
          "factorial(3) 的执行顺序是：3 调用 factorial(2)，2 调用 factorial(1)，1 命中终止条件返回 1；然后 2 拿到 1 算出 2，3 拿到 2 算出 6。",
          "所以递归不是“同时展开”，而是“先压栈到底，再逐层返回”。理解这一点，才能算对递归的返回值和调用次数。"
        ],
        "code": "def factorial(n):\n    print(\"进入\", n)\n    if n == 1:\n        print(\"返回\", 1)\n        return 1\n    result = n * factorial(n - 1)\n    print(\"返回\", result)\n    return result\n\nprint(factorial(3))"
      },
      {
        "h": "三、两个经典例子",
        "p": [
          "斐波那契数列：第 1、2 项为 1，之后每项等于前两项之和。递归写法直观，但重复计算严重，n 稍大就慢得离谱。",
          "汉诺塔：把 n 个盘子从 A 移到 C，借助 B。思路是“先把上面 n-1 个移到 B，把最大的移到 C，再把 n-1 个从 B 移到 C”。递归代码只有几行，却是算法课的经典。"
        ],
        "code": "def fib(n):\n    if n <= 2:\n        return 1\n    return fib(n - 1) + fib(n - 2)\n\nfor i in range(1, 9):\n    print(fib(i), end=\" \")\nprint()\n\ndef hanoi(n, a, b, c):\n    if n == 1:\n        print(a, \"->\", c)\n        return\n    hanoi(n - 1, a, c, b)\n    print(a, \"->\", c)\n    hanoi(n - 1, b, a, c)\n\nhanoi(3, \"A\", \"B\", \"C\")"
      },
      {
        "h": "四、递归的代价：什么时候别用",
        "p": [
          "每次递归调用都要占用栈空间，层数太深会 RecursionError（默认上限约 1000 层）。此外递归常有大量重复计算，效率不如循环。",
          "能用循环写的简单问题，优先用循环。递归真正的价值在于“问题结构本身就是递归的”，比如树的遍历、分治算法，这时用循环反而绕。"
        ]
      },
      {
        "h": "五、递归与循环：同一件事的两种写法",
        "p": [
          "能用循环写的，几乎都能用递归写，反之亦然。选择标准很简单：问题本身是“规模缩小后的同一个问题”，递归写起来更自然；只是重复做 N 次，循环更省资源。",
          "阶乘、斐波那契、汉诺塔、目录遍历属于前者；累加、计数、遍历列表属于后者。"
        ],
        "code": "def fact_loop(n):\n    result = 1\n    for i in range(1, n + 1):\n        result *= i\n    return result\n\ndef fact_rec(n):\n    if n == 1:\n        return 1\n    return n * fact_rec(n - 1)\n\nprint(fact_loop(5), fact_rec(5))"
      },
      {
        "h": "六、递归的边界：RecursionError",
        "p": [
          "Python 默认限制递归深度约 1000 层，超过就抛 RecursionError。所以“求第 100 项斐波那契”这种题，递归不但慢，还可能直接崩。",
          "两个必查的点：有没有终止条件（base case）；每次递归规模有没有真的变小。少任何一个都会栈溢出。"
        ],
        "code": "def down(n):\n    if n == 0:\n        return\n    down(n - 1)\n\ndown(500)     # 正常\n# down(5000)  # RecursionError: maximum recursion depth exceeded",
        "note": "斐波那契的朴素递归复杂度是指数级，n 到 35 就明显卡；改用循环或加缓存才能算大数。"
      }
    ],
    "pitfalls": [
      "忘记写终止条件，无限递归。",
      "终止条件写在调用之后，导致永远走不到。",
      "递归里修改了不该改的全局变量，结果层层叠加出错。",
      "用递归算较大的斐波那契数，程序卡死（重复计算）。"
    ],
    "memory": "递归两件套：终止条件 + 递推关系；先压栈到底，再逐层回填；层数太深会溢出。",
    "exercises": [
      {
        "kind": "choice",
        "prompt": "递归函数必须具备的要素是：",
        "options": [
          "循环语句",
          "终止条件与递推关系",
          "全局变量",
          "返回值必须是列表"
        ],
        "answer": 1,
        "explain": "递归必须能在某个情形下直接给出答案（终止条件），否则会无限调用；同时要有把问题规模缩小的递推关系。"
      },
      {
        "kind": "choice",
        "prompt": "已知递归函数 factorial 的定义如下，factorial(4) 的返回值是：",
        "code": "def factorial(n):\n    if n == 1:\n        return 1\n    return n * factorial(n - 1)\n\nfactorial(4)",
        "options": [
          "12",
          "24",
          "16",
          "4"
        ],
        "answer": 1,
        "explain": "4 × 3 × 2 × 1 = 24。递归展开为 4*factorial(3) = 4*3*factorial(2) = 4*3*2*factorial(1) = 24。"
      },
      {
        "kind": "output",
        "prompt": "运行下面的程序，输出什么？",
        "code": "def f(n):\n    if n == 0:\n        return 0\n    return n + f(n - 1)\n\nprint(f(4))\nprint(f(1))",
        "expected": "10\n1",
        "explain": "f(4) = 4+3+2+1+0 = 10；f(1) = 1 + f(0) = 1。这个递归其实就是求 0 到 n 的和。"
      },
      {
        "kind": "coding",
        "prompt": "用递归实现：把一个正整数倒序输出（例如输入 1234，输出 4321），并求各位数字之和。",
        "code": "def reverse_num(n):\n    # 请用递归实现\n    pass\n\nn = 1234\nprint(reverse_num(n))",
        "reference": "def reverse_num(n):\n    if n < 10:\n        return str(n)\n    return str(n % 10) + reverse_num(n // 10)\n\ndef digit_sum(n):\n    if n < 10:\n        return n\n    return n % 10 + digit_sum(n // 10)\n\nprint(reverse_num(1234))\nprint(digit_sum(1234))",
        "checklist": [
          "终止条件：只剩一位时直接返回",
          "递推：取个位拼在前面，剩下的部分继续递归",
          "字符串拼接注意先 str() 转换",
          "求和版本同理，把拼接换成加法"
        ],
        "explain": "输出 4321 与 10。这两个函数把“逐位处理”写成了递归，和 while 版本的思路完全一致，可以互相对照理解。"
      },
      {
        "kind": "output",
        "prompt": "运行下面的程序，输出什么？",
        "code": "def power(base, n):\n    if n == 0:\n        return 1\n    return base * power(base, n - 1)\n\nprint(power(2, 3))",
        "expected": "8",
        "explain": "power(2, 3) = 2 × power(2, 2) = 2 × 2 × power(2, 1) = 2 × 2 × 2 × power(2, 0) = 8。终止条件 n == 0 返回 1，递推关系是每次乘一个 base。"
      }
    ]
  },
  {
    "title": "模块、包与第三方库",
    "lead": "写程序不必从零开始：标准库、第三方库、自己写的模块都能直接引用。这一节讲清 import 的四种写法、pip 安装，以及那句常见的 if __name__ == \"__main__\" 到底在做什么。",
    "goals": [
      "掌握 import 与 from...import 的四种写法",
      "会区分标准库、第三方库与自建模块",
      "知道 pip 的作用与常见命令",
      "理解 __name__ 的取值规则"
    ],
    "blocks": [
      {
        "h": "一、四种导入写法",
        "p": [
          "① import random：导入整个模块，用时写 random.randint(1, 6)；调用时必须带模块名。",
          "② from random import randint：只导入一个函数，直接写 randint(1, 6)；但不能再写 random.randint，否则会报 NameError。",
          "③ from random import *：导入全部名字，写起来最省事，但容易和自己的函数重名，最不推荐。",
          "④ import random as rd：起别名，调用时写 rd.randint(1, 6)。"
        ],
        "code": "import random\nprint(random.randint(1, 6))\n\nfrom random import randint\nprint(randint(1, 6))\n\nimport random as rd\nprint(rd.randint(1, 6))"
      },
      {
        "h": "二、标准库、第三方库、自建模块",
        "p": [
          "标准库随 Python 一起安装，直接 import 就能用：random、tkinter、sys 等。",
          "第三方库要单独安装，用 pip：pip install pandas。装好后同样 import。常用第三方库：pandas 表格处理、numpy 数值计算、scikit-learn 机器学习、jieba 中文分词、wordcloud 词云。",
          "自建模块就是自己写的 .py 文件。同目录下有一个 tools.py，程序里就能写 import tools，然后调用 tools.函数名。"
        ],
        "table": {
          "head": [
            "库名",
            "类型",
            "用途"
          ],
          "rows": [
            [
              "random",
              "标准库",
              "随机数"
            ],
            [
              "tkinter",
              "标准库",
              "图形界面"
            ],
            [
              "pandas",
              "第三方",
              "表格数据分析"
            ],
            [
              "numpy",
              "第三方",
              "数组与数值计算"
            ],
            [
              "scikit-learn",
              "第三方",
              "机器学习模型"
            ],
            [
              "jieba / wordcloud",
              "第三方",
              "中文分词、词云图"
            ],
            [
              "zhipuai",
              "第三方",
              "大模型 API 调用"
            ]
          ]
        }
      },
      {
        "h": "三、pip：安装第三方库的命令行工具",
        "p": [
          "pip 是 Python 的包管理工具，在命令行（不是 Python 交互环境）里使用。",
          "常用命令：pip install 包名 安装；pip install 包名==版本号 指定版本；pip uninstall 包名 卸载；pip list 查看已安装；pip install -r requirements.txt 按清单批量安装。"
        ],
        "note": "考试里常见的一道题是“安装第三方库用什么命令”，答案是 pip install 包名。注意 import 是“运行时引用”，不是安装。"
      },
      {
        "h": "四、__name__ 与主程序判断",
        "p": [
          "每个 .py 文件都有一个内置变量 __name__。当文件被直接运行时，它的值是 \"__main__\"；当文件被别的程序 import 时，它的值是模块名。",
          "所以 if __name__ == \"__main__\": 的意思是“只有直接运行这个文件时才执行下面的代码”，被 import 时不执行。这样写可以让模块既能当库用，又能单独测试。"
        ],
        "code": "def main():\n    print(\"程序开始运行\")\n\nif __name__ == \"__main__\":\n    main()"
      },
      {
        "h": "五、常用库速查",
        "p": [
          "考试里出现的库各有分工，知道它们负责什么、哪些成员最常用就够。"
        ],
        "table": {
          "head": [
            "库",
            "常用成员",
            "解决什么问题"
          ],
          "rows": [
            [
              "random",
              "random、randint、choice、shuffle、sample",
              "随机数"
            ],
            [
              "tkinter",
              "Tk、Label、Entry、Button、Text、Radiobutton、Checkbutton",
              "图形界面"
            ],
            [
              "jieba",
              "jieba.lcut",
              "中文分词"
            ],
            [
              "pandas",
              "read_csv、DataFrame",
              "表格数据处理"
            ],
            [
              "scikit-learn",
              "train_test_split、模型 fit 与 predict",
              "机器学习"
            ],
            [
              "zhipuai",
              "ZhipuAI、chat.completions.create",
              "大模型 API 调用"
            ]
          ]
        },
        "note": "random、tkinter 是标准库；jieba、pandas、scikit-learn、zhipuai 是第三方库，必须先 pip install。"
      }
    ],
    "pitfalls": [
      "from random import randint 之后又写 random.randint，NameError。",
      "在 Python 交互环境里敲 pip install，报语法错误——pip 要在命令行用。",
      "自己写的文件名叫 random.py，导致 import random 导入的是自己，标准库失效。",
      "把 import 写在函数内部，虽然合法但不符合习惯（除非为了解决循环导入）。"
    ],
    "memory": "import 模块.函数，from 模块 import 函数，as 起别名，星号导入要慎用；装库用 pip，主程序判断用 __main__。",
    "exercises": [
      {
        "kind": "choice",
        "prompt": "在命令行中查看当前已安装的 Python 第三方库列表，可以使用：",
        "options": [
          "pip list",
          "pip install",
          "import pip",
          "python list"
        ],
        "answer": 0,
        "explain": "pip list 列出已安装的包；pip install 包名 用来安装；import 是 Python 代码里的导入语句，不能直接在命令行列出已安装库。"
      },
      {
        "kind": "choice",
        "prompt": "下列导入方式与调用配对正确的是：",
        "options": [
          "from random import randint 之后写 random.randint(1, 6)",
          "import random 之后写 randint(1, 6)",
          "import random as rd 之后写 rd.randint(1, 6)",
          "from random import * 之后写 random.randint(1, 6)"
        ],
        "answer": 2,
        "explain": "起别名后要用别名调用。A 会 NameError（没有导入 random 这个名字）；B 缺少模块前缀；D 也是同样的问题。"
      },
      {
        "kind": "choice",
        "prompt": "关于下面的代码，下列说法正确的是：",
        "code": "if __name__ == \"__main__\":\n    print(\"run\")",
        "options": [
          "这段代码在文件被 import 时执行",
          "这段代码只在文件被直接运行时执行",
          "__name__ 的值永远是 \"__main__\"",
          "这段代码用于定义函数"
        ],
        "answer": 1,
        "explain": "直接运行时 __name__ 为 \"__main__\"，被 import 时为模块名。这个判断让模块既能独立运行又能被复用。"
      },
      {
        "kind": "fill",
        "prompt": "补全代码，导入 random 库中的 randint 函数并直接调用（不写模块前缀）：",
        "code": "from random ______ randint\nprint(randint(1, 6))",
        "answers": [
          "import"
        ],
        "display": "import",
        "explain": "from 模块 import 函数 是“只导入某个成员”的写法，导入后可以直接用函数名调用。"
      },
      {
        "kind": "choice",
        "prompt": "执行 from random import randint 之后，正确的调用写法是：",
        "options": [
          "random.randint(1, 6)",
          "randint(1, 6)",
          "random(1).randint",
          "import randint(1, 6)"
        ],
        "answer": 1,
        "explain": "from ... import ... 把 randint 直接搬进当前命名空间，所以直接写 randint(1, 6)。如果只写 import random，就必须用 random.randint(1, 6)。"
      }
    ]
  }
]);
})();
