/* 第 6 章补充讲解：文件与数据分析 */
module.exports = {
  file: "files.js",
  title: "第 6 章：文件与数据分析",
  topics: [
    {
      index: 0,
      blocks: [
        {
          h: "五、文本文件与二进制文件",
          p: [
            "文本文件里存的是“字符经过编码后的字节”，打开时 Python 会按 encoding 帮你解码成字符串；二进制文件（图片、音频、压缩包）没有字符概念，必须用 'rb' 模式按字节读。",
            "判断标准很简单：能用记事本看懂的是文本文件。考试只考文本文件，但要知道 mp3、jpg 不能用 'r' 打开。",
          ],
          table: {
            head: ["类型", "打开模式", "读到的东西", "典型文件"],
            rows: [
              ["文本文件", "'r' / 'w'", "str", ".txt、.csv、.py"],
              ["二进制文件", "'rb' / 'wb'", "bytes", ".jpg、.mp3、.xlsx"],
            ],
          },
        },
        {
          h: "六、编码报错怎么读、怎么修",
          p: [
            "最常见的一条报错是 UnicodeDecodeError: 'gbk' codec can't decode byte...。它说的是：文件实际是 UTF-8 存的，但程序按 GBK 去解，解不通。",
            "解决办法就是把 encoding 写对：open(path, 'r', encoding='utf-8')。Windows 上默认编码常是 GBK，所以在 Windows 上跑别人的 UTF-8 文件特别容易撞这个错。",
          ],
          code: `# 报错示例（Windows 上打开 UTF-8 文件）
# open("data.txt", "r")   # 可能抛 UnicodeDecodeError

# 正确写法：显式声明编码
with open("data.txt", "r", encoding="utf-8") as f:
    print(f.read())

# 实在不确定编码时，可以忽略无法解码的字节（会丢字，慎用）
# open("data.txt", "r", encoding="utf-8", errors="ignore")`,
          note:
            "还有一条对称的错：UnicodeEncodeError，出现在写入时，原因一样——写入的编码装不下这个字符。",
        },
      ],
      exercises: [
        {
          kind: "choice",
          prompt: "在 Windows 上打开一个 UTF-8 编码的文本文件，却出现 UnicodeDecodeError，最可能的原因是：",
          options: [
            "文件路径写错了",
            "打开时没有指定 encoding='utf-8'，程序用了系统默认编码",
            "文件被别的程序占用",
            "文件太大，内存不够",
          ],
          answer: 1,
          explain:
            "解码错误的根源是“用错编码去解”。显式写 encoding='utf-8' 就能解决。路径错会报 FileNotFoundError，占用会报 PermissionError。",
        },
      ],
    },
    {
      index: 1,
      blocks: [
        {
          h: "五、模式组合：加号与 b 的含义",
          p: [
            "基础模式只有三个：r 读、w 写（清空重写）、a 追加。在此基础上可以加 +（可读可写）或 b（二进制）。",
            "考试真正会考的是 r / w / a 三者的差别，尤其是 w 会清空原文件这一点——很多人以为 w 是“在后面接着写”。",
          ],
          table: {
            head: ["模式", "文件不存在", "文件已存在", "能否读", "能否写"],
            rows: [
              ["'r'", "FileNotFoundError", "从头读", "能", "不能"],
              ["'w'", "新建", "清空后写", "不能", "能"],
              ["'a'", "新建", "末尾追加", "不能", "能"],
              ["'r+'", "FileNotFoundError", "可读可写，指针在开头", "能", "能"],
              ["'w+'", "新建", "清空后读写", "能", "能"],
              ["'a+'", "新建", "追加并可读", "能", "能"],
            ],
          },
          note:
            "判断“原内容会不会丢”，只看一点：模式里有没有 w。有 w 就一定清空。",
        },
        {
          h: "六、路径：相对路径相对的是谁",
          p: [
            "相对路径的“相对”，指的是程序运行时的工作目录，不是 .py 文件所在的目录。在 IDE 里跑和在命令行里跑，工作目录可能不同，这也是“我这里能跑，你那里报错”的常见原因。",
            "最稳的写法是把路径写全（绝对路径），或者用 os.path.join 拼接，并用 os.path.exists 先判断文件在不在。",
          ],
          code: `import os

print(os.getcwd())                     # 当前工作目录

path = os.path.join("data", "scores.txt")
print(path)                            # data\\scores.txt

if os.path.exists(path):
    with open(path, "r", encoding="utf-8") as f:
        print(f.read())
else:
    print("文件不存在：", path)`,
          note:
            "Windows 路径里的反斜杠要转义或写原始字符串：r\"C:\\data\\a.txt\"。用 / 也可以，Python 在 Windows 上认。",
        },
      ],
      exercises: [
        {
          kind: "choice",
          prompt: "以 'w' 模式打开一个已有内容的文件，结果是：",
          options: [
            "原内容保留，新内容追加在后面",
            "原内容被清空，从头开始写",
            "报错，因为文件已存在",
            "原内容保留，但只能读不能写",
          ],
          answer: 1,
          explain:
            "'w' 是覆盖写：打开瞬间文件就被清空，即使你一个字都没写，原内容也已经没了。要保留原内容必须用 'a'。",
        },
      ],
    },
    {
      index: 2,
      blocks: [
        {
          h: "五、四种读法的选择表",
          p: [
            "同一个文件有四种读法，选哪种取决于“你要怎么用这些数据”。下面按用途给出结论，考试时照着选不会错。",
          ],
          table: {
            head: ["方法", "返回", "适合", "注意"],
            rows: [
              ["read()", "一个长字符串", "整个文件一起处理（如词频）", "大文件占内存"],
              ["readlines()", "字符串列表，每行一项", "要按下标取某几行", "每项带 \\n"],
              ["for line in f", "每次一行字符串", "逐行统计，最常用", "同样带 \\n，要 strip"],
              ["readline()", "一行字符串", "只读前几行", "需要自己控制指针"],
            ],
          },
          note:
            "不管用哪种，行末的 \\n 都还在。要么 strip() 掉，要么 split() 时顺带处理，否则最后一行和前面的长度会不一致。",
        },
        {
          h: "六、逐行处理的完整套路",
          p: [
            "绝大多数文件题的结构都是：打开 → 循环每一行 → 清洗 → 计算 → 输出。把清洗放在循环第一行，后面就不用反复处理。",
          ],
          code: `count = 0
total = 0

with open("scores.txt", "r", encoding="utf-8") as f:
    for line in f:
        line = line.strip()          # 去掉换行与首尾空格
        if not line:                 # 跳过空行
            continue
        parts = line.split(",")
        score = int(parts[1])
        count += 1
        total += score

print("人数：", count)
print("平均分：{:.2f}".format(total / count))`,
          files: {
            "scores.txt": "小林,92\n小周,88\n小吴,95\n",
          },
          note:
            "先 strip 再 split，是文件题的第一条纪律。顺序写反，最后一项会带着 \\n，转 int 必然报错。",
        },
      ],
      exercises: [
        {
          kind: "output",
          prompt: "文件 data.txt 内容如下，运行程序后输出什么？",
          code: `with open("data.txt", "r", encoding="utf-8") as f:
    lines = f.readlines()

print(len(lines))
print(len(lines[0]), len(lines[0].strip()))`,
          files: {
            "data.txt": "abc\ndef\n",
          },
          expected: "2\n4 3",
          explain:
            "文件里有两行，readlines 得到两个元素。lines[0] 是 \"abc\\n\"，长度 4；strip 去掉换行后是 \"abc\"，长度 3。这个差值就是 \\n 的痕迹。",
        },
      ],
    },
    {
      index: 3,
      blocks: [
        {
          h: "五、CSV 的两种解析写法",
          p: [
            "课程作业里最常见的是用 split(\",\") 手工切分，简单直接；标准做法是用 csv 模块，它能正确处理字段里带逗号、带引号的情况。",
            "考试写 split 完全没问题，但要记得先 strip，并且字段数不对时要有判断（比如 if len(parts) < 3: continue）。",
          ],
          code: `# 写法一：split（考试常用）
with open("scores.csv", "r", encoding="utf-8") as f:
    for line in f:
        parts = line.strip().split(",")
        print(parts)

# 写法二：csv 模块（更稳）
import csv

with open("scores.csv", "r", encoding="utf-8") as f:
    reader = csv.reader(f)
    for row in reader:
        print(row)`,
          files: {
            "scores.csv": "姓名,语文,数学\n小林,92,88\n小周,85,90\n",
          },
        },
        {
          h: "六、脏数据清单：拿到文件先检查这五项",
          p: [
            "真实数据从来不干净。做题时按这五项过一遍，能挡掉大部分异常。",
          ],
          list: [
            "空行：strip 后为空就 continue，否则 split 得到 ['']，转数字报错。",
            "表头：第一行是列名，统计时要跳过（可以先用一次 readline 吃掉）。",
            "多余空格：\" 92\" 直接 int 会 ValueError，要先 strip。",
            "缺列：某行只有两个字段时，取 parts[2] 会 IndexError，用长度判断兜住。",
            "编码：中文乱码或 UnicodeDecodeError，检查 encoding='utf-8'。",
          ],
          code: `with open("scores.csv", "r", encoding="utf-8") as f:
    header = f.readline()            # 先吃掉表头
    for line in f:
        line = line.strip()
        if not line:
            continue
        parts = [p.strip() for p in line.split(",")]
        if len(parts) < 3:
            continue                 # 缺列就跳过
        print(parts[0], int(parts[1]) + int(parts[2]))`,
          files: {
            "scores.csv": "姓名,语文,数学\n小林,92,88\n\n小周, 85 , 90\n坏行,1\n",
          },
        },
      ],
      exercises: [
        {
          kind: "output",
          prompt:
            "文件 scores.csv 内容如下，运行程序后输出什么？（注意表头、空行与缺列的处理）",
          code: `with open("scores.csv", "r", encoding="utf-8") as f:
    header = f.readline()
    n = 0
    for line in f:
        line = line.strip()
        if not line:
            continue
        parts = [p.strip() for p in line.split(",")]
        if len(parts) < 3:
            continue
        n += 1
print(n)`,
          files: {
            "scores.csv": "姓名,语文,数学\n小林,92,88\n\n小周, 85 , 90\n坏行,1\n",
          },
          expected: "2",
          explain:
            "表头被 readline 吃掉；空行被 continue 跳过；小林、小周两行合法，各计 1；“坏行,1”只有两列，被长度判断挡掉。所以 n = 2。",
        },
      ],
    },
    {
      index: 4,
      blocks: [
        {
          h: "五、写入中文必须指定 encoding",
          p: [
            "写文件和读文件一样，编码要显式声明。不写 encoding 时，Windows 会用 GBK 写，别人用 UTF-8 打开就乱码。",
            "另一个细节：写入的内容必须全是字符串。数字要先 str() 或 format 成字符串，否则 TypeError: write() argument must be str。",
          ],
          code: `rows = [("小林", 92), ("小周", 88)]

with open("out.txt", "w", encoding="utf-8") as f:
    for name, score in rows:
        f.write("{}：{} 分\\n".format(name, score))

with open("out.txt", "r", encoding="utf-8") as f:
    print(f.read())`,
          note:
            "f.write(92) 报 TypeError；要么 f.write(str(92))，要么 f.write(\"{}\\n\".format(92))。",
        },
        {
          h: "六、覆盖写与追加写：日志场景的对比",
          p: [
            "'w' 每次运行都从零开始，适合“生成结果文件”；'a' 每次都接在末尾，适合“记日志、累计记录”。",
            "判断题目要哪种，看一句话：结果文件里该不该有上一次的内容。不该有就用 w，该有就用 a。",
          ],
          code: `# 追加：连跑两次，文件里会有两行
with open("log.txt", "a", encoding="utf-8") as f:
    f.write("程序运行了一次\\n")

# 覆盖：连跑两次，文件里只有一行
with open("result.txt", "w", encoding="utf-8") as f:
    f.write("最新结果\\n")

with open("log.txt", "r", encoding="utf-8") as f:
    print(f.read())`,
          note:
            "同时要读又要写，别用 'w' 打开后再读——内容已经被清空了。要么分两次打开，要么用 'r+'。",
        },
      ],
      exercises: [
        {
          kind: "output",
          prompt: "运行下面的程序，输出什么？",
          code: `with open("t.txt", "w", encoding="utf-8") as f:
    f.write("A")

with open("t.txt", "a", encoding="utf-8") as f:
    f.write("B")

with open("t.txt", "r", encoding="utf-8") as f:
    print(f.read())`,
          expected: "AB",
          explain:
            "第一次 'w' 写入 A（文件里只有 A）；第二次 'a' 在末尾追加 B，得到 AB；最后读出来打印。两段内容之间没有换行，因为 write 不会自动加。",
        },
      ],
    },
    {
      index: 5,
      blocks: [
        {
          h: "五、一份成绩表的完整分析脚本",
          p: [
            "把前面所有零件拼起来，就是一道标准的 15 分文件题：读文件、算总分与平均、找最高分、统计及格人数、按格式输出。",
            "注意这里的顺序：一边读一边算（累加、比较），最后统一输出。不要读一遍找最高、再读一遍算平均。",
          ],
          code: `scores = []

with open("scores.txt", "r", encoding="utf-8") as f:
    for line in f:
        line = line.strip()
        if not line:
            continue
        name, score = line.split(",")
        scores.append((name, int(score)))

total = 0
best = scores[0]
passed = 0

for name, score in scores:
    total += score
    if score > best[1]:
        best = (name, score)
    if score >= 60:
        passed += 1

print("人数：", len(scores))
print("总分：", total)
print("平均：{:.2f}".format(total / len(scores)))
print("最高：{} {} 分".format(best[0], best[1]))
print("及格人数：", passed)`,
          files: {
            "scores.txt": "小林,92\n小周,58\n小吴,95\n小陈,73\n",
          },
        },
        {
          h: "六、输出排版：让结果像一张表",
          p: [
            "多行输出时，用格式控制标记把列对齐，比用空格硬凑专业得多。常用组合是左对齐 {: <8} 配右对齐 {:>6.1f}。",
            "如果题目给了样张输出，一定照着样张的宽度和分隔符写，多一个空格都可能被判错。",
          ],
          code: `rows = [("小林", 92), ("小周", 88), ("小吴", 95)]
total = sum(score for _, score in rows)

print("{:<8}{:>6}".format("姓名", "分数"))
for name, score in rows:
    print("{:<8}{:>6}".format(name, score))
print("{:<8}{:>6.1f}".format("平均", total / len(rows)))`,
          note:
            "中文在不同字体下宽度不一致，对齐可能看起来歪，但字符数是对的。判分看字符，不看像素。",
        },
      ],
      exercises: [
        {
          kind: "output",
          prompt:
            "文件 scores.txt 内容如下，运行程序后输出什么？（第三行是格式化结果，保留两位小数）",
          code: `total = 0
n = 0

with open("scores.txt", "r", encoding="utf-8") as f:
    for line in f:
        line = line.strip()
        if not line:
            continue
        name, score = line.split(",")
        total += int(score)
        n += 1

print(n)
print(total)
print("{:.2f}".format(total / n))`,
          files: {
            "scores.txt": "小林,92\n小周,58\n小吴,95\n",
          },
          expected: "3\n245\n81.67",
          explain:
            "三行数据，人数 3；总分 92 + 58 + 95 = 245；平均 245 / 3 = 81.666…，保留两位小数得 81.67。",
        },
      ],
    },
  ],
};