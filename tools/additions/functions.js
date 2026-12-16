/* 第 5 章补充讲解：函数与模块 */
module.exports = {
  file: "functions.js",
  title: "第 5 章：函数与模块",
  topics: [
    {
      index: 0,
      blocks: [
        {
          h: "五、函数名也是变量，函数也是对象",
          p: [
            "def 做的事和赋值很像：创建一个函数对象，再把名字绑上去。所以函数名可以当值传递，可以放进列表，也可以当参数交给别的函数。",
            "这也是后面 GUI 里 command=calc 能工作的原因——calc 是一个函数对象，不是调用结果。",
          ],
          code: `def greet():
    print("你好")

say = greet        # 不起新名字，只是多一个标签
say()              # 你好

def run_twice(func):
    func()
    func()

run_twice(greet)   # 打印两次

print(type(greet)) # <class 'function'>`,
          note:
            "greet 是函数对象，greet() 是调用。写 command=greet 是交对象，写 command=greet() 是交返回值，后者通常在点击前就执行完了。",
        },
        {
          h: "六、文档字符串：写在 def 下面的第一行",
          p: [
            "函数体第一行的三引号字符串叫文档字符串（docstring），它不参与执行，但会被保存下来，用 help() 就能看到。",
            "写清“做什么、参数是什么、返回什么”，是让别人（和几周后的自己）看懂函数的最低成本。考试不查格式，但写上一行能体现思路。",
          ],
          code: `def area(r):
    """返回半径为 r 的圆面积。"""
    return 3.14159 * r * r

print(area(2))
print(area.__doc__)`,
        },
      ],
      exercises: [
        {
          kind: "choice",
          prompt: "关于函数定义与调用，下列说法正确的是：",
          options: [
            "定义函数时函数体就会执行一次",
            "定义只是把代码装起来，调用时才执行",
            "没有 return 的函数不能调用",
            "函数名必须和文件名相同",
          ],
          answer: 1,
          explain:
            "def 只创建函数对象，函数体要等调用才执行。没有 return 的函数返回 None，完全可以调用；函数名与文件名无关。",
        },
      ],
    },
    {
      index: 1,
      blocks: [
        {
          h: "五、默认参数的两个坑",
          p: [
            "第一个坑是顺序：带默认值的参数必须放在没有默认值的参数后面，否则语法错误。",
            "第二个坑更隐蔽：默认值只在定义时求值一次。如果默认值是列表、字典这种可变对象，多次调用会共用同一个对象，越加越多。正确写法是把默认值设成 None，进函数再建新容器。",
          ],
          code: `def add_bad(item, box=[]):     # 危险
    box.append(item)
    return box

print(add_bad(1))   # [1]
print(add_bad(2))   # [1, 2]，不是 [2]

def add_good(item, box=None):  # 正确
    if box is None:
        box = []
    box.append(item)
    return box

print(add_good(1))  # [1]
print(add_good(2))  # [2]`,
          note:
            "这条是面试和选择题的双料高频点：默认参数不要用可变对象。",
        },
        {
          h: "六、参数传递：传的是对象引用",
          p: [
            "Python 既不是“值传递”也不是“引用传递”，而是“传对象引用”。函数内重新赋值不会影响外面，但原地修改可变对象会影响外面。",
            "判断口诀：看到 x = ...（重新绑定名字）不影响外部；看到 x.append(...) / x[0] = ...（原地修改）会影响外部。",
          ],
          code: `def rebind(n):
    n = 100          # 只是让局部名字指向新对象

def mutate(ls):
    ls.append(100)   # 原地修改，外部可见

a = 1
rebind(a)
print(a)             # 1

b = [1]
mutate(b)
print(b)             # [1, 100]`,
        },
      ],
      exercises: [
        {
          kind: "output",
          prompt: "运行下面的程序，输出什么？",
          code: `def add(item, box=[]):
    box.append(item)
    return box

print(add(1))
print(add(2))`,
          expected: "[1]\n[1, 2]",
          explain:
            "默认值 [] 只在定义时创建一次，两次调用共用同一个列表，所以第二次是在 [1] 的基础上再加 2。正确写法是默认值用 None。",
        },
      ],
    },
    {
      index: 2,
      blocks: [
        {
          h: "五、LEGB：Python 找一个名字的顺序",
          p: [
            "函数里用一个变量名，Python 按 L → E → G → B 的顺序找：Local（本函数）、Enclosing（外层函数）、Global（模块级）、Built-in（内置）。找到就用，全找不到才 NameError。",
            "这解释了一个常见现象：函数里能读到全局变量，但一赋值就变成局部变量，除非用 global 声明。",
          ],
          code: `x = "全局"

def outer():
    x = "外层"
    def inner():
        print(x)      # 按 LEGB 找到外层的 x
    inner()

outer()               # 外层

def wrong():
    print(x)          # 读到全局，没问题
    # x = 1           # 一旦有这句，x 就变成局部，上面的 print 会 UnboundLocalError`,
        },
        {
          h: "六、什么时候函数返回 None",
          p: [
            "三种情况会拿到 None：函数体里根本没有 return；写了 return 但后面没跟值；执行路径没走到任何 return（比如 if 分支里才有 return）。",
            "看到题目问“这段代码输出什么”，而函数又忘了 return，答案往往是 None——这是输出题最常见的“陷阱答案”。",
          ],
          code: `def f1():
    pass

def f2():
    return

def f3(n):
    if n > 0:
        return "正数"

print(f1())    # None
print(f2())    # None
print(f3(-1))  # None`,
        },
      ],
      exercises: [
        {
          kind: "output",
          prompt: "运行下面的程序，输出什么？",
          code: `def f(n):
    if n > 0:
        return "正数"

print(f(1))
print(f(-1))`,
          expected: "正数\nNone",
          explain:
            "n = 1 时走 if 分支返回“正数”；n = -1 时没有分支命中，函数执行到末尾自然返回 None，所以打印 None。",
        },
      ],
    },
    {
      index: 3,
      blocks: [
        {
          h: "五、递归与循环：同一件事的两种写法",
          p: [
            "能用循环写的，几乎都能用递归写，反之亦然。选择标准很简单：问题本身是“规模缩小后的同一个问题”，递归写起来更自然；只是重复做 N 次，循环更省资源。",
            "阶乘、斐波那契、汉诺塔、目录遍历属于前者；累加、计数、遍历列表属于后者。",
          ],
          code: `def fact_loop(n):
    result = 1
    for i in range(1, n + 1):
        result *= i
    return result

def fact_rec(n):
    if n == 1:
        return 1
    return n * fact_rec(n - 1)

print(fact_loop(5), fact_rec(5))`,
        },
        {
          h: "六、递归的边界：RecursionError",
          p: [
            "Python 默认限制递归深度约 1000 层，超过就抛 RecursionError。所以“求第 100 项斐波那契”这种题，递归不但慢，还可能直接崩。",
            "两个必查的点：有没有终止条件（base case）；每次递归规模有没有真的变小。少任何一个都会栈溢出。",
          ],
          code: `import sys
print(sys.getrecursionlimit())    # 通常是 1000

def down(n):
    if n == 0:
        return
    down(n - 1)

down(500)     # 正常
# down(5000)  # RecursionError: maximum recursion depth exceeded`,
          note:
            "斐波那契的朴素递归复杂度是指数级，n 到 35 就明显卡；改用循环或加缓存才能算大数。",
        },
      ],
      exercises: [
        {
          kind: "output",
          prompt: "运行下面的程序，输出什么？",
          code: `def f(n):
    if n <= 1:
        return 1
    return n * f(n - 1)

print(f(4))`,
          expected: "24",
          explain:
            "f(4) = 4 × f(3) = 4 × 3 × f(2) = 4 × 3 × 2 × f(1) = 4 × 3 × 2 × 1 = 24，也就是 4 的阶乘。",
        },
      ],
    },
    {
      index: 4,
      blocks: [
        {
          h: "五、常用标准库速查",
          p: [
            "标准库是装好 Python 就有的库，不用 pip。考试里出现频率最高的是下面这几个，知道它们各自负责什么就够。",
          ],
          table: {
            head: ["库", "常用成员", "解决什么问题"],
            rows: [
              ["math", "sqrt、pi、ceil、floor", "数学计算"],
              ["random", "randint、choice、shuffle、seed", "随机数"],
              ["datetime", "datetime.now()、strftime", "日期与时间"],
              ["os", "os.path.exists、os.listdir", "路径与目录"],
              ["csv", "csv.reader、csv.writer", "读写 CSV"],
              ["json", "json.loads、json.dumps", "JSON 解析"],
              ["jieba", "jieba.lcut", "中文分词（第三方）"],
            ],
          },
          note:
            "os、csv、json 是标准库；jieba、pandas、requests 是第三方库，必须先 pip install。这一条经常考。",
        },
        {
          h: "六、四种导入方式与命名冲突",
          p: [
            "import math 后要写 math.sqrt；from math import sqrt 后可以直接写 sqrt；import math as m 起别名；from math import * 把全部名字倒进来——最后这种最不推荐，容易和自建函数撞名。",
            "起别名的实用场景是名字太长或与变量重名：import random as rd，之后 rd.randint 就行。",
          ],
          code: `import math
print(math.sqrt(9))

from math import sqrt
print(sqrt(9))

import random as rd
print(rd.randint(1, 3))

# from math import *
# print(pi)      # 能用，但污染命名空间，不推荐`,
        },
      ],
      exercises: [
        {
          kind: "choice",
          prompt: "执行 from math import sqrt 之后，正确的调用写法是：",
          options: ["math.sqrt(9)", "sqrt(9)", "math(9).sqrt", "import sqrt(9)"],
          answer: 1,
          explain:
            "from ... import ... 把 sqrt 直接搬进当前命名空间，所以直接写 sqrt(9)。如果只写 import math，就必须用 math.sqrt(9)。",
        },
      ],
    },
    {
      index: 5,
      blocks: [
        {
          h: "五、类属性与实例属性",
          p: [
            "写在类里、方法外的变量是类属性，所有实例共享一份；写在 __init__ 里用 self.x 赋值的是实例属性，每个对象各有一份。",
            "读的时候，实例找不到会去类里找；改的时候要小心：通过实例改类属性，实际是给它新建了一个同名实例属性。",
          ],
          code: `class Student:
    school = "东华大学"          # 类属性，共享

    def __init__(self, name):
        self.name = name         # 实例属性，各自独立

a = Student("小林")
b = Student("小周")
print(a.school, b.school)        # 都是东华大学

a.school = "别的学校"             # 只给 a 新建了实例属性
print(a.school, b.school)        # 别的学校 东华大学`,
        },
        {
          h: "六、一个完整的小类：从定义到调用",
          p: [
            "把类当“带数据的函数包”来理解最省力：__init__ 负责准备数据，普通方法负责用数据算结果。下面这个例子覆盖了定义、实例化、方法调用三件事。",
          ],
          code: `class Rectangle:
    def __init__(self, w, h):
        self.w = w
        self.h = h

    def area(self):
        return self.w * self.h

    def perimeter(self):
        return 2 * (self.w + self.h)

r = Rectangle(3, 4)
print(r.area(), r.perimeter())    # 12 14`,
          note:
            "方法第一个参数固定写 self，调用时不用传。忘写 self 会报 TypeError: area() takes 0 positional arguments but 1 was given。",
        },
      ],
      exercises: [
        {
          kind: "output",
          prompt: "运行下面的程序，输出什么？",
          code: `class Counter:
    def __init__(self):
        self.n = 0

    def add(self, k=1):
        self.n += k
        return self.n

c = Counter()
print(c.add())
print(c.add(3))`,
          expected: "1\n4",
          explain:
            "第一次 add() 用默认参数 1，n 从 0 变 1；第二次 add(3) 在 1 的基础上加 3 得 4。实例属性 self.n 在同一个对象里持续累加。",
        },
      ],
    },
  ],
};