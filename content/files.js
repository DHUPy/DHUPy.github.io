/* 第 6 章：文件与数据分析：内容数据 */
(function () {
  const C = window.PY_COURSE;

  C.register("files", [
  {
    "title": "文件与编码基础",
    "lead": "文件是程序与外部世界交换数据最朴素的方式。期末编程题的第二道几乎必考文件：打开、逐行处理、统计、输出。这一节先把“文本文件与二进制文件”“编码”讲清楚。",
    "goals": [
      "区分文本文件与二进制文件",
      "理解 UTF-8 与 GBK 的差别",
      "知道路径里反斜杠的转义问题",
      "建立“文件是磁盘上的长字符串”的直觉"
    ],
    "blocks": [
      {
        "h": "一、两类文件",
        "p": [
          "文本文件由单一特定编码的字符组成，比如 UTF-8 编码的 txt。它存在统一的字符编码，可以看作“存储在磁盘上的长字符串”，用记事本就能打开、修改、阅读。",
          "二进制文件直接由比特 0 和 1 组成，内部数据的组织格式与用途有关，比如 png 图片、avi 视频、docx 文档。它没有统一字符编码，只能当作字节流处理，用文本编辑器打开会看到乱码。"
        ],
        "table": {
          "head": [
            "对比项",
            "文本文件",
            "二进制文件"
          ],
          "rows": [
            [
              "组成单位",
              "字符（按编码）",
              "字节（比特流）"
            ],
            [
              "能否直接阅读",
              "能，记事本即可",
              "不能，需专用软件"
            ],
            [
              "典型例子",
              "txt、csv、py、json",
              "png、mp4、exe、docx"
            ],
            [
              "打开模式",
              "默认 't'",
              "需加 'b'"
            ]
          ]
        }
      },
      {
        "h": "二、编码：同一个字，不同的字节",
        "p": [
          "同一个汉字“东”，用 UTF-8 编码占 3 个字节，用 GBK 编码占 2 个字节。文件里存的只是字节，读的时候必须用“当初写入时用的那套编码”去解释，否则就是乱码。",
          "Windows 中文环境下的记事本有时默认 GBK（也叫 GB2312、ANSI），而 Python 3 源码默认 UTF-8。所以读别人的文件时，如果出现 UnicodeDecodeError，第一反应就是换编码试：encoding=\"gbk\"。"
        ],
        "code": "text = \"东华\"\nprint(len(text))                 # 2 个字符\nprint(len(text.encode(\"utf-8\"))) # 6 个字节\nprint(len(text.encode(\"gbk\")))   # 4 个字节",
        "note": "记住这条经验：读文件报 UnicodeDecodeError，就把 encoding 换成 \"gbk\"；写文件想让 Excel 正常显示中文，也可以存成 utf-8-sig（带 BOM 的 UTF-8）。"
      },
      {
        "h": "三、路径：绝对与相对",
        "p": [
          "绝对路径从盘符或根目录写起，比如 D:\\python7\\test1\\file.txt；相对路径从“当前程序所在目录”写起，比如 test1\\file.txt。课程作业一般把数据文件和 .py 放同一目录，直接用文件名即可。",
          "Windows 路径里的反斜杠是转义字符，直接写会出问题。三种解决办法：写成双反斜杠 D:\\\\python7\\\\file.txt、改成正斜杠 D:/python7/file.txt、或在字符串前加 r 写成原始字符串。"
        ],
        "code": "# 三种等价写法\npath1 = \"D:\\\\python7\\\\file.txt\"\npath2 = \"D:/python7/file.txt\"\npath3 = r\"D:\\python7\\file.txt\"\nprint(path1)\nprint(path2)\nprint(path3)"
      },
      {
        "h": "四、“文件是长字符串”的直觉很有用",
        "p": [
          "把文本文件想成一个特别长的字符串，read() 就是把整个字符串取出来，readlines() 就是按行切成列表，for line in f 就是一行一行地取。有了这个直觉，后面的操作都是字符串操作。",
          "所以字符串那一章学的 strip、split、replace，在文件处理里全部能用上。这也是课程把文件安排在后面讲的原因。"
        ]
      },
      {
        "h": "五、编码报错怎么读、怎么修",
        "p": [
          "最常见的一条报错是 UnicodeDecodeError: 'gbk' codec can't decode byte...。它说的是：文件实际是 UTF-8 存的，但程序按 GBK 去解，解不通。",
          "解决办法就是把 encoding 写对：open(path, 'r', encoding='utf-8')。Windows 上默认编码常是 GBK，所以在 Windows 上跑别人的 UTF-8 文件特别容易撞这个错。"
        ],
        "code": "# 报错示例（Windows 上打开 UTF-8 文件）\n# open(\"data.txt\", \"r\")   # 可能抛 UnicodeDecodeError\n\n# 正确写法：显式声明编码\nf = open(\"data.txt\", \"r\", encoding=\"utf-8\")\nprint(f.read())\nf.close()",
        "note": "还有一条对称的错：UnicodeEncodeError，出现在写入时，原因一样——写入的编码装不下这个字符。",
        "files": {
          "data.txt": "小林,92\n小周,88\n小吴,95\n"
        }
      },
      {
        "h": "六、“乱码”的三种长相，分别说明什么",
        "p": [
          "乱码不是一种错误，而是三类问题的不同表现。认清长相，就能反推是编码、解码还是字体的问题。"
        ],
        "list": [
          "一串“锟斤拷”：UTF-8 的字节被当成 GBK 解码，属于解码方式错了。改 encoding 即可。",
          "一串“口口口”或问号：目标编码装不下这个字符（比如把 emoji 写进 GBK），属于编码能力不足。",
          "中文正常但排版错位：编码没问题，是字体或宽度的问题，与文件无关。"
        ],
        "note": "做题顺序：先看报错信息里的 codec 名字（'gbk' / 'utf-8' / 'ascii'），再决定 open 时写哪个 encoding。"
      }
    ],
    "pitfalls": [
      "把 png、docx 当文本文件读，出现乱码或解码错误。",
      "编码不匹配导致 UnicodeDecodeError，却以为是文件路径错了。",
      "Windows 路径只写单个反斜杠，\\t 变成制表符、\\n 变成换行。",
      "以为 len(\"东华\") 是 6，其实字符数是 2，字节数才是 6。"
    ],
    "memory": "文本按字符存，二进制按字节存；读不了就换编码；路径反斜杠要成双，或者前面加 r。",
    "exercises": [
      {
        "kind": "choice",
        "prompt": "下列文件属于二进制文件的是：",
        "options": [
          "scores.txt",
          "data.csv",
          "photo.png",
          "config.json"
        ],
        "answer": 2,
        "explain": "png 图片按特定格式组织字节，没有统一字符编码，属于二进制文件；txt、csv、json 都是文本文件。"
      },
      {
        "kind": "choice",
        "prompt": "读取一个用 GBK 编码保存的中文文本文件时出现 UnicodeDecodeError，最可能的原因是：",
        "options": [
          "文件路径写错",
          "读取时使用的编码与文件保存时的编码不一致",
          "文件内容为空",
          "没有调用 close()"
        ],
        "answer": 1,
        "explain": "解码错误只和编码有关。open 时指定 encoding=\"gbk\" 即可正常读取。"
      },
      {
        "kind": "output",
        "prompt": "运行下面的程序，输出什么？",
        "code": "s = \"AB中\"\nprint(len(s))\nprint(len(s.encode(\"utf-8\")))\nprint(len(s.encode(\"gbk\")))",
        "expected": "3\n5\n4",
        "explain": "A、B 各占 1 字节，「中」在 UTF-8 中占 3 字节、在 GBK 中占 2 字节，所以字节数分别是 5 和 4，而字符数始终是 3。"
      },
      {
        "kind": "fill",
        "prompt": "补全路径写法，使其成为合法的 Windows 绝对路径字符串（不出现转义问题）：",
        "code": "path = ______\"D:\\data\\info.txt\"\nprint(path)",
        "answers": [
          "r"
        ],
        "display": "r",
        "explain": "在字符串前加 r 表示原始字符串，反斜杠不再被当作转义符。另一种写法是把每个 \\ 都写成 \\\\。"
      },
      {
        "kind": "choice",
        "prompt": "要以二进制方式读取一张图片文件 photo.png，正确的 open 模式是：",
        "options": [
          "\"r\"",
          "\"rb\"",
          "\"w\"",
          "\"a\""
        ],
        "answer": 1,
        "explain": "二进制读取使用 \"rb\"，读出的内容是字节串而不是字符串；\"r\" 是文本读取，直接读图片没有意义。"
      }
    ]
  },
  {
    "title": "open()：路径、模式与编码",
    "lead": "open() 是所有文件操作的第一步，三个参数决定一切：打开哪个文件、用哪种模式、按什么编码解释。模式记错，后面全错。",
    "goals": [
      "掌握 open() 的三个参数",
      "牢记 r、w、a、x 与 b、t、+ 的含义",
      "知道 'w' 会清空原文件这个风险",
      "会用 close() 关闭文件"
    ],
    "blocks": [
      {
        "h": "一、语法与三个参数",
        "p": [
          "写法是 <变量名> = open(<文件地址>, <打开模式>, <编码模式>)。文件地址可以是绝对路径或相对路径；打开模式决定读还是写；编码模式决定按哪套字符集解释，中文环境建议显式写 encoding=\"utf-8\"。",
          "open 返回一个文件对象，后面所有读写操作都通过这个对象进行。用完之后必须 close()，否则数据可能没真正写进磁盘。"
        ],
        "code": "f = open(\"scores.txt\", \"r\", encoding=\"utf-8\")\ncontent = f.read()\nprint(content)\nf.close()",
        "files": {
          "scores.txt": "小林,92\n小周,88\n小吴,95\n"
        }
      },
      {
        "h": "二、打开模式：一张表定生死",
        "p": [
          "七种基本模式里，最常用的是 r、w、a 三个。特别注意 w：它会先把文件清空再写，如果文件不存在则新建。用 w 打开一个已有文件，等于把内容全删了。"
        ],
        "table": {
          "head": [
            "模式",
            "含义",
            "文件不存在时",
            "文件已存在时"
          ],
          "rows": [
            [
              "'r'",
              "只读",
              "报 FileNotFoundError",
              "从开头读"
            ],
            [
              "'w'",
              "覆盖写",
              "新建",
              "清空后写"
            ],
            [
              "'a'",
              "追加写",
              "新建",
              "在末尾接着写"
            ],
            [
              "'x'",
              "新建写",
              "新建",
              "报 FileExistsError"
            ],
            [
              "'b'",
              "二进制模式",
              "配合其他模式使用",
              "如 'rb'、'wb'"
            ],
            [
              "'t'",
              "文本模式（默认）",
              "—",
              "如 'rt'、'wt'"
            ],
            [
              "'+'",
              "读写",
              "配合其他模式",
              "如 'r+'、'w+'"
            ]
          ]
        },
        "note": "考试常考：追加内容用 'a'；想保留原内容又要写，绝不能用 'w'。加 + 表示可读可写，如 'r+'、'w+'、'a+'；'rb' 读出来是字节串，不是字符串。判断原内容会不会丢，只看模式里有没有 w。"
      },
      {
        "h": "三、打开与关闭：open 与 close 成对出现",
        "p": [
          "写法是先用 open 打开文件，操作完之后调用 close() 关闭。打开、操作、close() 三件事按顺序写清楚，文件句柄就不会泄漏。",
          "考试时推荐把 f.close() 写在所有读写语句之后；如果中途可能出错，也要记得在正常路径上关闭文件。"
        ],
        "code": "f = open(\"scores.txt\", \"r\", encoding=\"utf-8\")\nfor line in f:\n    print(line.strip())\nf.close()\n\nf = open(\"scores.txt\", \"r\", encoding=\"utf-8\")\nlines = f.readlines()\nf.close()\nprint(len(lines))",
        "files": {
          "scores.txt": "小林,92\n小周,88\n小吴,95\n"
        }
      },
      {
        "h": "补充：with open ... as ... 自动关闭",
        "p": [
          "with open(...) as 变量: 会在进入代码块时打开文件，离开代码块时自动调用 close()；即使代码块中途抛出异常，文件也会被正确关闭。",
          "语法是 with open(路径, 模式, encoding=编码) as f:，路径、模式和编码的写法和前面的 open 完全一样，只是把 f = open(...) 与 f.close() 合并成了一步。"
        ],
        "code": "with open(\"scores.txt\", \"r\", encoding=\"utf-8\") as f:\n    for line in f:\n        print(line.strip())\n\nwith open(\"scores.txt\", \"r\", encoding=\"utf-8\") as f:\n    print(len(f.readlines()))",
        "files": {
          "scores.txt": "小林,92\n小周,88\n小吴,95\n"
        },
        "note": "离开 with 块后文件已经关闭，不能再对 f 调用 read() 或 readlines()；块内的读写语句需要统一缩进。"
      },
      {
        "h": "四、最常见的三个打开错误",
        "p": [
          "① FileNotFoundError：路径写错，或文件不在“当前工作目录”。② PermissionError：文件被 Excel、Word 占用，关掉再跑。③ UnicodeDecodeError：编码不对，换 gbk 试。",
          "这三个错误覆盖了 90% 的“文件打不开”情况。写作业时先确认文件确实在同目录，再确认编码。"
        ]
      },
      {
        "h": "五、路径：相对路径相对的是谁",
        "p": [
          "相对路径的“相对”，指的是程序运行时的工作目录，不是 .py 文件所在的目录。在 IDE 里跑和在命令行里跑，工作目录可能不同，这也是“我这里能跑，你那里报错”的常见原因。",
          "最稳的写法是把路径写全（绝对路径），或者把数据文件和程序放在同一目录，直接用文件名。路径里的反斜杠要转义，或者直接写成原始字符串。"
        ],
        "code": "f = open(\"scores.txt\", \"r\", encoding=\"utf-8\")\nprint(f.read())\nf.close()",
        "note": "Windows 路径里的反斜杠要转义或写原始字符串：r\"C:\\data\\a.txt\"。用 / 也可以，Python 在 Windows 上认。",
        "files": {
          "scores.txt": "小林,92\n小周,88\n小吴,95\n"
        }
      }
    ],
    "pitfalls": [
      "用 'w' 打开已有文件，把原内容清空了。",
      "忘记 close()，或在 close 之前程序就退出了。",
      "路径写成 \"C:\\Users\\...\"，反斜杠被转义。",
      "以为 'a' 会覆盖内容，其实它是在末尾追加。"
    ],
    "memory": "open 三参数：路径、模式、编码；r 只读、w 清空、a 追加；用完记得 close()。",
    "exercises": [
      {
        "kind": "choice",
        "prompt": "关于下面的代码，下列说法正确的是：",
        "code": "f = open(\"log.txt\", \"r\", encoding=\"utf-8\")\ndata = f.read()\nf.close()\nprint(len(data))",
        "options": [
          "open 之后必须调用 close() 关闭文件",
          "f.read() 每次只能读取一行",
          "encoding=\"utf-8\" 可以省略，中文不会出问题",
          "f.close() 之后仍然可以继续用 f 读取"
        ],
        "answer": 0,
        "explain": "open 打开文件后要用 close() 关闭；read() 一次读出全部内容；处理中文文本通常要写 encoding=\"utf-8\"；close() 之后不能再继续读取。"
      },
      {
        "kind": "choice",
        "prompt": "执行下面的代码时，如果 data.txt 已存在且有内容，会发生什么？",
        "code": "open(\"data.txt\", \"w\")",
        "options": [
          "报错 FileExistsError",
          "在原内容后面追加",
          "原内容被清空，从开头重新写",
          "随机覆盖一部分内容"
        ],
        "answer": 2,
        "explain": "'w' 是覆盖写模式：文件存在就截断为 0 字节，再从头写。要保留原内容只能用 'a'。"
      },
      {
        "kind": "output",
        "prompt": "运行下面的程序，输出什么？（scores.txt 内容为三行：小林,92 / 小周,88 / 小吴,95）",
        "code": "f = open(\"scores.txt\", \"r\", encoding=\"utf-8\")\nlines = f.readlines()\nf.close()\n\nprint(len(lines))\nprint(lines[0].strip())\nprint(lines[0].strip().split(\",\"))",
        "files": {
          "scores.txt": "小林,92\n小周,88\n小吴,95\n"
        },
        "expected": "3\n小林,92\n['小林', '92']",
        "explain": "readlines 按行切成列表，长度 3；第一行带换行符，strip 去掉后是“小林,92”；再 split(\",\") 得到两个元素的列表。"
      },
      {
        "kind": "coding",
        "prompt": "打开 scores.txt，统计文件共有多少行、总字符数（不含换行符），并输出。",
        "code": "# scores.txt 与程序在同一目录\nf = open(\"scores.txt\", \"r\", encoding=\"utf-8\")\n# 读取并统计行数与总字符数\nf.close()",
        "files": {
          "scores.txt": "小林,92\n小周,88\n小吴,95\n"
        },
        "reference": "f = open(\"scores.txt\", \"r\", encoding=\"utf-8\")\nlines = f.readlines()\nf.close()\n\ntotal_chars = 0\nfor line in lines:\n    total_chars += len(line.strip())\n\nprint(\"行数：\", len(lines))\nprint(\"字符数：\", total_chars)",
        "checklist": [
          "用 open 打开并写全 encoding，最后调用 close()",
          "readlines 得到行列表",
          "每行先 strip 去掉换行符再统计长度"
        ],
        "explain": "行数 3；每行 5 个字符（3 个汉字加逗号与两位数），总计 15。注意 len 统计的是字符数而不是字节数。"
      },
      {
        "kind": "choice",
        "prompt": "以 'w' 模式打开一个已有内容的文件，结果是：",
        "options": [
          "原内容保留，新内容追加在后面",
          "原内容被清空，从头开始写",
          "报错，因为文件已存在",
          "原内容保留，但只能读不能写"
        ],
        "answer": 1,
        "explain": "'w' 是覆盖写：打开瞬间文件就被清空，即使你一个字都没写，原内容也已经没了。要保留原内容必须用 'a'。"
      }
    ]
  },
  {
    "title": "读取文件：四种方式",
    "lead": "read、readline、readlines、直接 for 遍历——四种读法各有适用场景。考试里 readlines 出现最多，因为“按行处理”几乎是一切文件题的核心。",
    "goals": [
      "掌握 read() 与 readlines() 的返回值",
      "会用 for line in f 逐行处理",
      "知道行末换行符会一起被读进来",
      "知道文件读完后再读会得到空内容"
    ],
    "blocks": [
      {
        "h": "一、read()：一次读全部",
        "p": [
          "read() 从当前位置读到文件末尾，返回一个字符串。文件有多行时，行尾的换行符也会被读进字符串里。",
          "read(n) 可以只读 n 个字符（文本模式）或 n 个字节（二进制模式）。适合读配置文件这种小文件，不适合读几百 MB 的日志。"
        ],
        "code": "f = open(\"poem.txt\", \"r\", encoding=\"utf-8\")\ntext = f.read()\nf.close()\nprint(text)\nprint(len(text))",
        "files": {
          "poem.txt": "床前明月光\n疑是地上霜\n举头望明月\n低头思故乡\n"
        }
      },
      {
        "h": "二、readlines()：按行切成列表",
        "p": [
          "readlines() 返回一个列表，每个元素是一行，行末的换行符会保留。这是最常用的读法，因为拿到列表后就能用索引、切片、for 遍历。",
          "注意每行末尾的 \\n 还在。做统计或比较前，先 strip() 一下，否则 \"小林,92\\n\" 会和 \"小林,92\" 对不上。"
        ],
        "code": "f = open(\"scores.txt\", \"r\", encoding=\"utf-8\")\nlines = f.readlines()\nf.close()\nprint(lines)\nfor line in lines:\n    print(line.strip())",
        "files": {
          "scores.txt": "小林,92\n小周,88\n小吴,95\n"
        }
      },
      {
        "h": "三、for line in f：逐行迭代，最省内存",
        "p": [
          "文件对象本身可以迭代，每次给出一行。这种写法不会一次性把所有内容读进内存，处理大文件时更安全。",
          "它和 readlines 的区别在于“惰性”：循环到哪读到哪。考试里两种写法都算对，但要注意 for 循环结束后文件指针已在末尾，再 read() 会得到空字符串。"
        ],
        "code": "count = 0\nf = open(\"scores.txt\", \"r\", encoding=\"utf-8\")\nfor line in f:\n    if line.strip():\n        count += 1\nf.close()\nprint(\"非空行数：\", count)",
        "files": {
          "scores.txt": "小林,92\n小周,88\n小吴,95\n"
        }
      },
      {
        "h": "四、readline() 与文件指针",
        "p": [
          "readline() 每次读一行，读完指针后移。连续调用两次，就分别拿到第一行、第二行。读到末尾返回空字符串 \"\"，可以用它判断结束。",
          "文件指针决定“下一次从哪里读”。read() 读完后指针在末尾，此时再 readlines() 得到空列表。要重新读，重新打开文件即可。"
        ],
        "code": "f = open(\"scores.txt\", \"r\", encoding=\"utf-8\")\nprint(f.readline().strip())\nprint(f.readline().strip())\nf.read()\nrest = f.readlines()\nf.close()\nprint(\"再读一次行数：\", len(rest))\n\nf = open(\"scores.txt\", \"r\", encoding=\"utf-8\")\nprint(\"重新打开：\", f.readline().strip())\nf.close()",
        "files": {
          "scores.txt": "小林,92\n小周,88\n小吴,95\n"
        }
      },
      {
        "h": "五、四种读法的选择表",
        "p": [
          "同一个文件有四种读法，选哪种取决于“你要怎么用这些数据”。下面按用途给出结论，考试时照着选不会错。"
        ],
        "table": {
          "head": [
            "方法",
            "返回",
            "适合",
            "注意"
          ],
          "rows": [
            [
              "read()",
              "一个长字符串",
              "整个文件一起处理（如词频）",
              "大文件占内存"
            ],
            [
              "readlines()",
              "字符串列表，每行一项",
              "要按下标取某几行",
              "每项带 \\n"
            ],
            [
              "for line in f",
              "每次一行字符串",
              "逐行统计，最常用",
              "同样带 \\n，要 strip"
            ],
            [
              "readline()",
              "一行字符串",
              "只读前几行",
              "需要自己控制指针"
            ]
          ]
        },
        "note": "不管用哪种，行末的 \\n 都还在。要么 strip() 掉，要么 split() 时顺带处理，否则最后一行和前面的长度会不一致。"
      },
      {
        "h": "六、逐行处理的完整套路",
        "p": [
          "绝大多数文件题的结构都是：打开 → 循环每一行 → 清洗 → 计算 → 输出。把清洗放在循环第一行，后面就不用反复处理。"
        ],
        "code": "count = 0\ntotal = 0\n\nf = open(\"scores.txt\", \"r\", encoding=\"utf-8\")\nfor line in f:\n    line = line.strip()          # 去掉换行与首尾空格\n    if not line:                 # 跳过空行\n        continue\n    parts = line.split(\",\")\n    score = int(parts[1])\n    count += 1\n    total += score\nf.close()\nprint(\"人数：\", count)\nprint(\"平均分：{:.2f}\".format(total / count))",
        "files": {
          "scores.txt": "小林,92\n小周,88\n小吴,95\n"
        },
        "note": "先 strip 再 split，是文件题的第一条纪律。顺序写反，最后一项会带着 \\n，转 int 必然报错。"
      },
      {
        "h": "七、读取时的三个细节坑",
        "p": [
          "第一个坑是 \\n：readlines 与逐行迭代都不会帮你删掉行末换行，输出时会多一个空行或多一个字符。",
          "第二个坑是空文件：readlines 返回 []，如果你紧接着写 lines[0]，就是 IndexError。判断“文件是否为空”要写 if not lines。",
          "第三个坑是文件指针：read() 读完之后指针在末尾，再调 readlines() 只会得到空列表。要重新读，重新打开文件即可。"
        ],
        "code": "f = open(\"data.txt\", \"r\", encoding=\"utf-8\")\ncontent = f.read()        # 指针跑到末尾\nrest = f.readlines()      # []\nf.close()\n\nf = open(\"data.txt\", \"r\", encoding=\"utf-8\")\nlines = f.readlines()     # 重新打开才有内容\nf.close()\n\nprint(len(content), len(rest), len(lines))",
        "files": {
          "data.txt": "第一行\n第二行\n"
        }
      }
    ],
    "pitfalls": [
      "忘记行末的 \\n，直接比较字符串导致判断失败。",
      "read() 之后又 readlines()，得到空列表（指针已在末尾）。",
      "用 readlines 读超大文件，内存爆掉。",
      "把 read() 的结果当列表用，试图 lines[0]。"
    ],
    "memory": "read 得整串，readlines 得列表，for 逐行最省内存；行末带换行，先 strip 再比较。",
    "exercises": [
      {
        "kind": "choice",
        "prompt": "readlines() 的返回值是：",
        "options": [
          "一个字符串",
          "一个列表，每个元素是一行",
          "一个元组",
          "一个整数"
        ],
        "answer": 1,
        "explain": "readlines 返回列表，元素为各行字符串，且保留行末换行符；read() 才返回整个字符串。"
      },
      {
        "kind": "choice",
        "prompt": "先 f.read() 再 f.readlines()，第二次调用的结果是：",
        "options": [
          "与第一次相同",
          "空列表 []",
          "报错",
          "只剩最后一行"
        ],
        "answer": 1,
        "explain": "read() 已把指针移到文件末尾，再调用 readlines 读到的是空内容，返回空列表。要重新读需重新打开文件。"
      },
      {
        "kind": "output",
        "prompt": "运行下面的程序，输出什么？（data.txt 内容为两行：abc / def）",
        "code": "f = open(\"data.txt\", \"r\", encoding=\"utf-8\")\nlines = f.readlines()\nf.close()\n\nprint(len(lines), len(lines[0]))\nprint(len(lines[0].strip()))",
        "files": {
          "data.txt": "abc\ndef\n"
        },
        "expected": "2 4\n3",
        "explain": "两行，第一行 \"abc\\n\" 长度为 4（含换行符）；strip 去掉换行后长度为 3。这也是为什么处理前要先 strip。"
      },
      {
        "kind": "coding",
        "prompt": "读取 scores.txt，输出平均分、最高分和对应的姓名（每行格式：姓名,分数）。",
        "code": "# 每行格式：姓名,分数\nf = open(\"scores.txt\", \"r\", encoding=\"utf-8\")\n# 读取、统计并关闭文件\nf.close()",
        "files": {
          "scores.txt": "小林,92\n小周,88\n小吴,95\n小郑,76\n"
        },
        "reference": "f = open(\"scores.txt\", \"r\", encoding=\"utf-8\")\nlines = f.readlines()\nf.close()\n\ntotal = 0\ncount = 0\nbest_name = \"\"\nbest_score = -1\n\nfor line in lines:\n    line = line.strip()\n    if not line:\n        continue\n    name, score = line.split(\",\")\n    score = int(score)\n    total += score\n    count += 1\n    if score > best_score:\n        best_score = score\n        best_name = name\n\nprint(\"平均分：{:.2f}\".format(total / count))\nprint(\"最高分：{} {}\".format(best_name, best_score))",
        "checklist": [
          "每行先 strip，再判空",
          "split(\",\") 得到姓名和分数字符串",
          "分数要 int 转换后再比较",
          "求最大值用“先设最小初值，再逐个比较”的套路"
        ],
        "explain": "平均分 87.75，最高分是小吴 95。这个模板是所有“读表统计”题的基础，稍加修改就能做及格率、排名、分组统计。"
      },
      {
        "kind": "output",
        "prompt": "文件 data.txt 内容如下，运行程序后输出什么？",
        "code": "f = open(\"data.txt\", \"r\", encoding=\"utf-8\")\nlines = f.readlines()\nf.close()\n\nprint(len(lines))\nprint(len(lines[0]), len(lines[0].strip()))",
        "files": {
          "data.txt": "abc\ndef\n"
        },
        "expected": "2\n4 3",
        "explain": "文件里有两行，readlines 得到两个元素。lines[0] 是 \"abc\\n\"，长度 4；strip 去掉换行后是 \"abc\"，长度 3。这个差值就是 \\n 的痕迹。"
      }
    ]
  },
  {
    "title": "清洗、拆分与逐行处理",
    "lead": "真实文件很少是干净的：行末有换行、字段两边有空格、偶尔还有空行。文件题的一半工作，是把一行字符串拆成能计算的数据。",
    "goals": [
      "熟练组合 strip、split、replace 清洗一行数据",
      "会处理空格分隔与逗号分隔两种格式",
      "会跳过空行与表头",
      "能把字符串字段转成数值"
    ],
    "blocks": [
      {
        "h": "一、标准三步：strip → split → 转换",
        "p": [
          "读进来的一行先 strip 去掉两端的空白与换行，再 split 按分隔符切成列表，最后把需要的字段转成 int 或 float。这三步几乎出现在每一道文件题里。",
          "如果字段之间可能有多个空格，split() 不带参数最稳；如果是逗号分隔，split(\",\")；如果分隔符是竖线，split(\"|\")。"
        ],
        "code": "line = \"  小林, 92 , 男  \\n\"\nparts = line.strip().split(\",\")\nprint(parts)\n\nname = parts[0]\nscore = int(parts[1])\nprint(name, score + 8)"
      },
      {
        "h": "二、两种常见格式的解析",
        "p": [
          "空格分隔（成绩单、日志）：split() 后按位置取，字段数固定。逗号分隔（csv）：split(\",\") 后按位置取，注意有的字段本身带空格，要再 strip。",
          "如果字段里有逗号（比如地址），简单 split 就会错位。课程里按固定分隔符处理，遇到字段自身带逗号时要先意识到 split 会切错。"
        ],
        "code": "row1 = \"90 85 77\"\nscores = []\nfor x in row1.split():\n    scores.append(int(x))\ntotal = 0\nfor s in scores:\n    total += s\nprint(scores, total)\n\nrow2 = \"笔记本,120,6.5\"\nname, num, price = row2.split(\",\")\nprint(name, int(num) * float(price))"
      },
      {
        "h": "三、跳过空行与表头",
        "p": [
          "文件末尾常有空行，直接 split 会得到 ['']，转 int 就报错。判断一下 if not line: continue 就能跳过。",
          "带表头的文件（第一行是字段名），要么用 lines[1:] 从第二行开始，要么在循环里判断是不是表头。前者更简洁，但前提是确实只有一行表头。"
        ],
        "code": "f = open(\"campus_sales.txt\", \"r\", encoding=\"utf-8\")\nlines = f.readlines()\nf.close()\n\ntotal = 0\nfor line in lines[1:]:           # 跳过表头\n    line = line.strip()\n    if not line:\n        continue\n    name, num, price = line.split(\",\")\n    total += int(num) * float(price)\n\nprint(\"总销售额：{:.1f}\".format(total))",
        "files": {
          "campus_sales.txt": "学习用品,销售数量,单价\n笔记本,120,6.5\n中性笔,400,2.5\n文件夹,80,9\n订书机,50,18\n台灯,30,45\n"
        }
      },
      {
        "h": "四、replace 处理脏数据",
        "p": [
          "有的文件用“元”“个”这类单位，或者用中文逗号。可以先用 replace 把干扰字符换掉，再 split。",
          "replace 会把所有出现的字符都换掉，所以清理单位、中文标点都很方便；它返回新字符串，要记得重新赋值。"
        ],
        "code": "line = \"笔记本，120，6.5元\"\nclean = line.replace(\"，\", \",\").replace(\"元\", \"\")\nname, num, price = clean.split(\",\")\nprint(name, float(num) * float(price))"
      },
      {
        "h": "五、逗号分隔文件的处理",
        "p": [
          "读取逗号分隔文件时，用 split(\",\") 手工切分即可。记得先 strip，再按位置取字段。",
          "如果某行字段数不对，先用 if len(parts) < 3: continue 挡住，避免取下标时越界。"
        ],
        "code": "f = open(\"scores.csv\", \"r\", encoding=\"utf-8\")\nfor line in f:\n    parts = line.strip().split(\",\")\n    print(parts)\nf.close()",
        "files": {
          "scores.csv": "姓名,语文,数学\n小林,92,88\n小周,85,90\n"
        }
      },
      {
        "h": "六、脏数据清单：拿到文件先检查这五项",
        "p": [
          "真实数据从来不干净。做题时按这五项过一遍，能挡掉大部分异常。"
        ],
        "list": [
          "空行：strip 后为空就 continue，否则 split 得到 ['']，转数字报错。",
          "表头：第一行是列名，统计时要跳过（可以先用一次 readline 吃掉）。",
          "多余空格：\" 92\" 直接 int 会 ValueError，要先 strip。",
          "缺列：某行只有两个字段时，取 parts[2] 会 IndexError，用长度判断兜住。",
          "编码：中文乱码或 UnicodeDecodeError，检查 encoding='utf-8'。"
        ],
        "code": "f = open(\"scores.csv\", \"r\", encoding=\"utf-8\")\nheader = f.readline()            # 先吃掉表头\nfor line in f:\n    line = line.strip()\n    if not line:\n        continue\n    parts = line.split(\",\")\n    for i in range(len(parts)):\n        parts[i] = parts[i].strip()\n    if len(parts) < 3:\n        continue                 # 缺列就跳过\n    print(parts[0], int(parts[1]) + int(parts[2]))\nf.close()",
        "files": {
          "scores.csv": "姓名,语文,数学\n小林,92,88\n\n小周, 85 , 90\n坏行,1\n"
        }
      },
      {
        "h": "七、一道完整的清洗题",
        "p": [
          "把“脏 CSV → 干净列表”当成一个固定流程来练：读行、去空行、去表头、切分、修空格、校验列数、转类型。七步走完，数据就能直接拿去算。"
        ],
        "code": "records = []\n\nf = open(\"raw.csv\", \"r\", encoding=\"utf-8\")\nheader = f.readline()          # 跳过表头\nfor line in f:\n    line = line.strip()\n    if not line:\n        continue\n    parts = line.split(\",\")\n    for i in range(len(parts)):\n        parts[i] = parts[i].strip()\n    if len(parts) != 3:\n        continue\n    name, subject, score = parts\n    ok = True\n    dot = 0\n    digits = 0\n    for ch in score:\n        if ch == \".\":\n            dot += 1\n        elif ch >= \"0\" and ch <= \"9\":\n            digits += 1\n        else:\n            ok = False\n    if not ok or dot > 1 or digits == 0:\n        continue               # 不是合法数字就跳过\n    records.append((name, subject, float(score)))\nf.close()\n\nprint(len(records))\nprint(records[0])",
        "files": {
          "raw.csv": "姓名,科目,分数\n小林,数学,92\n\n小周, 英语 , 88.5\n坏行,只有两列\n小吴,物理,缺考\n"
        },
        "note": "判断“像数字的字符串”可以逐字符检查：只能出现 0~9 和一个小数点，并且至少有一位数字。这样不依赖额外的字符串方法。"
      }
    ],
    "pitfalls": [
      "忘记 strip，导致字段带着 \\n，转 int 时报 ValueError。",
      "空行不跳过，split 后取下标 1 报 IndexError。",
      "把表头也当数据处理，int(\"销售数量\") 报错。",
      "字段带单位（元、个）时直接 float，报 ValueError。"
    ],
    "memory": "先 strip 去两头，再 split 切开，最后 int/float 转数值；空行跳过，表头绕开。",
    "exercises": [
      {
        "kind": "choice",
        "prompt": "读取文件后把每行转成数据，最稳妥的顺序是：",
        "options": [
          "split → strip → int",
          "strip → split → int",
          "int → split → strip",
          "split → int → strip"
        ],
        "answer": 1,
        "explain": "先去两端空白与换行（strip），再按分隔符切（split），最后把数值字段转换（int/float）。顺序错了会因为 \\n 或空格导致转换失败。"
      },
      {
        "kind": "choice",
        "prompt": "运行下面的程序，输出什么？",
        "code": "line = \"90 85 77\"\nscores = []\nfor x in line.split():\n    scores.append(int(x))\nprint(scores)",
        "options": [
          "['90', '85', '77']",
          "[90, 85, 77]",
          "252",
          "报错"
        ],
        "answer": 1,
        "explain": "split() 不带参数按空白切分，得到三个字符串；循环逐个 int 转换，得到整数列表。"
      },
      {
        "kind": "output",
        "prompt": "运行下面的程序，输出什么？（campus_sales.txt 第一行是表头）",
        "code": "f = open(\"campus_sales.txt\", \"r\", encoding=\"utf-8\")\nlines = f.readlines()\nf.close()\n\nprint(len(lines))\nprint(lines[1].strip().split(\",\")[0])",
        "files": {
          "campus_sales.txt": "学习用品,销售数量,单价\n笔记本,120,6.5\n中性笔,400,2.5\n文件夹,80,9\n订书机,50,18\n台灯,30,45\n"
        },
        "expected": "6\n笔记本",
        "explain": "文件共 6 行（含表头）；lines[1] 是第二条数据“笔记本,120,6.5”，切分后第一个字段是“笔记本”。"
      },
      {
        "kind": "coding",
        "prompt": "读取 campus_sales.txt，计算每种学习用品的销售额（数量 × 单价），打印销售额超过 800 元的用品名与金额，最后打印总销售额。",
        "code": "# 第一行是表头，格式：学习用品,销售数量,单价\nf = open(\"campus_sales.txt\", \"r\", encoding=\"utf-8\")\n# 读取并处理文件\nf.close()",
        "files": {
          "campus_sales.txt": "学习用品,销售数量,单价\n笔记本,120,6.5\n中性笔,400,2.5\n文件夹,80,9\n订书机,50,18\n台灯,30,45\n"
        },
        "reference": "f = open(\"campus_sales.txt\", \"r\", encoding=\"utf-8\")\nlines = f.readlines()\nf.close()\n\ntotal = 0\nfor line in lines[1:]:\n    line = line.strip()\n    if not line:\n        continue\n    name, num, price = line.split(\",\")\n    amount = int(num) * float(price)\n    total += amount\n    if amount > 800:\n        print(\"{}：{:.1f} 元\".format(name, amount))\n\nprint(\"总销售额：{:.1f} 元\".format(total))",
        "checklist": [
          "lines[1:] 跳过表头",
          "strip 后判空",
          "int(num) * float(price) 计算销售额",
          "总销售额在循环外累加，最后打印"
        ],
        "explain": "各用品销售额：笔记本 780、中性笔 1000、文件夹 720、订书机 900、台灯 1350。超过 800 元的是中性笔、订书机和台灯，总计 4750 元。这道题考“逐行解析 + 条件输出 + 累计”。"
      },
      {
        "kind": "output",
        "prompt": "文件 scores.csv 内容如下，运行程序后输出什么？（注意表头、空行与缺列的处理）",
        "code": "f = open(\"scores.csv\", \"r\", encoding=\"utf-8\")\nheader = f.readline()\nn = 0\nfor line in f:\n    line = line.strip()\n    if not line:\n        continue\n    parts = line.split(\",\")\n    for i in range(len(parts)):\n        parts[i] = parts[i].strip()\n    if len(parts) < 3:\n        continue\n    n += 1\nf.close()\nprint(n)",
        "files": {
          "scores.csv": "姓名,语文,数学\n小林,92,88\n\n小周, 85 , 90\n坏行,1\n"
        },
        "expected": "2",
        "explain": "表头被 readline 吃掉；空行被 continue 跳过；小林、小周两行合法，各计 1；“坏行,1”只有两列，被长度判断挡掉。所以 n = 2。"
      }
    ]
  },
  {
    "title": "写入文件与关闭",
    "lead": "写文件的坑集中在两处：write 不会自动换行，'w' 会清空原内容。把这两点记住，写完再调用 close()，写入部分就稳了。",
    "goals": [
      "掌握 write() 的用法",
      "知道 write 不会自动换行",
      "会用 'a' 追加与 'w' 覆盖",
      "理解为什么必须 close"
    ],
    "blocks": [
      {
        "h": "一、write()：只接受字符串，不自动换行",
        "p": [
          "write(s) 把字符串 s 写到文件当前位置，返回写入的字符数。它和 print 最大的区别是不加换行，也不接受数字。写数字要先 str() 或格式化。",
          "所以写多行时必须自己拼 \\n：f.write(name + \",\" + str(score) + \"\\n\")。漏掉 \\n，所有内容会挤成一行。"
        ],
        "code": "f = open(\"out.txt\", \"w\", encoding=\"utf-8\")\nf.write(\"第一行\\n\")\nf.write(\"第二行\\n\")\nf.write(str(95) + \" 分\\n\")\nf.close()\nf = open(\"out.txt\", \"r\", encoding=\"utf-8\")\nprint(f.read())\nf.close()"
      },
      {
        "h": "二、写多行：循环调用 write",
        "p": [
          "write 一次写一个字符串，不会自动换行。要写多行，就用 for 循环逐行 write，并让每行字符串自己带 \\n。",
          "如果列表元素是从 readlines 拿来的、本身带 \\n，直接逐行写回去就能保持原格式，这是“复制文件”的简便写法。"
        ],
        "code": "lines = [\"小林,92\\n\", \"小周,88\\n\"]\nf = open(\"copy.txt\", \"w\", encoding=\"utf-8\")\nfor line in lines:\n    f.write(line)\nf.close()\n\nf = open(\"copy.txt\", \"r\", encoding=\"utf-8\")\nprint(f.read())\nf.close()"
      },
      {
        "h": "三、'a' 追加：保留原内容",
        "p": [
          "用 'a' 打开，写入的内容接在原文件末尾。适合做日志、累加记录。用 'w' 则会先清空，写之前一定要想清楚。",
          "一个常见作业题：把每次运行的结果追加到 result.txt，多次运行后能看到历史记录。这时必须用 'a'。"
        ],
        "code": "f = open(\"log.txt\", \"a\", encoding=\"utf-8\")\nf.write(\"2026-12-15 运行一次\\n\")\nf.close()\nf = open(\"log.txt\", \"r\", encoding=\"utf-8\")\nprint(f.read())\nf.close()"
      },
      {
        "h": "四、close() 到底在做什么",
        "p": [
          "write 写的是内存缓冲区，close() 才把缓冲区刷到磁盘。不关闭就退出程序，可能丢数据；在 Windows 上，文件被占用时别的程序也打不开。",
          "open 之后一定要 close()，把缓冲区内容刷到磁盘；即使中间出现异常，也应当在正常流程里显式关闭文件。"
        ],
        "code": "f = open(\"demo.txt\", \"w\", encoding=\"utf-8\")\nf.write(\"内容\")\nf.close()          # 不写这一句，内容可能没落盘\n\nf = open(\"demo.txt\", \"a\", encoding=\"utf-8\")\nf.write(\"\\n追加一行\")\nf.close()"
      },
      {
        "h": "五、写入中文必须指定 encoding",
        "p": [
          "写文件和读文件一样，编码要显式声明。不写 encoding 时，Windows 会用 GBK 写，别人用 UTF-8 打开就乱码。",
          "另一个细节：写入的内容必须全是字符串。数字要先 str() 或 format 成字符串，否则 TypeError: write() argument must be str。"
        ],
        "code": "rows = [(\"小林\", 92), (\"小周\", 88)]\n\nf = open(\"out.txt\", \"w\", encoding=\"utf-8\")\nfor name, score in rows:\n    f.write(\"{}：{} 分\\n\".format(name, score))\nf.close()\nf = open(\"out.txt\", \"r\", encoding=\"utf-8\")\nprint(f.read())\nf.close()",
        "note": "f.write(92) 报 TypeError；要么 f.write(str(92))，要么 f.write(\"{}\\n\".format(92))。"
      },
      {
        "h": "六、写文件的三个判分点",
        "p": [
          "写文件题的给分点非常固定：① 用 open 打开并指定 encoding，最后调用 close()；② 内容全是字符串；③ 每行自己补 \\n。三条都做到，格式分不会丢。",
          "如果是“在已有文件后面补记录”，模式必须用 'a'；如果是“生成新的结果文件”，用 'w'。选错模式，前面算得再对也会被判错。"
        ],
        "code": "rows = [(\"小林\", 92), (\"小周\", 88)]\n\nf = open(\"result.txt\", \"w\", encoding=\"utf-8\")\nf.write(\"姓名,分数\\n\")                 # 表头自己写\nfor name, score in rows:\n    f.write(\"{},{}\\n\".format(name, score))\nf.close()\nf = open(\"result.txt\", \"r\", encoding=\"utf-8\")\nprint(f.read())\nf.close()",
        "note": "写完立刻读回来验证一遍，是考场上的好习惯：能立刻发现换行、编码、模式的问题。"
      }
    ],
    "pitfalls": [
      "write(95) 直接写数字，报 TypeError。",
      "忘记写 \\n，多行内容挤成一行。",
      "用 'w' 想追加，把原文件清空了。",
      "不 close 就去读同一个文件，读到空内容。"
    ],
    "memory": "write 只吃字符串、不换行；w 清空、a 追加；close 才落盘，用完记得关。",
    "exercises": [
      {
        "kind": "choice",
        "prompt": "关于 write() 方法，下列说法正确的是：",
        "options": [
          "会自动在末尾添加换行符",
          "可以接受整数参数",
          "只接受字符串参数，且不会自动换行",
          "只能写入一行"
        ],
        "answer": 2,
        "explain": "write 的参数必须是字符串，且不会自动加换行，需要自己写 \\n；这正是它与 print 的两大区别。"
      },
      {
        "kind": "choice",
        "prompt": "要在一个已有内容的文件末尾继续写，应使用：",
        "options": [
          "open(f, 'w')",
          "open(f, 'a')",
          "open(f, 'r')",
          "open(f, 'x')"
        ],
        "answer": 1,
        "explain": "'a' 是追加模式，保留原内容并在末尾写入；'w' 会清空，'r' 只读，'x' 要求文件不存在。"
      },
      {
        "kind": "output",
        "prompt": "运行下面的程序，逐行写出输出（第一行是文件内容）：",
        "code": "f = open(\"t.txt\", \"w\", encoding=\"utf-8\")\nf.write(\"A\")\nf.write(\"B\")\nf.write(\"\\n\")\nf.write(\"C\")\nf.close()\n\nf = open(\"t.txt\", \"r\", encoding=\"utf-8\")\ndata = f.read()\nf.close()\n\nprint(data)\nprint(len(data))",
        "expected": "AB\nC\n4",
        "explain": "前两次 write 没有换行，所以 A、B 连在一起；第三次写入换行符；最后写 C。数据是 \"AB\\nC\"，长度 4（A、B、换行、C）。"
      },
      {
        "kind": "coding",
        "prompt": "把 1 到 10 的平方按“n,平方”的格式写入 squares.txt，每行一条，然后读回来打印。",
        "code": "# 写入 squares.txt\nf = open(\"squares.txt\", \"w\", encoding=\"utf-8\")\n# 循环写入 1 到 10 的平方\nf.close()\n\nf = open(\"squares.txt\", \"r\", encoding=\"utf-8\")\nprint(f.read())\nf.close()",
        "reference": "f = open(\"squares.txt\", \"w\", encoding=\"utf-8\")\nfor i in range(1, 11):\n    f.write(\"{},{}\\n\".format(i, i * i))\nf.close()\n\nf = open(\"squares.txt\", \"r\", encoding=\"utf-8\")\nprint(f.read())\nf.close()",
        "checklist": [
          "循环 1 到 10，range 右端写 11",
          "格式化成 n,平方 的形式",
          "每行末尾必须加 \\n",
          "写完再读一次验证"
        ],
        "explain": "输出 1,1 到 10,100 共 10 行。这个练习把“循环 + 格式化 + 写入”串起来，是生成数据文件的通用模板。"
      }
    ]
  },
  {
    "title": "数据分析实战：成绩、词频与统计",
    "lead": "把前面几节拼起来，就是一道完整的期末编程题：读文件、逐行解析、累加统计、条件筛选、格式化输出。这一节给三个可直接套用的模板。",
    "goals": [
      "会写“读表—统计—输出”的完整流程",
      "掌握平均值、最高分、及格率的算法",
      "会做词频统计并按次数排序",
      "知道统计类题目的常见丢分点"
    ],
    "blocks": [
      {
        "h": "一、成绩统计：四个必备指标",
        "p": [
          "给定一份“姓名,分数”的成绩文件，常考的指标有四个：总人数、平均分、最高分与对应姓名、及格率。四者的骨架相同，都是“遍历累加 + 条件判断”。",
          "写法上有个小技巧：最高分先设成很小的初值（如 -1），然后逐个比较更新；及格人数用计数器，最后除以总人数。空文件要单独处理，否则除以 0 报错。"
        ],
        "code": "f = open(\"scores.txt\", \"r\", encoding=\"utf-8\")\nlines = f.readlines()\nf.close()\ntotal = 0\ncount = 0\npass_count = 0\nbest_name, best_score = \"\", -1\n\nfor line in lines:\n    line = line.strip()\n    if not line:\n        continue\n    name, score = line.split(\",\")\n    score = int(score)\n    total += score\n    count += 1\n    if score >= 60:\n        pass_count += 1\n    if score > best_score:\n        best_name, best_score = name, score\n\nprint(\"人数：\", count)\nprint(\"平均分：{:.2f}\".format(total / count))\nprint(\"最高分：{} {}\".format(best_name, best_score))\nprint(\"及格率：{:.1%}\".format(pass_count / count))",
        "files": {
          "scores.txt": "小林,92\n小周,88\n小吴,95\n小郑,76\n小冯,58\n"
        }
      },
      {
        "h": "二、分组统计：用字典当计数器",
        "p": [
          "按班级统计人数、按等级统计分布，本质都是“用一个字典累计”。键是类别，值是计数。核心一句是 counts[key] = counts.get(key, 0) + 1。",
          "统计完再遍历字典输出。如果需要按次数排序，可以先把 items() 的结果转成列表，再用循环比较交换（词频实战里会写）。"
        ],
        "code": "f = open(\"class_scores.txt\", \"r\", encoding=\"utf-8\")\nlines = f.readlines()\nf.close()\n\ndist = {}\nfor line in lines:\n    line = line.strip()\n    if not line:\n        continue\n    cls, score = line.split(\",\")\n    score = int(score)\n    if score >= 90:\n        level = \"优秀\"\n    elif score >= 60:\n        level = \"及格\"\n    else:\n        level = \"不及格\"\n    key = cls + \"-\" + level\n    dist[key] = dist.get(key, 0) + 1\n\nfor k, v in dist.items():\n    print(k, v)",
        "files": {
          "class_scores.txt": "一班,92\n一班,58\n二班,85\n二班,45\n一班,76\n二班,95\n"
        }
      },
      {
        "h": "三、词频统计：文本分析的第一步",
        "p": [
          "读一篇文章，统计每个词出现的次数，按次数从高到低输出——这是最经典的文本分析题。步骤是：读全文 → 转小写 → 去标点 → 切词 → 计数 → 排序。",
          "去标点最简单的方法是 replace 几个常见符号；中文分词需要 jieba 库，英文文本用 split 就够。"
        ],
        "code": "f = open(\"article.txt\", \"r\", encoding=\"utf-8\")\ntext = f.read()\nf.close()\n\ntext = text.lower()\nfor ch in \",.!?;:\\\"'()[]\":\n    text = text.replace(ch, \" \")\n\ncounts = {}\nfor word in text.split():\n    counts[word] = counts.get(word, 0) + 1\n\nitems = []\nfor item in counts.items():\n    items.append(item)\n\nfor i in range(len(items)):\n    for j in range(i + 1, len(items)):\n        if items[j][1] > items[i][1]:\n            items[i], items[j] = items[j], items[i]\n\nfor i in range(5):\n    word, n = items[i]\n    print(\"{}: {}\".format(word, n))",
        "files": {
          "article.txt": "Python is simple. Python is powerful. Data analysis with Python is fun, and Python is everywhere."
        }
      },
      {
        "h": "四、统计题的丢分点清单",
        "p": [
          "统计题不难，丢分往往在细节。交卷前按这份清单过一遍，能救回不少分。"
        ],
        "list": [
          "有没有跳过表头与空行？",
          "数值字段有没有 int / float 转换？",
          "空文件、除零有没有考虑？",
          "平均分保留两位小数了吗？",
          "输出格式是否与题目一致（冒号、单位、换行）？",
          "变量名是否清楚，逻辑是否一眼能看懂（过程分）？"
        ]
      },
      {
        "h": "五、输出排版：让结果像一张表",
        "p": [
          "多行输出时，用格式控制标记把列对齐，比用空格硬凑专业得多。常用组合是左对齐 {: <8} 配右对齐 {:>6.1f}。",
          "如果题目给了样张输出，一定照着样张的宽度和分隔符写，多一个空格都可能被判错。"
        ],
        "code": "rows = [(\"小林\", 92), (\"小周\", 88), (\"小吴\", 95)]\ntotal = 0\nfor i in range(len(rows)):\n    total += rows[i][1]\n\nprint(\"{:<8}{:>6}\".format(\"姓名\", \"分数\"))\nfor name, score in rows:\n    print(\"{:<8}{:>6}\".format(name, score))\nprint(\"{:<8}{:>6.1f}\".format(\"平均\", total / len(rows)))",
        "note": "中文在不同字体下宽度不一致，对齐可能看起来歪，但字符数是对的。判分看字符，不看像素。"
      },
      {
        "h": "六、15 分文件题的答题顺序",
        "p": [
          "这道题通常给 15 分钟。建议按“骨架 → 计算 → 输出 → 检查”四步走，先拿结构分，再补细节。"
        ],
        "list": [
          "第 1~2 分钟：写出 open / close 骨架和循环，先把文件读进来（此时已经拿到基础分）。",
          "第 3~6 分钟：写累加、计数、比较，把要用的变量先初始化成 0 或 None。",
          "第 7~10 分钟：按题目样张写 print 或 format，注意小数位与分隔符。",
          "第 11~13 分钟：补 try/except 与空行判断，防止脏数据把程序打断。",
          "第 14~15 分钟：回头检查 encoding、模式、变量名拼写。"
        ],
        "note": "不要一上来就追求“最简写法”。先让它跑通，再考虑能不能少写两行——考场上的分数只认结果。"
      }
    ],
    "pitfalls": [
      "统计平均分时把表头也算了进去，或除以了行数而非数据条数。",
      "及格率算成小数却按百分数输出，或反之。",
      "词频统计没转小写，Python 与 python 被当成两个词。",
      "排序后忘记切片，把全部词都打印出来。"
    ],
    "memory": "读表三件事：跳过表头、转换数值、累加计数；输出四指标：人数、均分、最高、及格率。",
    "exercises": [
      {
        "kind": "choice",
        "prompt": "统计成绩平均值时，用 total / count 而不用 total / len(lines)，主要原因是：",
        "options": [
          "len(lines) 太慢",
          "lines 可能包含表头或空行，数量与实际数据条数不一致",
          "total 必须是浮点数",
          "count 会自动去重"
        ],
        "answer": 1,
        "explain": "表头与空行会让 len(lines) 大于真实数据条数，导致平均分偏小。用专门的计数器最可靠。"
      },
      {
        "kind": "choice",
        "prompt": "要把词频统计结果按次数从高到低排序，下列思路正确的是：",
        "options": [
          "把 items() 的结果转成列表，用两层循环比较次数并交换",
          "直接 sorted(counts)",
          "counts.sort()",
          "sorted(counts.values()) 就能按次数排好"
        ],
        "answer": 0,
        "explain": "counts.items() 得到 (词, 次数) 元组；再用两层循环比较下标 1 的次数并交换，就能从高到低排列。直接 sorted(counts) 只能按词排序，values() 排序会丢掉单词。"
      },
      {
        "kind": "output",
        "prompt": "运行下面的程序，输出什么？",
        "code": "data = [\"一班,90\", \"一班,50\", \"二班,80\"]\ndist = {}\nfor line in data:\n    cls, score = line.split(\",\")\n    score = int(score)\n    level = \"不及格\"\n    if score >= 60:\n        level = \"及格\"\n    key = cls + level\n    dist[key] = dist.get(key, 0) + 1\n\nprint(dist)",
        "expected": "{'一班及格': 1, '一班不及格': 1, '二班及格': 1}",
        "explain": "三条数据分别落在三个不同的键上，每个键计数为 1。这种“拼接键”的分组写法在处理二维分类时很好用。"
      },
      {
        "kind": "coding",
        "prompt": "读取 article.txt，统计总词数、不同单词数，并输出出现次数最多的 3 个单词及其次数（不区分大小写，忽略逗号句号）。",
        "code": "f = open(\"article.txt\", \"r\", encoding=\"utf-8\")\n# 读取、统计并关闭文件\nf.close()",
        "files": {
          "article.txt": "Python is simple. Python is powerful. Data analysis with Python is fun."
        },
        "reference": "f = open(\"article.txt\", \"r\", encoding=\"utf-8\")\ntext = f.read()\nf.close()\n\ntext = text.lower()\nfor ch in \",.!?;:\":\n    text = text.replace(ch, \" \")\n\nwords = text.split()\ncounts = {}\nfor w in words:\n    counts[w] = counts.get(w, 0) + 1\n\nprint(\"总词数：\", len(words))\nprint(\"不同单词数：\", len(counts))\n\nitems = []\nfor item in counts.items():\n    items.append(item)\n\nfor i in range(len(items)):\n    for j in range(i + 1, len(items)):\n        if items[j][1] > items[i][1] or (items[j][1] == items[i][1] and items[j][0] < items[i][0]):\n            items[i], items[j] = items[j], items[i]\n\nfor i in range(3):\n    w, n = items[i]\n    print(w, n)",
        "checklist": [
          "先转小写，保证大小写合并",
          "替换掉常见标点，再 split",
          "用字典计数",
          "用两层循环按“次数降序、单词升序”交换排序"
        ],
        "explain": "总词数 13，不同单词 7，出现最多的是 python（3 次）、is（3 次）。排序时同时比较次数和字母序，结果稳定，不会因为字典顺序变化而输出不同。"
      },
      {
        "kind": "output",
        "prompt": "文件 scores.txt 内容如下，运行程序后输出什么？（第三行是格式化结果，保留两位小数）",
        "code": "total = 0\nn = 0\n\nf = open(\"scores.txt\", \"r\", encoding=\"utf-8\")\nfor line in f:\n    line = line.strip()\n    if not line:\n        continue\n    name, score = line.split(\",\")\n    total += int(score)\n    n += 1\nf.close()\n\nprint(n)\nprint(total)\nprint(\"{:.2f}\".format(total / n))",
        "files": {
          "scores.txt": "小林,92\n小周,58\n小吴,95\n"
        },
        "expected": "3\n245\n81.67",
        "explain": "三行数据，人数 3；总分 92 + 58 + 95 = 245；平均 245 / 3 = 81.666…，保留两位小数得 81.67。"
      }
    ]
  }
]);
})();
