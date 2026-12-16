/* 课程骨架：板块信息 + 内容容器。各章节内容在 content/ 下的独立文件中注册。 */
window.PY_COURSE = {
  meta: {
    title: "计算思维与人工智能（Python 语言程序与设计）",
    semester: "2026 秋季学期",
    totalScore: "100 分",
  },
  sections: [
    {
      key: "think",
      no: "02",
      title: "计算思维与信息表示",
      note: "了解为主",
      group: "课程入门",
      summary: "先弄懂计算机在做什么：计算的本质、二进制的由来、数字和汉字怎样变成 0 和 1。这部分只考选择题，是稳定得分区。",
      tags: ["计算思维", "二进制", "进制转换", "ASCII / Unicode"],
    },
    {
      key: "io",
      no: "03",
      title: "输入输出与变量",
      group: "基础语法",
      summary: "程序的最外层就三件事：接住输入、算出结果、说清楚输出。input、eval、print、format 是读懂一切代码的第一组钥匙。",
      tags: ["print()", "input()", "eval()", "format()"],
    },
    {
      key: "types",
      no: "04",
      title: "数据类型与容器",
      group: "基础语法",
      summary: "数字、字符串、列表、元组、集合、字典，六种数据形状决定了你能对它做什么。考试里的输出预测题几乎全在这里出。",
      tags: ["int / float", "str", "list", "tuple", "set", "dict"],
    },
    {
      key: "control",
      no: "05",
      title: "程序控制结构",
      group: "基础语法",
      summary: "顺序是默认路线，分支负责选择，循环负责重复。把缩进、边界和 break / continue 看清，程序填空就能稳住。",
      tags: ["if / elif / else", "for", "while", "break / continue"],
    },
    {
      key: "functions",
      no: "06",
      title: "函数与模块",
      group: "进阶语法",
      summary: "把重复逻辑封装成有名字的工具，用参数接收变化，用 return 把结果交还。再往前走一步，就是模块、包的导入与第三方库的安装。",
      tags: ["def", "参数", "return", "作用域", "递归", "模块"],
    },
    {
      key: "files",
      no: "07",
      title: "文件与数据分析",
      group: "重点应用",
      summary: "期末编程题的第一道：打开、处理、关闭。txt 和 csv 都先当文本文件看，一行一行拆，稳定拿分。",
      tags: ["open()", "read()", "readlines()", "write()", "close()"],
    },
    {
      key: "gui",
      no: "08",
      title: "GUI 窗口",
      group: "重点应用",
      summary: "期末编程题的第二道，也是分值最高的一道：建窗口、摆控件、绑事件、开循环。模板背熟就能拿过程分。",
      tags: ["tkinter", "Tk()", "Entry", "Button", "Radiobutton"],
    },
    {
      key: "ai",
      no: "09",
      title: "AI 与大模型",
      group: "拓展阅读",
      summary: "选择题里的科普部分：AI、机器学习、深度学习的关系，监督与无监督，训练集与测试集，大模型与提示词。",
      tags: ["监督学习", "分类 / 回归 / 聚类", "Transformer", "Prompt"],
    },
  ],
  topics: {},
  register(key, list) {
    this.topics[key] = list;
  },
};