/* 每个细分知识点的练习均按课程语法范围编写。 */
window.PY_TOPIC_PRACTICE = {
  io: [
    {
      choice: ["输入—处理—输出程序的三个阶段按什么顺序组织？", ["输出→输入→处理", "输入→处理→输出", "处理→输出→输入", "输入→输出→处理"], 1],
      fill: ["读取键盘输入的函数是：", `name = ______("姓名：")`, "input"],
      output: ["输入“东华”后，依次打印哪两行？", `name = input("姓名：")
print(name)
print("欢迎")`, "东华\n欢迎", "东华"],
      coding: ["读取一个整数，计算它的两倍并输出。", `number = eval(input("整数："))
# 计算并输出两倍结果`, `number = eval(input("整数："))
result = number * 2
print(result)`, "6"],
    },
    {
      choice: ["输入文本“2 + 3”并希望按数值表达式计算，应选哪种课堂写法？", ["int(input())", "str(input())", "eval(input())", "type(input())"], 2],
      fill: ["把用户输入的数字表达式转换为相应数值：", `number = ______(input("输入数字："))`, "eval"],
      output: ["输入 2 + 3 后，程序会打印什么？", `number = eval(input("算式："))
print(number * 2)`, "10", "2 + 3"],
      coding: ["读取一个简单算式并输出其计算结果。", `expression = input("算式：")
# 将输入表达式转换为数值并输出`, `expression = input("算式：")
result = eval(expression)
print(result)`, "6*7"],
    },
    {
      choice: ["关于 Python 变量名和赋值，哪项正确？", ["变量必须预先声明类型", "变量名区分大小写", "变量名可以以数字开头", "变量名可以使用保留字"], 1],
      fill: ["把变量 score 当前绑定对象的类型显示出来，使用：", `score = 80
print(______(score))`, "type"],
      output: ["变量依次绑定整数和字符串后，type(score) 会打印什么？", `score = 80
score = "80"
print(type(score))`, "<class 'str'>"],
      coding: ["依次把整数与文本赋给 score，分别打印这两个值的类型。", `score = 80
# 打印第一次赋值的类型
score = "80"
# 打印第二次赋值的类型`, `score = 80
print(type(score))
score = "80"
print(type(score))`],
    },
    {
      choice: ["执行下面的程序后，total 最后是多少？", ["7", "3", "4", "12"], 0, `total = 3
price = 4
total = total + price
print(total)`],
      fill: ["把右边计算出的和重新赋值给 total，补上累加运算符：", `total = 3
total ____ 4`, "+"],
      output: ["程序最后输出什么？", `a = 3
b = 5
a, b = b, a
print(a + b)`, "8"],
      coding: ["给定整数 a、b，交换两个变量的值后输出它们。", `a = 3
b = 5
# 交换并输出 a、b`, `a = 3
b = 5
a, b = b, a
print(a, b)`],
    },
    {
      choice: ["print 用逗号分隔多个输出对象时，默认会怎样？", ["输出逗号", "自动加一个空格", "自动换行且不加空格", "直接报错"], 1, `print("东华", "大学")`],
      fill: ["字符串模板中用于插入 name 变量的格式标记是：", `name = "小林"
print("你好，______".format(name))`, "{}"],
      output: ["程序会输出什么？", `name = "小林"
score = 92.456
print("{}, {:.1f}".format(name, score))`, "小林, 92.5"],
      coding: ["读取姓名和成绩，使用 format() 输出“姓名：成绩分”，成绩保留一位小数。", `name = input("姓名：")
score = eval(input("成绩："))
# 使用 format() 格式化输出`, `name = input("姓名：")
score = eval(input("成绩："))
print("姓名：{}，成绩：{:.1f}分".format(name, score))`, "小林\n92.46"],
    },
    {
      choice: ["print(..., end='') 中的 end 参数用来设置什么？", ["每个对象的类型", "输出结尾的内容", "列表排序方式", "字符串索引"], 1],
      fill: ["补全代码，使输出结果为“秋季/学期”：", `print("秋季{}学期".format("______"))`, `"/"`],
      output: ["两次 print 的内容如何显示？", `print("A", end="-")
print("B")`, "A-B"],
      coding: ["使用一次 print 输出 red 和 blue，中间以逗号分隔，并让下一次输出接在同一行的井号后。", `# 一次性输出 red,blue 并让下一次输出接在同一行
# 下一次输出字符串 "#"`, `print("red" + "," + "blue", end="")
print("#")`, ""],
    },
  ],
  types: [
    {
      choice: ["运行下面的代码，两个运算结果依次是什么？", ["3 和 1", "3.5 和 1", "1 和 3", "3 和 0"], 0, `print(7 // 2, 7 % 2)`],
      fill: ["将数字文本转为浮点数的函数名是：", `value = ______("3.5")`, "float"],
      output: ["依次输出除法、整除、取余结果：", `print(7 / 2)
print(7 // 2)
print(7 % 2)`, "3.5\n3\n1"],
      coding: ["读取半径，使用圆面积公式计算面积并保留两位小数。", `radius = float(input("半径："))
# 计算并格式化输出圆面积`, `radius = float(input("半径："))
area = 3.14 * radius * radius
print("{:.2f}".format(area))`, "2"],
    },
    {
      choice: ["运行下面的代码，切片结果中是否包含索引 4 对应的字符？", ["包含索引 4", "不包含索引 4", "仅当起点为 0 时包含", "切片不支持数字索引"], 1, `text = "Python"
print(text[1:4])`],
      fill: ["获取序列长度的内置函数是：", `print(______("Python"))`, "len"],
      output: ["结果依次是什么？", `text = "Python"
print(text[-1])
print(text[1:4])
print(text.upper())`, "n\nyth\nPYTHON"],
      coding: ["将给定英文单词转换为大写，打印第一个字符和字符串长度。", `word = "python"
# 完成大小写转换、索引与长度输出`, `word = "python"
word = word.upper()
print(word[0])
print(len(word))`],
    },
    {
      choice: ["关于 append() 与 insert()，哪项描述正确？", ["append 会自动排序", "insert 只能把元素加到列表末尾", "append 把元素加到末尾，insert 在指定位置插入元素", "二者都创建新列表"], 2],
      fill: ["将数值 4 追加到列表末尾，使用列表方法：", `values = [1, 2, 3]
values.______(4)`, "append"],
      output: ["执行追加和切片后依次输出什么？", `values = [2, 4, 6]
values.append(8)
print(values)
print(values[1:3])`, "[2, 4, 6, 8]\n[4, 6]"],
      coding: ["将列表中不及格分数替换为 60，并打印修改后的列表。", `scores = [58, 76, 49]
# 使用索引逐项修改不及格的分数`, `scores = [58, 76, 49]
for i in range(len(scores)):
    if scores[i] < 60:
        scores[i] = 60
print(scores)`],
    },
    {
      choice: ["下列哪个写法创建了只有一个元素的元组？", ["(5)", "[5]", "{5}", "(5,)"], 3],
      fill: ["通过逗号让单个数据成为一个元素的元组：", `point = (5______)`, ",)"],
      output: ["解包元组后，print(x, y) 的结果是？", `point = (3, 8)
x, y = point
print(x, y)`, "3 8"],
      coding: ["建立由姓名和分数组成的元组，通过解包分别打印姓名与成绩。", `record = ("小林", 92)
# 解包后逐行输出两个元素`, `record = ("小林", 92)
name, score = record
print(name)
print(score)`],
    },
    {
      choice: ["创建空集合应使用哪种写法？", ["{}", "set()", "[]", "()"], 1],
      fill: ["从序列中移除重复元素的集合构造函数是：", `values = [1, 1, 2]
unique = ______(values)`, "set"],
      output: ["两个集合的交集里有哪些元素？", `first = {1, 2, 3}
second = {2, 3, 4}
print(first & second)`, "{2, 3}"],
      coding: ["从名单中去除重复姓名，并输出去重后的元素个数。", `names = ["小林", "小周", "小林"]
# 建立集合并输出元素个数`, `names = ["小林", "小周", "小林"]
unique_names = set(names)
print(len(unique_names))`],
    },
    {
      choice: ["访问可能不存在的字典键并提供默认值，合适的写法是？", ["d.get(key, default)", "d.add(key)", "d.sort()", "d[default]"], 0, `scores = {"小林": 92}
print(scores.get("小周", 0))`],
      fill: ["同时取出字典中的键和值进行循环，常用的方法是：", `for name, score in scores.______():
    print(name, score)`, "items"],
      output: ["执行更新后，两次输出是什么？", `scores = {"小林": 90}
scores["小林"] = scores["小林"] + 2
print(scores["小林"])
print(scores.get("小周", 0))`, "92\n0"],
      coding: ["创建姓名—成绩字典，将“小周”的成绩加入字典并输出其成绩。", `scores = {"小林": 92}
# 将“小周”的成绩加入字典并打印`, `scores = {"小林": 92}
scores["小周"] = 88
print(scores["小周"])`],
    },
    {
      choice: ["需要按位置访问并修改有序元素时，最合适的容器是？", ["set", "list", "dict", "仅 tuple"], 1],
      fill: ["原地升序排列列表的方法名是：", `numbers = [3, 1, 2]
numbers.______()
print(numbers)`, "sort"],
      output: ["下面依次输出什么？", `items = [3, 1, 2]
items.sort()
print(items)
items.append(4)
print(items[-1])`, "[1, 2, 3]\n4"],
      coding: ["保留列表中大于等于 60 的成绩，并输出保留的名单。", `scores = [55, 76, 91, 48]
passed = []
# 循环筛选并输出 passed`, `scores = [55, 76, 91, 48]
passed = []
for score in scores:
    if score >= 60:
        passed.append(score)
print(passed)`],
    },
  ],
  control: [
    {
      choice: ["运行下面的程序，判断结果为何？", ["True", "False", "80", "程序无法运行"], 0, `score = 80
has_name = True
print(score >= 60 and has_name)`],
      fill: ["判断两个条件同时成立的逻辑运算符是：", `if score >= 60 ______ has_name:`, "and"],
      output: ["该程序是否输出“通过”？", `score = 70
has_name = True
if score >= 60 and has_name:
    print("通过")
else:
    print("未通过")`, "通过"],
      coding: ["根据年龄和是否持票判断是否入场：两项均满足才输出“可以入场”。", `age = 20
has_ticket = True
# 使用条件判断给出入场结果`, `age = 20
has_ticket = True
if age >= 18 and has_ticket:
    print("可以入场")
else:
    print("不能入场")`],
    },
    {
      choice: ["if/elif/else 结构遇到第一个成立的分支后会怎样？", ["继续依次执行其余分支", "跳过其余分支", "重新执行 if", "无条件执行 else"], 1],
      fill: ["多分支条件中“否则”所用的关键字是：", `if score >= 60:
    result = "通过"
______:
    result = "未通过"`, "else"],
      output: ["score 为 86，最后打印哪个等级？", `score = 86
if score >= 90:
    level = "A"
elif score >= 60:
    level = "B"
else:
    level = "C"
print(level)`, "B"],
      coding: ["输入成绩，按 90 分及以上为优秀、60 分及以上为通过、否则未通过的规则输出结果。", `score = int(input("成绩："))
# 使用 if / elif / else 分类`, `score = int(input("成绩："))
if score >= 90:
    print("优秀")
elif score >= 60:
    print("通过")
else:
    print("未通过")`, "86"],
    },
    {
      choice: ["range(2, 8, 2) 会生成什么序列？", ["2、4、6", "2、4、6、8", "0、2、4、6", "2 到 8 的所有整数"], 0, `for n in range(2, 8, 2):
    print(n, end=" ")`],
      fill: ["固定次数循环常用的序列函数是：", `for n in ______(1, 5):
    print(n)`, "range"],
      output: ["循环结束后 sum 的值是多少？", `total = 0
for n in range(1, 5):
    total += n
print(total)`, "10"],
      coding: ["用 for 循环求 1 到 n 的整数和。", `n = int(input("n："))
total = 0
# 补充从 1 到 n 的循环和累加`, `n = int(input("n："))
total = 0
for number in range(1, n + 1):
    total += number
print(total)`, "5"],
    },
    {
      choice: ["使用 while 循环时，避免无限循环的关键是？", ["确保条件始终为真", "在循环中更新相关变量，使条件最终不成立", "删除循环条件", "每轮都调用 print"], 1],
      fill: ["条件循环使用的关键字是：", `number = 1
______ number <= 3:
    print(number)
    number += 1`, "while"],
      output: ["屏幕会依次打印什么？", `number = 1
while number <= 3:
    print(number)
    number += 1`, "1\n2\n3"],
      coding: ["使用 while 循环，输出从 n 到 1 的倒序整数。", `n = int(input("n："))
# 用 while 循环倒序输出`, `n = int(input("n："))
while n >= 1:
    print(n)
    n -= 1`, "3"],
    },
    {
      choice: ["break 与 continue 的区别是什么？", ["break 跳过本轮，continue 退出循环", "break 退出循环，continue 跳过本轮", "两者都会退出程序", "两者都会重新开始程序"], 1, `for n in range(1, 4):
    if n == 2:
        continue
    print(n, end=" ")`],
      fill: ["跳过循环本轮剩余语句并开始下一轮，使用：", `for n in range(3):
    if n == 1:
        ______
    print(n)`, "continue"],
      output: ["跳过数字 3 后，输出是什么？", `for n in range(1, 6):
    if n == 3:
        continue
    print(n, end=" ")`, "1 2 4 5"],
      coding: ["遍历 1 到 10，只打印奇数；遇到 8 时停止循环。", `# 补充循环、条件判断和控制语句`, `for n in range(1, 11):
    if n == 8:
        break
    if n % 2 == 1:
        print(n, end=" ")`],
    },
    {
      choice: ["循环中遇到合格分数时，同时计数并累计总分，应更新哪些变量？", ["只改循环变量", "合格计数器和分数累加器", "测试集和训练集", "函数名和参数"], 1],
      fill: ["符合条件时将 count 增加 1 的复合赋值是：", `count = 0
count ____ 1`, "+="],
      output: ["低于 60 的分数被跳过，最后输出多少总分？", `total = 0
for score in [58, 76, 91, 49]:
    if score >= 60:
        total += score
print(total)`, "167"],
      coding: ["统计给定列表中及格人数和总分，并依次输出人数、总分。", `scores = [58, 76, 91, 49]
count = 0
total = 0
# 遍历并统计及格成绩`, `scores = [58, 76, 91, 49]
count = 0
total = 0
for score in scores:
    if score >= 60:
        count += 1
        total += score
print(count, total)`],
    },
  ],
  functions: [
    {
      choice: ["函数定义完成后，什么时候函数体才会执行？", ["程序导入时自动执行", "定义语句执行时", "调用函数时", "每次赋值时"], 2],
      fill: ["定义 Python 函数使用的关键字是：", `______ greet():
    print("你好")`, "def"],
      output: ["调用 greet() 后显示什么？", `def greet():
    print("你好")

greet()`, "你好"],
      coding: ["定义 say_hello(name)，让函数显示问候语，并用“小林”调用它。", `def say_hello(name):
    print(name)

# 调用函数`, `def say_hello(name):
    print("你好，" + name)

say_hello("小林")`],
    },
    {
      choice: ["调用函数时，形参和实参分别指什么？", ["调用中的变量名与函数名", "定义时的占位参数与调用时传入的值", "返回值与打印值", "局部变量与模块名"], 1],
      fill: ["函数定义中为参数设置省略时使用的值，称为 ______ 参数。", `def power(base, exponent=2):
    return base ** exponent`, "默认"],
      output: ["两次函数调用分别返回什么？", `def power(base, exponent=2):
    return base ** exponent
print(power(3))
print(power(2, 3))`, "9\n8"],
      coding: ["定义 multiply(a, b=2)，返回 a 与 b 的乘积；分别省略和指定第二个参数进行调用。", `def multiply(a, b=2):
    return a

print(multiply(4))
print(multiply(4, 3))`, `def multiply(a, b=2):
    return a * b

print(multiply(4))
print(multiply(4, 3))`],
    },
    {
      choice: ["需要把计算结果交给调用者继续处理，应使用什么？", ["print", "return", "input", "type"], 1],
      fill: ["让函数将结果交回调用者的关键字是：", `def double(x):
    ______ x * 2`, "return"],
      output: ["函数调用与直接打印各产生什么？", `def show():
    print("Python")

result = show()
print(result)`, "Python\nNone"],
      coding: ["定义 average(a, b)，返回两个数的平均值并打印函数调用的结果。", `def average(a, b):
    return a

print(average(80, 90))`, `def average(a, b):
    return (a + b) / 2

print(average(80, 90))`],
    },
    {
      choice: ["函数内部创建的局部变量在何处使用？", ["程序任意位置", "默认只在函数内部", "仅在模块导入时", "仅作为字典键"], 1],
      fill: ["局部变量通常在函数的哪一部分定义？", `def add(value):
    ______ = value + 1
    return result`, "result"],
      output: ["函数内的 total 赋值会改变外部 total 吗？", `total = 10
def add(value):
    total = value + 1
    return total
print(add(4), total)`, "5 10"],
      coding: ["定义 add_tax(price)，使用函数内部局部变量计算加 10 元后的价格并返回，外部变量保持不变。", `price = 20
def add_tax(value):
    result = value
    return result

print(add_tax(price))
print(price)`, `price = 20
def add_tax(value):
    final_price = value + 10
    return final_price

print(add_tax(price))
print(price)`],
    },
    {
      choice: ["导入 random 模块后，要随机生成 1 到 6 的整数，正确写法是？", ["randint(1, 6)", "random.randint(1, 6)", "random.choice(1, 6)", "random.random(1, 6)"], 1, `import random
print(random.randint(1, 6))`],
      fill: ["导入一个模块的关键字是：", `______ random
print(random.randint(1, 6))`, "import"],
      output: ["运行下面的程序，输出结果是什么？", `import random
nums = [3, 1, 2]
random.shuffle(nums)
nums.sort()
print(nums)`, "[1, 2, 3]"],
      coding: ["使用 random 模块随机生成两个 1~6 的点数并输出它们的和。", `import random
# 生成两个 1~6 的随机整数并输出和`, `import random
a = random.randint(1, 6)
b = random.randint(1, 6)
print(a, b, a + b)`],
    },
    {
      choice: ["把一项计算封装成函数，最重要的是明确什么？", ["函数的输入参数与输出结果", "屏幕颜色", "循环次数必须为 10", "文件必须使用追加模式"], 0],
      fill: ["补全函数头，让函数接收一个分数：", `______ is_pass(score):
    return score >= 60`, "def"],
      output: ["is_pass(72) 和 is_pass(45) 分别返回什么？", `def is_pass(score):
    return score >= 60
print(is_pass(72))
print(is_pass(45))`, "True\nFalse"],
      coding: ["编写 is_pass(score) 返回是否及格，并用两组分数验证。", `def is_pass(score):
    return False

print(is_pass(72))
print(is_pass(45))`, `def is_pass(score):
    return score >= 60

print(is_pass(72))
print(is_pass(45))`],
    },
  ],
  files: [
    {
      choice: ["下面的代码使用 mode='a' 打开文件，表示什么操作？", ["只读", "覆盖写入", "追加写入", "关闭文件"], 2, `f = open("data.txt", "a")
f.close()`],
      fill: ["完成文件处理后用于关闭文件对象的方法是：", `f = open("data.txt", "r")
f.______()`, "close"],
      output: ["文件字符串读入后，下面会输出什么？", `f = open("data.txt", "r")
text = f.read()
f.close()
print(text.upper())`, "EAST\nWEST", "", { "data.txt": "east\nwest\n" }],
      coding: ["按打开—读取—关闭的流程读取 data.txt 并输出其内容。", `f = open("data.txt", "r")
# 读取内容、关闭文件并输出`, `f = open("data.txt", "r")
text = f.read()
f.close()
print(text)`],
    },
    {
      choice: ["readlines() 的返回值是什么？", ["一个整数", "由每行字符串组成的列表", "一个字典", "文件名"], 1],
      fill: ["读取全部文件并按行组成列表的方法是：", `f = open("data.txt", "r")
lines = f.______()
f.close()`, "readlines"],
      output: ["使用 readlines() 后，列表长度是多少？", `f = open("data.txt", "r")
lines = f.readlines()
f.close()
print(len(lines))`, "3", "", { "data.txt": "甲\n乙\n丙\n" }],
      coding: ["使用 readlines() 读取 data.txt，去掉每行两端空白并逐行输出，最后关闭文件。", `f = open("data.txt", "r")
lines = f.readlines()
# 处理各行并关闭文件`, `f = open("data.txt", "r")
lines = f.readlines()
for line in lines:
    print(line.strip())
f.close()`],
    },
    {
      choice: ["`line.strip().split(',')` 的处理顺序是什么？", ["先拆分，再去掉行尾空白", "先去掉首尾空白，再按逗号拆分", "把逗号转换为整数", "关闭当前文件"], 1, `line = "小林,92\\n"
print(line.strip().split(","))`],
      fill: ["把 CSV 一行按逗号分割成字符串字段，使用：", `row = "小林,92"
fields = row.______(",")`, "split"],
      output: ["清理并转换分数后依次输出什么？", `line = "小林,92\\n"
name, score = line.strip().split(",")
print(name)
print(int(score) + 3)`, "小林\n95"],
      coding: ["将一行“姓名,分数”文本拆成两个字段，把分数转换为整数后加 1 并输出。", `line = "小林,92\\n"
# 清理、拆分并转换分数`, `line = "小林,92\\n"
name, score = line.strip().split(",")
score = int(score)
print(name, score + 1)`],
    },
    {
      choice: ["使用 write() 写入文本时，如何产生换行？", ["write() 会自动换行", "在写入的字符串中加入 \\n", "改用 r 模式", "使用 close('\\\\n')"], 1],
      fill: ["在字符串末尾加入的换行转义字符是：", `line = "小林" + ______
print(line)`, `"\\n"`],
      output: ["两次写入并关闭后，文件中是什么内容？", `f = open("result.txt", "w")
f.write("甲\\n")
f.write("乙")
f.close()
f = open("result.txt", "r")
print(f.read())
f.close()`, "甲\n乙"],
      coding: ["将名单逐个写入 absent.txt，每个姓名单独一行，最后关闭文件。", `names = ["小周", "小郑"]
out = open("absent.txt", "w")
# 循环写入姓名并关闭文件`, `names = ["小周", "小郑"]
out = open("absent.txt", "w")
for name in names:
    out.write(name + "\\n")
out.close()`],
    },
    {
      choice: ["文本文件的基本流程是哪一种？", ["处理→打开→关闭", "打开→处理→关闭", "打开→关闭→处理", "只需打开即可"], 1],
      fill: ["逐行处理完输入文件后，最后调用的关闭方法是：", `f = open("data.txt", "r")
lines = f.readlines()
f.______()`, "close"],
      output: ["读完两行文本并关闭后，长度输出是多少？", `f = open("data.txt", "r")
lines = f.readlines()
f.close()
print(len(lines))`, "2", "", { "data.txt": "甲\n乙\n" }],
      coding: ["按“打开—处理—关闭”的课堂流程读取 data.txt 并计算字符总数。", `f = open("data.txt", "r")
text = f.read()
# 计算长度、关闭文件并输出`, `f = open("data.txt", "r")
text = f.read()
f.close()
print(len(text))`],
    },
    {
      choice: ["按行筛选 attendance.csv 并写入 absent.txt 时，合理的处理顺序是？", ["先关闭文件，再读取", "打开并读取→清洗分列→筛选→写入→关闭", "只用 print 替代文件写入", "先删除全部文件"], 1],
      fill: ["按逗号拆分清理后的每一行，补上字符串方法：", `for line in f:
    name, status = line.strip().______(",")`, "split"],
      output: ["该样例 attendance.csv 中有几人缺勤？", `f = open("attendance.csv", "r")
lines = f.readlines()
f.close()
count = 0
for line in lines:
    name, status = line.strip().split(",")
    if status == "缺勤":
        count += 1
print(count)`, "2", "小林,出勤\n小周,缺勤\n小郑,缺勤\n"],
      coding: ["读取 attendance.csv，收集缺勤姓名，写入 absent.txt，每人一行；读写文件都显式关闭。", `f = open("attendance.csv", "r")
lines = f.readlines()
f.close()
absent = []
# 清洗、筛选缺勤姓名并写入文件`, `f = open("attendance.csv", "r")
lines = f.readlines()
f.close()
absent = []
for line in lines:
    name, status = line.strip().split(",")
    if status == "缺勤":
        absent.append(name)
out = open("absent.txt", "w")
for name in absent:
    out.write(name + "\\n")
out.close()
print(len(absent))`,
      ],
    },
  ],
  gui: [
    {
      choice: ["Tkinter 的 mainloop() 主要负责什么？", ["按字母排序控件", "等待并处理用户交互事件", "把文件写入磁盘", "计算输入框的平均值"], 1],
      fill: ["创建 Tkinter 根窗体调用的函数是：", `root = tk.______()`, "Tk"],
      output: ["调用普通 Python 函数 check 后，程序打印什么？", `def check():
    return "体温正常"
print(check())`, "体温正常"],
      coding: ["编写一个接收温度的判定函数，低于 37.3 返回“正常”，否则返回“复核”。", `def check_temperature(value):
    return "复核"

print(check_temperature(37.1))
print(check_temperature(37.3))`, `def check_temperature(value):
    if value < 37.3:
        return "正常"
    return "复核"

print(check_temperature(37.1))
print(check_temperature(37.3))`],
    },
    {
      choice: ["Tkinter 中 Entry 和 Label 的常见用途依次是什么？", ["输入单行文本、显示文字", "显示文字、运行循环", "布局窗口、关闭文件", "读取文件、写入文件"], 0],
      fill: ["设置根窗体标题使用的方法是：", `root = tk.Tk()
root.______("校园体温筛查")`, "title"],
      output: ["数字格式为一位小数的结果是什么？", `temperature = 37.36
print("{:.1f}".format(temperature))`, "37.4"],
      coding: ["创建 Tkinter 根窗体，设置“温度筛查”标题及 500×500 尺寸，并启动事件循环。", `title = "温度筛查"
size = "500x500"
print(title, size)`, `import tkinter as tk
root = tk.Tk()
root.title("温度筛查")
root.geometry("500x500")
root.mainloop()`],
    },
    {
      choice: ["需要简单纵向排列控件且没有特殊布局限制时，适合使用？", ["pack", "close", "readlines", "eval"], 0],
      fill: ["用行列定位标签的布局方法是：", `tk.Label(root, text="姓名").______(
    row=0, column=0)`, "grid"],
      output: ["下面的算式结果会显示什么？", `value = 37.3
if value < 37.3:
    text = "正常"
else:
    text = "复核"
print(text)`, "复核"],
      coding: ["使用 Tkinter 创建一个标签和按钮；二者都放入根窗体并使用 pack 布局。", `widgets = ["Label", "Button"]
for widget in widgets:
    print(widget, "pack")`, `import tkinter as tk
root = tk.Tk()
label = tk.Label(root, text="体温筛查")
label.pack()
button = tk.Button(root, text="开始检测")
button.pack()
root.mainloop()`],
    },
    {
      choice: ["Button 的 command 需要接收函数名，点击时再执行，正确写法是？", ["command=check", "command=check()", "command='check()'", "command=print(check())"], 0, `def check():
    print("检测")
# command=check 把函数交给按钮，点击后执行`],
      fill: ["绑定按钮点击动作时，传入 check 函数而不是调用它：", `button = tk.Button(root, text="检测", command=______)`, "check"],
      output: ["把输入字符串转换为浮点数并加 0.3，输出结果是什么？", `value = float("37.0")
print(value + 0.3)`, "37.3"],
      coding: ["编写读取文本、转换体温并返回提示的函数；模拟 Entry.get() 取得的字符串。", `def check_temperature(text):
    return text

print(check_temperature("36.8"))`, `def check_temperature(text):
    temperature = float(text)
    if temperature < 37.3:
        return "体温正常，可以通行"
    return "体温异常，请进行二次复核"

print(check_temperature("36.8"))`],
    },
    {
      choice: ["下面哪项符合 Tkinter 窗口程序的基本组织顺序？", ["mainloop→创建根窗体→布局", "导入→创建根窗体→控件和布局→mainloop", "创建按钮→关闭模块→导入", "输出结果→结束程序→创建控件"], 1],
      fill: ["让 Tkinter 窗口进入事件循环的方法是：", `root = tk.Tk()
root.______()`, "mainloop"],
      output: ["格式化后的体温和提示各是什么？", `temperature = 36.8
if temperature < 37.3:
    result = "体温正常"
else:
    result = "体温异常"
print("{:.1f}".format(temperature))
print(result)`, "36.8\n体温正常"],
      coding: ["按根窗体、输入控件、标签、按钮、事件循环顺序创建一个 500×500 窗口。", `steps = ["创建根窗体", "设置标题与尺寸", "创建控件", "布局控件", "启动事件循环"]
for step in steps:
    print(step)`, `import tkinter as tk
root = tk.Tk()
root.title("成绩查询")
root.geometry("500x500")
entry = tk.Entry(root)
entry.pack()
label = tk.Label(root, text="请输入成绩")
label.pack()
button = tk.Button(root, text="查询")
button.pack()
root.mainloop()`],
    },
    {
      choice: ["点击 GUI 按钮后读取输入并更新文字，哪项操作组合正确？", ["Entry.get() 读取，Label.configure(text=...) 更新", "Entry.close() 读取，Label.open() 更新", "Button.get() 读取，root.read() 更新", "Label.input() 读取，Entry.print() 更新"], 0],
      fill: ["读取 Entry 中当前输入文字的方法是：", `value = entry.______()`, "get"],
      output: ["低于 37.3℃ 时 check 的返回结果是什么？", `def check(value):
    if value < 37.3:
        return "通行"
    return "复核"
print(check(37.2))`, "通行"],
      coding: ["编写温度筛查函数，并以 37.2 和 37.3 为边界测试正常及复核提示。", `def check(value):
    return "复核"`, `def check(value):
    if value < 37.3:
        return "体温正常，可以通行"
    return "体温异常，请进行二次复核"
print(check(37.2))
print(check(37.3))`],
    },
  ],
  ai: [
    {
      choice: ["人工智能、机器学习与深度学习之间的关系，哪项正确？", ["机器学习包含人工智能", "人工智能是更大的领域，机器学习是其分支，深度学习是机器学习的一种方法", "三者彼此无关", "深度学习只是一种编程语言"], 1],
    },
    {
      choice: ["关于机器学习的四种常见方式，哪些说法正确？（多选）", ["监督学习使用带标签的数据学习", "无监督学习只用于预测已知标签", "半监督学习结合少量带标签和较多未标记数据", "强化学习可借助奖励或反馈学习决策"], [0, 2, 3]],
    },
    {
      choice: ["下面哪些例子与任务类型匹配？（多选）", ["判断邮件属于垃圾邮件还是正常邮件：分类", "预测明日气温：回归", "按照相似性把用户分组：聚类", "预测房价：聚类"], [0, 1, 2]],
    },
    {
      choice: ["关于训练集、测试集和过拟合，哪项说法正确？", ["测试集用来学习模型参数", "训练集用于学习，测试集用于评估面对未知数据时的表现", "训练集和测试集必须完全相同", "模型在训练集表现好就一定能泛化"], 1],
    },
    {
      choice: ["机器学习的一般流程顺序是哪项？", ["模型训练→数据清洗→导入数据→评估", "导入数据→清洗与预处理→特征提取→分离特征与目标→模型训练与评估", "测试评估→丢弃数据→输入 Prompt", "特征提取→模型评估→收集数据→训练"], 1],
    },
    {
      choice: ["想让大模型面向 Python 初学者解释循环，并按“解释、示例、练习”的格式回答，哪种 Prompt 更合适？", ["帮帮我", "随便讲一下", "请面向 Python 初学者解释 for 循环，先给简明说明，再给一个示例，最后出一道练习", "写一些东西，不要具体说明"], 2],
    },
  ],
};
