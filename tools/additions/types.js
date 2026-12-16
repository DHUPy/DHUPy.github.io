/* 第 3 章补充讲解：数据类型与容器 */
module.exports = {
  file: "types.js",
  title: "第 3 章：数据类型与容器",
  topics: [
    {
      index: 0,
      blocks: [
        {
          h: "五、0.1 + 0.2 为什么不等于 0.3",
          p: [
            "计算机用二进制存小数，0.1 这样的十进制小数在二进制里是无限循环的，只能截断保存。两个“近似值”相加，误差就露出来了：0.1 + 0.2 得到 0.30000000000000004。",
            "这不是 Python 的 bug，所有用 IEEE 754 双精度的语言都一样。判断浮点数是否相等，正确做法是比较差值：abs(a - b) < 1e-9；只想显示得好看，用 round(x, 2) 或 \"{:.2f}\".format(x)。",
          ],
          code: `print(0.1 + 0.2)              # 0.30000000000000004
print(round(0.1 + 0.2, 2))    # 0.3
print(abs(0.1 + 0.2 - 0.3) < 1e-9)   # True
print("{:.2f}".format(0.1 + 0.2))    # 0.30`,
          note:
            "判断题常写“浮点数可以直接用 == 比较大小”，这是错的；比较大小没问题，判断“相等”才需要容差。",
        },
        {
          h: "六、整数没有上限，显示有两种写法",
          p: [
            "Python 的整数是任意精度的，2 ** 100 也能精确算出来，不会像 C 语言那样溢出成负数。这是 Python 在“大数计算”题上的优势。",
            "书写时长整数可以用下划线分组，1_000_000 和 1000000 完全等价；浮点数可以用科学计数法，1e3 就是 1000.0，注意带 e 的一定是 float。",
          ],
          code: `print(2 ** 100)
print(1_000_000 == 1000000)
print(1e3, type(1e3))
print(int(1e3))`,
        },
      ],
      exercises: [
        {
          kind: "output",
          prompt: "运行下面的程序，输出什么？（第二行保留 Python 的默认显示）",
          code: `print(0.1 + 0.2)
print(round(0.1 + 0.2, 2))`,
          expected: "0.30000000000000004\n0.3",
          explain:
            "二进制无法精确表示 0.1 和 0.2，相加后误差以极小的尾数暴露出来；round 把它四舍五入到两位小数，才回到我们期待的 0.3。",
        },
      ],
    },
    {
      index: 1,
      blocks: [
        {
          h: "五、random 的可复现性：seed 与四种常用组合",
          p: [
            "random 生成的是伪随机数：给同一个种子，序列完全一样。调试时先 random.seed(1) 固定种子，程序每次跑的结果就一致，出题和验算都靠它。",
            "四个最常用的函数各有边界差异：randint(a, b) 两头都包含；randrange(a, b) 左闭右开；choice(seq) 从序列里挑一个；shuffle(seq) 原地打乱、返回 None。",
          ],
          code: `import random

random.seed(1)                  # 固定种子，结果可复现
print(random.randint(1, 6))     # 1~6 都可能
print(random.randrange(1, 6))   # 1~5，不含 6
print(random.choice(["石头", "剪刀", "布"]))

cards = [1, 2, 3, 4, 5]
random.shuffle(cards)           # 原地打乱
print(cards)`,
          note:
            "shuffle 返回 None，写成 cards = random.shuffle(cards) 会把列表弄丢——这是填空题的高频坑。",
        },
        {
          h: "六、内置函数与 math 的分工",
          p: [
            "同样是“算数”，内置函数直接可用，math 要先 import。哪些归谁，看下面这张对照表就够应付选择题。",
          ],
          table: {
            head: ["需求", "写法", "要不要 import", "备注"],
            rows: [
              ["绝对值", "abs(-3)", "不要", "内置，任意数值类型"],
              ["四舍五入", "round(3.14159, 2)", "不要", "内置，返回 float 或 int"],
              ["最大最小值", "max(1, 5)、min([3, 2])", "不要", "可传多个参数或一个序列"],
              ["求和", "sum([1, 2, 3])", "不要", "只对数值序列"],
              ["平方根", "math.sqrt(9)", "要", "结果是 float，3.0"],
              ["向上 / 向下取整", "math.ceil(3.2)、math.floor(3.8)", "要", "返回 int"],
              ["幂与对数", "math.pow(2, 10)、math.log(100, 10)", "要", "log 默认以 e 为底"],
              ["圆周率", "math.pi", "要", "3.141592653589793"],
            ],
          },
        },
      ],
      exercises: [
        {
          kind: "choice",
          prompt: "关于 random.randint(1, 6)，下列说法正确的是：",
          options: [
            "可能取到 0，共 7 种结果",
            "可能取到 1 到 6，共 6 种结果，两头都包含",
            "只能取 1 到 5，不含 6",
            "返回值是浮点数",
          ],
          answer: 1,
          explain:
            "randint 是闭区间，1 和 6 都能取到；想左闭右开要用 randrange(1, 7) 或 randrange(1, 6)。返回值是整数。",
        },
      ],
    },
    {
      index: 2,
      blocks: [
        {
          h: "五、切片的省略写法与边界",
          p: [
            "切片有三个位置：起点、终点、步长。任何一个都能省略，省略起点表示从头开始，省略终点表示一直到末尾，省略步长表示 1。下面用 s = \"abcdef\" 逐个对照。",
          ],
          table: {
            head: ["写法", "结果", "说明"],
            rows: [
              ["s[1:3]", "'bc'", "含头不含尾"],
              ["s[:3]", "'abc'", "省略起点，从 0 开始"],
              ["s[3:]", "'def'", "省略终点，到末尾"],
              ["s[-2:]", "'ef'", "负数从右数"],
              ["s[::2]", "'ace'", "步长为 2，隔一个取一个"],
              ["s[::-1]", "'fedcba'", "步长 -1，整体反转"],
              ["s[5:1]", "''", "起点在终点右边，得到空串"],
              ["s[100:]", "''", "越界不报错，返回空串"],
            ],
          },
          note:
            "索引越界会 IndexError，切片越界却只返回空串或截断结果——这个差别是判断题的常考点。",
        },
        {
          h: "六、字符串不可变：所有“修改”都是新建",
          p: [
            "字符串一旦创建就不能原地改动。s[0] = \"X\" 会直接报错，因为 Python 不允许给不可变对象的元素赋值。",
            "想在某个位置替换字符，只能拼一个新串；要做大量改动，通常先转成列表，改完再用 \"\".join() 合回去。",
          ],
          code: `s = "abc"
# s[0] = "X"          # TypeError: 'str' object does not support item assignment

print("X" + s[1:])             # Xbc，拼接出新串

chars = list(s)
chars[0] = "X"
print("".join(chars))          # Xbc`,
        },
      ],
      exercises: [
        {
          kind: "output",
          prompt: "运行下面的程序，输出什么？",
          code: `s = "东华大学Python"
print(s[2:4])
print(s[-3:])
print(s[::-1][:3])`,
          expected: "大学\nhon\nnoh",
          explain:
            "s[2:4] 取下标 2、3 两个字符，即“大学”；s[-3:] 取最后三个字符 hon；s[::-1] 把整串反转成 nohtyP学大华东，再取前三个得 noh。",
        },
      ],
    },
    {
      index: 3,
      blocks: [
        {
          h: "五、判断类方法：返回值全是布尔",
          p: [
            "字符串还有一组“问句”方法，回答永远是 True 或 False。它们常出现在条件判断里，用来校验输入格式。",
          ],
          table: {
            head: ["方法", "回答的问题", "示例", "结果"],
            rows: [
              ["startswith(p)", "是不是以 p 开头", "'abc'.startswith('ab')", "True"],
              ["endswith(p)", "是不是以 p 结尾", "'a.txt'.endswith('.txt')", "True"],
              ["isalpha()", "是不是全是字母", "'abc'.isalpha()", "True"],
              ["isdigit()", "是不是全是数字字符", "'123'.isdigit()", "True"],
              ["isupper()", "是不是全大写", "'AB'.isupper()", "True"],
              ["islower()", "是不是全小写", "'Ab'.islower()", "False"],
            ],
          },
          note:
            "isdigit() 只认 0~9 这类数字字符，\"3.5\" 因为含小数点会返回 False；要判断“能不能转成数字”，用 try/except 最稳。",
        },
        {
          h: "六、链式调用：一行洗完一条数据",
          p: [
            "方法可以一个接一个调用，因为每个方法都返回一个新字符串。处理“带空格、带换行、用逗号分隔”的一行数据，标准写法就是先 strip 再 split。",
            "记住顺序：strip() 去掉两端的空白（含换行），split(\",\") 按逗号切成列表，列表里的每一项可能还带空格，需要再 strip 一次。",
          ],
          code: `line = "  张三 , 92 \\n"

print(line.strip())                  # "张三 , 92"
parts = line.strip().split(",")
print(parts)                         # ['张三 ', ' 92']

name = parts[0].strip()
score = int(parts[1].strip())
print(name, score)`,
          note:
            "写成 line.split(\",\") 而不先 strip，最后一项会带上 \\n，转 int 时报 ValueError——这是文件题最常见的错误。",
        },
      ],
      exercises: [
        {
          kind: "output",
          prompt: "运行下面的程序，输出什么？",
          code: `print("  a b  ".strip())
print("a,b,c".split(","))
print("-".join(["x", "y"]))`,
          expected: "a b\n['a', 'b', 'c']\nx-y",
          explain:
            "strip 只去掉两端空白，中间的单个空格保留，所以得到 a b；split 按逗号切成三项；join 用短横线把列表元素连成一个字符串。",
        },
      ],
    },
    {
      index: 4,
      blocks: [
        {
          h: "五、列表的复制：三种写法与深拷贝",
          p: [
            "b = a 不是复制，只是多一个名字。真正的复制有三种常见写法：a[:]、list(a)、a.copy()，它们都是“浅拷贝”——只复制最外层。",
            "如果列表里还套着列表，浅拷贝会让内层列表仍然共享。要彻底独立，得用 copy.deepcopy()。考试一般不考 deepcopy，但会考“浅拷贝后改内层，原列表也变”这种输出题。",
          ],
          code: `a = [1, 2]
b = a[:]
b.append(3)
print(a, b)          # [1, 2] [1, 2, 3]

nested = [[1, 2], [3, 4]]
shallow = nested[:]
shallow[0].append(99)
print(nested)        # [[1, 2, 99], [3, 4]]，内层仍共享`,
        },
        {
          h: "六、sort 与 sorted：一个原地，一个新建",
          p: [
            "sort() 是列表的方法，原地排序，返回 None；sorted() 是内置函数，接受任何可迭代对象，返回新列表。看到“返回 None”就知道不能写 ls = ls.sort()。",
            "两者都支持两个关键字参数：reverse=True 反向，key=函数 指定排序依据。按字符串长度排序写 key=len，按字典某个字段排序写 key=lambda x: x[\"score\"]。",
          ],
          code: `ls = [3, 1, 2]
print(ls.sort())        # None
print(ls)               # [1, 2, 3]

words = ["apple", "fig", "banana"]
print(sorted(words, key=len))              # ['fig', 'apple', 'banana']
print(sorted(words, key=len, reverse=True))# ['banana', 'apple', 'fig']`,
          note:
            "key 传的是函数名，不是调用结果：key=len 对，key=len() 错。lambda 是临时函数，写作 key=lambda s: len(s)。",
        },
      ],
      exercises: [
        {
          kind: "output",
          prompt: "运行下面的程序，输出什么？",
          code: `ls = [3, 1, 2]
print(ls.sort())
print(sorted(ls))
print(ls)`,
          expected: "None\n[1, 2, 3]\n[1, 2, 3]",
          explain:
            "sort 原地排序并返回 None，所以第一次打印 None；此时 ls 已经是 [1, 2, 3]，sorted 再排一次返回同样内容的新列表；最后打印 ls 也是有序的。",
        },
      ],
    },
    {
      index: 5,
      blocks: [
        {
          h: "五、元组的价值：多返回值与“能当字典的键”",
          p: [
            "元组不可变，所以它能做两件列表做不到的事：作为字典的键，作为集合的元素。",
            "另一个高频用途是函数返回多个值。return a, b 本质上是返回元组 (a, b)，调用处再解包，这是 Python 最自然的“多返回值”写法。",
          ],
          code: `def stats(nums):
    return min(nums), max(nums), sum(nums) / len(nums)

low, high, avg = stats([80, 90, 100])
print(low, high, avg)

pos = {(0, 0): "原点", (1, 2): "点A"}
print(pos[(1, 2)])`,
        },
        {
          h: "六、单元素元组：逗号才是关键",
          p: [
            "定义元组靠的是逗号，不是括号。t = (1) 只是给 1 加了个括号，类型还是 int；t = (1,) 才是元组。这个逗号是选择题的经典陷阱。",
            "同理，t = 1, 2, 3 也是元组，括号可以完全省略。空元组只有一个写法：()。",
          ],
          code: `print(type((1)))       # <class 'int'>
print(type((1,)))      # <class 'tuple'>
print(type(()))        # <class 'tuple'>

t = 1, 2, 3
print(t, type(t))`,
          note:
            "别写 type(1, 2, 3)：type 只接受一个参数，会报错。要看元组类型，先赋值再 type(t)。",
        },
      ],
      exercises: [
        {
          kind: "choice",
          prompt: "执行 type((1)) 的结果是：",
          options: ["<class 'tuple'>", "<class 'int'>", "<class 'list'>", "报错"],
          answer: 1,
          explain:
            "括号在这里只是分组符号，(1) 就是整数 1。要得到单元素元组必须写 (1,)，那个逗号才是元组的标志。",
        },
      ],
    },
    {
      index: 6,
      blocks: [
        {
          h: "五、去重但保留顺序：集合做不到的事",
          p: [
            "集合会自动去重，但它无序，用 set 去重后拿到的顺序不可控。题目要求“去重并保持原顺序”时，标准写法是借助字典：list(dict.fromkeys(ls))。",
            "原理很简单：字典的键唯一且保持插入顺序，把列表元素当键塞进去，再取出来就是去重保序的结果。",
          ],
          code: `ls = [3, 1, 3, 2, 1]
print(list(set(ls)))                 # 顺序不可控
print(list(dict.fromkeys(ls)))       # [3, 1, 2]，保序去重

s = set(ls)
print(len(s), 3 in s)`,
          note:
            "如果题目只要求“输出去重后的元素个数”，用 set 最省事：len(set(ls))。",
        },
        {
          h: "六、空集合必须用 set()",
          p: [
            "{} 创建的是空字典，不是空集合。想要空集合只能写 set()。这是一条纯粹的记忆点，但每年都有人错。",
            "另外，集合的元素必须是不可变类型：数字、字符串、元组可以，列表和字典不行。往集合里 add 列表会报 TypeError。",
          ],
          code: `print(type({}))       # <class 'dict'>
print(type(set()))    # <class 'set'>

s = {1, 2}
s.add(3)
s.discard(1)          # 删除，不存在也不报错
print(s)              # {2, 3}

# s.add([1, 2])       # TypeError，列表不能作为键`,
        },
      ],
      exercises: [
        {
          kind: "choice",
          prompt: "下列写法中，能创建空集合的是：",
          options: ["{}", "set()", "[]", "()"],
          answer: 1,
          explain:
            "{} 是空字典，[] 是空列表，() 是空元组，只有 set() 能创建空集合。",
        },
      ],
    },
    {
      index: 7,
      blocks: [
        {
          h: "五、键必须是不可变类型：谁能当键",
          p: [
            "字典的键必须是不可变数据类型：字符串、数字、元组都可以；列表、集合、字典等可变数据类型不行，因为它们在创建后还可以被修改。",
            "值没有任何限制，可以是列表、字典甚至函数。所以“字典套字典”“字典的值是列表”都很常见。",
          ],
          code: `d = {"name": "小林", "scores": [90, 85]}
d[("2026", "期末")] = 92          # 元组做键
print(d["scores"][0])
print(d[("2026", "期末")])

# d[[1, 2]] = 3                   # TypeError，列表不能作为键`,
        },
        {
          h: "六、计数套路：get 与“字典当计数器”",
          p: [
            "统计词频、统计票数，标准写法是 d[k] = d.get(k, 0) + 1。get 的第二个参数是“键不存在时的默认值”，这样第一次遇到也能从 0 开始加。",
            "另一种更省事的写法是 collections.Counter，但它要 import，课程作业里用 get 的写法最稳、最容易看懂。",
          ],
          code: `text = "苹果 香蕉 苹果 梨 苹果"
count = {}

for word in text.split():
    count[word] = count.get(word, 0) + 1

print(count)
print(count.get("西瓜", 0))

for k, v in count.items():
    print(k, v)`,
          note:
            "不要写 count[word] += 1 就直接上：键不存在时 KeyError。要么先用 get 兜底，要么先 count[word] = 0。",
        },
      ],
      exercises: [
        {
          kind: "output",
          prompt: "运行下面的程序，输出什么？",
          code: `d = {"a": 1}
d["b"] = 2
print(d)
print(len(d), "a" in d, d.get("c", 0))`,
          expected: "{'a': 1, 'b': 2}\n2 True 0",
          explain:
            "Python 3.7 起字典保持插入顺序，所以打印出来是 a、b 的先后；len 为 2；\"a\" 在键里，in 判断为 True；get(\"c\", 0) 因为键不存在，返回默认值 0，不会报错。",
        },
      ],
    },
  ],
};