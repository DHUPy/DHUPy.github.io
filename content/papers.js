/* 模拟练习：4 套整卷，结构对齐期末考试（选择 20 分 / 填空 45 分 / 编程 35 分）。 */
window.PY_PAPERS = [
  {
    id: "A",
    code: "A 卷",
    title: "模拟试卷 A 卷",
    minutes: 90,
    parts: [
      {
        name: "一、单选题",
        hint: "本大题 10 小题，每小题 2 分，共 20 分。从四个选项中选择一个正确答案。",
        type: "choice",
        score: 2,
        items: [
          {
            q: "在计算思维中，忽略次要细节、抓住问题的主要特征并建立模型，这种思想属于：",
            options: ["分解", "抽象", "算法设计", "模式识别"],
            answer: 1,
            explain: "分解是把复杂问题拆成小问题；抽象是忽略细节、提取关键特征形成模型；算法设计是设计清晰有序的步骤；模式识别是寻找相似规律。",
          },
          {
            q: "执行下面代码，输出结果是：",
            code: `print("东华"[1])`,
            options: ["东", "华", "东华", "报错"],
            answer: 1,
            explain: "字符串索引从 0 开始，[0] 是“东”，[1] 是“华”。print 输出的是内容本身，不会带引号。",
          },
          {
            q: "执行下面代码，输出结果依次是：",
            code: `a = 3
b = 3.0
print(a == b)
print(a is b)
print("3" == 3)
print([3] == (3,))`,
            options: [
              "True、True、False、False",
              "True、False、False、False",
              "False、False、True、False",
              "True、False、True、True",
            ],
            answer: 1,
            explain: "== 比较值是否相等，3 和 3.0 数值相等；is 比较对象身份，整数和浮点数不是同一个对象；字符串和整数类型不同，不能相等；列表和元组类型不同，也不相等。",
          },
          {
            q: "下面的循环共执行多少次？",
            code: `i = 0
while i < 5:
    i += 2`,
            options: ["2 次", "3 次", "5 次", "无限次"],
            answer: 1,
            explain: "i 依次为 0、2、4 时条件成立，共执行 3 轮；i 变为 6 后条件不成立，循环结束。",
          },
          {
            q: "已知字典 d，执行下面代码，输出是：",
            code: `d = {"a": 1, "b": 2}
print("c" in d)`,
            options: ["True", "False", "报错 KeyError", "None"],
            answer: 1,
            explain: "in 用于判断某个对象是否作为字典的键存在。c 不是字典的键，返回 False，不会报错。",
          },
          {
            q: "下列函数定义中，语法正确的是：",
            options: [
              "def f(a=1, b): pass",
              "def f(a, b=1): pass",
              "def f(a=1, b, c=2): pass",
              "def f(a, b=1, c): pass",
            ],
            answer: 1,
            explain: "带默认值的参数必须放在所有没有默认值的参数之后，只有 def f(a, b=1): pass 符合这一规则。",
          },
          {
            q: "读取文件时，返回“每行作为一个元素的列表”的方法是：",
            options: ["read()", "readline()", "readlines()", "write()"],
            answer: 2,
            explain: "readlines() 返回列表；read() 返回整个字符串；readline() 只读一行；write() 是写入方法。",
          },
          {
            q: "要在程序中使用 math 模块里的 sqrt 函数，正确的导入语句是：",
            options: ["import math", "include math", "using math", "math import"],
            answer: 0,
            explain: "Python 使用 import 语句导入模块，导入后可写成 math.sqrt()；也可以写 from math import sqrt。",
          },
          {
            q: "把无标签的用户消费数据按相似性自动分成若干群体，这种任务属于：",
            options: ["监督学习中的分类", "无监督学习中的聚类", "监督学习中的回归", "强化学习"],
            answer: 1,
            explain: "数据没有标签，目标是按相似性自动分组，属于无监督学习中的聚类；分类和回归通常需要带标签的数据。",
          },
          {
            q: "在生成式人工智能应用中，提示工程（Prompt Engineering）的主要作用是：",
            options: [
              "通过设计清晰、合适的提示词，引导模型输出更符合需求的结果",
              "把模型的参数全部重新训练一遍",
              "把大语言模型改造成传统数据库",
              "保证模型生成的每条信息都绝对正确",
            ],
            answer: 0,
            explain: "提示工程研究如何组织和表达提示词，使模型更准确地理解任务并给出符合要求的回答；它不能替代训练，也不能保证输出一定正确。",
          },
        ],
      },
      {
        name: "二、程序填空",
        hint: "本大题 3 小题，每空 3 分，共 45 分。请在【1】—【15】处填入正确代码。",
        type: "fill",
        score: 3,
        items: [
          {
            q: "随机生成 12 个 [10, 30] 之间的整数存入集合（自动去重），再将集合转换为列表并升序排列，最后输出列表、长度和最大值。",
            code: `import random

nums_set = 【1】
while len(nums_set) < 12:
    n = random.randint(【2】)
    nums_set.add(n)

print("集合内容:", nums_set)
nums_list = 【3】(nums_set)
nums_list.sort()
print("排序后的列表:", nums_list)
print("列表长度:", 【4】)
print("最大值:", 【5】)`,
            blanks: [
              { answers: ["set()"], display: "set()", hint: "创建空集合" },
              { answers: ["10, 30", "10,30"], display: "10, 30", hint: "随机数的两个端点" },
              { answers: ["list"], display: "list", hint: "转换为列表" },
              { answers: ["len(nums_list)"], display: "len(nums_list)", hint: "列表长度" },
              { answers: ["max(nums_list)", "nums_list[-1]"], display: "max(nums_list)", hint: "最大值" },
            ],
            full: `import random

nums_set = set()
while len(nums_set) < 12:
    n = random.randint(10, 30)
    nums_set.add(n)

print("集合内容:", nums_set)
nums_list = list(nums_set)
nums_list.sort()
print("排序后的列表:", nums_list)
print("列表长度:", len(nums_list))
print("最大值:", max(nums_list))`,
            explain: "空集合必须写成 set()，{} 创建的是空字典；randint(10, 30) 包含两个端点；集合自动去重，所以循环一直进行到集合中有 12 个不同元素为止；list() 转列表后 sort() 默认升序；最大值也可以用 nums_list[-1]。",
          },
          {
            q: "输入一句英文，删除其中的逗号、句号和感叹号，转换为小写并按空格分词，统计每个单词出现的次数，同时输出重复出现的单词。",
            code: `sentence = input("请输入一句英文：")

for p in [",", ".", "!"]:
    sentence = 【1】(p, "")

words = 【2】
word_count = {}
for word in 【3】:
    word_count[word] = 【4】 + 1

print("单词统计结果：")
for word, count in word_count.items():
    print("{}:{}".format(word, count))

print("重复出现的单词：")
for word in word_count:
    if 【5】 >= 2:
        print(word)`,
            blanks: [
              { answers: ["sentence.replace"], display: "sentence.replace", hint: "替换字符串内容" },
              {
                answers: ["sentence.lower().split()", "sentence.lower().split(\" \")", "sentence.lower().split(' ')"],
                display: "sentence.lower().split()",
                hint: "转小写后按空白分词",
              },
              { answers: ["words"], display: "words", hint: "遍历单词列表" },
              { answers: ["word_count.get(word, 0)", "word_count.get(word,0)"], display: "word_count.get(word, 0)", hint: "取旧次数，不存在时取 0" },
              { answers: ["word_count[word]", "word_count.get(word, 0)"], display: "word_count[word]", hint: "该单词出现的次数" },
            ],
            full: `sentence = input("请输入一句英文：")

for p in [",", ".", "!"]:
    sentence = sentence.replace(p, "")

words = sentence.lower().split()
word_count = {}
for word in words:
    word_count[word] = word_count.get(word, 0) + 1

print("单词统计结果：")
for word, count in word_count.items():
    print("{}:{}".format(word, count))

print("重复出现的单词：")
for word in word_count:
    if word_count[word] >= 2:
        print(word)`,
            explain: "replace() 返回替换后的新字符串，必须重新赋值给 sentence；lower() 统一大小写，split() 按空白切分成列表；统计词频的经典写法是 word_count.get(word, 0) + 1；遍历字典时 word 是键，因此用 word_count[word] 取次数。",
          },
          {
            q: "使用 math 库编写函数，根据半径计算圆的面积和周长（面积保留两位小数输出）。",
            code: `【1】 math

def circle(r):
    area = math.pi * r ** 2
    perimeter = 【2】
    return 【3】

r = float(input("请输入半径："))
result = 【4】
print("面积：{:.2f}".format(result[0]))
print("周长：{:.2f}".format(【5】))`,
            blanks: [
              { answers: ["import"], display: "import", hint: "导入模块" },
              { answers: ["2 * math.pi * r", "2*math.pi*r", "math.pi * 2 * r", "2 * r * math.pi"], display: "2 * math.pi * r", hint: "圆周长公式" },
              { answers: ["area, perimeter", "area,perimeter"], display: "area, perimeter", hint: "返回两个值" },
              { answers: ["circle(r)"], display: "circle(r)", hint: "调用函数" },
              { answers: ["result[1]"], display: "result[1]", hint: "元组第二个元素" },
            ],
            full: `import math

def circle(r):
    area = math.pi * r ** 2
    perimeter = 2 * math.pi * r
    return area, perimeter

r = float(input("请输入半径："))
result = circle(r)
print("面积：{:.2f}".format(result[0]))
print("周长：{:.2f}".format(result[1]))`,
            explain: "import math 后通过 math.pi 使用圆周率；return area, perimeter 会返回一个元组；result[0] 是面积，result[1] 是周长；{:.2f} 表示保留两位小数。",
          },
        ],
      },
      {
        name: "三、编程题",
        hint: "本大题 2 小题，共 35 分。编程题按功能点给分，请先把骨架写全。",
        type: "coding",
        items: [
          {
            q: "用 tkinter 编写一个校园文具店购物结算系统（20 分）。",
            req: [
              "商品类型（单选）：笔记本 8 元/本；签字笔 3 元/支；文件夹 12 元/个。",
              "附加服务（多选）：精美包装每件加收 4 元；刻字服务每件加收 6 元。",
              "输入框输入购买数量，点击“计算”按钮后，在标签中显示商品类型、数量和总金额。",
              "计算公式：总金额 =（商品单价 + 选中的附加服务费）× 数量。",
            ],
            score: 20,
            hint: "步骤：建窗口 → 用 IntVar 配合单选按钮和复选按钮 → Entry 输入数量 → 写回调函数读取变量并计算 → 用 configure 更新结果标签 → 按钮绑定 mainloop。",
            reference: `from tkinter import *

def calculate():
    item_type = v.get()
    if item_type == 1:
        price = 8
        name = "笔记本"
    elif item_type == 2:
        price = 3
        name = "签字笔"
    else:
        price = 12
        name = "文件夹"

    extra = 0
    if pack.get() == 1:
        extra += 4
    if engrave.get() == 1:
        extra += 6

    num = int(en.get())
    total = (price + extra) * num
    result = "商品类型: {}\\n数量: {}\\n总金额: {}元".format(name, num, total)
    lb2.configure(text=result)

root = Tk()
root.title("文具店购物结算系统")
root.geometry("340x430")

v = IntVar()
Radiobutton(root, text="笔记本（8元/本）", variable=v, value=1).pack()
Radiobutton(root, text="签字笔（3元/支）", variable=v, value=2).pack()
Radiobutton(root, text="文件夹（12元/个）", variable=v, value=3).pack()

pack = IntVar()
engrave = IntVar()
Checkbutton(root, text="精美包装（+4元/件）", variable=pack, onvalue=1, offvalue=0).pack()
Checkbutton(root, text="刻字服务（+6元/件）", variable=engrave, onvalue=1, offvalue=0).pack()

Label(root, text="购买数量:").pack()
en = Entry(root)
en.pack()

Button(root, text="计算", command=calculate).pack(pady=8)

lb2 = Label(root, text="等待计算...")
lb2.pack()

root.mainloop()`,
            explain: "评分点：窗口与布局 5 分、单选和各复选按钮 6 分、输入与取值 3 分、计价与结果更新 4 分、按钮绑定和 mainloop 2 分。command=calculate 不加括号，变量使用 get() 取值。",
          },
          {
            q: "读取 sales.txt，计算每种商品的销售额，打印销售额超过 300 元的商品，并统计总销售额（15 分）。",
            req: [
              "sales.txt 每行格式：商品名称,数量,单价，例如“笔记本,60,8”。",
              "计算每种商品的销售额（数量 × 单价）。",
              "打印销售额超过 300 元的商品名称和金额（金额保留两位小数）。",
              "打印所有商品的总销售额，处理空行并关闭文件。",
            ],
            files: {
              "sales.txt": "笔记本,60,8\n签字笔,120,3\n文件夹,20,12\n",
            },
            score: 15,
            hint: "用 strip() 去空白，split(\",\") 拆分字段，数量转 int、单价转 float，再用累加器统计总额。",
            reference: `f = open("sales.txt", "r", encoding="utf-8")
total_sales = 0

for line in f:
    line = line.strip()
    if not line:
        continue
    name, qty, price = line.split(",")
    amount = int(qty) * float(price)
    total_sales += amount
    if amount > 300:
        print("{}: {:.2f}元".format(name, amount))

f.close()
print("总销售额: {:.2f}元".format(total_sales))`,
            explain: "注意 split 的结果是字符串，必须把数量和单价转换成数值再相乘；print 中的 {:.2f} 控制小数位；读完后要 close()。",
          },
        ],
      },
    ],
  },

  {
    id: "B",
    code: "B 卷",
    title: "模拟试卷 B 卷",
    minutes: 90,
    parts: [
      {
        name: "一、单选题",
        hint: "本大题 10 小题，每小题 2 分，共 20 分。从四个选项中选择一个正确答案。",
        type: "choice",
        score: 2,
        items: [
          {
            q: "在计算思维中，把一个复杂问题拆解成若干更容易解决的小问题，这种思想是：",
            options: ["抽象", "分解", "模式识别", "算法设计"],
            answer: 1,
            explain: "分解强调把大问题拆成小问题分别处理；抽象强调提取关键特征；模式识别强调寻找规律或相似性；算法设计强调设计有序步骤。",
          },
          {
            q: "执行下面代码，输出结果是：",
            code: `print("{:.2f}".format(3.14159))`,
            options: ["3.14159", "3.14", "3.15", "3.1"],
            answer: 1,
            explain: "{:.2f} 表示保留两位小数，按四舍五入截取到小数点后两位，因此输出 3.14。",
          },
          {
            q: "关于 Python 元组（Tuple），下列说法错误的是：",
            options: [
              "元组使用小括号 () 表示",
              "元组中的元素一旦定义，不能修改",
              "元组中不能包含列表作为元素",
              "只有一个元素的元组需要在元素后加逗号，如 (1,)",
            ],
            answer: 2,
            explain: "元组本身不可变，但元组的元素可以是列表等可变对象，例如 ([1, 2], 3) 是合法元组，所以“不能包含列表”说法错误。",
          },
          {
            q: "执行下面代码，输出结果是：",
            code: `print([1, 2] + [3] == [1, 2, 3], (1, 2, 3) == [1, 2, 3])`,
            options: ["True True", "True False", "False True", "False False"],
            answer: 1,
            explain: "[1, 2] + [3] 得到列表 [1, 2, 3]，两边同为列表且元素相同，因此为 True；元组和列表是不同类型，永远不会相等，因此为 False。",
          },
          {
            q: "要在命令行安装第三方 Python 库 pandas，正确的命令是：",
            options: ["import pandas", "pip install pandas", "python pandas", "setup pandas"],
            answer: 1,
            explain: "pip 是 Python 的包管理工具，安装第三方库常用 pip install 库名；import 是在代码中导入已安装的库。",
          },
          {
            q: "在 Python 文件操作中，若想以“追加”方式写入文件，应使用的模式字符是：",
            options: ["r", "w", "a", "x"],
            answer: 2,
            explain: "r 是只读；w 是写入且覆盖原内容；a 是追加写入，写在文件末尾；x 是新建并写入，文件已存在会报错。",
          },
          {
            q: "下列关于 Python 函数的描述，正确的是：",
            options: [
              "函数内部定义的局部变量在函数外部也可以直接使用",
              "def 关键字用于调用函数",
              "函数的参数可以设置默认值，设置默认值的参数必须放在形参列表的最后",
              "一个函数只能有一条 return 语句",
            ],
            answer: 2,
            explain: "局部变量只在函数内部有效；def 用于定义函数，调用时写函数名加括号；默认参数必须放在非默认参数之后；一个函数可以有多条 return，落在不同分支中。",
          },
          {
            q: "下列哪个 Python 库最适合用于处理表格数据（如 Excel 文件、CSV 文件）？",
            options: ["math", "pandas", "turtle", "time"],
            answer: 1,
            explain: "pandas 常用于表格数据的读取、筛选、统计和处理；math 用于数学计算，turtle 用于绘图，time 用于时间相关功能。",
          },
          {
            q: "给模型提供大量带标签的数据（如猫和狗的图片及对应名称）进行训练，这种学习方式属于：",
            options: ["监督学习", "无监督学习", "强化学习", "生成式对抗网络"],
            answer: 0,
            explain: "训练数据带有正确标签，模型学习从输入到标签的映射，属于监督学习；无监督学习的数据没有标签。",
          },
          {
            q: "关于生成式人工智能（AIGC）和提示工程，下列说法错误的是：",
            options: [
              "提示词的质量会直接影响大模型的输出结果",
              "角色设定是优化提示词的常见技巧之一",
              "大语言模型不仅能生成文本，还能理解上下文",
              "大模型生成的知识永远准确，不需要人工核验",
            ],
            answer: 3,
            explain: "大模型可能产生看似合理但不准确的内容，因此生成结果需要人工核验，不能认为它永远准确。",
          },
        ],
      },
      {
        name: "二、程序填空",
        hint: "本大题 3 小题，每空 3 分，共 45 分。请在【1】—【15】处填入正确代码。",
        type: "fill",
        score: 3,
        items: [
          {
            q: "生成 20 个 [10, 50] 之间的随机整数存入列表，计算并输出其中所有奇数的和以及列表中的最大值。",
            code: `import random

nums = []
for i in range(20):
    nums.append(random.randint(【1】))

print("生成的列表:", nums)
odd_sum = 【2】
max_val = nums[0]
for n in nums:
    if 【3】:
        odd_sum += n
    if 【4】:
        max_val = n

print("所有奇数之和:", odd_sum)
print("列表中的最大值:", 【5】)`,
            blanks: [
              { answers: ["10, 50", "10,50"], display: "10, 50", hint: "随机整数范围" },
              { answers: ["0"], display: "0", hint: "累加器初值" },
              { answers: ["n % 2 == 1", "n % 2 != 0"], display: "n % 2 == 1", hint: "奇数判断" },
              { answers: ["n > max_val"], display: "n > max_val", hint: "更新最大值" },
              { answers: ["max_val"], display: "max_val", hint: "最大值变量" },
            ],
            full: `import random

nums = []
for i in range(20):
    nums.append(random.randint(10, 50))

print("生成的列表:", nums)
odd_sum = 0
max_val = nums[0]
for n in nums:
    if n % 2 == 1:
        odd_sum += n
    if n > max_val:
        max_val = n

print("所有奇数之和:", odd_sum)
print("列表中的最大值:", max_val)`,
            explain: "randint(10, 50) 包含端点 10 和 50；奇数条件 n % 2 == 1 也可以写成 n % 2 != 0；求最大值前先把 max_val 设为列表的第一个元素，再逐个比较更新。",
          },
          {
            q: "模拟一个简单的英汉字典查询功能：输入英文单词查询释义，输入 q 退出，如果单词不存在则提示并允许添加。",
            code: `dictionary = {
    "python": "蟒蛇",
    "coding": "编程",
    "student": "学生"
}

while True:
    word = 【1】("请输入要查询的英文单词(输入 q 退出): ").strip()
    if word == "q":
        【2】
    if word in 【3】:
        print("{} 的意思是: {}".format(word, dictionary[word]))
    else:
        print("字典中未找到该单词。")
        add_new = input("是否添加该单词? (y/n): ")
        if add_new == "y":
            meaning = input("请输入中文释义: ")
            【4】 = meaning
            print("添加成功!")

print("当前词库数量:", 【5】)`,
            blanks: [
              { answers: ["input"], display: "input", hint: "键盘输入" },
              { answers: ["break"], display: "break", hint: "退出循环" },
              { answers: ["dictionary"], display: "dictionary", hint: "字典名" },
              { answers: ["dictionary[word]"], display: "dictionary[word]", hint: "以 word 为键添加" },
              { answers: ["len(dictionary)"], display: "len(dictionary)", hint: "键值对数量" },
            ],
            full: `dictionary = {
    "python": "蟒蛇",
    "coding": "编程",
    "student": "学生"
}

while True:
    word = input("请输入要查询的英文单词(输入 q 退出): ").strip()
    if word == "q":
        break
    if word in dictionary:
        print("{} 的意思是: {}".format(word, dictionary[word]))
    else:
        print("字典中未找到该单词。")
        add_new = input("是否添加该单词? (y/n): ")
        if add_new == "y":
            meaning = input("请输入中文释义: ")
            dictionary[word] = meaning
            print("添加成功!")

print("当前词库数量:", len(dictionary))`,
            explain: "input() 读取键盘输入；break 立即结束 while 循环；in 判断键是否存在；dictionary[word] = meaning 为字典新增或修改键值对；len(dictionary) 返回键值对个数。",
          },
          {
            q: "使用函数计算一个整数列表中所有元素的阶乘之和，例如 [2, 3] 的结果为 2! + 3! = 8。",
            code: `def factorial(n):
    res = 1
    for i in range(1, 【1】):
        【2】
    return res

def sum_factorials(lst):
    total = 0
    for num in lst:
        total += 【3】
    return total

user_input = input("请输入一组整数（空格分隔）：")
num_list = []
for x in user_input.【4】():
    num_list.append(int(x))

result = sum_factorials(【5】)
print("阶乘之和为:", result)`,
            blanks: [
              { answers: ["n + 1", "n+1"], display: "n + 1", hint: "range 不包含终点" },
              { answers: ["res *= i", "res = res * i", "res=res*i"], display: "res *= i", hint: "累乘" },
              { answers: ["factorial(num)", "factorial(num) "], display: "factorial(num)", hint: "调用阶乘函数" },
              { answers: ["split"], display: "split", hint: "按空格切分" },
              { answers: ["num_list"], display: "num_list", hint: "传入整数列表" },
            ],
            full: `def factorial(n):
    res = 1
    for i in range(1, n + 1):
        res *= i
    return res

def sum_factorials(lst):
    total = 0
    for num in lst:
        total += factorial(num)
    return total

user_input = input("请输入一组整数（空格分隔）：")
num_list = []
for x in user_input.split():
    num_list.append(int(x))

result = sum_factorials(num_list)
print("阶乘之和为:", result)`,
            explain: "range(1, n + 1) 才能取到 n；res *= i 表示累乘；sum_factorials 中调用 factorial(num)；split() 把输入字符串按空白分割成列表；最后把 num_list 传给函数。",
          },
        ],
      },
      {
        name: "三、编程题",
        hint: "本大题 2 小题，共 35 分。编程题按功能点给分，请先把骨架写全。",
        type: "coding",
        items: [
          {
            q: "用 tkinter 编写一个电影院购票计费系统（20 分）。",
            req: [
              "票种（单选）：普通厅 45 元/张；IMAX 厅 70 元/张；情侣座 110 元/张。",
              "附加服务（多选）：爆米花套餐每张加收 20 元；3D 眼镜每张加收 10 元。",
              "输入框输入购票数量，点击“计算”按钮后，在标签中显示票种、总张数和总费用。",
              "计算公式：总费用 =（票价 + 选中的附加服务费）× 数量。",
            ],
            score: 20,
            hint: "步骤：建窗口 → Radiobutton 绑定 IntVar → Checkbutton 绑定 IntVar → Entry 输入数量 → 写回调计算并更新 Label → Button 绑定 command → mainloop。",
            reference: `from tkinter import *

def calculate():
    ticket_type = v.get()
    if ticket_type == 1:
        price = 45
        name = "普通厅"
    elif ticket_type == 2:
        price = 70
        name = "IMAX厅"
    else:
        price = 110
        name = "情侣座"

    extra = 0
    if popcorn.get() == 1:
        extra += 20
    if glasses.get() == 1:
        extra += 10

    num = int(en.get())
    total = (price + extra) * num
    result = "票种: {}\\n总张数: {}张\\n总费用: {}元".format(name, num, total)
    lb2.configure(text=result)

root = Tk()
root.title("电影院购票计费系统")
root.geometry("350x430")

v = IntVar()
Radiobutton(root, text="普通厅（45元/张）", variable=v, value=1).pack()
Radiobutton(root, text="IMAX厅（70元/张）", variable=v, value=2).pack()
Radiobutton(root, text="情侣座（110元/张）", variable=v, value=3).pack()

popcorn = IntVar()
glasses = IntVar()
Checkbutton(root, text="爆米花套餐（+20元/张）", variable=popcorn, onvalue=1, offvalue=0).pack()
Checkbutton(root, text="3D眼镜（+10元/张）", variable=glasses, onvalue=1, offvalue=0).pack()

Label(root, text="购票数量:").pack()
en = Entry(root)
en.pack()

Button(root, text="计算", command=calculate).pack(pady=8)

lb2 = Label(root, text="等待计算...")
lb2.pack()

root.mainloop()`,
            explain: "评分点：窗口与布局 5 分、单选和复选控件 6 分、输入与类型转换 3 分、计算逻辑 4 分、按钮与结果显示 2 分。注意用 IntVar 的 get() 读取选项值。",
          },
          {
            q: "读取 books.txt，计算每种书的销售额，将销售额超过 400 元的书名和金额写入 high_sales.txt，并打印总销售额（15 分）。",
            req: [
              "books.txt 每行格式：书名,销量,单价，例如“Python入门,80,45”。",
              "计算每种书的销售额（销量 × 单价）。",
              "把销售额超过 400 元的书名和金额（保留两位小数）逐行写入 high_sales.txt。",
              "在屏幕打印所有书籍的总销售额，关闭文件。",
            ],
            files: {
              "books.txt": "Python入门,80,45\n算法图解,20,59\n数据处理,10,78\n",
            },
            score: 15,
            hint: "读文件用 encoding=\"utf-8\"；写入文件用 \"w\" 模式；write() 不会自动换行，需要自己在字符串末尾加 \\n。",
            reference: `fin = open("books.txt", "r", encoding="utf-8")
fout = open("high_sales.txt", "w", encoding="utf-8")
total = 0

for line in fin:
    line = line.strip()
    if not line:
        continue
    name, qty, price = line.split(",")
    amount = int(qty) * float(price)
    total += amount
    if amount > 400:
        fout.write("{}:{:.2f}\\n".format(name, amount))

fin.close()
fout.close()
print("总销售额: {:.2f}".format(total))`,
            explain: "字符串字段需要先转 int 或 float 才能计算；满足条件时写入文件，write 的参数要自行加换行符；读、写两个文件对象都要关闭。",
          },
        ],
      },
    ],
  },

  {
    id: "C",
    code: "C 卷",
    title: "模拟试卷 C 卷",
    minutes: 90,
    parts: [
      {
        name: "一、单选题",
        hint: "本大题 10 小题，每小题 2 分，共 20 分。从四个选项中选择一个正确答案。",
        type: "choice",
        score: 2,
        items: [
          {
            q: "利用计算思维解决实际问题时，比较合理的做法是：",
            options: [
              "先直接写代码，遇到问题再分析",
              "只依靠计算机自动完成，不需要人的思考",
              "先抽象并分解问题，再设计算法，最后编程实现并验证",
              "复杂问题不需要建立模型，凭经验猜测即可",
            ],
            answer: 2,
            explain: "计算思维解决问题通常包括问题抽象与分解、设计算法、编程实现、验证和改进等环节，人的思考和工具使用是配合关系。",
          },
          {
            q: "在 Python 中，以下哪个是合法的浮点数表示？",
            options: ["30", "'5'", "2e3.5", "5e-2"],
            answer: 3,
            explain: "30 是整数；带引号的 '5' 是字符串；科学计数法的指数部分必须是整数，2e3.5 不合法；5e-2 表示 5×10⁻²，是合法浮点数。",
          },
          {
            q: "关于 Python 中的条件语句，以下说法正确的是：",
            options: [
              "if-elif-else 结构中必须有 else 部分",
              "条件表达式只能使用比较运算符",
              "多个条件判断可以使用逻辑运算符 and、or 和 not 来组合",
              "条件语句不能嵌套使用",
            ],
            answer: 2,
            explain: "else 可以省略；条件表达式可以使用比较运算符、逻辑运算符，甚至任意能判断真假的对象；条件语句可以嵌套，所以 C 正确。",
          },
          {
            q: "关于 Python 列表的描述，错误的是：",
            options: [
              "列表中的元素可以是不同的数据类型",
              "可以使用切片操作获取列表的子列表",
              "列表的长度是固定的，不能动态改变",
              "可以使用 append() 方法向列表末尾添加元素",
            ],
            answer: 2,
            explain: "列表是可变序列，可以通过 append()、extend()、del 等动态增加或删除元素，因此长度不是固定的，C 错误。",
          },
          {
            q: "在 Python 文件操作中，哪种打开模式可以同时进行读取和写入操作？",
            options: ["r", "w", "a", "r+"],
            answer: 3,
            explain: "r 只读；w 只写并覆盖；a 追加写入；r+ 以读写模式打开文件，可同时读取和写入。",
          },
          {
            q: "以下关于 Python 函数的描述中，错误的是：",
            options: [
              "函数可以返回多个值，调用者可以用一个变量接收这个元组",
              "函数名可以包含字母、数字和下划线",
              "函数可以没有参数，也可以有多个参数",
              "函数必须有 return 语句并返回一个值",
            ],
            answer: 3,
            explain: "函数可以没有 return 语句，此时默认返回 None，因此“必须有 return 语句”错误；其他选项描述正确。",
          },
          {
            q: "以下哪个 Python 库常用于数据可视化？",
            options: ["Pandas", "Matplotlib", "TensorFlow", "PyTorch"],
            answer: 1,
            explain: "Matplotlib 是常用的绘图和可视化库；Pandas 主要用于表格数据处理，TensorFlow 和 PyTorch 主要用于深度学习。",
          },
          {
            q: "在 Python 中处理字符串时，哪个方法可以查找子串第一次出现的位置？",
            options: ["find()", "replace()", "split()", "join()"],
            answer: 0,
            explain: "find() 返回子串第一次出现的下标，找不到时返回 -1；replace() 是替换，split() 是切分，join() 是拼接。",
          },
          {
            q: "关于人工智能、机器学习和深度学习之间的关系，描述正确的是：",
            options: [
              "人工智能包含机器学习，机器学习又包含深度学习",
              "机器学习只包含深度学习，不包含其他方法",
              "深度学习与人工智能没有关系",
              "人工智能只指大语言模型",
            ],
            answer: 0,
            explain: "人工智能是较大的领域，机器学习是实现人工智能的一类方法，深度学习是机器学习中的一类方法，因此是包含关系。",
          },
          {
            q: "关于大模型原理和应用，下列说法错误的是：",
            options: [
              "提示工程通过设计合适的提示，让模型理解任务需求",
              "提示词越长越好，不需要关注内容和结构",
              "预训练是使用大量无标注数据训练语言模型的过程",
              "AIGC 是 Artificial Intelligence Generated Content 的缩写",
            ],
            answer: 1,
            explain: "提示词并非越长越好，关键是清晰、具体并符合任务需要；冗余或含糊的提示反而可能干扰模型。",
          },
        ],
      },
      {
        name: "二、程序填空",
        hint: "本大题 3 小题，每空 3 分，共 45 分。请在【1】—【15】处填入正确代码。",
        type: "fill",
        score: 3,
        items: [
          {
            q: "随机生成 8 个 [1, 50] 之间的整数存入列表，计算并输出这些数据的均值和标准差。",
            code: `【1】
import math

data = []
for i in range(8):
    【2】 (random.randint(1, 50))

avg = 【3】
var = sum((x - avg) ** 2 for x in data) / len(data)
std_dev = 【4】

print("数据列表：", data)
print("均值：", avg)
print("标准差：", 【5】)`,
            blanks: [
              { answers: ["import random"], display: "import random", hint: "导入随机模块" },
              { answers: ["data.append"], display: "data.append", hint: "向列表添加元素" },
              {
                answers: ["sum(data) / len(data)", "sum(data)/len(data)", "sum(data) / 8", "sum(data)/8"],
                display: "sum(data) / len(data)",
                hint: "总和除以个数",
              },
              { answers: ["math.sqrt(var)"], display: "math.sqrt(var)", hint: "开平方函数" },
              { answers: ["std_dev"], display: "std_dev", hint: "标准差变量" },
            ],
            full: `import random
import math

data = []
for i in range(8):
    data.append(random.randint(1, 50))

avg = sum(data) / len(data)
var = sum((x - avg) ** 2 for x in data) / len(data)
std_dev = math.sqrt(var)

print("数据列表：", data)
print("均值：", avg)
print("标准差：", std_dev)`,
            explain: "random 和 math 都需要先导入；append 把随机数加入列表；均值是总和除以个数；标准差是方差的平方根，用 math.sqrt() 计算。",
          },
          {
            q: "输入一个字符串，统计其中出现次数最多的字符及其出现次数（不统计空格）。",
            code: `text = input("请输入一个字符串：")
freq = {}

for ch in text:
    if ch != " ":
        freq[ch] = 【1】

max_ch = ""
max_count = 0
for ch, count in 【2】:
    if 【3】:
        max_ch = ch
        max_count = count

print("出现次数最多的字符：", 【4】)
print("出现次数：", 【5】)`,
            blanks: [
              {
                answers: ["freq.get(ch, 0) + 1", "freq.get(ch,0) + 1", "freq.get(ch,0)+1", "freq.get(ch, 0)+1"],
                display: "freq.get(ch, 0) + 1",
                hint: "在原次数上加 1",
              },
              { answers: ["freq.items()"], display: "freq.items()", hint: "同时取出键和值" },
              { answers: ["count > max_count"], display: "count > max_count", hint: "更新最大次数" },
              { answers: ["max_ch"], display: "max_ch", hint: "出现最多的字符" },
              { answers: ["max_count"], display: "max_count", hint: "最大次数变量" },
            ],
            full: `text = input("请输入一个字符串：")
freq = {}

for ch in text:
    if ch != " ":
        freq[ch] = freq.get(ch, 0) + 1

max_ch = ""
max_count = 0
for ch, count in freq.items():
    if count > max_count:
        max_ch = ch
        max_count = count

print("出现次数最多的字符：", max_ch)
print("出现次数：", max_count)`,
            explain: "freq.get(ch, 0) 在字符第一次出现时返回默认值 0，再加 1 后存入字典；items() 返回键值对，可以同时用两个变量接收；遍历过程中记录出现次数最多的字符和次数。",
          },
          {
            q: "使用函数统计一个整数列表中偶数的个数。",
            code: `def count_even(【1】):
    count = 0
    for x in numbers:
        if 【2】:
            count += 1
    return 【3】

user_input = input("请输入一组整数（用空格分隔）：")
number_list = [【4】 for num in user_input.split()]
result = 【5】
print("偶数个数:", result)`,
            blanks: [
              { answers: ["numbers"], display: "numbers", hint: "函数形参名" },
              { answers: ["x % 2 == 0", "x%2==0"], display: "x % 2 == 0", hint: "偶数判断" },
              { answers: ["count"], display: "count", hint: "返回统计结果" },
              { answers: ["int(num)"], display: "int(num)", hint: "把单个字符串转成整数" },
              { answers: ["count_even(number_list)"], display: "count_even(number_list)", hint: "调用函数" },
            ],
            full: `def count_even(numbers):
    count = 0
    for x in numbers:
        if x % 2 == 0:
            count += 1
    return count

user_input = input("请输入一组整数（用空格分隔）：")
number_list = [int(num) for num in user_input.split()]
result = count_even(number_list)
print("偶数个数:", result)`,
            explain: "函数形参列表要与函数体中的变量名一致；x % 2 == 0 判断偶数；函数用 return 返回 count；列表推导式中把每个字符串元素用 int() 转换。",
          },
        ],
      },
      {
        name: "三、编程题",
        hint: "本大题 2 小题，共 35 分。编程题按功能点给分，请先把骨架写全。",
        type: "coding",
        items: [
          {
            q: "用 tkinter 编写一个打印店装订计费系统（20 分）。",
            req: [
              "装订类型（单选）：胶装 12 元/本；圈装 8 元/本；精装 25 元/本。",
              "附加服务（多选）：封面覆膜每本加收 3 元；加急制作每本加收 5 元。",
              "输入框输入本数，点击“计算”按钮后，在标签中显示装订类型、本数和总费用。",
              "计算公式：总费用 =（装订单价 + 选中的附加服务费）× 本数。",
            ],
            score: 20,
            hint: "使用 from tkinter import *，用 IntVar 绑定单选/复选按钮；回调函数中用 get() 取值，计算结果后用 configure 更新标签。",
            reference: `from tkinter import *

def calculate():
    bind_type = v.get()
    if bind_type == 1:
        price = 12
        name = "胶装"
    elif bind_type == 2:
        price = 8
        name = "圈装"
    else:
        price = 25
        name = "精装"

    extra = 0
    if film.get() == 1:
        extra += 3
    if urgent.get() == 1:
        extra += 5

    num = int(en.get())
    total = (price + extra) * num
    result = "装订类型: {}\\n本数: {}本\\n总费用: {}元".format(name, num, total)
    lb2.configure(text=result)

root = Tk()
root.title("打印店装订计费系统")
root.geometry("360x430")

v = IntVar()
Radiobutton(root, text="胶装（12元/本）", variable=v, value=1).pack()
Radiobutton(root, text="圈装（8元/本）", variable=v, value=2).pack()
Radiobutton(root, text="精装（25元/本）", variable=v, value=3).pack()

film = IntVar()
urgent = IntVar()
Checkbutton(root, text="封面覆膜（+3元/本）", variable=film, onvalue=1, offvalue=0).pack()
Checkbutton(root, text="加急制作（+5元/本）", variable=urgent, onvalue=1, offvalue=0).pack()

Label(root, text="装订本数:").pack()
en = Entry(root)
en.pack()

Button(root, text="计算", command=calculate).pack(pady=8)

lb2 = Label(root, text="等待计算...")
lb2.pack()

root.mainloop()`,
            explain: "评分点：窗口骨架 5 分、单选和复选控件 6 分、数量输入与转换 3 分、费用计算 4 分、按钮绑定和标签更新 2 分。注意使用 IntVar 变量名与 get()。",
          },
          {
            q: "读取 sports.txt，每行格式为“姓名:项目1,项目2,...”，输出参加项目数超过 3 项的人物信息，并统计所有项目去重后的总数（15 分）。",
            req: [
              "sports.txt 每行格式：姓名:项目1,项目2,...，姓名与项目列表之间用英文冒号分隔，项目之间用英文逗号分隔。",
              "输出参加项目数超过 3 项的人物姓名和项目数量。",
              "统计并输出所有人参加过的不重复项目总数。",
              "处理空行并关闭文件。",
            ],
            files: {
              "sports.txt": "张三:篮球,跑步,游泳,羽毛球\n李四:篮球,乒乓球\n王五:跑步,游泳,跳绳,篮球\n",
            },
            score: 15,
            hint: "先按冒号拆出姓名和项目字符串，再按逗号拆分项目列表；用一个列表保存不重复项目，再用 len() 统计总数。",
            reference: `f = open("sports.txt", "r", encoding="utf-8")
all_events = []

for line in f:
    line = line.strip()
    if not line:
        continue
    name, events = line.split(":")
    event_list = events.split(",")
    count = len(event_list)
    for event in event_list:
        if event not in all_events:
            all_events.append(event)
    if count > 3:
        print("{}, 项目数量: {}".format(name, count))

f.close()
print("项目总数: {}".format(len(all_events)))`,
            explain: "split(\":\") 和 split(\",\") 分别拆分姓名与项目；用 not in 判断并去重；条件 count > 3 表示超过 3 项，不包含正好 3 项；最后 len() 得到不重复项目数。",
          },
        ],
      },
    ],
  },

  {
    id: "D",
    code: "D 卷",
    title: "模拟试卷 D 卷",
    minutes: 90,
    parts: [
      {
        name: "一、单选题",
        hint: "本大题 10 小题，每小题 2 分，共 20 分。从四个选项中选择一个正确答案。",
        type: "choice",
        score: 2,
        items: [
          {
            q: "计算思维的核心特征不包括以下哪一项？",
            options: ["抽象", "自动化", "分解", "制造"],
            answer: 3,
            explain: "计算思维常包括分解、抽象、模式识别、算法设计等特征；“制造”不是计算思维的核心特征。",
          },
          {
            q: "下列哪个标识符在 Python 中是合法的？",
            options: ["2024_year", "if", "My_Name", "student-id"],
            answer: 2,
            explain: "标识符不能以数字开头，不能是关键字，也不能包含减号；My_Name 由字母和下划线组成，合法。",
          },
          {
            q: "执行下面代码，输出结果是：",
            code: `print([1, 2, 3] * 3)`,
            options: [
              "[3, 6, 9]",
              "[1, 2, 3, 1, 2, 3, 1, 2, 3]",
              "[[1, 2, 3], [1, 2, 3], [1, 2, 3]]",
              "报错，列表不支持乘法",
            ],
            answer: 1,
            explain: "列表乘以整数 n 表示把列表元素重复 n 次拼接成一个新列表，因此结果是 [1, 2, 3, 1, 2, 3, 1, 2, 3]，不是每个元素乘 3。",
          },
          {
            q: "下列关于字符串方法的描述，错误的是：",
            options: [
              "strip() 用于去除字符串两端的空白字符",
              "upper() 会把字符串中的字母转成小写",
              "replace() 可以替换字符串中的指定内容",
              "字符串是不可变对象，不能直接修改其中某个下标的字符",
            ],
            answer: 1,
            explain: "upper() 把字母转成大写，lower() 才是转成小写，所以 B 错误；字符串确实不可变，strip、replace 等都返回新字符串。",
          },
          {
            q: "想要定义一个空集合，应该使用以下哪种方式？",
            options: ["s = {}", "s = []", "s = set()", "s = (,)"],
            answer: 2,
            explain: "{} 创建空字典，[] 创建空列表，set() 创建空集合；(,) 不是合法的 Python 表达式。",
          },
          {
            q: "在文件操作中，若想打开文件进行写入，且如果文件不存在则创建、存在则覆盖原内容，应使用哪个模式？",
            options: ["r", "w", "a", "x"],
            answer: 1,
            explain: "w 模式用于写入：文件不存在会创建，文件存在会清空原内容再写入；a 是在末尾追加，不会覆盖原内容。",
          },
          {
            q: "执行下面代码，输出结果是：",
            code: `def func(a, b=10):
    return a + b

print(func(5))`,
            options: ["5", "10", "15", "报错"],
            answer: 2,
            explain: "调用 func(5) 时只给 a 传了 5，b 使用默认值 10，因此返回 5 + 10 = 15。",
          },
          {
            q: "在 Python 数据分析中，常用于生成词云图的库是：",
            options: ["pandas", "jieba", "wordcloud", "requests"],
            answer: 2,
            explain: "wordcloud 用于生成词云图；jieba 常用于中文分词，pandas 用于表格数据处理，requests 用于网络请求。",
          },
          {
            q: "关于“过拟合”（Overfitting）现象，以下描述正确的是：",
            options: [
              "模型在训练集上表现很差，测试集上也很差",
              "模型在训练集上表现很好，但在测试集或新数据上表现很差",
              "模型能很好地泛化到未知数据",
              "通常是因为训练数据太少或模型太简单导致的",
            ],
            answer: 1,
            explain: "过拟合是模型过度记住训练数据的细节和噪声，导致训练集表现很好但泛化能力差；通常与模型过于复杂或训练数据不足、缺乏多样性有关。",
          },
          {
            q: "大型语言模型中，“Token”指的是：",
            options: [
              "模型的 API 密钥",
              "文本处理的基本单位，可以是字、词或子词",
              "模型的训练时间单位",
              "神经网络的层数",
            ],
            answer: 1,
            explain: "Token 是模型处理文本时的基本单位，不完全等同于“单词”，可以对应字、词、词根或标点等。",
          },
        ],
      },
      {
        name: "二、程序填空",
        hint: "本大题 3 小题，每空 3 分，共 45 分。请在【1】—【15】处填入正确代码。",
        type: "fill",
        score: 3,
        items: [
          {
            q: "随机生成 10 个 [1, 20] 之间的整数存入列表，输出列表、其中所有偶数之和以及整个列表的平均值（保留两位小数）。",
            code: `import random

nums = []
for i in range(10):
    【1】(random.randint(1, 20))

even_sum = 【2】
for n in nums:
    if 【3】:
        even_sum += n

avg = 【4】
print("列表:", nums)
print("偶数之和: {}, 平均值: {:.2f}".format(even_sum, 【5】))`,
            blanks: [
              { answers: ["nums.append"], display: "nums.append", hint: "向列表添加随机数" },
              { answers: ["0"], display: "0", hint: "累加初值" },
              { answers: ["n % 2 == 0", "n%2==0"], display: "n % 2 == 0", hint: "偶数判断" },
              {
                answers: ["sum(nums) / len(nums)", "sum(nums)/len(nums)", "sum(nums) / 10", "sum(nums)/10"],
                display: "sum(nums) / len(nums)",
                hint: "总和除以个数",
              },
              { answers: ["avg"], display: "avg", hint: "平均值变量" },
            ],
            full: `import random

nums = []
for i in range(10):
    nums.append(random.randint(1, 20))

even_sum = 0
for n in nums:
    if n % 2 == 0:
        even_sum += n

avg = sum(nums) / len(nums)
print("列表:", nums)
print("偶数之和: {}, 平均值: {:.2f}".format(even_sum, avg))`,
            explain: "append() 向列表末尾添加元素；偶数条件为 n % 2 == 0；avg 计算整个列表的平均值，用 sum(nums) / len(nums) 最稳妥，不必把 10 写死。",
          },
          {
            q: "从键盘输入一个字符串，统计其中数字字符和大写字母的个数。",
            code: `text = 【1】("请输入一句内容：")
digit_count = 0
upper_count = 0

for char in 【2】:
    if char.isdigit():
        digit_count += 1
    【3】 char >= "A" 【4】 char <= "Z":
        upper_count += 1

print("数字个数:", 【5】)
print("大写字母个数:", upper_count)`,
            blanks: [
              { answers: ["input"], display: "input", hint: "键盘输入" },
              { answers: ["text"], display: "text", hint: "遍历字符串" },
              { answers: ["elif"], display: "elif", hint: "多分支判断" },
              { answers: ["and"], display: "and", hint: "同时满足两个条件" },
              { answers: ["digit_count"], display: "digit_count", hint: "数字字符计数变量" },
            ],
            full: `text = input("请输入一句内容：")
digit_count = 0
upper_count = 0

for char in text:
    if char.isdigit():
        digit_count += 1
    elif char >= "A" and char <= "Z":
        upper_count += 1

print("数字个数:", digit_count)
print("大写字母个数:", upper_count)`,
            explain: "isdigit() 判断数字字符；大写字母判断要同时满足大于等于 A 和小于等于 Z，用 and 连接；前面的 if 已处理数字，所以这里用 elif 连接即可。",
          },
          {
            q: "使用函数计算斐波那契数列的第 n 项。规则：F(1)=1，F(2)=1，F(n)=F(n-1)+F(n-2)。",
            code: `def fib(n):
    if n == 1 or n == 2:
        【1】
    a, b = 1, 1
    for i in range(3, n + 1):
        a, b = 【2】
    return b

def main():
    num = 【3】(input("请输入项数 n: "))
    if num <= 0:
        print("请输入正整数")
    else:
        result = 【4】
        print("第 {} 项斐波那契数是: {}".format(num, result))

if __name__ == "__main__":
    【5】`,
            blanks: [
              { answers: ["return 1"], display: "return 1", hint: "前两项返回 1" },
              { answers: ["b, a + b", "b,a+b"], display: "b, a + b", hint: "同时更新两个变量" },
              { answers: ["int", "eval"], display: "int", hint: "把输入转换为整数" },
              { answers: ["fib(num)"], display: "fib(num)", hint: "调用斐波那契函数" },
              { answers: ["main()"], display: "main()", hint: "调用主函数" },
            ],
            full: `def fib(n):
    if n == 1 or n == 2:
        return 1
    a, b = 1, 1
    for i in range(3, n + 1):
        a, b = b, a + b
    return b

def main():
    num = int(input("请输入项数 n: "))
    if num <= 0:
        print("请输入正整数")
    else:
        result = fib(num)
        print("第 {} 项斐波那契数是: {}".format(num, result))

if __name__ == "__main__":
    main()`,
            explain: "a, b = b, a + b 会先计算右边的值再同时赋值，这是斐波那契迭代的常见写法；int() 把输入字符串转为整数；if __name__ == \"__main__\" 表示程序作为主程序运行时执行 main()。",
          },
        ],
      },
      {
        name: "三、编程题",
        hint: "本大题 2 小题，共 35 分。编程题按功能点给分，请先把骨架写全。",
        type: "coding",
        items: [
          {
            q: "用 tkinter 编写一个快递寄件计费系统（20 分）。",
            req: [
              "快递类型（单选）：普通件 8 元/件；加急件 15 元/件；冷链件 25 元/件。",
              "附加服务（多选）：保价服务每件加收 5 元；送货上门每件加收 3 元。",
              "输入框输入寄件数量，点击“计算”按钮后，在标签中显示快递类型、数量和总费用。",
              "计算公式：总费用 =（快递单价 + 选中的附加服务费）× 数量。",
            ],
            score: 20,
            hint: "步骤：建窗口 → 创建 IntVar 绑定单选/复选按钮 → Entry 输入数量 → 回调函数计算并 configure 更新结果标签 → Button 绑定 command → mainloop。",
            reference: `from tkinter import *

def calculate():
    express_type = v.get()
    if express_type == 1:
        price = 8
        name = "普通件"
    elif express_type == 2:
        price = 15
        name = "加急件"
    else:
        price = 25
        name = "冷链件"

    extra = 0
    if insurance.get() == 1:
        extra += 5
    if home.get() == 1:
        extra += 3

    num = int(en.get())
    total = (price + extra) * num
    result = "快递类型: {}\\n数量: {}件\\n总费用: {}元".format(name, num, total)
    lb2.configure(text=result)

root = Tk()
root.title("快递寄件计费系统")
root.geometry("350x430")

v = IntVar()
Radiobutton(root, text="普通件（8元/件）", variable=v, value=1).pack()
Radiobutton(root, text="加急件（15元/件）", variable=v, value=2).pack()
Radiobutton(root, text="冷链件（25元/件）", variable=v, value=3).pack()

insurance = IntVar()
home = IntVar()
Checkbutton(root, text="保价服务（+5元/件）", variable=insurance, onvalue=1, offvalue=0).pack()
Checkbutton(root, text="送货上门（+3元/件）", variable=home, onvalue=1, offvalue=0).pack()

Label(root, text="寄件数量:").pack()
en = Entry(root)
en.pack()

Button(root, text="计算", command=calculate).pack(pady=8)

lb2 = Label(root, text="等待计算...")
lb2.pack()

root.mainloop()`,
            explain: "评分点：窗口与控件布局 5 分、单选和复选控件 6 分、输入与类型转换 3 分、计价计算 4 分、结果显示与主循环 2 分。",
          },
          {
            q: "读取 scores_raw.txt，计算每位学生的总评成绩，并把结果写入 final_report.txt，同时输出处理人数（15 分）。",
            req: [
              "scores_raw.txt 每行格式：姓名,平时成绩,期末成绩，例如“张三,80,90”。",
              "总评成绩 = 平时成绩 × 0.4 + 期末成绩 × 0.6。",
              "将“姓名:总评”逐行写入 final_report.txt，总评保留一位小数。",
              "在屏幕输出“处理完成，共处理了 X 名学生数据”，并关闭文件。",
            ],
            files: {
              "scores_raw.txt": "张三,80,90\n李四,70,65\n王五,92,88\n",
            },
            score: 15,
            hint: "读文件用 encoding=\"utf-8\"；写文件用 \"w\"；split(\",\") 后把成绩转 int 或 float；write 中要自己加换行符。",
            reference: `fin = open("scores_raw.txt", "r", encoding="utf-8")
fout = open("final_report.txt", "w", encoding="utf-8")
count = 0

for line in fin:
    line = line.strip()
    if not line:
        continue
    name, usual, final = line.split(",")
    total = int(usual) * 0.4 + int(final) * 0.6
    fout.write("{}:{:.1f}\\n".format(name, total))
    count += 1

fin.close()
fout.close()
print("处理完成，共处理了 {} 名学生数据".format(count))`,
            explain: "文件读出的内容都是字符串，计算前要转换类型；{:.1f} 保留一位小数；写文件时用 \\n 换行；处理完要关闭两个文件对象。",
          },
        ],
      },
    ],
  },
];