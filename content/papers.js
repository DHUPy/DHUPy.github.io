/* 模拟练习：4 套整卷，按期末考试题型与风格原创编写（选择 20 分 / 填空 45 分 / 编程 35 分）。 */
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
            q: "下列关于计算思维的说法，正确的是：",
            options: [
              "计算思维只适用于编写程序，与日常生活无关",
              "计算思维的核心包括分解、抽象、模式识别和算法设计",
              "使用计算思维解决问题时不需要验证结果",
              "计算思维就是用计算机替代人的全部思考",
            ],
            answer: 1,
            explain: "计算思维是一类解决问题的方法，核心包括分解、抽象、模式识别和算法设计等；它不局限于编程，也不能替代人的思考，方案还需要验证。",
          },
          {
            q: "执行下面代码，输出结果是：",
            code: `print("东华"[1])`,
            options: ["东", "华", "东华", "报错"],
            answer: 1,
            explain: "字符串索引从 0 开始，[0] 是“东”，[1] 是“华”。print 输出内容本身，不会带引号。",
          },
          {
            q: "执行下面代码，输出结果是：",
            code: `x = 7
y = 2
print(x // y, x % y)`,
            options: ["3.5 1", "3 1", "3 0", "4 1"],
            answer: 1,
            explain: "// 是整除，7 // 2 取商的整数部分得到 3；% 是取余，7 % 2 得到 1。",
          },
          {
            q: "执行下面代码，输出结果是：",
            code: `nums = [12, 24, 36]
nums.insert(1, 18)
print(nums)`,
            options: [
              "[18, 12, 24, 36]",
              "[12, 18, 24, 36]",
              "[12, 24, 18, 36]",
              "[12, 24, 36, 18]",
            ],
            answer: 1,
            explain: "insert(1, 18) 表示在下标 1 的位置插入 18，原来下标 1 及后面的元素依次后移，因此结果是 [12, 18, 24, 36]。",
          },
          {
            q: "执行下面代码，输出结果是：",
            code: `total = 0
for i in range(1, 6, 2):
    total += i
print(total)`,
            options: ["6", "9", "15", "1 3 5"],
            answer: 1,
            explain: "range(1, 6, 2) 生成 1、3、5，循环把它们累加，total = 1 + 3 + 5 = 9。",
          },
          {
            q: "执行下面代码，输出结果是：",
            code: `def calc(x):
    x = x + 2
    return x * 3

n = 4
print(calc(n), n)`,
            options: ["18 4", "18 6", "12 4", "14 4"],
            answer: 0,
            explain: "调用 calc(n) 时把 4 传给形参 x，函数内算出 (4 + 2) × 3 = 18；函数内修改形参不会改变外面的变量 n，所以第二项仍是 4。",
          },
          {
            q: "要打开一个已有的文本文件，并在原内容末尾继续添加新内容，应使用的模式是：",
            options: ["r", "w", "a", "x"],
            answer: 2,
            explain: "r 只读；w 写入并清空原内容；a 是追加模式，保留原内容并在末尾继续写；x 用于新建文件，文件已存在会报错。",
          },
          {
            q: "用带“垃圾邮件 / 正常邮件”标记的历史邮件训练模型，再让它判断新邮件类别。这种学习方式属于：",
            options: [
              "无监督学习中的聚类",
              "监督学习中的分类",
              "监督学习中的回归",
              "强化学习中的自动决策",
            ],
            answer: 1,
            explain: "历史数据有明确标签，目标是判断新样本属于哪个类别，因此是监督学习中的分类任务。",
          },
          {
            q: "关于使用大语言模型时的提示词，下列说法正确的是：",
            options: [
              "提示词越短越好，不需要说明任务",
              "清晰说明任务、背景和输出约束，通常更有助于得到合适的回答",
              "大模型生成的内容一定真实准确，可以直接使用",
              "大模型只能回答简单问题，不能生成完整文本",
            ],
            answer: 1,
            explain: "提示词应清晰、具体地表达任务与输出约束；大模型可能产生不准确内容，需要核验；它也可以生成完整文本。",
          },
          {
            q: "下列 Python 库中，常用于中文分词的是：",
            options: ["jieba", "math", "turtle", "random"],
            answer: 0,
            explain: "jieba 是常用的中文分词库；math 用于数学计算，turtle 用于绘图，random 用于生成随机数。",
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
            q: "随机生成 10 个 [5, 50] 之间的整数存入列表，求其中 3 的倍数之和、平均值，并输出列表的最大值和最小值。",
            code: `import random

nums = []
for i in range(10):
    nums.append(random.randint(5, 50))

total = 【1】
count = 0
for n in nums:
    if 【2】:
        total += n
        count += 1

print("列表:", nums)
print("3的倍数之和:", total)
if count > 0:
    print("3的倍数平均值:", round(【3】, 2))
else:
    print("没有3的倍数")
print("最大值:", 【4】)
print("最小值:", 【5】)`,
            blanks: [
              { answers: ["0"], display: "0", hint: "累加器初值" },
              { answers: ["n % 3 == 0", "n%3==0"], display: "n % 3 == 0", hint: "3 的倍数判断" },
              { answers: ["total / count", "total/count"], display: "total / count", hint: "总和除以个数" },
              { answers: ["max(nums)"], display: "max(nums)", hint: "列表最大值" },
              { answers: ["min(nums)"], display: "min(nums)", hint: "列表最小值" },
            ],
            full: `import random

nums = []
for i in range(10):
    nums.append(random.randint(5, 50))

total = 0
count = 0
for n in nums:
    if n % 3 == 0:
        total += n
        count += 1

print("列表:", nums)
print("3的倍数之和:", total)
if count > 0:
    print("3的倍数平均值:", round(total / count, 2))
else:
    print("没有3的倍数")
print("最大值:", max(nums))
print("最小值:", min(nums))`,
            explain: "累加器 total 初值写 0；n % 3 == 0 判断 3 的倍数；平均值等于总和除以个数；max() 和 min() 可直接求列表最值。",
          },
          {
            q: "输入一句英文，把每个单词全部转为大写后用空格拼接，同时找出最长的单词。",
            code: `sentence = input("请输入一句英文：")
words = sentence.【1】()

result = ""
longest = words[0]
for w in words:
    result += 【2】(w) + " "
    if 【3】:
        longest = w

print("处理后句子:", 【4】)
print("单词数:", len(words))
print("最长单词:", 【5】)`,
            blanks: [
              { answers: ["split"], display: "split", hint: "按空格切分" },
              { answers: ["upper"], display: "upper", hint: "转为大写" },
              { answers: ["len(w) > len(longest)", "len(w)>len(longest)"], display: "len(w) > len(longest)", hint: "比较单词长度" },
              { answers: ["result.strip()"], display: "result.strip()", hint: "去掉末尾多余空格" },
              { answers: ["longest"], display: "longest", hint: "最长单词变量" },
            ],
            full: `sentence = input("请输入一句英文：")
words = sentence.split()

result = ""
longest = words[0]
for w in words:
    result += w.upper() + " "
    if len(w) > len(longest):
        longest = w

print("处理后句子:", result.strip())
print("单词数:", len(words))
print("最长单词:", longest)`,
            explain: "split() 按空白把句子切成单词列表；upper() 把单词全部转为大写；用 len(w) > len(longest) 更新最长单词；拼接后可能多一个空格，用 strip() 去掉。",
          },
          {
            q: "定义函数计算梯形面积，在主程序中输入上底、下底和高，调用函数并输出结果。",
            code: `def trapezoid_area(a, b, h):
    area = 【1】
    return area

x = float(input("请输入上底："))
y = float(input("请输入下底："))
h = float(input("请输入高："))
result = 【2】
print("梯形面积：{:.2f}".format(【3】))
print("结果类型：", type(【4】))
if result > 100:
    print("大梯形")
else:
    print(【5】)`,
            blanks: [
              {
                answers: ["(a + b) * h / 2", "(a+b)*h/2", "h * (a + b) / 2", "h*(a+b)/2"],
                display: "(a + b) * h / 2",
                hint: "梯形面积公式",
              },
              { answers: ["trapezoid_area(x, y, h)", "trapezoid_area(x,y,h)"], display: "trapezoid_area(x, y, h)", hint: "调用函数" },
              { answers: ["result"], display: "result", hint: "保存结果的变量" },
              { answers: ["result"], display: "result", hint: "查看结果类型" },
              { answers: ["\"小梯形\"", "'小梯形'"], display: "\"小梯形\"", hint: "输出文字" },
            ],
            full: `def trapezoid_area(a, b, h):
    area = (a + b) * h / 2
    return area

x = float(input("请输入上底："))
y = float(input("请输入下底："))
h = float(input("请输入高："))
result = trapezoid_area(x, y, h)
print("梯形面积：{:.2f}".format(result))
print("结果类型：", type(result))
if result > 100:
    print("大梯形")
else:
    print("小梯形")`,
            explain: "梯形面积 =（上底 + 下底）× 高 ÷ 2；函数返回 area，主程序把返回值保存到 result；type(result) 可以查看结果类型；{:.2f} 控制保留两位小数。",
          },
        ],
      },
      {
        name: "三、编程题",
        hint: "本大题 2 小题，共 35 分。编程题按功能点给分，请先把骨架写全。",
        type: "coding",
        items: [
          {
            q: "用 tkinter 编写一个校园咖啡店点单计费系统（20 分）。",
            req: [
              "咖啡类型（单选）：美式 12 元/杯；拿铁 18 元/杯；摩卡 22 元/杯。",
              "加料（多选）：加浓咖啡每杯加收 3 元；燕麦奶每杯加收 4 元。",
              "输入框输入杯数，点击“计算”按钮后，在标签中显示咖啡名称、杯数和总费用。",
              "计算公式：总费用 =（咖啡单价 + 选中的加料费）× 杯数。",
            ],
            score: 20,
            hint: "步骤：建窗口 → 用 IntVar 绑定单选按钮和复选按钮 → Entry 输入杯数 → 写回调函数读取变量并计算 → configure 更新结果标签 → Button 绑定 command → mainloop。",
            reference: `from tkinter import *

def calculate():
    coffee_type = v.get()
    if coffee_type == 1:
        price = 12
        name = "美式"
    elif coffee_type == 2:
        price = 18
        name = "拿铁"
    else:
        price = 22
        name = "摩卡"

    extra = 0
    if strong.get() == 1:
        extra += 3
    if oat.get() == 1:
        extra += 4

    num = int(en.get())
    total = (price + extra) * num
    result = "咖啡: {}\\n杯数: {}杯\\n总费用: {}元".format(name, num, total)
    lb2.configure(text=result)

root = Tk()
root.title("咖啡店点单计费系统")
root.geometry("350x430")

v = IntVar()
Radiobutton(root, text="美式（12元/杯）", variable=v, value=1).pack()
Radiobutton(root, text="拿铁（18元/杯）", variable=v, value=2).pack()
Radiobutton(root, text="摩卡（22元/杯）", variable=v, value=3).pack()

strong = IntVar()
oat = IntVar()
Checkbutton(root, text="加浓咖啡（+3元/杯）", variable=strong, onvalue=1, offvalue=0).pack()
Checkbutton(root, text="燕麦奶（+4元/杯）", variable=oat, onvalue=1, offvalue=0).pack()

Label(root, text="购买杯数:").pack()
en = Entry(root)
en.pack()

Button(root, text="计算", command=calculate).pack(pady=8)

lb2 = Label(root, text="等待计算...")
lb2.pack()

root.mainloop()`,
            explain: "评分点：窗口与布局 5 分、单选和复选控件 6 分、输入与取值 3 分、计价与结果更新 4 分、按钮绑定与 mainloop 2 分。command=calculate 不加括号。",
          },
          {
            q: "读取 inventory.txt，计算每本书的库存金额，打印库存金额达到 600 元的图书，并输出库存总金额（15 分）。",
            req: [
              "inventory.txt 每行格式：书名,库存数量,单价，例如“Python编程,40,59”。",
              "计算每本书的库存金额（库存数量 × 单价）。",
              "打印库存金额达到 600 元的书名和金额（金额保留两位小数）。",
              "打印全部图书的库存总金额，处理空行并关闭文件。",
            ],
            files: {
              "inventory.txt": "Python编程,40,59\n算法导论,12,88\n人工智能导论,25,45\n数据结构,8,36\n",
            },
            score: 15,
            hint: "按行读取后用 strip() 去空白、split(\",\") 拆分字段；数量用 int()、单价用 float() 转换，再计算并累加。",
            reference: `f = open("inventory.txt", "r", encoding="utf-8")
total_value = 0

for line in f:
    line = line.strip()
    if not line:
        continue
    name, qty, price = line.split(",")
    amount = int(qty) * float(price)
    total_value += amount
    if amount >= 600:
        print("{}: {:.2f}元".format(name, amount))

f.close()
print("库存总金额: {:.2f}元".format(total_value))`,
            explain: "split 得到的都是字符串，需要转换成 int 或 float 才能相乘；累计前先算单本书金额；最后关闭文件并保留两位小数输出。",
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
            q: "在计算思维中，发现两个不同问题具有相似的解决规律并借用已有方法，主要体现了：",
            options: ["分解", "抽象", "模式识别", "自动化"],
            answer: 2,
            explain: "模式识别强调在问题中寻找相似性、规律或模式，从而借助已知方法解决新问题；分解是拆小问题，抽象是提取关键特征。",
          },
          {
            q: "下列变量名中，合法的是：",
            options: ["for", "2nd_score", "total_1", "user-name"],
            answer: 2,
            explain: "变量名不能是关键字，不能以数字开头，也不能包含减号；total_1 由字母、数字和下划线组成且不以数字开头，合法。",
          },
          {
            q: "执行下面代码，输出结果是：",
            code: `name = "Python"
version = 3
print("{} {}".format(name, version))`,
            options: ["Python3", "Python 3", "{name} 3", "报错"],
            answer: 1,
            explain: "format 会按顺序把 name 和 version 填入两个花括号，中间的空格会原样输出，因此结果是 Python 3。",
          },
          {
            q: "执行下面代码，输出结果是：",
            code: `t = (1, 2, 3)
print(t[1], t[-1])`,
            options: ["1 3", "2 3", "2 2", "报错"],
            answer: 1,
            explain: "元组也支持下标索引，t[1] 是第二个元素 2，t[-1] 是最后一个元素 3。",
          },
          {
            q: "执行下面代码，输出结果是：",
            code: `d = {"x": 10, "y": 20}
d["z"] = d.get("x", 0) + 5
print(d["z"])`,
            options: ["5", "10", "15", "20"],
            answer: 2,
            explain: "d.get(\"x\", 0) 取出键 x 的值 10，再加 5 得 15，并把它作为键 z 的值存入字典。",
          },
          {
            q: "执行下面代码，输出结果是：",
            code: `n = 10
while n > 0:
    n -= 3
print(n)`,
            options: ["1", "0", "-2", "-3"],
            answer: 2,
            explain: "n 依次变为 7、4、1、-2；当 n 为 -2 时条件 n > 0 不成立，循环结束并输出 -2。",
          },
          {
            q: "执行下面代码，输出结果是：",
            code: `def add_item(lst, x):
    lst.append(x)
    return len(lst)

items = [1, 2]
print(add_item(items, 3), items)`,
            options: ["3 [1, 2, 3]", "3 [1, 2]", "2 [1, 2, 3]", "报错"],
            answer: 0,
            explain: "列表是可变对象，传入函数后在末尾添加了 3，items 变为 [1, 2, 3]；len(lst) 返回 3。",
          },
          {
            q: "要在命令行安装第三方库 jieba，正确的命令是：",
            options: ["import jieba", "pip install jieba", "python install jieba", "jieba install"],
            answer: 1,
            explain: "pip 是 Python 包管理工具，安装第三方库常用 pip install 库名；import 用于在代码中导入已经安装的库。",
          },
          {
            q: "把没有主题标签的新闻，按照内容相似性自动归成若干类，这种任务属于：",
            options: [
              "监督学习的分类",
              "无监督学习的聚类",
              "监督学习的回归",
              "强化学习的决策",
            ],
            answer: 1,
            explain: "数据没有标签，目标是根据相似性自动分组，属于无监督学习中的聚类。",
          },
          {
            q: "关于大语言模型中的 Token 和提示词，下列说法正确的是：",
            options: [
              "一个 Token 一定等于一个英文单词",
              "Token 是模型处理文本的基本单位，提示词质量会影响输出",
              "提示词越短，模型就越无法理解",
              "大语言模型不需要上下文信息",
            ],
            answer: 1,
            explain: "Token 是模型处理文本的基本单位，可能对应字、词、词根或标点等；提示词的组织方式会影响输出；模型需要利用上下文。",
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
            q: "随机生成 12 个 [20, 80] 之间的整数存入列表，筛选出其中能被 5 整除的数，并输出这些数的个数与最大值。",
            code: `import random

nums = []
for i in range(12):
    nums.append(【1】)

selected = 【2】
for n in nums:
    if 【3】:
        selected.append(n)

print("原列表:", nums)
print("能被5整除的数:", selected)
print("个数:", 【4】)
print("最大值:", 【5】)`,
            blanks: [
              { answers: ["random.randint(20, 80)", "random.randint(20,80)"], display: "random.randint(20, 80)", hint: "生成指定范围整数" },
              { answers: ["[]"], display: "[]", hint: "创建空列表" },
              { answers: ["n % 5 == 0", "n%5==0"], display: "n % 5 == 0", hint: "能被 5 整除" },
              { answers: ["len(selected)"], display: "len(selected)", hint: "列表元素个数" },
              { answers: ["max(selected)"], display: "max(selected)", hint: "列表元素最大值" },
            ],
            full: `import random

nums = []
for i in range(12):
    nums.append(random.randint(20, 80))

selected = []
for n in nums:
    if n % 5 == 0:
        selected.append(n)

print("原列表:", nums)
print("能被5整除的数:", selected)
print("个数:", len(selected))
print("最大值:", max(selected))`,
            explain: "randint(20, 80) 两端都包含；空列表用 []；n % 5 == 0 判断能否被 5 整除；len() 统计个数，max() 求最大值。",
          },
          {
            q: "输入一句英文，把每个单词及其长度存入字典，并输出长度大于 4 的单词。",
            code: `sentence = input("请输入一句英文：")
words = sentence.lower().split()
length_map = {}

for w in words:
    length_map[w] = 【1】

print("单词长度字典：", length_map)
for w, length in length_map.【2】():
    if 【3】:
        print(w, length)

print("不同单词数:", 【4】)
print("总单词数:", 【5】)`,
            blanks: [
              { answers: ["len(w)"], display: "len(w)", hint: "单词长度" },
              { answers: ["items"], display: "items", hint: "遍历键值对" },
              { answers: ["length > 4"], display: "length > 4", hint: "长度大于 4" },
              { answers: ["len(length_map)"], display: "len(length_map)", hint: "字典键值对个数" },
              { answers: ["len(words)"], display: "len(words)", hint: "单词列表长度" },
            ],
            full: `sentence = input("请输入一句英文：")
words = sentence.lower().split()
length_map = {}

for w in words:
    length_map[w] = len(w)

print("单词长度字典：", length_map)
for w, length in length_map.items():
    if length > 4:
        print(w, length)

print("不同单词数:", len(length_map))
print("总单词数:", len(words))`,
            explain: "len(w) 得到单词长度并存入字典；items() 可同时遍历键和值；length > 4 筛选长单词；len(dict) 是不同单词数，len(words) 是总单词数。",
          },
          {
            q: "定义函数统计列表中达到分数线的人数比例，并在主程序中调用输出百分比。",
            code: `def pass_rate(scores, line):
    count = 0
    for s in scores:
        if 【1】:
            count += 1
    rate = count / 【2】
    return 【3】

scores = [58, 72, 85, 91, 64, 47]
line = 60
result = 【4】
print("达标率：{:.2%}".format(【5】))`,
            blanks: [
              { answers: ["s >= line", "s>=line"], display: "s >= line", hint: "达到分数线" },
              { answers: ["len(scores)"], display: "len(scores)", hint: "总人数" },
              { answers: ["rate"], display: "rate", hint: "返回比例" },
              { answers: ["pass_rate(scores, line)", "pass_rate(scores,line)"], display: "pass_rate(scores, line)", hint: "调用函数" },
              { answers: ["result"], display: "result", hint: "函数返回值" },
            ],
            full: `def pass_rate(scores, line):
    count = 0
    for s in scores:
        if s >= line:
            count += 1
    rate = count / len(scores)
    return rate

scores = [58, 72, 85, 91, 64, 47]
line = 60
result = pass_rate(scores, line)
print("达标率：{:.2%}".format(result))`,
            explain: "函数先统计达线人数，再除以列表长度得到比例并返回；调用时把成绩列表和分数线传进去；{:.2%} 会按百分数形式显示。",
          },
        ],
      },
      {
        name: "三、编程题",
        hint: "本大题 2 小题，共 35 分。编程题按功能点给分，请先把骨架写全。",
        type: "coding",
        items: [
          {
            q: "用 tkinter 编写一个共享自习室座位计费系统（20 分）。",
            req: [
              "座位类型（单选）：普通座 6 元/小时；靠窗座 8 元/小时；独立卡座 12 元/小时。",
              "增值服务（多选）：台灯每小时加收 2 元；茶水套餐每小时加收 4 元。",
              "输入框输入使用小时数，点击“计算”按钮后，在标签中显示座位类型、小时数和总费用。",
              "计算公式：总费用 =（座位单价 + 选中的服务费）× 小时数。",
            ],
            score: 20,
            hint: "先创建窗口和变量，再放置单选、复选、输入框、按钮和结果标签；回调中读取选项与小时数，计算后更新标签。",
            reference: `from tkinter import *

def calculate():
    seat_type = v.get()
    if seat_type == 1:
        price = 6
        name = "普通座"
    elif seat_type == 2:
        price = 8
        name = "靠窗座"
    else:
        price = 12
        name = "独立卡座"

    extra = 0
    if lamp.get() == 1:
        extra += 2
    if tea.get() == 1:
        extra += 4

    hours = int(en.get())
    total = (price + extra) * hours
    result = "座位类型: {}\\n使用时长: {}小时\\n总费用: {}元".format(name, hours, total)
    lb2.configure(text=result)

root = Tk()
root.title("自习室座位计费系统")
root.geometry("350x430")

v = IntVar()
Radiobutton(root, text="普通座（6元/小时）", variable=v, value=1).pack()
Radiobutton(root, text="靠窗座（8元/小时）", variable=v, value=2).pack()
Radiobutton(root, text="独立卡座（12元/小时）", variable=v, value=3).pack()

lamp = IntVar()
tea = IntVar()
Checkbutton(root, text="台灯（+2元/小时）", variable=lamp, onvalue=1, offvalue=0).pack()
Checkbutton(root, text="茶水套餐（+4元/小时）", variable=tea, onvalue=1, offvalue=0).pack()

Label(root, text="使用小时数:").pack()
en = Entry(root)
en.pack()

Button(root, text="计算", command=calculate).pack(pady=8)

lb2 = Label(root, text="等待计算...")
lb2.pack()

root.mainloop()`,
            explain: "评分点：窗口骨架与布局 5 分、单选和复选控件 6 分、输入与类型转换 3 分、计价计算 4 分、更新标签和主循环 2 分。",
          },
          {
            q: "读取 funds.txt，计算各社团活动经费，将总费用达到 800 元的社团写入 funds_report.txt，并打印全部社团的经费总额（15 分）。",
            req: [
              "funds.txt 每行格式：社团名称,人数,人均费用，例如“摄影社,40,25”。",
              "计算各社团总费用（人数 × 人均费用）。",
              "把总费用达到 800 元的社团按“社团名称:总费用”逐行写入 funds_report.txt，费用保留两位小数。",
              "在屏幕打印全部社团的经费总额，并关闭文件。",
            ],
            files: {
              "funds.txt": "摄影社,40,25\n篮球社,30,20\n文学社,50,12\n志愿者协会,25,28\n",
            },
            score: 15,
            hint: "读文件用 encoding=\"utf-8\"；写文件用 \"w\"；write() 不会自动换行，需要在字符串末尾加 \\n。",
            reference: `fin = open("funds.txt", "r", encoding="utf-8")
fout = open("funds_report.txt", "w", encoding="utf-8")
all_total = 0

for line in fin:
    line = line.strip()
    if not line:
        continue
    name, people, fee = line.split(",")
    total = int(people) * float(fee)
    all_total += total
    if total >= 800:
        fout.write("{}:{:.2f}\\n".format(name, total))

fin.close()
fout.close()
print("全部社团经费总额: {:.2f}元".format(all_total))`,
            explain: "人数转 int、人均费用转 float；计算出的 total 既用于判断是否写入文件，也累加到总额中；write 要自己加换行符。",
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
            q: "下列关于计算思维与程序设计关系的说法，合理的是：",
            options: [
              "计算思维只能在编程时使用",
              "编程只是实现计算思维的一种手段，解决问题前还要先分析和抽象",
              "有了计算机就不需要设计算法",
              "计算思维就是记住更多 Python 语法",
            ],
            answer: 1,
            explain: "计算思维关注问题分解、抽象、算法设计等思考过程，编程是实现想法的工具；先想清楚再编程，语法只是表达手段。",
          },
          {
            q: "执行下面代码，输出结果是：",
            code: `print(10 / 4, 10 // 4)`,
            options: ["2.5 2", "2 2", "2.5 2.0", "2.5 2.5"],
            answer: 0,
            explain: "/ 是普通除法，结果是浮点数 2.5；// 是整除，取商的整数部分，结果是 2。",
          },
          {
            q: "执行下面代码，输出结果是：",
            code: `a = 5
b = 8
print(a < b and b < 10, not (a == b))`,
            options: ["True True", "True False", "False True", "False False"],
            answer: 0,
            explain: "5 < 8 为 True，8 < 10 为 True，and 连接后仍为 True；a == b 为 False，not False 得到 True。",
          },
          {
            q: "执行下面代码，输出结果是：",
            code: `nums = [10, 20, 30, 40, 50]
print(nums[1:4], nums[::-1][:2])`,
            options: [
              "[20, 30, 40] [50, 40]",
              "[10, 20, 30] [10, 20]",
              "[20, 30, 40, 50] [40, 50]",
              "[20, 30, 40] [40, 50]",
            ],
            answer: 0,
            explain: "切片 [1:4] 取下标 1、2、3 的元素；[::-1] 得到反转列表 [50, 40, 30, 20, 10]，再取前两个是 [50, 40]。",
          },
          {
            q: "执行下面代码，输出结果是：",
            code: `text = "python2026"
print(text[:6].upper())`,
            options: ["python", "PYTHON", "PYTHON2026", "2026"],
            answer: 1,
            explain: "text[:6] 取出前 6 个字符 python，upper() 把它转成大写 PYTHON。",
          },
          {
            q: "执行下面代码，输出结果是：",
            code: `score = 75
if score >= 85:
    level = "A"
elif score >= 70:
    level = "B"
else:
    level = "C"
print(level)`,
            options: ["A", "B", "C", "报错"],
            answer: 1,
            explain: "75 不满足 score >= 85，继续判断 score >= 70 成立，执行 level = \"B\"，后面的 else 不再执行。",
          },
          {
            q: "执行下面代码，输出结果是：",
            code: `def f(a, b=3, c=1):
    return a * b + c

print(f(2), f(2, 5))`,
            options: ["7 11", "6 11", "7 10", "报错"],
            answer: 0,
            explain: "f(2) 中 b 用默认值 3、c 用默认值 1，2 × 3 + 1 = 7；f(2, 5) 把 b 设为 5，c 仍是 1，2 × 5 + 1 = 11。",
          },
          {
            q: "执行下面代码时，如果 out.txt 已经存在且里面有内容，会发生什么？",
            code: `f = open("out.txt", "w", encoding="utf-8")`,
            options: [
              "打开失败并报错",
              "保留原内容并在末尾追加",
              "清空原内容，准备从头写入",
              "以只读方式打开文件",
            ],
            answer: 2,
            explain: "w 是覆盖写模式：文件存在时会清空原有内容，再从头写入；要保留原内容应使用 a 模式。",
          },
          {
            q: "在机器学习中，用来评估模型对未见过的新数据表现如何的数据集通常是：",
            options: ["训练集", "测试集", "特征表", "参数字典"],
            answer: 1,
            explain: "训练集用于训练模型，测试集不参与训练，用来评估模型在新数据上的表现。",
          },
          {
            q: "关于大语言模型生成内容的特点，下列说法正确的是：",
            options: [
              "生成结果具有一定随机性，重要事实需要人工核验",
              "只要给出提示词，输出就一定完全符合事实",
              "大语言模型只能处理英文",
              "大语言模型不会受上下文影响",
            ],
            answer: 0,
            explain: "大语言模型按概率生成内容，可能出现不准确表述，重要信息需要核验；它可以处理多种语言，也会利用上下文。",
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
            q: "随机生成 8 个 [10, 99] 之间的整数存入列表，输出升序、降序、最大值、最小值和极差。",
            code: `import random

nums = []
for i in range(8):
    nums.append(random.randint(10, 99))
print("原列表:", nums)
nums_sorted = 【1】(nums)
print("升序:", nums_sorted)
print("降序:", nums_sorted【2】)
print("最大值:", 【3】)
print("最小值:", 【4】)
print("极差:", 【5】)`,
            blanks: [
              { answers: ["sorted"], display: "sorted", hint: "返回排序后的新列表" },
              { answers: ["[::-1]"], display: "[::-1]", hint: "切片反转" },
              { answers: ["max(nums)"], display: "max(nums)", hint: "最大值" },
              { answers: ["min(nums)"], display: "min(nums)", hint: "最小值" },
              { answers: ["max(nums) - min(nums)", "max(nums)-min(nums)"], display: "max(nums) - min(nums)", hint: "最大值减最小值" },
            ],
            full: `import random

nums = []
for i in range(8):
    nums.append(random.randint(10, 99))
print("原列表:", nums)
nums_sorted = sorted(nums)
print("升序:", nums_sorted)
print("降序:", nums_sorted[::-1])
print("最大值:", max(nums))
print("最小值:", min(nums))
print("极差:", max(nums) - min(nums))`,
            explain: "sorted(nums) 返回升序新列表，原列表不变；[::-1] 得到反转列表；极差是最大值与最小值之差。",
          },
          {
            q: "输入一个字符串，删除其中的空格后判断它是否为回文，并输出去空格后的字符串、反转结果与长度。",
            code: `s = input("请输入一个字符串：")
clean = s.【1】(" ", "")
rev = clean【2】
print("去空格后:", clean)
print("反转后:", rev)
if 【3】:
    print("是回文")
else:
    print("不是回文")
print("原字符串长度:", 【4】)
print("去空格后长度:", 【5】)`,
            blanks: [
              { answers: ["replace"], display: "replace", hint: "替换字符" },
              { answers: ["[::-1]"], display: "[::-1]", hint: "字符串反转" },
              { answers: ["clean == rev", "clean==rev"], display: "clean == rev", hint: "原串与反转串比较" },
              { answers: ["len(s)"], display: "len(s)", hint: "原字符串长度" },
              { answers: ["len(clean)"], display: "len(clean)", hint: "去空格后长度" },
            ],
            full: `s = input("请输入一个字符串：")
clean = s.replace(" ", "")
rev = clean[::-1]
print("去空格后:", clean)
print("反转后:", rev)
if clean == rev:
    print("是回文")
else:
    print("不是回文")
print("原字符串长度:", len(s))
print("去空格后长度:", len(clean))`,
            explain: "replace(\" \", \"\") 删除所有空格并返回新字符串；[::-1] 反转字符串；回文判断就是比较正序和反转是否相同；len() 计算长度。",
          },
          {
            q: "编写函数计算直角三角形的斜边长度（用 ** 0.5 开平方），并判断斜边是否为整数。",
            code: `def hypotenuse(a, b):
    c = (【1】) ** 0.5
    return c

x = float(input("请输入直角边a："))
y = float(input("请输入直角边b："))
hz = 【2】(x, y)
print("斜边长度：{:.2f}".format(【3】))
if hz == int(hz):
    print("斜边是整数")
else:
    print(【4】)
print("输入的较大值：", 【5】)`,
            blanks: [
              { answers: ["a ** 2 + b ** 2", "a**2+b**2", "a * a + b * b", "a*a+b*b"], display: "a ** 2 + b ** 2", hint: "勾股定理" },
              { answers: ["hypotenuse"], display: "hypotenuse", hint: "调用函数" },
              { answers: ["hz"], display: "hz", hint: "斜边变量" },
              { answers: ["\"斜边不是整数\"", "'斜边不是整数'"], display: "\"斜边不是整数\"", hint: "否则输出文字" },
              { answers: ["max(x, y)"], display: "max(x, y)", hint: "取两个数较大值" },
            ],
            full: `def hypotenuse(a, b):
    c = (a ** 2 + b ** 2) ** 0.5
    return c

x = float(input("请输入直角边a："))
y = float(input("请输入直角边b："))
hz = hypotenuse(x, y)
print("斜边长度：{:.2f}".format(hz))
if hz == int(hz):
    print("斜边是整数")
else:
    print("斜边不是整数")
print("输入的较大值：", max(x, y))`,
            explain: "勾股定理 c = √(a² + b²)，用 (a ** 2 + b ** 2) ** 0.5 开平方；函数返回 c 后保存到 hz；hz == int(hz) 可判断浮点数是否为整数值；max(x, y) 取较大值。",
          },
        ],
      },
      {
        name: "三、编程题",
        hint: "本大题 2 小题，共 35 分。编程题按功能点给分，请先把骨架写全。",
        type: "coding",
        items: [
          {
            q: "用 tkinter 编写一个宠物洗护套餐计费系统（20 分）。",
            req: [
              "宠物类型（单选）：小型犬 60 元/次；中型犬 90 元/次；大型犬 130 元/次。",
              "附加服务（多选）：剪指甲每次加收 10 元；造型修剪每次加收 40 元。",
              "输入框输入宠物数量，点击“计算”按钮后，在标签中显示宠物类型、数量和总费用。",
              "计算公式：总费用 =（基础套餐价 + 选中的附加服务费）× 数量。",
            ],
            score: 20,
            hint: "用 IntVar 绑定单选/复选按钮；回调函数中 get() 读取选项和数量，计算后使用 configure 更新结果标签。",
            reference: `from tkinter import *

def calculate():
    pet_type = v.get()
    if pet_type == 1:
        price = 60
        name = "小型犬"
    elif pet_type == 2:
        price = 90
        name = "中型犬"
    else:
        price = 130
        name = "大型犬"

    extra = 0
    if nail.get() == 1:
        extra += 10
    if trim.get() == 1:
        extra += 40

    num = int(en.get())
    total = (price + extra) * num
    result = "宠物类型: {}\\n数量: {}只\\n总费用: {}元".format(name, num, total)
    lb2.configure(text=result)

root = Tk()
root.title("宠物洗护计费系统")
root.geometry("350x430")

v = IntVar()
Radiobutton(root, text="小型犬（60元/次）", variable=v, value=1).pack()
Radiobutton(root, text="中型犬（90元/次）", variable=v, value=2).pack()
Radiobutton(root, text="大型犬（130元/次）", variable=v, value=3).pack()

nail = IntVar()
trim = IntVar()
Checkbutton(root, text="剪指甲（+10元/次）", variable=nail, onvalue=1, offvalue=0).pack()
Checkbutton(root, text="造型修剪（+40元/次）", variable=trim, onvalue=1, offvalue=0).pack()

Label(root, text="宠物数量:").pack()
en = Entry(root)
en.pack()

Button(root, text="计算", command=calculate).pack(pady=8)

lb2 = Label(root, text="等待计算...")
lb2.pack()

root.mainloop()`,
            explain: "评分点：窗口和布局 5 分、单选与复选控件 6 分、输入和类型转换 3 分、费用计算 4 分、标签更新与主循环 2 分。",
          },
          {
            q: "读取 medals.txt，按规则统计各班级运动会积分，打印积分达到 25 分的班级和积分，并输出班级总数（15 分）。",
            req: [
              "medals.txt 每行格式：班级,金牌数,银牌数,铜牌数，例如“能环2301,4,2,3”。",
              "积分规则：金牌每枚 5 分，银牌每枚 3 分，铜牌每枚 1 分。",
              "打印积分达到 25 分的班级及其总积分。",
              "打印参与统计的班级总数，处理空行并关闭文件。",
            ],
            files: {
              "medals.txt": "能环2301,4,2,3\n能环2302,3,3,2\n计算机2301,2,1,4\n材料2301,5,0,1\n",
            },
            score: 15,
            hint: "每行用 split(\",\") 拆成四项，三个奖牌数都要转成 int，再按 5、3、1 的权重计算总分。",
            reference: `f = open("medals.txt", "r", encoding="utf-8")
count = 0

for line in f:
    line = line.strip()
    if not line:
        continue
    cls, gold, silver, bronze = line.split(",")
    score = int(gold) * 5 + int(silver) * 3 + int(bronze) * 1
    count += 1
    if score >= 25:
        print("{}: {}分".format(cls, score))

f.close()
print("班级总数: {}".format(count))`,
            explain: "split 后数量字段是字符串，需要 int() 转换；按金牌 5 分、银牌 3 分、铜牌 1 分加权求和；count 统计有效数据行数。",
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
            q: "下列问题中，最能体现计算思维中“算法设计”的是：",
            options: [
              "把选课流程拆成几个相互独立的小任务",
              "从学生信息中忽略无关内容，只保留姓名和成绩",
              "给出一套清晰、可重复执行的步骤来完成成绩排序",
              "发现两类问题具有相似的解决规律",
            ],
            answer: 2,
            explain: "算法设计强调设计清晰、有序、可重复执行的步骤；A 偏向分解，B 偏向抽象，D 偏向模式识别。",
          },
          {
            q: "执行下面代码，输出结果是：",
            code: `print(int("12") + 3)`,
            options: ["123", "15", "12.3", "报错"],
            answer: 1,
            explain: "int(\"12\") 把字符串转成整数 12，再与 3 相加得到 15。",
          },
          {
            q: "执行下面代码，输出结果是：",
            code: `nums = [1, 2, 3, 4]
result = []
for x in nums:
    if x % 2 == 0:
        result.append(x * 2)
print(result)`,
            options: ["[2, 4, 6, 8]", "[4, 8]", "[2, 4]", "[8]"],
            answer: 1,
            explain: "循环逐个检查，筛选出偶数 2、4，再分别乘以 2 追加到 result，得到 [4, 8]。",
          },
          {
            q: "执行下面代码，输出结果是：",
            code: `a = {1, 2, 3}
b = {2, 3, 4}
print(a & b)`,
            options: ["{1, 4}", "{2, 3}", "{1, 2, 3, 4}", "{1}"],
            answer: 1,
            explain: "& 是集合交集运算，返回同时存在于 a 和 b 中的元素，即 {2, 3}。",
          },
          {
            q: "执行下面代码，输出结果是：",
            code: `d = {"a": 1, "b": 2}
for k in d:
    print(k, end="")`,
            options: ["a 1 b 2", "ab", "1 2", "报错"],
            answer: 1,
            explain: "直接遍历字典时，遍历到的是字典的键；end=\"\" 表示输出后不换行，因此依次输出 ab。",
          },
          {
            q: "执行下面代码，输出结果是：",
            code: `for i in range(5):
    if i == 2:
        continue
    if i == 4:
        break
    print(i, end=" ")`,
            options: ["0 1 2 3", "0 1 3", "0 1", "0 1 3 4"],
            answer: 1,
            explain: "i 为 2 时执行 continue 跳过本次输出；i 为 4 时执行 break 直接结束循环，因此输出 0 1 3。",
          },
          {
            q: "执行下面代码，输出结果是：",
            code: `def fact(n):
    if n == 1:
        return 1
    return n * fact(n - 1)

print(fact(4))`,
            options: ["4", "10", "24", "120"],
            answer: 2,
            explain: "fact(4) = 4 × fact(3) = 4 × 3 × fact(2) = 4 × 3 × 2 × fact(1) = 24。",
          },
          {
            q: "使用 readlines() 读取文件后，返回的数据类型是：",
            options: ["字符串", "列表", "字典", "整数"],
            answer: 1,
            explain: "readlines() 把文件的每一行作为一个元素存入列表返回；read() 返回字符串，readline() 返回一行字符串。",
          },
          {
            q: "下列任务中，属于监督学习的是：",
            options: [
              "把无标签客户按消费相似度自动分组",
              "根据带标签的历史邮件判断新邮件是否为垃圾邮件",
              "让智能体在环境中反复试错以获得奖励",
              "对无标签图像进行降维展示",
            ],
            answer: 1,
            explain: "历史邮件带有明确标签，模型学习输入与标签的对应关系来判断新邮件，属于监督学习；聚类和降维通常属于无监督学习。",
          },
          {
            q: "关于提示工程中的角色设定，下列说法正确的是：",
            options: [
              "角色设定能让回答风格和关注点更贴近任务需要",
              "角色设定会永久改变模型参数",
              "角色设定只对绘图模型有效",
              "角色设定可以保证模型输出绝对无误",
            ],
            answer: 0,
            explain: "角色设定属于提示词技巧，用来引导模型以适合的身份和风格回答；它不会改变模型参数，也不能保证完全正确。",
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
            q: "模拟掷骰子 30 次，统计 1~6 点各出现多少次，并输出出现次数最多的点数及其次数。",
            code: `import random

counts = {1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0}
for i in range(30):
    point = random.randint(【1】)
    counts[point] = 【2】

print("各点数次数:", counts)
most_point = 1
for p in counts:
    if 【3】:
        most_point = p

print("出现最多的点数:", 【4】)
print("它的次数:", 【5】)`,
            blanks: [
              { answers: ["1, 6", "1,6"], display: "1, 6", hint: "骰子点数范围" },
              { answers: ["counts[point] + 1", "counts[point]+1"], display: "counts[point] + 1", hint: "对应点数次数加 1" },
              {
                answers: ["counts[p] > counts[most_point]", "counts[p]>counts[most_point]"],
                display: "counts[p] > counts[most_point]",
                hint: "找到次数更多的点数",
              },
              { answers: ["most_point"], display: "most_point", hint: "出现最多的点数字变量" },
              { answers: ["counts[most_point]"], display: "counts[most_point]", hint: "根据点数取次数" },
            ],
            full: `import random

counts = {1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0}
for i in range(30):
    point = random.randint(1, 6)
    counts[point] = counts[point] + 1

print("各点数次数:", counts)
most_point = 1
for p in counts:
    if counts[p] > counts[most_point]:
        most_point = p

print("出现最多的点数:", most_point)
print("它的次数:", counts[most_point])`,
            explain: "randint(1, 6) 模拟一次掷骰子；用字典记录 1 到 6 点次数，对应键的值加 1；遍历字典键时比较 counts[p] 与当前最大次数；最后按点数取次数。",
          },
          {
            q: "输入一串用英文逗号分隔的姓名，去除重复姓名并按原顺序保存，再找出最长姓名。",
            code: `names = input("请输入姓名（用逗号分隔）：").split(",")
unique_names = []

for name in names:
    name = name.strip()
    if name not in 【1】:
        unique_names.【2】(name)

print("去重后的姓名:", unique_names)
longest = unique_names[0]
for name in unique_names:
    if 【3】:
        longest = name

print("人数:", 【4】)
print("最长姓名:", 【5】)`,
            blanks: [
              { answers: ["unique_names"], display: "unique_names", hint: "判断是否已存在" },
              { answers: ["append"], display: "append", hint: "添加到列表末尾" },
              { answers: ["len(name) > len(longest)", "len(name)>len(longest)"], display: "len(name) > len(longest)", hint: "比较姓名长度" },
              { answers: ["len(unique_names)"], display: "len(unique_names)", hint: "去重后人数" },
              { answers: ["longest"], display: "longest", hint: "最长姓名变量" },
            ],
            full: `names = input("请输入姓名（用逗号分隔）：").split(",")
unique_names = []

for name in names:
    name = name.strip()
    if name not in unique_names:
        unique_names.append(name)

print("去重后的姓名:", unique_names)
longest = unique_names[0]
for name in unique_names:
    if len(name) > len(longest):
        longest = name

print("人数:", len(unique_names))
print("最长姓名:", longest)`,
            explain: "split(\",\") 按逗号拆分姓名；strip() 去掉姓名两侧空格；用 not in 判断是否重复；append() 加入新列表；len() 比较姓名长度。",
          },
          {
            q: "定义函数统计目标字母在文本中出现的次数，不区分大小写。",
            code: `def count_char(text, target):
    text = text.lower()
    target = target.lower()
    count = 0
    for ch in 【1】:
        if 【2】:
            count += 1
    return 【3】

sentence = input("请输入一句话：")
target = input("请输入要统计的字母：")
result = 【4】
print("出现次数:", 【5】)`,
            blanks: [
              { answers: ["text"], display: "text", hint: "遍历文本" },
              { answers: ["ch == target", "ch==target"], display: "ch == target", hint: "字符匹配" },
              { answers: ["count"], display: "count", hint: "返回计数结果" },
              { answers: ["count_char(sentence, target)", "count_char(sentence,target)"], display: "count_char(sentence, target)", hint: "调用函数" },
              { answers: ["result"], display: "result", hint: "函数返回值" },
            ],
            full: `def count_char(text, target):
    text = text.lower()
    target = target.lower()
    count = 0
    for ch in text:
        if ch == target:
            count += 1
    return count

sentence = input("请输入一句话：")
target = input("请输入要统计的字母：")
result = count_char(sentence, target)
print("出现次数:", result)`,
            explain: "lower() 把文本和目标都转小写，实现不区分大小写比较；循环逐个字符判断是否等于目标字符；count 统计次数并由 return 返回。",
          },
        ],
      },
      {
        name: "三、编程题",
        hint: "本大题 2 小题，共 35 分。编程题按功能点给分，请先把骨架写全。",
        type: "coding",
        items: [
          {
            q: "用 tkinter 编写一个体育馆场地预约计费系统（20 分）。",
            req: [
              "场地类型（单选）：羽毛球场 30 元/小时；篮球场 60 元/小时；网球场 80 元/小时。",
              "附加服务（多选）：器材租用每小时加收 10 元；灯光服务每小时加收 15 元。",
              "输入框输入预约小时数，点击“计算”按钮后，在标签中显示场地类型、小时数和总费用。",
              "计算公式：总费用 =（场地单价 + 选中的服务费）× 小时数。",
            ],
            score: 20,
            hint: "创建窗口后，用 IntVar 管理单选和复选选项；回调函数中读取选项与小时数，算出总费用后用 configure 更新标签。",
            reference: `from tkinter import *

def calculate():
    court_type = v.get()
    if court_type == 1:
        price = 30
        name = "羽毛球场"
    elif court_type == 2:
        price = 60
        name = "篮球场"
    else:
        price = 80
        name = "网球场"

    extra = 0
    if equipment.get() == 1:
        extra += 10
    if light.get() == 1:
        extra += 15

    hours = int(en.get())
    total = (price + extra) * hours
    result = "场地类型: {}\\n预约时长: {}小时\\n总费用: {}元".format(name, hours, total)
    lb2.configure(text=result)

root = Tk()
root.title("体育馆场地预约计费系统")
root.geometry("350x430")

v = IntVar()
Radiobutton(root, text="羽毛球场（30元/小时）", variable=v, value=1).pack()
Radiobutton(root, text="篮球场（60元/小时）", variable=v, value=2).pack()
Radiobutton(root, text="网球场（80元/小时）", variable=v, value=3).pack()

equipment = IntVar()
light = IntVar()
Checkbutton(root, text="器材租用（+10元/小时）", variable=equipment, onvalue=1, offvalue=0).pack()
Checkbutton(root, text="灯光服务（+15元/小时）", variable=light, onvalue=1, offvalue=0).pack()

Label(root, text="预约小时数:").pack()
en = Entry(root)
en.pack()

Button(root, text="计算", command=calculate).pack(pady=8)

lb2 = Label(root, text="等待计算...")
lb2.pack()

root.mainloop()`,
            explain: "评分点：窗口与布局 5 分、单选和复选控件 6 分、输入与类型转换 3 分、计价逻辑 4 分、标签更新和 mainloop 2 分。",
          },
          {
            q: "读取 shopping.txt，计算每位顾客的应付金额，把结果写入 receipt.txt，并统计享受九折优惠的人数（15 分）。",
            req: [
              "shopping.txt 每行格式：顾客姓名,购买数量,商品单价，例如“张明,4,45”。",
              "原价 = 购买数量 × 商品单价；若原价达到 200 元，则按九折计算，否则按原价。",
              "把“姓名:应付金额”逐行写入 receipt.txt，金额保留两位小数。",
              "在屏幕输出享受优惠的人数，并关闭文件。",
            ],
            files: {
              "shopping.txt": "张明,4,45\n李华,3,80\n王芳,5,50\n赵强,2,60\n",
            },
            score: 15,
            hint: "读文件用 encoding=\"utf-8\"；写文件用 \"w\"；split(\",\") 拆分后用 int() 和 float() 转换；write 中要自己加换行符。",
            reference: `fin = open("shopping.txt", "r", encoding="utf-8")
fout = open("receipt.txt", "w", encoding="utf-8")
discount_count = 0

for line in fin:
    line = line.strip()
    if not line:
        continue
    name, qty, price = line.split(",")
    total = int(qty) * float(price)
    if total >= 200:
        total = total * 0.9
        discount_count += 1
    fout.write("{}:{:.2f}\\n".format(name, total))

fin.close()
fout.close()
print("享受优惠的人数:", discount_count)`,
            explain: "原价满 200 元时乘 0.9，并把优惠人数加 1；每条记录都需要写入小票文件；write 后自己拼接换行符；最后关闭读写文件。",
          },
        ],
      },
    ],
  },
];