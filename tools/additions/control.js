/* 第 4 章补充讲解：程序控制结构 */
module.exports = {
  file: "control.js",
  title: "第 4 章：程序控制结构",
  topics: [
    {
      index: 0,
      blocks: [
        {
          h: "六、拿到一道题，先做 IPO 三问",
          p: [
            "任何一道编程题都可以先问三个问题：输入是什么（Input）、要算什么（Process）、输出什么格式（Output）。这三问答清楚，代码骨架自然就出来了。",
            "以“输入圆的半径，输出面积，保留两位小数”为例：输入是一个浮点数，处理是 πr²，输出是带两位小数的字符串。三段一一对应三行代码。",
          ],
          code: `# ① Input：读入半径
r = float(input("半径："))

# ② Process：算面积
area = 3.14159 * r * r

# ③ Output：按格式输出
print("面积：{:.2f}".format(area))`,
          note:
            "考场上先写这三个注释，再填代码。哪怕中间算法写错，结构分也能拿到。",
        },
        {
          h: "七、流程图的五种符号",
          p: [
            "流程图的符号是选择题的送分点，认准形状就不会错。判断框一定是菱形，处理框一定是矩形，起止框一定是圆角矩形。",
          ],
          table: {
            head: ["符号", "形状", "含义", "对应代码"],
            rows: [
              ["起止框", "圆角矩形 / 椭圆", "程序开始与结束", "（无）"],
              ["输入输出框", "平行四边形", "读入或输出数据", "input() / print()"],
              ["处理框", "矩形", "赋值与计算", "x = a + b"],
              ["判断框", "菱形", "条件判断，有两条出口", "if / while"],
              ["流程线", "带箭头实线", "执行方向", "（无）"],
            ],
          },
          note:
            "菱形有“是/否”两个出口，这是判断题最爱考的点：看到菱形就知道一定有分支，看到矩形就一定没有。",
        },
      ],
      exercises: [
        {
          kind: "choice",
          prompt: "流程图中表示“条件判断”的符号是：",
          options: ["矩形", "菱形", "平行四边形", "圆角矩形"],
          answer: 1,
          explain:
            "菱形是判断框，有“是”和“否”两条出口；矩形是处理框（赋值、计算），平行四边形是输入输出框，圆角矩形是起止框。",
        },
      ],
    },
    {
      index: 1,
      blocks: [
        {
          h: "五、链式比较：1 < x < 10 为什么合法",
          p: [
            "Python 允许把比较连起来写：1 < x < 10 等价于 1 < x and x < 10，而且 x 只求值一次。C 语言里这样写是错的，Python 里是推荐写法。",
            "注意它不能和 == 混着乱用：1 < x == 5 也是合法的，含义是 1 < x and x == 5，读起来容易误解，考试不会这样出，但读源码时会遇到。",
          ],
          code: `x = 5
print(1 < x < 10)        # True
print(1 < x < 5)         # False

score = 85
print(60 <= score < 70)  # False
print(0 <= score <= 100) # True`,
        },
        {
          h: "六、and 与 or 返回的不一定是布尔值",
          p: [
            "这是 Python 与很多语言不同的地方：a and b 在 a 为假时返回 a，否则返回 b；a or b 在 a 为真时返回 a，否则返回 b。也就是说，它们返回的是“决定结果的那个操作数”。",
            "这个特性常被用来写默认值：name = input() or \"匿名\"。输入为空字符串时（假值），结果取后面的默认值。",
          ],
          code: `print(0 or "默认")        # 默认
print("" or "空串兜底")   # 空串兜底
print("a" and 3)          # 3
print(3 and 0)            # 0
print(None or [])         # []

name = "" or "匿名"
print(name)`,
          note:
            "如果只想得到 True/False，用 bool(a and b) 包一层；如果拿它当默认值，就保持原样。",
        },
      ],
      exercises: [
        {
          kind: "output",
          prompt: "运行下面的程序，输出什么？",
          code: `print(0 or "默认")
print("a" and 3)
print(not 0)`,
          expected: "默认\n3\nTrue",
          explain:
            "0 是假值，or 返回右边的 \"默认\"；\"a\" 是真值，and 返回右边的 3；not 0 先把 0 当假，取反得 True。",
        },
      ],
    },
    {
      index: 2,
      blocks: [
        {
          h: "五、多分支的顺序决定结果",
          p: [
            "elif 是从上往下依次判断的，一旦某个条件成立，后面的分支全部跳过。所以条件之间如果重叠，写在前面的人赢。",
            "典型错误是把 score >= 60 写在 score >= 90 前面，结果 95 分也被判成“及格”。规则是：范围窄的、严格的写在前面。",
          ],
          code: `score = 95

# 错误顺序：95 会被判成“及格”
if score >= 60:
    print("及格")
elif score >= 90:
    print("优秀")

# 正确顺序：从高到低
if score >= 90:
    print("优秀")
elif score >= 60:
    print("及格")
else:
    print("不及格")`,
        },
        {
          h: "六、三元表达式：一行的 if-else",
          p: [
            "当分支里只有一句赋值时，可以写成 A if 条件 else B，读作“条件成立取 A，否则取 B”。它是表达式，能直接放在 print 或赋值右边。",
            "三元表达式不能带 elif，也不能执行多条语句。复杂逻辑还是老老实实写 if，别为了短牺牲可读性。",
          ],
          code: `score = 58

result = "及格" if score >= 60 else "不及格"
print(result)

print("偶数" if score % 2 == 0 else "奇数")

# 等价于
if score >= 60:
    result = "及格"
else:
    result = "不及格"`,
        },
      ],
      exercises: [
        {
          kind: "output",
          prompt: "运行下面的程序，输出什么？",
          code: `score = 95
if score >= 60:
    print("及格")
elif score >= 90:
    print("优秀")
else:
    print("不及格")`,
          expected: "及格",
          explain:
            "95 >= 60 先成立，直接执行这一支并跳过后面所有分支，所以只输出“及格”。这就是条件重叠且顺序写反的后果。",
        },
      ],
    },
    {
      index: 3,
      blocks: [
        {
          h: "五、三个循环模板：累加、计数、找最值",
          p: [
            "循环题看起来花样多，其实骨架就三个。把这三个背熟，考试时只需要往里面填“算什么东西”。",
          ],
          list: [
            "累加：total = 0，循环里 total += x，结束后输出 total。",
            "计数：count = 0，循环里满足条件就 count += 1。",
            "找最值：先假设第一个是最大，循环里遇到更大的就替换。",
          ],
          code: `nums = [72, 95, 88, 60]

total = 0
count = 0
biggest = nums[0]

for n in nums:
    total += n
    if n >= 60:
        count += 1
    if n > biggest:
        biggest = n

print(total, count, biggest)`,
          note:
            "找最值时，初值不要写 0：如果所有数都是负数，0 会变成“最大值”。要么用 nums[0]，要么用 None 判断。",
        },
        {
          h: "六、遍历不同对象时的取到的东西",
          p: [
            "for 后面跟什么，循环变量就拿什么。同一个语法，遍历字符串拿到字符，遍历列表拿到元素，遍历字典拿到键——这三者的区别必须清楚。",
          ],
          table: {
            head: ["被遍历对象", "循环变量得到", "示例结果"],
            rows: [
              ["字符串 \"abc\"", "单个字符", "a / b / c"],
              ["列表 [10, 20]", "元素", "10 / 20"],
              ["元组 (1, 2)", "元素", "1 / 2"],
              ["字典 {\"a\": 1}", "键（不是值）", "a"],
              ["字典 .items()", "键值对元组", "(\"a\", 1)"],
              ["range(3)", "整数 0、1、2", "0 / 1 / 2"],
            ],
          },
          note:
            "遍历字典想要值是 for v in d.values()，想同时拿键和值是 for k, v in d.items()。写成 for k in d 只拿键。",
        },
      ],
      exercises: [
        {
          kind: "output",
          prompt: "运行下面的程序，输出什么？",
          code: `nums = [3, -5, 8]
biggest = nums[0]
for n in nums:
    if n > biggest:
        biggest = n
print(biggest)

total = 0
for i in range(1, 5):
    total += i
print(total)`,
          expected: "8\n10",
          explain:
            "biggest 初值取第一个元素 3，依次比较后变成 8；range(1, 5) 产生 1、2、3、4，累加得 10。",
        },
      ],
    },
    {
      index: 4,
      blocks: [
        {
          h: "五、while 与 for 的取舍",
          p: [
            "次数已知、或者在遍历一个容器，用 for；次数未知、要靠条件停下来，用 while。这是最实用的判断标准。",
            "典型场景：读文件直到读完、让用户反复输入直到输入 q、做除法直到商为 0——这些都不知道要循环几次，只能 while。",
          ],
          table: {
            head: ["场景", "更适合", "原因"],
            rows: [
              ["遍历 1 到 100", "for + range", "次数已知"],
              ["遍历列表每个元素", "for", "容器可直接迭代"],
              ["反复输入直到 q", "while True + break", "结束条件在循环内部"],
              ["不断除以 10 拆数位", "while n > 0", "次数由数值决定"],
              ["随机抽奖直到中奖", "while", "次数完全不确定"],
            ],
          },
        },
        {
          h: "六、经典模板：数位拆解",
          p: [
            "“输入一个正整数，求各位数字之和”这类题，标准解法是 while 加 % 和 // 反复剥位。每轮取出最后一位，再把数缩小十倍，直到数为 0。",
          ],
          code: `n = 12345
total = 0
count = 0

while n > 0:
    digit = n % 10      # 取最后一位
    total += digit
    count += 1
    n = n // 10         # 去掉最后一位

print(total, count)     # 15 5`,
          note:
            "循环条件写 n > 0 而不是 n != 0，是为了防止负数陷入死循环（负数 // 10 会一直趋向 -1）。",
        },
      ],
      exercises: [
        {
          kind: "output",
          prompt: "运行下面的程序，输出什么？",
          code: `n = 370
total = 0
while n > 0:
    total += n % 10
    n = n // 10
print(total)`,
          expected: "10",
          explain:
            "370 % 10 = 0，n 变成 37；37 % 10 = 7，n 变成 3；3 % 10 = 3，n 变成 0，循环结束。累加 0 + 7 + 3 = 10。",
        },
      ],
    },
    {
      index: 5,
      blocks: [
        {
          h: "五、break 只跳出一层",
          p: [
            "break 结束的是“它所在的那个循环”，不是所有循环。双层循环里在内层 break，外层照样继续跑。",
            "要在内层跳出全部循环，常用两种办法：设一个标志变量，外层每轮检查它；或者把循环包进函数，用 return 直接离开。",
          ],
          code: `for i in range(3):
    for j in range(3):
        if j == 1:
            break
        print(i, j)
# 输出 (0,0) (1,0) (2,0)：内层每次都在 j=1 时退出，
# 但外层三轮照样跑完`,
          note:
            "想“找到一个就整体停”，写 flag = False，找到后 flag = True 并在外层判断 if flag: break。",
        },
        {
          h: "六、continue 与 else 的配合",
          p: [
            "continue 跳过本轮剩下的语句，直接进入下一轮。它最常用于“过滤不合格的数据”，让后面的主逻辑只处理合法数据。",
            "for-else 是个冷门但好用的结构：循环正常结束（没有被 break 打断）时才执行 else。判断“有没有找到”时，它比标志变量更干净。",
          ],
          code: `nums = [3, -1, 8, -5, 6]
total = 0

for n in nums:
    if n < 0:
        continue        # 跳过负数
    total += n
print(total)            # 17

for n in nums:
    if n == 100:
        print("找到了")
        break
else:
    print("没找到 100")`,
        },
      ],
      exercises: [
        {
          kind: "output",
          prompt: "运行下面的程序，输出什么？",
          code: `for i in range(3):
    for j in range(3):
        if j == 1:
            break
        print(i, j)`,
          expected: "0 0\n1 0\n2 0",
          explain:
            "内层循环在 j 等于 1 时 break，所以每轮只打印 j=0 的那一次；外层没有被 break，三轮都跑完了，于是得到三行 (i, 0)。",
        },
      ],
    },
    {
      index: 6,
      blocks: [
        {
          h: "五、异常类型对照表：报错信息就是答案",
          p: [
            "卷子上的选择题常给一段代码问“会报什么错”。认清异常名字，比通读代码更快。",
          ],
          table: {
            head: ["异常", "什么时候出现", "典型例子"],
            rows: [
              ["SyntaxError", "语法写错，程序根本跑不起来", "if x > 1 少了冒号"],
              ["IndentationError", "缩进不合法", "if 下面没缩进"],
              ["NameError", "用了没定义的名字", "print(y) 而 y 未赋值"],
              ["TypeError", "类型不匹配", "\"1\" + 1"],
              ["ValueError", "类型对但值不对", "int(\"abc\")"],
              ["IndexError", "下标越界", "[1, 2][5]"],
              ["KeyError", "字典里没有这个键", "{\"a\": 1}[\"b\"]"],
              ["ZeroDivisionError", "除数为 0", "1 / 0"],
              ["AttributeError", "对象没有这个属性或方法", "\"abc\".push(\"d\")"],
            ],
          },
          note:
            "IndexError 与 KeyError 要分清：列表、字符串、元组用下标 -> IndexError；字典用键 -> KeyError。",
        },
        {
          h: "六、完整的 try 结构：else 与 finally",
          p: [
            "try 后面除了 except，还可以跟 else 和 finally。else 在“没出异常”时执行，finally 无论出不出异常都会执行——常用于关闭文件。",
            "考试里以 try/except 为主，但读懂 else/finally 能帮你判断输出顺序题。",
          ],
          code: `try:
    n = int("12")
except ValueError:
    print("转换失败")
else:
    print("转换成功", n)      # 会执行
finally:
    print("无论如何都执行")    # 一定执行

try:
    n = int("abc")
except ValueError as error:
    print("出错：", error)`,
          note:
            "except 后面不写异常类型会捕获所有异常（包括键盘中断），调试时方便，正式代码里要写具体类型。",
        },
      ],
      exercises: [
        {
          kind: "choice",
          prompt: "执行 [1, 2, 3][5] 会抛出：",
          options: ["KeyError", "IndexError", "ValueError", "TypeError"],
          answer: 1,
          explain:
            "列表用整数下标访问，下标超出范围抛 IndexError。KeyError 是字典找不到键时抛的，两者不要混。",
        },
      ],
    },
  ],
};