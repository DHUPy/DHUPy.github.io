/* 第 6 章补充讲解（第二轮）：考场实战细节 */
module.exports = {
  file: "files.js",
  title: "第 6 章：文件与数据分析",
  topics: [
    {
      index: 0,
      blocks: [
        {
          h: "七、“乱码”的三种长相，分别说明什么",
          p: [
            "乱码不是一种错误，而是三类问题的不同表现。认清长相，就能反推是编码、解码还是字体的问题。",
          ],
          list: [
            "一串“锟斤拷”：UTF-8 的字节被当成 GBK 解码，属于解码方式错了。改 encoding 即可。",
            "一串“口口口”或问号：目标编码装不下这个字符（比如把 emoji 写进 GBK），属于编码能力不足。",
            "中文正常但排版错位：编码没问题，是字体或宽度的问题，与文件无关。",
          ],
          note:
            "做题顺序：先看报错信息里的 codec 名字（'gbk' / 'utf-8' / 'ascii'），再决定 open 时写哪个 encoding。",
        },
      ],
    },
    {
      index: 1,
      blocks: [
        {
          h: "七、open() 的三个必写参数",
          p: [
            "open 的完整签名有六七个参数，但期末只需要记住三个位置：文件路径、打开模式、编码。写全这三个，90% 的错误都不会发生。",
            "路径可以是字符串，也可以是 os.path.join 拼出来的；模式默认是 'r'，但显式写出来更清楚；编码在 Windows 上尤其不能省。",
          ],
          code: `with open("data.txt", "r", encoding="utf-8") as f:
    print(f.read())

# 三个位置对应：路径、模式、编码
# open(路径, 模式, encoding="utf-8")`,
          note:
            "判分点通常就是这三样：有没有 with、模式对不对、encoding 有没有写。三样齐了，格式分先拿到。",
        },
      ],
    },
    {
      index: 2,
      blocks: [
        {
          h: "七、读取时的三个细节坑",
          p: [
            "第一个坑是 \\n：readlines 与逐行迭代都不会帮你删掉行末换行，输出时会多一个空行或多一个字符。",
            "第二个坑是空文件：readlines 返回 []，如果你紧接着写 lines[0]，就是 IndexError。判断“文件是否为空”要写 if not lines。",
            "第三个坑是文件指针：read() 读完之后指针在末尾，再调 readlines() 只会得到空列表。要么重新打开，要么 seek(0) 回到开头。",
          ],
          code: `with open("data.txt", "r", encoding="utf-8") as f:
    content = f.read()        # 指针跑到末尾
    rest = f.readlines()      # []
    f.seek(0)                 # 回到开头
    lines = f.readlines()     # 这次才有内容

print(len(content), len(rest), len(lines))`,
          files: {
            "data.txt": "第一行\n第二行\n",
          },
        },
      ],
    },
    {
      index: 3,
      blocks: [
        {
          h: "七、一道完整的清洗题",
          p: [
            "把“脏 CSV → 干净列表”当成一个固定流程来练：读行、去空行、去表头、切分、修空格、校验列数、转类型。七步走完，数据就能直接拿去算。",
          ],
          code: `records = []

with open("raw.csv", "r", encoding="utf-8") as f:
    next(f)                        # 跳过表头
    for line in f:
        line = line.strip()
        if not line:
            continue
        parts = [p.strip() for p in line.split(",")]
        if len(parts) != 3:
            continue
        name, subject, score = parts
        if not score.replace(".", "", 1).isdigit():
            continue               # 分数不是数字就跳过
        records.append((name, subject, float(score)))

print(len(records))
print(records[0])`,
          files: {
            "raw.csv": "姓名,科目,分数\n小林,数学,92\n\n小周, 英语 , 88.5\n坏行,只有两列\n小吴,物理,缺考\n",
          },
          note:
            "score.replace(\".\", \"\", 1).isdigit() 是在判断“去掉一个小数点后还剩不剩数字”，比直接 try/except 更适合写在选择题里。",
        },
      ],
    },
    {
      index: 4,
      blocks: [
        {
          h: "七、写文件的三个判分点",
          p: [
            "写文件题的给分点非常固定：① 用 with 打开并指定 encoding；② 内容全是字符串；③ 每行自己补 \\n。三条都做到，格式分不会丢。",
            "如果是“在已有文件后面补记录”，模式必须用 'a'；如果是“生成新的结果文件”，用 'w'。选错模式，前面算得再对也会被判错。",
          ],
          code: `rows = [("小林", 92), ("小周", 88)]

with open("result.txt", "w", encoding="utf-8") as f:
    f.write("姓名,分数\\n")                 # 表头自己写
    for name, score in rows:
        f.write("{},{}\\n".format(name, score))

with open("result.txt", "r", encoding="utf-8") as f:
    print(f.read())`,
          note:
            "写完立刻读回来验证一遍，是考场上的好习惯：能立刻发现换行、编码、模式的问题。",
        },
      ],
    },
    {
      index: 5,
      blocks: [
        {
          h: "七、15 分文件题的答题顺序",
          p: [
            "这道题通常给 15 分钟。建议按“骨架 → 计算 → 输出 → 检查”四步走，先拿结构分，再补细节。",
          ],
          list: [
            "第 1~2 分钟：写出 with open 骨架和循环，先把文件读进来（此时已经拿到基础分）。",
            "第 3~6 分钟：写累加、计数、比较，把要用的变量先初始化成 0 或 None。",
            "第 7~10 分钟：按题目样张写 print 或 format，注意小数位与分隔符。",
            "第 11~13 分钟：补 try/except 与空行判断，防止脏数据把程序打断。",
            "第 14~15 分钟：回头检查 encoding、模式、变量名拼写。",
          ],
          note:
            "不要一上来就追求“最简写法”。先让它跑通，再考虑能不能少写两行——考场上的分数只认结果。",
        },
      ],
    },
  ],
};