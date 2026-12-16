/* 第 2 章补充讲解：输入输出与变量 */
module.exports = {
  file: "io.js",
  title: "第 2 章：输入输出与变量",
  topics: [
    {
      index: 0,
      blocks: [
        {
          h: "四、三种组装方式的取舍：拼接、逗号、格式化",
          p: [
            "把结果送上屏幕，本质上只有三种组装方式。先分清它们各自能干什么，考试里的输出题就不会被绕晕。",
          ],
          list: [
            "字符串拼接：print(\"总分：\" + str(total))。加号两边必须都是字符串，数字要先 str() 包一层，否则 TypeError。",
            "逗号分隔：print(\"总分：\", total)。print 会把每个参数自动转成字符串，中间补一个空格。类型不用操心，但空格和精度也管不了。",
            "格式化：print(\"总分：{:.1f}\".format(total)) 或 f\"总分：{total:.1f}\"。位置、精度、对齐都能定量控制，是唯一能控制“样子”的写法。",
          ],
          note:
            "题干出现“保留两位小数”“右对齐 8 位”“千位加逗号”时，只能选格式化；题干只说“输出 a 和 b”时，逗号最省事。",
        },
        {
          h: "五、逐行走查：把一条 print 拆成四件事",
          p: [
            "输出预测题其实不需要“感觉”，按四步走就够：① 算清每个参数的值和类型；② 看 sep 插在哪里；③ 看 end 是不是换行；④ 看有没有格式控制标记改变宽度。",
          ],
          code: `print("A", "B", "C", sep="", end="!\\n")
print("A", "B", "C", sep=" | ")
print("{:>5}|".format("ab"))
print("ab".rjust(5) + "|")`,
          p: [
            "第一行 sep 为空、end 是“!\\n”，所以输出 ABC! 再换行；第二行得到 A | B | C；第三行宽度 5 右对齐，前面补三个空格；第四行用 rjust 做的是同一件事。",
          ],
          note:
            "宽度只补空格，从不截断。\"abcdef\" 用 {:>3} 仍然原样输出六个字符——这是设计题和判断题的常见陷阱。",
        },
      ],
      exercises: [
        {
          kind: "output",
          prompt: "运行下面的程序，逐行写出输出（注意每行开头有几个空格）：",
          code: `print("A", "B", "C", sep="", end="!\\n")
print("A", "B", "C", sep=" | ")
print("{:>5}|".format("ab"))`,
          expected: "ABC!\nA | B | C\n   ab|",
          explain:
            "第一行 sep 为空串，三个字母紧贴，end 里的 \\n 负责换行，所以是 ABC!；第二行用 sep=\" | \" 连接；第三行宽度 5、右对齐，两个字符前补三个空格，再拼一个竖线。",
        },
      ],
    },
    {
      index: 1,
      blocks: [
        {
          h: "五、一题多组输入：把 input 放进循环",
          p: [
            "常见输入格式是“第一行一个整数 n，接下来 n 行每行一个数”。这时一条 input 解决不了，要用循环按行读，读满 n 次为止。",
            "还有一种格式是“不告诉你有几行，一直读到没有输入”，那要用 sys.stdin 或 try/except EOFError 包住 input()。课程内更常考的是给定 n 的版本，先把这种写熟。",
          ],
          code: `n = int(input("数据个数："))
nums = []

for i in range(n):
    nums.append(int(input("第 {} 个数：".format(i + 1))))

print("和：", sum(nums))
print("平均：{:.2f}".format(sum(nums) / n))`,
          note:
            "先分清“每行一个”和“一行多个”：每行一个用循环 input；一行多个用一次 input().split()。读错格式，后面算得再对也拿不到分。",
        },
        {
          h: "六、int、float、eval 的边界对照",
          p: [
            "三个函数都能把输入变成数值，但接受的范围完全不同。下面这张表按“输入什么会怎样”来记，比背定义有用。",
          ],
          table: {
            head: ["写法", "输入 12", "输入 3.5", "输入 abc", "输入 [1,2]"],
            rows: [
              ["int(input())", "12", "ValueError", "ValueError", "ValueError"],
              ["float(input())", "12.0", "3.5", "ValueError", "ValueError"],
              ["eval(input())", "12", "3.5", "NameError", "[1, 2]"],
            ],
          },
          p: [
            "int 只认整数写法，连 \"3.5\" 都会报错；float 认小数；eval 认一切合法表达式，包括列表和字典——这也正是它危险的原因。读整数用 int 或 eval 都算对，读小数建议 float。",
          ],
        },
      ],
      exercises: [
        {
          kind: "choice",
          prompt: "执行 int(\"3.5\") 的结果是：",
          options: ["3", "3.5", "4", "报错 ValueError"],
          answer: 3,
          explain:
            "int() 只接受能表示整数的字符串，\"3.5\" 带小数点，直接抛 ValueError。想得到 3 要写 int(float(\"3.5\"))，想保留 3.5 要写 float(\"3.5\")。",
        },
      ],
    },
    {
      index: 2,
      blocks: [
        {
          h: "五、id() 与 is：判断是不是同一个对象",
          p: [
            "id() 返回对象在内存里的编号，is 比较的正是这个编号，而 == 比较的是值。两个列表内容一样时 == 为 True，但它们不是同一个对象，is 为 False。",
            "CPython 会复用一些小整数和短字符串，所以 256 与 256 常常是同一个对象，257 就不一定。这个细节不考，但“判断相等一律用 ==”这条要刻住。",
          ],
          code: `a = [1, 2]
b = a
c = [1, 2]

print(a == b, a == c)     # True True
print(a is b, a is c)     # True False
print(id(a) == id(b))     # True`,
        },
        {
          h: "六、赋值语句的执行顺序",
          p: [
            "赋值永远是“先算右边，再绑左边”。所以 a, b = b, a 能交换成功：右边先组成元组 (b, a)，再依次解包回左边，全程没有中间变量被覆盖的问题。",
            "链式赋值 a = b = 3 是先算出 3，再让两个名字都指向它。换成 a = b = [] 就危险了：两个名字指向同一个空列表，往 a 里加元素，b 也会变。",
          ],
          code: `a = b = []
a.append(1)
print(b)          # [1]，b 和 a 是同一份列表

c = []
d = []
print(c is d)     # False，各自独立

c = c + [2]       # 加号生成新列表
print(c)`,
          note:
            "要两份独立的空列表，必须分开写：a = []；b = []。这一行之差，是填空题最爱设的坑。",
        },
      ],
      exercises: [
        {
          kind: "output",
          prompt: "运行下面的程序，输出什么？",
          code: `a = b = []
b.append(1)
c = a
c = c + [2]
print(a, c)`,
          expected: "[1] [1, 2]",
          explain:
            "a 和 b 指向同一个列表，b.append(1) 之后 a 也是 [1]；c = a 让 c 也指向它，但 c = c + [2] 里的加号生成了一份新列表，只改了 c 的名字，a 保持 [1]。",
        },
      ],
    },
    {
      index: 3,
      blocks: [
        {
          h: "五、隐式转换：Python 什么时候自己动手",
          p: [
            "数值之间会自动升级类型：int 与 float 运算，结果一定是 float；bool 参与算术时 True 当 1、False 当 0。这种不用你操心的转换叫隐式转换。",
            "字符串和数值之间不会自动转换，这是新手最容易误解的地方。\"1\" + 1 一定报 TypeError，必须显式 int() 或 str()。Python 的设计哲学是“宁可不猜，也不猜错”。",
          ],
          code: `print(3 + 0.5, type(3 + 0.5))    # 3.5 <class 'float'>
print(True + True)                # 2
print(7 / 2, 7 // 2)              # 3.5 3
print(7 // 2.0)                   # 3.0，有 float 参与就是 float`,
          note:
            "// 是向下取整（floor），不是截断：-7 // 2 得 -4，而 -7 % 2 得 1。这一对正负号规则是选择题的常客。",
        },
        {
          h: "六、转换函数速查：谁能转、谁转不了",
          p: [
            "把这五个函数放在一起对比，比单独背每个的定义更清楚。重点看“输入什么会失败”。",
          ],
          table: {
            head: ["函数", "作用", "输入 \"12\"", "输入 \"3.5\"", "输入 \"abc\""],
            rows: [
              ["int()", "转整数", "12", "ValueError", "ValueError"],
              ["float()", "转浮点数", "12.0", "3.5", "ValueError"],
              ["str()", "转字符串", "'12'", "'3.5'", "'abc'"],
              ["bool()", "转布尔", "True", "True", "True"],
              ["list()", "转列表", "['1', '2']", "['3', '.', '5']", "['a', 'b', 'c']"],
            ],
          },
          p: [
            "bool() 有一条常考规则：只有 0、0.0、空字符串、空列表、空元组、空字典、空集合和 None 是 False，其他都是 True——包括字符串 \"0\" 和 \"False\"，因为它们非空。",
          ],
        },
      ],
      exercises: [
        {
          kind: "output",
          prompt: "运行下面的程序，输出什么？",
          code: `print(bool("0"), bool(0), bool([]), bool(" "))`,
          expected: "True False False True",
          explain:
            "\"0\" 是非空字符串，长度为 1，所以为 True；数字 0 是 False；空列表是 False；\" \" 是一个空格字符，非空，所以是 True。判断依据是“空不空”，不是“像不像 0”。",
        },
      ],
    },
    {
      index: 4,
      blocks: [
        {
          h: "四、f-string：更短的等价写法",
          p: [
            "Python 3.6 之后有了 f-string：字符串前加 f，花括号里直接写变量或表达式，冒号后跟格式控制标记，规则和 format 完全一致。",
            "对照记忆最省力：\"{:.2f}\".format(x) 与 f\"{x:.2f}\" 输出一模一样；\"{0}-{1}\".format(a, b) 与 f\"{a}-{b}\" 也一模一样。两种写法都要认得，因为卷子上会混着出现。",
          ],
          code: `name, score = "小林", 92.456

print("{} 的成绩是 {:.1f}".format(name, score))
print(f"{name} 的成绩是 {score:.1f}")
print(f"{score:>8.2f}|")
print("{:>8.2f}|".format(score))`,
          note:
            "f-string 里可以直接写表达式，比如 f\"{a + b}\"、f\"{len(s)}\"；format 里只能写位置编号或变量名。这是两者唯一实质性的差别。",
        },
        {
          h: "五、常考输出要求的写法模板",
          p: [
            "期末卷子上的输出要求翻来覆去就那几种。把下面的模板抄在草稿纸角上，考场上照着套，比临场想语法快得多。",
          ],
          list: [
            "保留两位小数：\"{:.2f}\".format(x) 或 f\"{x:.2f}\"。",
            "百分比：\"{:.1%}\".format(0.873) 得 87.3%。",
            "千位分隔：\"{:,}\".format(1234567) 得 1,234,567；和小数合用写 \"{:,.2f}\"。",
            "定宽对齐：\"{:>10}\".format(s) 右对齐，< 左对齐，^ 居中，冒号前可加填充字符。",
            "补零：\"{:05d}\".format(42) 得 00042，0 写在宽度前表示用 0 填充。",
            "带单位：单位直接写在花括号外面，\"{:.2f} 元\".format(x)。",
          ],
          note:
            "填充字符要写在对齐符号前面：\"{:*>8}\".format(\"ab\") 得 ******ab。写成 \"{:>*8}\" 会直接报错。",
        },
      ],
      exercises: [
        {
          kind: "fill",
          prompt: "补全代码，使输出为 87.3%（百分号形式，保留一位小数）：",
          code: `rate = 0.873
print("______".format(rate))   # 期望输出 87.3%`,
          answers: ["{:.1%}"],
          display: "{:.1%}",
          explain:
            "% 是一个独立的格式类型，会自动把数值乘 100 并补上百分号，所以不用自己写 rate * 100。要保留两位就写 {:.2%}。",
        },
      ],
    },
  ],
};