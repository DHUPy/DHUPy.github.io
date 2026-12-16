/* 模拟练习：4 套整卷，结构对齐期末真卷（选择 20 分 / 填空 45 分 / 编程 35 分）。 */
window.PY_PAPERS = [
  {
    id: "A",
    code: "A 卷",
    title: "模拟试卷 A 卷",
    minutes: 90,
    intro:
      "覆盖上半学期主线：进制与编码、字符串与列表、循环与函数、文件读写、GUI 骨架。难度比真卷略低，适合第一轮自测。",
    parts: [
      {
        name: "一、单选题",
        hint: "本大题 10 小题，每小题 2 分，共 20 分。从四个选项中选择一个正确答案。",
        type: "choice",
        score: 2,
        items: [
          {
            q: "二进制数 11010 转换为十进制数的结果是：",
            options: ["24", "26", "28", "22"],
            answer: 1,
            explain: "按位权展开：16 + 8 + 0 + 2 + 0 = 26。从右往左权重依次是 1、2、4、8、16。",
          },
          {
            q: "在 Python 中，下面表达式的结果是：",
            code: `"东华"[1]`,
            options: ["'东'", "'华'", "'东华'", "报错"],
            answer: 1,
            explain: "索引从 0 开始，[0] 是“东”，[1] 是“华”。Python 3 中汉字按字符索引，不受编码字节数影响。",
          },
          {
            q: "下列表达式的结果为 True 的是：",
            options: ["3 == 3.0", "3 is 3.0", "\"3\" == 3", "[3] == (3,)"],
            answer: 0,
            explain:
              "3 == 3.0 比较的是数值，相等；is 比较对象身份，类型不同必然为 False；字符串与整数不能相等；列表与元组类型不同，永不相等。",
          },
          {
            q: "执行下面的代码，输出是：",
            code: `ls = [2, 1, 3]
ls.sort()
print(ls)`,
            options: ["None", "[1, 2, 3]", "[3, 2, 1]", "报错"],
            answer: 1,
            explain: "sort() 原地排序并返回 None，但 ls 本身已被排好序，因此打印 ls 得到 [1, 2, 3]。",
          },
          {
            q: "下面的循环共执行多少次？",
            code: `i = 0
while i < 5:
    i += 2`,
            options: ["2 次", "3 次", "5 次", "无限次"],
            answer: 1,
            explain: "i 依次为 0、2、4 时条件成立，共 3 轮；i 变为 6 时退出。步长是 2，不是 1。",
          },
          {
            q: "已知字典 d，下面表达式的结果是：",
            code: `d = {"a": 1, "b": 2}
"c" in d`,
            options: ["True", "False", "报错 KeyError", "None"],
            answer: 1,
            explain: "in 判断的是键是否存在。c 不是键，返回 False，不会报错。",
          },
          {
            q: "下列函数定义中，语法正确的是：",
            options: ["def f(a=1, b): pass", "def f(a, b=1): pass", "def f(a=1, b, c=2): pass", "def f(a, b=1, c): pass"],
            answer: 1,
            explain: "默认参数必须放在所有非默认参数之后，只有 b=1 位于末尾时才合法。",
          },
          {
            q: "读取文件时，返回“每行作为一个元素的列表”的方法是：",
            options: ["read()", "readline()", "readlines()", "write()"],
            answer: 2,
            explain: "readlines() 返回列表；read() 返回整个字符串；readline() 只读一行；write() 是写操作。",
          },
          {
            q: "在 tkinter 中，让按钮点击时调用指定的函数，正确的写法是：",
            options: ["command=show()", "command=show", "command=\"show\"", "onclick=show"],
            answer: 1,
            explain: "command 接收函数对象本身。加括号会在创建时立即执行，写成字符串则不会被调用。",
          },
          {
            q: "把无标签的客户数据自动分成若干群体，这种任务属于：",
            options: ["监督学习中的分类", "无监督学习中的聚类", "监督学习中的回归", "强化学习"],
            answer: 1,
            explain: "没有标签、按相似性自动分组，属于聚类，是无监督学习的典型任务。",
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
            q: "统计一个字符串中元音字母（a、e、i、o、u，不区分大小写）的个数，并找出最长的单词。",
            code: `sentence = input("请输入一句英文：")
sentence_lower = 【1】            # 统一转成小写

count = 0
for ch in sentence_lower:
    if 【2】:                     # 判断是否为元音
        count += 1

words = sentence.split()
longest = 【3】
for w in words:
    if 【4】:
        longest = w

print("元音个数：", count)
print("最长单词：", 【5】)`,
            blanks: [
              { answers: ["sentence.lower()", "sentence.lower ()"], display: "sentence.lower()", hint: "转小写方法" },
              { answers: ["ch in \"aeiou\"", "ch in 'aeiou'"], display: "ch in \"aeiou\"", hint: "成员判断" },
              { answers: ["\"\"", "''", "words[0]"], display: "\"\"", hint: "空字符串初值" },
              { answers: ["len(w) > len(longest)"], display: "len(w) > len(longest)", hint: "比较长度" },
              { answers: ["longest"], display: "longest", hint: "变量名" },
            ],
            full: `sentence = input("请输入一句英文：")
sentence_lower = sentence.lower()

count = 0
for ch in sentence_lower:
    if ch in "aeiou":
        count += 1

words = sentence.split()
longest = ""
for w in words:
    if len(w) > len(longest):
        longest = w

print("元音个数：", count)
print("最长单词：", longest)`,
            explain:
              "第 2 空也可以用 count += ch in \"aeiou\" 之外的写法，比如写一个判断列表；第 3 空写 words[0] 也可以，前提是列表非空。",
          },
          {
            q: "给定一组成绩，求平均分、最高分，并按 90 / 80 / 60 分档统计人数。",
            code: `scores = [88, 92, 57, 76, 95, 61]

total = 【1】                     # 累加器初值
for s in scores:
    total += s

average = total / 【2】
print("平均分：{:.2f}".format(average))

best = 【3】                      # 最大值初值
for s in scores:
    if s > best:
        best = s
print("最高分：", best)

dist = {"优秀": 0, "良好": 0, "及格": 0, "不及格": 0}
for s in scores:
    if s >= 90:
        dist["优秀"] += 1
    elif 【4】:
        dist["良好"] += 1
    elif s >= 60:
        dist["及格"] += 1
    else:
        dist["不及格"] += 1

for k, v in dist.【5】():
    print(k, v)`,
            blanks: [
              { answers: ["0"], display: "0", hint: "求和初值" },
              { answers: ["len(scores)"], display: "len(scores)", hint: "元素个数" },
              { answers: ["scores[0]", "0", "-1"], display: "scores[0]", hint: "可取第一个元素" },
              { answers: ["s >= 80"], display: "s >= 80", hint: "良好区间" },
              { answers: ["items"], display: "items", hint: "遍历键值对" },
            ],
            full: `scores = [88, 92, 57, 76, 95, 61]

total = 0
for s in scores:
    total += s

average = total / len(scores)
print("平均分：{:.2f}".format(average))

best = scores[0]
for s in scores:
    if s > best:
        best = s
print("最高分：", best)

dist = {"优秀": 0, "良好": 0, "及格": 0, "不及格": 0}
for s in scores:
    if s >= 90:
        dist["优秀"] += 1
    elif s >= 80:
        dist["良好"] += 1
    elif s >= 60:
        dist["及格"] += 1
    else:
        dist["不及格"] += 1

for k, v in dist.items():
    print(k, v)`,
            explain:
              "第 3 空初值只要不大于最小可能分数即可，写 0 或 -1 在成绩场景下都成立；第 4 空必须写 s >= 80（不写上限），因为前面的 elif 已经排除了 >= 90 的情况。",
          },
          {
            q: "读取 scores.txt（每行“姓名,分数”），统计及格人数与及格率。",
            code: `f = open("scores.txt", "r", 【1】="utf-8")
lines = f.readlines()
f.close()

total = 0
pass_count = 0

for line in lines:
    line = line.【2】()                 # 去掉换行与空格
    if not line:
        【3】                          # 跳过空行
    name, score = line.split(",")
    score = 【4】(score)                # 转成整数
    total += 1
    if score >= 60:
        pass_count += 1

print("总人数：", total)
print("及格率：{:.1%}".format(【5】))`,
            blanks: [
              { answers: ["encoding"], display: "encoding", hint: "编码参数名" },
              { answers: ["strip"], display: "strip", hint: "去两端空白" },
              { answers: ["continue"], display: "continue", hint: "跳过本轮" },
              { answers: ["int"], display: "int", hint: "类型转换" },
              { answers: ["pass_count / total"], display: "pass_count / total", hint: "比值" },
            ],
            full: `f = open("scores.txt", "r", encoding="utf-8")
lines = f.readlines()
f.close()

total = 0
pass_count = 0

for line in lines:
    line = line.strip()
    if not line:
        continue
    name, score = line.split(",")
    score = int(score)
    total += 1
    if score >= 60:
        pass_count += 1

print("总人数：", total)
print("及格率：{:.1%}".format(pass_count / total))`,
            explain:
              "空 3 也可以用 if not line: 加 pass 之外的方式，但 continue 最直接；空 5 若写 pass_count / len(lines) 会因空行导致分母偏大，属于常见失分点。",
          },
        ],
      },
      {
        name: "三、编程题",
        hint: "本大题 2 小题，共 35 分。编程题按功能点给分，请先把骨架写全。",
        type: "coding",
        items: [
          {
            q: "用 tkinter 编写一个体温筛查录入程序（20 分）。",
            req: [
              "窗口标题“体温筛查”，大小 360×260。",
              "一个输入框用于录入姓名，一个输入框用于录入体温。",
              "一个“判定”按钮：体温 ≥ 37.3 显示“需要复测”，否则显示“正常”。",
              "结果显示在一个标签上，用蓝色字体；输入不是数字时提示“请输入数字”。",
            ],
            score: 20,
            hint: "步骤：建窗口 → 两个 Label 与 Entry → 一个结果 Label → 写回调（get、float、判断、configure）→ 按钮绑定 → mainloop。",
            reference: `import tkinter as tk

root = tk.Tk()
root.title("体温筛查")
root.geometry("360x260")

tk.Label(root, text="姓名：").pack(pady=4)
name_ent = tk.Entry(root)
name_ent.pack()

tk.Label(root, text="体温（℃）：").pack(pady=4)
temp_ent = tk.Entry(root)
temp_ent.pack()

result = tk.Label(root, text="等待录入", fg="blue")
result.pack(pady=14)

def check():
    try:
        t = float(temp_ent.get())
    except ValueError:
        result.configure(text="请输入数字")
        return

    name = name_ent.get().strip() or "该同学"
    if t >= 37.3:
        result.configure(text="{}：需要复测（{:.1f}℃）".format(name, t))
    else:
        result.configure(text="{}：正常（{:.1f}℃）".format(name, t))

tk.Button(root, text="判定", command=check).pack()

root.mainloop()`,
            explain:
              "评分点：窗口骨架 6 分、控件齐全 5 分、取值与类型转换 4 分、判断逻辑 3 分、结果显示 2 分。注意 command=check 不加括号。",
          },
          {
            q: "读取 students.txt，按班级统计平均分，并把结果写入 report.txt（15 分）。",
            req: [
              "students.txt 每行格式：姓名,班级,分数。",
              "按班级分组计算平均分（保留两位小数）。",
              "把“班级,平均分”逐行写入 report.txt，同时打印到屏幕。",
              "处理空行，并保证文件被正确关闭。",
            ],
            files: {
              "students.txt": "小林,一班,92\n小周,一班,78\n小吴,二班,88\n小郑,二班,95\n小冯,二班,61\n",
            },
            score: 15,
            hint: "用字典存“班级 → 总分”，再配一个“班级 → 人数”的字典；也可以用两个字典或一个存列表的字典。",
            reference: `groups = {}

with open("students.txt", "r", encoding="utf-8") as f:
    for line in f:
        line = line.strip()
        if not line:
            continue
        name, cls, score = line.split(",")
        score = int(score)
        if cls not in groups:
            groups[cls] = [0, 0]
        groups[cls][0] += score
        groups[cls][1] += 1

with open("report.txt", "w", encoding="utf-8") as out:
    for cls, data in groups.items():
        avg = data[0] / data[1]
        line = "{},{:.2f}".format(cls, avg)
        print(line)
        out.write(line + "\\n")`,
            explain:
              "用“班级 → [总分, 人数]”的字典最省事。注意 write 不自动换行，必须自己拼 \\n；写文件用 'w'，读文件用 with 自动关闭。",
          },
        ],
      },
    ],
  },

  {
    id: "B",
    code: "B 卷",
    title: "模拟试卷 B 卷（原卷）",
    minutes: 90,
    intro:
      "这套是老师提供的模拟卷原卷，题型、分值与措辞都保持原样。建议留到复习后期，按 90 分钟完整计时完成。",
    parts: [
      {
        name: "一、单选题",
        hint: "本大题 10 小题，每小题 2 分，共 20 分。从下面题目给出的 A、B、C、D 四个可供选择的答案中选择一个正确答案。",
        type: "choice",
        score: 2,
        items: [
          {
            q: "关于计算思维中的“分解”思想，以下描述正确的是：",
            options: [
              "将一个复杂问题拆解成若干个更容易解决的小问题。",
              "忽略问题的细节，只关注主要特征。",
              "设计一系列指令一步步解决问题。",
              "通过实验验证算法的正确性。",
            ],
            answer: 0,
            explain:
              "分解（decomposition）是把大问题拆成小问题；B 是抽象，C 是算法设计，D 是验证。四个选项对应计算思维的四种不同手段。",
          },
          {
            q: "在 Python 中，以下哪个表达式的结果为 False？",
            options: ["not (3 > 5)", "'abc' < 'abd'", "[1, 2] + [3] == [1, 2, 3]", "(1, 2, 3) == [1, 2, 3]"],
            answer: 3,
            explain:
              "not(3>5) 为 True；字符串逐字符比较 c<d 为 True；列表相加得 [1,2,3] 为 True；元组与列表类型不同，比较结果恒为 False。",
          },
          {
            q: "关于 Python 的元组（Tuple），以下说法错误的是：",
            options: [
              "元组使用小括号 () 表示。",
              "元组中的元素一旦定义，不能修改（不可变）。",
              "元组中不能包含列表作为元素。",
              "只有一个元素的元组需要在元素后加逗号，如 (1,)。",
            ],
            answer: 2,
            explain:
              "元组可以包含列表，例如 t = ([1, 2], 3) 合法，且 t[0].append(9) 能执行。不可变只针对元组自身的第一层结构。",
          },
          {
            q: "运行下面的代码，输出结果是：",
            code: `print("{:.2f}".format(3.14159))`,
            options: ["3.14159", "3.14", "3.15", "3.1"],
            answer: 1,
            explain: ".2f 表示保留两位小数（四舍五入），得到 3.14。若是 \".2\" 则得到 3.1（总有效位数 2 位）。",
          },
          {
            q: "想要安装第三方的 Python 库（如 pandas），通常在命令行使用的工具命令是：",
            options: ["import", "pip install", "setup", "python run"],
            answer: 1,
            explain: "pip install 包名 是安装命令；import 只是运行时引用；setup 与 python run 都不是安装工具。",
          },
          {
            q: "在 Python 文件操作中，若想以“追加”模式写入文件，应使用的模式字符是：",
            options: ["'r'", "'w'", "'a'", "'x'"],
            answer: 2,
            explain: "'a' 保留原内容并在末尾追加；'w' 会清空；'r' 只读；'x' 要求文件不存在。",
          },
          {
            q: "下列关于 Python 函数的描述，正确的是：",
            options: [
              "函数内部定义的变量（局部变量）在函数外部也可以直接使用。",
              "def 关键字用于调用函数。",
              "函数的参数可以设置默认值，设置了默认值的参数必须放在形参列表的最后。",
              "一个函数只能有一条 return 语句。",
            ],
            answer: 2,
            explain:
              "局部变量出了函数就失效；def 用于定义、调用直接写函数名加括号；一个函数可以有多条 return（但只会执行到其中一条）。",
          },
          {
            q: "以下哪个 Python 库最适合用于处理表格数据（如 Excel 文件、CSV 文件）？",
            options: ["math", "pandas", "turtle", "time"],
            answer: 1,
            explain: "pandas 提供 DataFrame 结构，专用于表格数据的读取、清洗与分析；math 是数学函数，turtle 是绘图，time 是时间处理。",
          },
          {
            q: "在人工智能领域，通过给模型提供大量带标签的数据（如猫和狗的图片及对应名称）进行训练，这种学习方式被称为：",
            options: ["监督学习（Supervised Learning）", "无监督学习（Unsupervised Learning）", "强化学习（Reinforcement Learning）", "生成式对抗网络（GAN）"],
            answer: 0,
            explain: "数据带标签、模型学习输入到输出的映射，是监督学习。无监督没有标签，强化学习靠奖励信号。",
          },
          {
            q: "关于生成式人工智能（AIGC）和提示工程（Prompt Engineering），以下说法错误的是：",
            options: [
              "提示词（Prompt）的质量直接影响大模型的输出结果。",
              "角色设定（Role Play）是优化提示词的常见技巧之一。",
              "大语言模型（LLM）不仅能生成文本，还能理解上下文。",
              "大模型生成的知识永远是准确的，不需要人工核验。",
            ],
            answer: 3,
            explain: "大模型存在幻觉，会编造看似合理但错误的内容，输出必须核验。其余三项都成立。",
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
            q: "编写程序，生成 20 个 [10, 50] 之间的随机整数，存入列表。计算并输出这些数中所有奇数的和以及最大值。",
            code: `import random

nums = []
# 生成随机数列表
for i in range(20):
    nums.append(random.randint(【1】))

print("生成的列表:", nums)

odd_sum = 【2】
max_val = nums[0]

for n in nums:
    # 判断是否为奇数
    if 【3】:
        odd_sum += n
    # 寻找最大值
    if n > max_val:
        【4】

print("所有奇数之和:", odd_sum)
print("列表中的最大值:", 【5】)`,
            blanks: [
              { answers: ["10, 50", "10,50"], display: "10, 50", hint: "左闭右闭区间" },
              { answers: ["0"], display: "0", hint: "求和初值" },
              { answers: ["n % 2 != 0", "n % 2 == 1", "n%2!=0", "n%2==1"], display: "n % 2 != 0", hint: "奇数判定" },
              { answers: ["max_val = n", "max_val=n"], display: "max_val = n", hint: "更新最大值" },
              { answers: ["max_val"], display: "max_val", hint: "变量名" },
            ],
            full: `import random

nums = []
for i in range(20):
    nums.append(random.randint(10, 50))

print("生成的列表:", nums)

odd_sum = 0
max_val = nums[0]

for n in nums:
    if n % 2 != 0:
        odd_sum += n
    if n > max_val:
        max_val = n

print("所有奇数之和:", odd_sum)
print("列表中的最大值:", max_val)`,
            explain:
              "randint 两端都包含，因此写 10, 50；若写成 randrange(10, 50) 就取不到 50，是常见失分点。",
          },
          {
            q: "编写程序，模拟一个简单的英汉词典查询功能。用户输入英文单词，程序输出中文释义。如果单词不存在，提示用户添加。",
            code: `# 初始化字典
dictionary = {
    'python': '蟒蛇',
    'coding': '编程',
    'university': '大学',
    'student': '学生'
}

while True:
    word = 【1】("请输入要查询的英文单词(输入 q 退出):").strip()

    if word == 'q':
        【2】  # 退出循环

    # 判断单词是否在字典中
    if word in 【3】:
        print("{} 的意思是: {}".format(word, dictionary[word]))
    else:
        print("字典中未找到该单词。")
        add_new = input("是否添加该单词?(y/n):")
        if add_new == 'y':
            meaning = input("请输入中文释义:")
            # 添加新键值对
            【4】 = meaning
            print("添加成功!")

print("当前词库数量:", 【5】)`,
            blanks: [
              { answers: ["input"], display: "input", hint: "读取输入" },
              { answers: ["break"], display: "break", hint: "跳出循环" },
              { answers: ["dictionary"], display: "dictionary", hint: "字典变量名" },
              { answers: ["dictionary[add_new]", "dictionary[add_new.strip()]"], display: "dictionary[add_new]", hint: "新增键值对" },
              { answers: ["len(dictionary)"], display: "len(dictionary)", hint: "键值对个数" },
            ],
            full: `dictionary = {
    'python': '蟒蛇',
    'coding': '编程',
    'university': '大学',
    'student': '学生'
}

while True:
    word = input("请输入要查询的英文单词(输入 q 退出):").strip()

    if word == 'q':
        break

    if word in dictionary:
        print("{} 的意思是: {}".format(word, dictionary[word]))
    else:
        print("字典中未找到该单词。")
        add_new = input("是否添加该单词?(y/n):")
        if add_new == 'y':
            meaning = input("请输入中文释义:")
            dictionary[add_new] = meaning
            print("添加成功!")

print("当前词库数量:", len(dictionary))`,
            explain:
              "in 判断的是键；新增键值对的写法是 字典[新键] = 值；len 返回键值对数量。注意 break 只能跳出 while，不能跳出 if。",
          },
          {
            q: "使用函数实现：计算一个整数列表中所有元素的阶乘之和。例如输入 [2, 3]，计算 2! + 3! = 2 + 6 = 8。",
            code: `def factorial(n):
    """计算 n 的阶乘"""
    res = 1
    for i in range(1, 【1】):
        【2】
    return res

def sum_factorials(lst):
    """计算列表中所有元素的阶乘和"""
    total = 0
    for num in lst:
        total += 【3】(num)  # 调用阶乘函数
    return total

if __name__ == "__main__":
    user_input = input("请输入一组整数(空格分隔):")
    # 将输入字符串转换为整数列表
    num_list = []
    for x in user_input.【4】():
        num_list.append(int(x))

    result = sum_factorials(【5】)

    print(f"阶乘之和为: {result}")`,
            blanks: [
              { answers: ["n + 1", "n+1"], display: "n + 1", hint: "右端点要加 1" },
              { answers: ["res *= i", "res = res * i", "res*=i"], display: "res *= i", hint: "累乘" },
              { answers: ["factorial"], display: "factorial", hint: "函数名" },
              { answers: ["split"], display: "split", hint: "按空白切分" },
              { answers: ["num_list"], display: "num_list", hint: "实参" },
            ],
            full: `def factorial(n):
    """计算 n 的阶乘"""
    res = 1
    for i in range(1, n + 1):
        res *= i
    return res

def sum_factorials(lst):
    """计算列表中所有元素的阶乘和"""
    total = 0
    for num in lst:
        total += factorial(num)
    return total

if __name__ == "__main__":
    user_input = input("请输入一组整数(空格分隔):")
    num_list = []
    for x in user_input.split():
        num_list.append(int(x))

    result = sum_factorials(num_list)

    print(f"阶乘之和为: {result}")`,
            explain:
              "range 含左不含右，所以要写 n + 1 才能乘到 n；调用函数要写函数名加括号，不能只写 factorial。",
          },
        ],
      },
      {
        name: "三、编程题",
        hint: "本大题 2 小题，共 35 分。第一题 20 分（GUI），第二题 15 分（文件）。",
        type: "coding",
        items: [
          {
            q: "设计一个游乐园门票计费系统（20 分）。",
            req: [
              "门票规则：成人票 100 元/张，学生票 50 元/张，儿童票 30 元/张。",
              "附加服务（可选，多选）：快速通道每张加收 40 元，购买保险每张加收 5 元。",
              "界面要求：用单选按钮选择门票类型，用复选按钮选择附加服务，用输入框输入购票数量，点击“计算费用”后在标签中显示门票类型、总张数、最终总费用。",
              "计算公式：总费用 =（门票单价 + 选中的附加服务费）× 数量。",
            ],
            score: 20,
            hint: "把金额直接写进 Radiobutton 的 value 与 Checkbutton 的 onvalue，读取后相加即可，不必写一堆 if。",
            reference: `import tkinter as tk

root = tk.Tk()
root.title("游乐园售票系统")
root.geometry("340x430")

tk.Label(root, text="请选择门票类型：").pack(pady=6)

price = tk.IntVar()
price.set(100)

tk.Radiobutton(root, text="成人票（100 元）", variable=price, value=100).pack(anchor="w", padx=45)
tk.Radiobutton(root, text="学生票（50 元）", variable=price, value=50).pack(anchor="w", padx=45)
tk.Radiobutton(root, text="儿童票（30 元）", variable=price, value=30).pack(anchor="w", padx=45)

tk.Label(root, text="附加服务：").pack(pady=6)

vip = tk.IntVar()
ins = tk.IntVar()

tk.Checkbutton(root, text="快速通道（+40 元）", variable=vip, onvalue=40, offvalue=0).pack(anchor="w", padx=45)
tk.Checkbutton(root, text="购买保险（+5 元）", variable=ins, onvalue=5, offvalue=0).pack(anchor="w", padx=45)

tk.Label(root, text="购票数量：").pack(pady=6)
num_ent = tk.Entry(root, width=12)
num_ent.pack()
num_ent.insert(0, "1")

result = tk.Label(root, text="", fg="blue", justify="center")
result.pack(pady=14)

def calc():
    try:
        n = int(num_ent.get())
    except ValueError:
        result.configure(text="请输入整数数量")
        return

    if n <= 0:
        result.configure(text="数量必须大于 0")
        return

    unit = price.get() + vip.get() + ins.get()
    names = {100: "成人票", 50: "学生票", 30: "儿童票"}
    result.configure(
        text="类型：{}\\n数量：{} 张\\n总费用：{} 元".format(names.get(price.get(), "未知"), n, unit * n)
    )

tk.Button(root, text="计算费用", command=calc).pack(pady=6)

root.mainloop()`,
            explain:
              "评分点：窗口骨架 6 分；单选组（共享 variable、不同 value）5 分；复选组（独立变量、onvalue）4 分；数量输入与转换 3 分；计算与显示 2 分。",
          },
          {
            q: "读取 fruit_sales.txt，统计销售额（15 分）。",
            req: [
              "文件每行格式：水果名称,销售数量,单价，第一行为表头。",
              "计算每种水果的销售额（数量 × 单价）。",
              "打印销售额超过 300 元的水果名称和金额。",
              "统计并打印所有水果的总销售额。",
            ],
            files: {
              "fruit_sales.txt":
                "水果名称,销售数量,单价\n苹果,500,8.5\n芒果,300,10\n香蕉,1000,4\n火龙果,200,7\n草莓,800,20\n",
            },
            score: 15,
            hint: "注意文件编码（通常 utf-8 或 gbk）；读到的数字默认是字符串，需要转 int 或 float 后再计算。",
            reference: `with open("fruit_sales.txt", "r", encoding="utf-8") as f:
    lines = f.readlines()

total = 0
for line in lines[1:]:
    line = line.strip()
    if not line:
        continue
    name, num, price = line.split(",")
    amount = int(num) * float(price)
    total += amount
    if amount > 300:
        print("{}：{:.1f} 元".format(name, amount))

print("总销售额：{:.1f} 元".format(total))`,
            explain:
              "五种水果销售额均超过 300，总计 28650 元。评分点：跳过表头 3 分、split 与类型转换 5 分、条件输出 4 分、累计与总输出 3 分。",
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
    intro:
      "第二套提高卷，偏重“容易记混的细节”：负数整除、集合运算、元组解包、递归、文件编码、大模型原理。做完这套，选择题的坑基本能绕过。",
    parts: [
      {
        name: "一、单选题",
        hint: "本大题 10 小题，每小题 2 分，共 20 分。",
        type: "choice",
        score: 2,
        items: [
          {
            q: "执行下面的代码，输出是：",
            code: `s = "Python"
print(s[1:4])`,
            options: ["Pyt", "yth", "ytho", "报错"],
            answer: 1,
            explain: "切片左闭右开，[1:4] 取下标 1、2、3，即 y、t、h；下标 0 和 4 不包含在内。",
          },
          {
            q: "下面表达式的值是：",
            code: `-7 // 2`,
            options: ["-3", "-4", "3", "-3.5"],
            answer: 1,
            explain: "// 是向下取整，-3.5 向下取到 -4。注意与 int(-3.5) 的“向零截断”不同，后者得 -3。",
          },
          {
            q: "下面表达式的结果可能是：",
            code: `round(2.675, 2)`,
            options: ["2.68", "2.67", "2.7", "3.0"],
            answer: 1,
            explain:
              "2.675 在二进制浮点中实际略小于 2.675，四舍五入后得到 2.67。这是浮点精度导致的反直觉结果，比“记忆 round 规则”更可靠的理解是：浮点数不精确。",
          },
          {
            q: "已知集合 A 和 B，下面表达式的结果是：",
            code: `A = {1, 2, 3}
B = {2, 3, 4}
A ^ B`,
            options: ["{2, 3}", "{1, 4}", "{1}", "{1, 2, 3, 4}"],
            answer: 1,
            explain: "^ 是对称差，取只在一个集合中出现的元素，即 1 和 4。& 才是交集 {2, 3}。",
          },
          {
            q: "下面的循环执行后，输出是什么？",
            code: `for i in range(3):
    if i == 1:
        break
    print(i, end=" ")`,
            options: ["0 1 2 ", "0 ", "1 ", "0 1 "],
            answer: 1,
            explain: "i 为 0 时打印，i 为 1 时 break 立即结束整个循环，所以只输出 0。若是 continue，则输出 0 2。",
          },
          {
            q: "关于元组解包，下列说法正确的是：",
            code: `a, b = 3, 5`,
            options: [
              "a 得到 3、b 得到 5，右侧先构成元组再解包",
              "a 得到 5、b 得到 3",
              "该语句非法，必须写成 a = 3; b = 5",
              "a 得到元组 (3, 5)",
            ],
            answer: 0,
            explain: "右侧 3, 5 先构成元组 (3, 5)，再按位置解包给 a、b，因此 a=3、b=5。",
          },
          {
            q: "递归函数必须包含的要素是：",
            options: ["循环体", "终止条件与递推关系", "全局变量", "至少两个参数"],
            answer: 1,
            explain: "终止条件保证递归能停下来，递推关系保证问题规模不断缩小。缺任一条都会无限递归或结果错误。",
          },
          {
            q: "读取 GBK 编码的中文文件时出现 UnicodeDecodeError，正确的处理是：",
            options: [
              "改成二进制模式 'rb' 读取",
              "在 open 中指定 encoding=\"gbk\"",
              "调用 f.close() 后重试",
              "把文件改成 .csv 后缀",
            ],
            answer: 1,
            explain: "解码错误只与编码不匹配有关，指定正确编码即可。'rb' 模式读出来是字节串，仍需自行解码。",
          },
          {
            q: "遍历字典的键值对，正确的写法是：",
            options: ["for k in d:", "for v in d.values():", "for k, v in d.items():", "for k, v in d:"],
            answer: 2,
            explain: "items() 返回 (键, 值) 元组，可用 k, v 解包；直接遍历 d 只得到键，最后一个写法会因无法解包而报错。",
          },
          {
            q: "关于 Transformer 与大模型，下列说法错误的是：",
            options: [
              "自注意力机制让模型能并行处理序列并捕获长距离依赖",
              "预训练阶段常用“预测下一个 Token”的自监督任务",
              "模型参数越多，输出的事实就一定越准确",
              "大模型存在知识截止与幻觉问题",
            ],
            answer: 2,
            explain: "参数量提升的是整体能力，但不保证事实准确；幻觉恰恰是“生成合理文本”而非“检索事实”带来的固有缺陷。",
          },
        ],
      },
      {
        name: "二、程序填空",
        hint: "本大题 3 小题，每空 3 分，共 45 分。",
        type: "fill",
        score: 3,
        items: [
          {
            q: "判断一个大于 1 的整数是否为素数，并输出判断结果与试除次数。",
            code: `n = int(input("请输入一个大于 1 的整数："))

is_prime = 【1】
i = 2
count = 0

while 【2】:
    【3】
    if n % i == 0:
        【4】
        break
    i += 1

if 【5】:
    print(n, "是素数，试除", count, "次")
else:
    print(n, "不是素数，试除", count, "次")`,
            blanks: [
              { answers: ["True"], display: "True", hint: "布尔初值" },
              { answers: ["i * i <= n", "i*i<=n", "i <= n - 1", "i < n"], display: "i * i <= n", hint: "试除范围" },
              { answers: ["count += 1", "count+=1"], display: "count += 1", hint: "累计试除次数" },
              { answers: ["is_prime = False", "is_prime=False"], display: "is_prime = False", hint: "标记非素数" },
              { answers: ["is_prime"], display: "is_prime", hint: "根据标志判断" },
            ],
            full: `n = int(input("请输入一个大于 1 的整数："))

is_prime = True
i = 2
count = 0

while i * i <= n:
    count += 1
    if n % i == 0:
        is_prime = False
        break
    i += 1

if is_prime:
    print(n, "是素数，试除", count, "次")
else:
    print(n, "不是素数，试除", count, "次")`,
            explain:
              "用 i * i <= n 只需试到根号 n，比 i < n 快得多；两个写法在考场上都算对，但后者对 100 万这样的数会很慢。",
          },
          {
            q: "阅读程序：把列表中的重复项去掉、保持原顺序，再按从大到小输出。",
            code: `nums = [5, 3, 5, 7, 3, 9]

unique = 【1】
for n in nums:
    if 【2】:
        unique.append(n)

for i in range(len(unique)):
    for j in range(【3】):
        if 【4】:
            unique[j], unique[j + 1] = 【5】

print(unique)`,
            blanks: [
              { answers: ["[]", "list()"], display: "[]", hint: "空列表" },
              { answers: ["n not in unique"], display: "n not in unique", hint: "尚未收集过" },
              { answers: ["len(unique) - i - 1", "len(unique)-i-1", "len(unique) - 1 - i"], display: "len(unique) - i - 1", hint: "内层边界" },
              { answers: ["unique[j] < unique[j + 1]", "unique[j]<unique[j+1]"], display: "unique[j] < unique[j + 1]", hint: "降序比较" },
              { answers: ["unique[j + 1], unique[j]", "unique[j+1], unique[j]"], display: "unique[j + 1], unique[j]", hint: "交换写法" },
            ],
            full: `nums = [5, 3, 5, 7, 3, 9]

unique = []
for n in nums:
    if n not in unique:
        unique.append(n)

for i in range(len(unique)):
    for j in range(len(unique) - i - 1):
        if unique[j] < unique[j + 1]:
            unique[j], unique[j + 1] = unique[j + 1], unique[j]

print(unique)`,
            explain:
              "这是冒泡排序的降序版本：内层边界随外层缩小，交换用元组解包一行完成。结果 [9, 7, 5, 3]。",
          },
{
            q: "读取 article.txt，统计词频并输出出现次数最多的 3 个单词（不区分大小写，忽略常见标点）。",
            code: `with open("article.txt", "r", 【1】="utf-8") as f:
    text = f.read()

text = text.lower()
for ch in ",.!?;:":
    text = text.【2】(ch, " ")

words = text.split()
counts = {}
for w in words:
    counts[w] = counts.【3】(w, 0) + 1

items = sorted(counts.items(), key=lambda x: 【4】, reverse=True)

print("总词数：", len(words))
for w, n in items[【5】]:
    print(w, n)`,
            blanks: [
              { answers: ["encoding"], display: "encoding", hint: "编码参数" },
              { answers: ["replace"], display: "replace", hint: "把标点换成空格" },
              { answers: ["get"], display: "get", hint: "安全取计数" },
              { answers: ["x[1]", "x[1]", "item[1]"], display: "x[1]", hint: "按次数排序" },
              { answers: [":3", "0:3"], display: ":3", hint: "取前三项" },
            ],
            full: `with open("article.txt", "r", encoding="utf-8") as f:
    text = f.read()

text = text.lower()
for ch in ",.!?;:":
    text = text.replace(ch, " ")

words = text.split()
counts = {}
for w in words:
    counts[w] = counts.get(w, 0) + 1

items = sorted(counts.items(), key=lambda x: x[1], reverse=True)

print("总词数：", len(words))
for w, n in items[:3]:
    print(w, n)`,
            explain:
              "counts.get(w, 0) + 1 是词频统计的标准写法；排序键写 x[1] 表示按值（次数）排；切片 :3 取前三项。",
          },
        ],
      },
      {
        name: "三、编程题",
        hint: "本大题 2 小题，共 35 分。",
        type: "coding",
        items: [
          {
            q: "用 tkinter 编写一个简易计算器（20 分）。",
            req: [
              "两个输入框分别输入两个数。",
              "四个单选按钮选择运算：加、减、乘、除（用同一个 StringVar 保存运算符）。",
              "点击“计算”后，在标签中显示结果（保留两位小数）。",
              "除数为 0 时提示“除数不能为 0”，输入非数字时提示“请输入数字”。",
            ],
            score: 20,
            hint: "运算符可以直接作为 value 存进 StringVar，回调里用 if/elif 分派四种运算，再统一格式化输出。",
            reference: `import tkinter as tk

root = tk.Tk()
root.title("简易计算器")
root.geometry("330x360")

tk.Label(root, text="第一个数：").pack(pady=3)
ent1 = tk.Entry(root)
ent1.pack()

tk.Label(root, text="第二个数：").pack(pady=3)
ent2 = tk.Entry(root)
ent2.pack()

op = tk.StringVar()
op.set("+")

frame = tk.Frame(root)
frame.pack(pady=8)
for symbol in ["+", "-", "×", "÷"]:
    tk.Radiobutton(frame, text=symbol, variable=op, value=symbol).pack(side="left", padx=6)

result = tk.Label(root, text="等待计算", fg="blue")
result.pack(pady=12)

def calc():
    try:
        a = float(ent1.get())
        b = float(ent2.get())
    except ValueError:
        result.configure(text="请输入数字")
        return

    flag = op.get()
    if flag == "+":
        value = a + b
    elif flag == "-":
        value = a - b
    elif flag == "×":
        value = a * b
    else:
        if b == 0:
            result.configure(text="除数不能为 0")
            return
        value = a / b

    result.configure(text="结果：{:.2f}".format(value))

tk.Button(root, text="计算", command=calc).pack()

root.mainloop()`,
            explain:
              "评分点：窗口与控件 8 分；四个单选共享 variable、value 为运算符 5 分；取值的类型转换与异常处理 4 分；四种运算与除零判断 3 分。",
          },
          {
            q: "读取 attendance.csv，输出缺勤名单并写入 absent.txt（15 分）。",
            req: [
              "文件每行格式：姓名,状态，状态为“出勤”或“缺勤”，第一行为表头。",
              "统计缺勤人数，并打印所有缺勤同学的姓名。",
              "把缺勤名单逐行写入 absent.txt。",
              "同时输出出勤率（保留一位小数的百分数）。",
            ],
            files: {
              "attendance.csv": "姓名,状态\n小林,出勤\n小周,缺勤\n小吴,出勤\n小郑,缺勤\n小冯,出勤\n",
            },
            score: 15,
            hint: "用两个计数器分别统计总人数和缺勤人数；写文件时记得每行补 \\n。",
            reference: `with open("attendance.csv", "r", encoding="utf-8") as f:
    lines = f.readlines()

total = 0
absent = []

for line in lines[1:]:
    line = line.strip()
    if not line:
        continue
    name, status = line.split(",")
    total += 1
    if status == "缺勤":
        absent.append(name)

print("缺勤人数：", len(absent))
print("缺勤名单：", "、".join(absent))
print("出勤率：{:.1%}".format((total - len(absent)) / total))

with open("absent.txt", "w", encoding="utf-8") as out:
    for name in absent:
        out.write(name + "\\n")`,
            explain:
              "评分点：跳过表头 3 分；split 与条件筛选 5 分；缺勤名单写入文件 4 分；出勤率计算与格式化 3 分。出勤率 3/5 = 60.0%。",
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
    intro:
      "第三套提高卷，把范围拉到全课程：计算思维、进制、编码、容器、循环、文件、GUI、提示工程各来一点，适合考前最后一次全面体检。",
    parts: [
      {
        name: "一、单选题",
        hint: "本大题 10 小题，每小题 2 分，共 20 分。",
        type: "choice",
        score: 2,
        items: [
          {
            q: "计算思维操作性定义的正确顺序是：",
            options: [
              "编程实现 → 抽象建模 → 问题描述 → 算法设计 → 评价",
              "问题描述 → 抽象建模 → 算法设计 → 编程实现 → 评价",
              "抽象建模 → 问题描述 → 编程实现 → 算法设计 → 评价",
              "问题描述 → 算法设计 → 抽象建模 → 评价 → 编程实现",
            ],
            answer: 1,
            explain: "先描述问题，再抽象建模，然后选择算法，接着编程实现，最后评价结果；失败则回到出问题的环节。",
          },
          {
            q: "二进制小数 0.101 对应的十进制值是：",
            options: ["0.625", "0.5", "0.75", "0.125"],
            answer: 0,
            explain: "1×2⁻¹ + 0×2⁻² + 1×2⁻³ = 0.5 + 0 + 0.125 = 0.625。",
          },
          {
            q: "已知字符 a 的 Unicode 码点为 97，下面表达式的结果是：",
            code: `chr(ord("a") + 3)`,
            options: ["'c'", "'d'", "100", "'A'"],
            answer: 1,
            explain: "97 + 3 = 100，chr(100) 是 'd'。大小写之差是 32，与这里的 3 无关。",
          },
          {
            q: "下面表达式的值是：",
            code: `len("{:>8.2f}".format(3.14159))`,
            options: ["5", "8", "6", "4"],
            answer: 1,
            explain:
              "格式规定宽度 8、保留两位小数，输出“    3.14”（3 个空格 + 4 个字符），总长度正好是 8。宽度指总字符数。",
          },
          {
            q: "执行下面的代码，结果是：",
            code: `ls = [1, 2]
ls.extend([3, 4])
print(len(ls))`,
            options: ["2", "3", "4", "报错"],
            answer: 2,
            explain: "extend 把另一个序列的元素逐个摊开加入，列表变成 [1, 2, 3, 4]，长度为 4。若是 append，则长度为 3。",
          },
          {
            q: "下面的代码输出什么？",
            code: `for i in range(2):
    for j in range(3):
        if j == 1:
            break
        print(i, j)`,
            options: ["0 0 与 1 0", "0 0 与 0 1 与 1 0 与 1 1", "0 0", "报错"],
            answer: 0,
            explain: "内层 j 为 0 时打印，j 为 1 时 break 跳出内层；外层继续，i=1 时同样只打印 (1, 0)。break 只影响内层循环。",
          },
          {
            q: "在函数内部修改全局变量，必须使用的关键字是：",
            options: ["global", "nonlocal", "public", "static"],
            answer: 0,
            explain:
              "global 声明该名字指向全局变量。nonlocal 用于嵌套函数中修改外层函数的变量；public 与 static 不是 Python 关键字。",
          },
          {
            q: "在 Python 中，使用下面的代码打开文件，主要好处是：",
            code: `with open("data.txt", "r", encoding="utf-8") as f:
    data = f.read()`,
            options: [
              "运行速度更快",
              "代码块结束时自动关闭文件，异常时也能关闭",
              "可以同时读写二进制文件",
              "自动处理编码问题",
            ],
            answer: 1,
            explain:
              "with 是上下文管理器，退出代码块时自动调用 close()，即使中途抛异常也不遗漏。编码仍需显式指定。",
          },
          {
            q: "要让三个单选按钮成为互斥的一组，正确的做法是：",
            options: [
              "给它们相同的 text",
              "给它们相同的 variable、不同的 value",
              "给它们不同的 variable、相同的 value",
              "把它们放进同一个 Label",
            ],
            answer: 1,
            explain: "同组共享一个控制变量，各自 value 不同；选中某项时变量等于该项的 value。",
          },
          {
            q: "关于机器学习中的监督学习与无监督学习，下列说法正确的是：",
            options: [
              "监督学习使用带标签的数据，无监督学习使用无标签的数据",
              "监督学习只能处理图像，无监督学习只能处理文本",
              "无监督学习必须为每个样本人工标注类别",
              "聚类是典型的监督学习任务",
            ],
            answer: 0,
            explain: "监督学习依靠带标签的数据学习输入与输出的映射，如分类和回归；无监督学习面对无标签数据，自动发现结构，如聚类和降维。",
          },
        ],
      },
      {
        name: "二、程序填空",
        hint: "本大题 3 小题，每空 3 分，共 45 分。",
        type: "fill",
        score: 3,
        items: [
          {
            q: "输出九九乘法表的下三角形式（第 i 行有 i 个算式）。",
            code: `for i in range(1, 10):
    for j in range(1, 【1】):
        print("{}*{}={:<3}".format(j, i, 【2】), end="")
    【3】

total = 0
for i in range(【4】):
    total += 【5】
print("算式总数：", total)`,
            blanks: [
              { answers: ["i + 1", "i+1"], display: "i + 1", hint: "每行 i 个" },
              { answers: ["i * j", "i*j", "j * i"], display: "i * j", hint: "乘积" },
              { answers: ["print()"], display: "print()", hint: "换行" },
              { answers: ["1, 10", "1,10"], display: "1, 10", hint: "从 1 到 9" },
              { answers: ["i"], display: "i", hint: "第 i 行有 i 个" },
            ],
            full: `for i in range(1, 10):
    for j in range(1, i + 1):
        print("{}*{}={:<3}".format(j, i, i * j), end="")
    print()

total = 0
for i in range(1, 10):
    total += i
print("算式总数：", total)`,
            explain:
              "内层 range(1, i + 1) 保证第 i 行有 i 个算式；end=\"\" 让同一行的算式连在一起，外层每轮用 print() 换行。",
          },
          {
            q: "输出斐波那契数列的前 10 项，并求它们的和。",
            code: `a, b = 1, 1
fibs = 【1】

for i in range(10):
    fibs.append(【2】)
    a, b = 【3】

print(fibs)
print("和：", 【4】)
print("第 10 项：", fibs【5】)`,
            blanks: [
              { answers: ["[]", "list()"], display: "[]", hint: "空列表" },
              { answers: ["a"], display: "a", hint: "当前项" },
              { answers: ["b, a + b", "b,a+b"], display: "b, a + b", hint: "向后滑动" },
              { answers: ["sum(fibs)"], display: "sum(fibs)", hint: "求和函数" },
              { answers: ["[-1]", "[9]"], display: "[-1]", hint: "最后一项" },
            ],
            full: `a, b = 1, 1
fibs = []

for i in range(10):
    fibs.append(a)
    a, b = b, a + b

print(fibs)
print("和：", sum(fibs))
print("第 10 项：", fibs[-1])`,
            explain:
              "a, b = b, a + b 一行完成“滑动窗口”，是斐波那契的经典写法。前 10 项和是 143，第 10 项是 55。",
          },
          {
            q: "读取 scores.txt（每行“姓名,分数”），按等级统计人数并把统计结果写入 result.txt。",
            code: `with open("scores.txt", "r", encoding="utf-8") as f:
    lines = 【1】

dist = {"优秀": 0, "及格": 0, "不及格": 0}

for line in lines:
    line = line.strip()
    if 【2】:
        continue
    name, score = line.split(",")
    score = int(score)

    if score >= 90:
        level = "优秀"
    elif score >= 60:
        level = "及格"
    else:
        level = "不及格"

    dist【3】 += 1

with open("result.txt", "w", encoding="utf-8") as out:
    for k, v in dist.items():
        out.write("{}:{}\\\\n".format(【4】))
        print(k, v)

print("总人数：", 【5】)`,
            blanks: [
              { answers: ["f.readlines()", "f.readlines ()"], display: "f.readlines()", hint: "读取所有行" },
              { answers: ["not line"], display: "not line", hint: "跳过空行" },
              { answers: ["[level]"], display: "[level]", hint: "按等级计数" },
              { answers: ["k, v"], display: "k, v", hint: "键与值" },
              { answers: ["sum(dist.values())", "len(lines)"], display: "sum(dist.values())", hint: "各档之和" },
            ],
            full: `with open("scores.txt", "r", encoding="utf-8") as f:
    lines = f.readlines()

dist = {"优秀": 0, "及格": 0, "不及格": 0}

for line in lines:
    line = line.strip()
    if not line:
        continue
    name, score = line.split(",")
    score = int(score)

    if score >= 90:
        level = "优秀"
    elif score >= 60:
        level = "及格"
    else:
        level = "不及格"

    dist[level] += 1

with open("result.txt", "w", encoding="utf-8") as out:
    for k, v in dist.items():
        out.write("{}:{}\\n".format(k, v))
        print(k, v)

print("总人数：", sum(dist.values()))`,
            explain:
              "dist[level] += 1 是“按类别计数”的通用写法；写文件时格式串里的 \\n 不能省；总人数用各档求和最稳妥。",
          },
        ],
      },
      {
        name: "三、编程题",
        hint: "本大题 2 小题，共 35 分。",
        type: "coding",
        items: [
          {
            q: "用 tkinter 编写学生成绩等级判定程序（20 分）。",
            req: [
              "窗口标题“成绩等级”，大小 340×220。",
              "输入框录入分数，按钮“判定”，结果标签显示等级。",
              "等级规则：≥90 优秀，≥80 良好，≥60 及格，其余不及格；分数不在 0~100 时提示“分数无效”。",
              "输入非数字时提示“请输入数字”。",
            ],
            score: 20,
            hint: "把 tick 判断写成“先排除非法，再从严到宽”的顺序，避免条件顺序写反。",
            reference: `import tkinter as tk

root = tk.Tk()
root.title("成绩等级")
root.geometry("340x220")

tk.Label(root, text="请输入分数（0-100）：").pack(pady=8)

ent = tk.Entry(root)
ent.pack()

result = tk.Label(root, text="等待判定", fg="blue")
result.pack(pady=16)

def judge():
    try:
        s = float(ent.get())
    except ValueError:
        result.configure(text="请输入数字")
        return

    if s < 0 or s > 100:
        result.configure(text="分数无效")
    elif s >= 90:
        result.configure(text="等级：优秀")
    elif s >= 80:
        result.configure(text="等级：良好")
    elif s >= 60:
        result.configure(text="等级：及格")
    else:
        result.configure(text="等级：不及格")

tk.Button(root, text="判定", command=judge).pack()

root.mainloop()`,
            explain: "评分点：骨架 6 分、控件 5 分、输入转换与异常 4 分、区间判断顺序正确 5 分。",
          },
          {
            q: "读取 logs.txt，统计每个关键词出现的次数，并把结果写入 summary.txt（15 分）。",
            req: [
              "logs.txt 每行一条记录，关键词之间用空格分隔。",
              "用字典统计每个关键词出现的总次数。",
              "按次数从高到低输出前 5 个关键词及次数。",
              "把全部统计结果写入 summary.txt，每行“关键词,次数”。",
            ],
            files: {
              "logs.txt": "login error timeout\nlogin success\nlogin timeout timeout\nerror error login\nsuccess login success timeout\n",
            },
            score: 15,
            hint: "先 split 再计数；排序用 sorted(items, key=lambda x: x[1], reverse=True)，切片取前 5。",
            reference: `counts = {}

with open("logs.txt", "r", encoding="utf-8") as f:
    for line in f:
        line = line.strip()
        if not line:
            continue
        for word in line.split():
            counts[word] = counts.get(word, 0) + 1

items = sorted(counts.items(), key=lambda x: x[1], reverse=True)

print("前 5 名：")
for word, n in items[:5]:
    print(word, n)

with open("summary.txt", "w", encoding="utf-8") as out:
    for word, n in items:
        out.write("{},{}\\n".format(word, n))`,
            explain:
              "评分点：读文件 3 分、双层拆分与计数 5 分、排序 4 分、输出与写文件 3 分。排序后写文件要遍历 items，而不是 counts。",
          },
        ],
      },
    ],
  },
];