"use client";

import { useEffect, useMemo, useRef, useState } from "react";

type Lesson = {
  day: number;
  title: string;
  level: string;
  duration: string;
  goal: string;
  concepts: { name: string; plain: string }[];
  code: string;
  exercises: string[];
  project: string;
  deliverable: string;
  feynman: string;
  review: string[];
  light?: boolean;
  play?: boolean;
};

const lessons: Lesson[] = [
  {
    day: 1, title: "从一行代码开始：文字、变量与列表", level: "真正的起点", duration: "145 分钟",
    goal: "看懂每一个符号的作用，并让 Python 保存两个文件名、显示整份清单、最后数出数量。",
    concepts: [
      { name: "print( )", plain: "让 Python 把括号里面的内容显示出来。括号表示：把这份内容交给 print。" },
      { name: "引号 \" \"", plain: "告诉 Python：引号里面是一段原样保存的文字，不是命令。" },
      { name: "等号 =", plain: "把右边的数据保存到左边的名字里。它在这里表示“保存”，不是数学题里的相等。" },
      { name: "变量", plain: "给一份数据起名字。file_name 是盒子标签，\"sales.xlsx\" 是盒子里的内容。" },
      { name: "方括号 [ ]", plain: "表示一个列表，也就是把多份同类数据按顺序装在一起。" },
      { name: "逗号 ,", plain: "把列表里的第一项和第二项隔开。逗号不属于文件名本身。" },
    ],
    code: `# 第 1 步：显示一段文字\nprint("sales.xlsx")\n\n# 第 2 步：先保存，再显示\nfile_name = "sales.xlsx"\nprint(file_name)\n\n# 第 3 步：把两个文件名放进列表\nfiles = ["sales.xlsx", "photo.jpg"]\nprint("文件清单：", files)\n\n# 第 4 步：数一数列表里有几项\nprint("文件数量：", len(files))`,
    exercises: ["运行 print(\"sales.xlsx\")，确认输出不带引号", "把 sales.xlsx 改成自己的文件名", "创建 file_name 变量并打印", "建立包含2个文件名的列表", "增加第3个文件名并确认数量变成3"],
    project: "三项文件清单：显示完整清单，并输出总数量",
    deliverable: "代码能显示3个自己填写的文件名；最后输出“文件数量：3”；能够指出引号、括号、等号、方括号和逗号的作用。",
    feynman: "请不用“变量、列表”这些术语，向一个没学过代码的人解释：Python 是怎样记住三个文件名并把它们数出来的？",
    review: ["print 后面的括号有什么用？", "为什么文件名需要引号？", "等号左右两边分别是什么？", "方括号和逗号分别做什么？"],
  },
  {
    day: 2, title: "条件、循环与函数", level: "基础", duration: "145 分钟",
    goal: "让程序自动判断、重复处理，并把步骤封装成可以反复调用的小工具。",
    concepts: [
      { name: "if", plain: "像分拣员：满足条件走这条路，否则走另一条路。" },
      { name: "for", plain: "把同一件事依次应用到列表中的每一项。" },
      { name: "函数", plain: "一台有入口和出口的小机器：参数是原料，return 是成品。" },
    ],
    code: `def get_file_type(name):\n    if name.endswith(".xlsx"):\n        return "excel"\n    return "other"\n\nfor name in ["a.xlsx", "b.pdf"]:\n    print(name, get_file_type(name))`,
    exercises: ["判断分数是否合格", "循环输出5个文件名", "跳过临时文件", "写一个生成文件名的函数"],
    project: "把第1天统计器拆成 get_file_type、count_files、print_summary、main 等5个函数",
    deliverable: "≥5个函数；处理20个文件名；每个函数只有一个职责。",
    feynman: "print 和 return 有什么区别？如果函数只有 print，会给后续处理带来什么困难？",
    review: ["不看代码写出一个 if", "for 循环中的单个变量代表什么？", "函数的输入、处理、输出分别在哪里？"],
  },
  {
    day: 3, title: "文件路径与异常处理", level: "基础", duration: "145 分钟",
    goal: "安全地查看和整理文件，并让脚本遇到错误时给出清楚提示。",
    concepts: [
      { name: "Path", plain: "Python 里的智能路径对象，可以拼接路径、检查存在性和读取后缀。" },
      { name: "异常", plain: "程序运行时发生的意外；try/except 是预先准备的应急方案。" },
      { name: "dry run", plain: "只展示准备做什么，不真正移动文件，是自动化的安全预演。" },
    ],
    code: `from pathlib import Path\n\ndef list_files(folder):\n    try:\n        return list(Path(folder).iterdir())\n    except FileNotFoundError:\n        print("找不到文件夹")\n        return []`,
    exercises: ["创建 input 和 output 文件夹", "列出目录内容", "只筛选 .xlsx", "捕获不存在路径"],
    project: "文件批量整理器最小版",
    deliverable: "支持4类文件；默认 dry_run；忽略隐藏文件；测试1个错误路径。",
    feynman: "为什么自动化脚本不能一上来就移动真实文件？",
    review: ["相对路径与绝对路径是什么？", "Path.exists() 返回什么？", "except 什么时候执行？"],
  },
  {
    day: 4, title: "轻学习：配置、CSV 与日志", level: "复习日", duration: "120 分钟",
    goal: "让文件整理器无需改代码就能调整规则，并留下可追踪的运行记录。",
    concepts: [
      { name: "JSON 配置", plain: "把容易变化的规则放到程序外面。" },
      { name: "CSV 报告", plain: "用表格记录每个文件做了什么、成功还是失败。" },
      { name: "日志", plain: "程序的运行日记，用于事后定位问题。" },
    ],
    code: `import json\nimport logging\n\nwith open("config.json", encoding="utf-8") as f:\n    config = json.load(f)\n\nlogging.info("配置加载完成")`,
    exercises: ["复述前3天各1个知识点", "读取JSON配置", "输出一行CSV报告"],
    project: "升级文件整理器：config.json＋report.csv＋automation.log",
    deliverable: "三种文件均成功生成；只改配置即可增加分类；16:30前结束。",
    feynman: "配置、日志和代码为什么要分开？",
    review: ["重写一个函数", "解释 dry_run", "指出配置和业务逻辑的边界"], light: true,
  },
  {
    day: 5, title: "休息单元：5分钟提取练习", level: "休息", duration: "5 分钟",
    goal: "不写代码，只通过主动回忆加固记忆。",
    concepts: [{ name: "主动提取", plain: "先不看答案，逼大脑从记忆里把知识取出来；想不起来再查看。" }],
    code: `# 本单元不写代码，安心休息。`,
    exercises: ["口头说出函数的输入—处理—输出"],
    project: "无",
    deliverable: "完成5分钟口述；当天不写代码，也不补课。",
    feynman: "把函数解释成一台机器，讲给完全没学过编程的人听。",
    review: ["参数是什么？", "return 是什么？"], play: true,
  },
  {
    day: 6, title: "Excel 数据清洗", level: "自动化", duration: "145 分钟",
    goal: "用 pandas 读取、检查、清洗并导出100行表格数据。",
    concepts: [
      { name: "DataFrame", plain: "进入 Python 后的一张二维表：有行、有列、可筛选。" },
      { name: "空值", plain: "本该有数据的位置为空，需要删除、填充或标记。" },
      { name: "去重", plain: "先确定哪些字段代表同一条业务记录，再删除重复。" },
    ],
    code: `import pandas as pd\n\ndf = pd.read_excel("input.xlsx")\ndf["姓名"] = df["姓名"].str.strip()\ndf = df.drop_duplicates()\ndf.to_excel("output.xlsx", index=False)`,
    exercises: ["读取并显示前5行", "统计空值", "筛选一列", "新增处理状态列"],
    project: "Excel 数据清洗器",
    deliverable: "处理100行；统计空值与重复值；保留全部必要字段；不覆盖原文件。",
    feynman: "Excel 进入 Python 后发生了什么？DataFrame 和工作表有什么异同？",
    review: ["读取—处理—保存三段分别是什么？", "为什么去重前要确认业务主键？"],
  },
  {
    day: 7, title: "批量合并 Excel", level: "自动化", duration: "145 分钟",
    goal: "批量读取多个Excel，处理字段差异并生成可审计的合并报告。",
    concepts: [
      { name: "批量读取", plain: "先找到所有目标文件，再逐个读取，单个失败不能中断全部。" },
      { name: "concat", plain: "把结构相近的多张表纵向接在一起。" },
      { name: "来源追踪", plain: "给每行加来源文件，出错时能反查。" },
    ],
    code: `frames = []\nfor path in input_dir.glob("*.xlsx"):\n    df = pd.read_excel(path)\n    df["来源文件"] = path.name\n    frames.append(df)\nresult = pd.concat(frames, ignore_index=True)`,
    exercises: ["遍历3个Excel", "增加来源文件列", "检查字段集合"],
    project: "批量 Excel 合并器",
    deliverable: "≥3个输入；输出合并结果、异常数据、处理报告3个工作表。",
    feynman: "多个Excel从文件夹进入最终工作簿，中间经历了哪些步骤？",
    review: ["concat 的输入是什么？", "为什么保留来源文件？", "空文件应该进入哪里？"],
  },
  {
    day: 8, title: "API 与 JSON 数据", level: "联网自动化", duration: "145 分钟",
    goal: "理解请求—响应流程，下载 JSON 并安全转换为 CSV。",
    concepts: [
      { name: "API", plain: "两个程序约定好的服务窗口：你按格式提交请求，它按格式返回数据。" },
      { name: "状态码", plain: "响应的快速体检结果；200通常成功，4xx多为请求问题，5xx多为服务问题。" },
      { name: "超时", plain: "最多等待多久，避免脚本永久卡住。" },
    ],
    code: `import requests\n\nresponse = requests.get(url, timeout=10)\nresponse.raise_for_status()\ndata = response.json()`,
    exercises: ["发起GET请求", "打印状态码", "提取一个字段", "保存原始JSON"],
    project: "API 数据下载器",
    deliverable: "保存 raw.json 和 result.csv；处理超时、非JSON、字段缺失3类错误。",
    feynman: "浏览器访问网页和 Python 调用 API 有什么相似之处？",
    review: ["请求包含什么？", "响应包含什么？", "为什么必须设置 timeout？"],
  },
  {
    day: 9, title: "批量 API、重试与断点续跑", level: "可靠性", duration: "145 分钟",
    goal: "让50条任务中的个别失败不影响整体，并能从中断处继续。",
    concepts: [
      { name: "重试", plain: "只对可能短暂恢复的错误再尝试，并限制次数。" },
      { name: "任务状态", plain: "每条任务保存成功、失败、原因和处理时间。" },
      { name: "断点续跑", plain: "重新运行时跳过已经成功的任务。" },
    ],
    code: `for task in tasks:\n    if task["id"] in completed_ids:\n        continue\n    for attempt in range(3):\n        try:\n            result = call_api(task)\n            break\n        except TimeoutError:\n            pass`,
    exercises: ["为每条任务分配ID", "记录成功与失败", "实现最多3次循环"],
    project: "50条任务批量 API 处理器",
    deliverable: "45条成功＋5条故意失败；单条失败不中断；二次运行跳过成功项。",
    feynman: "为什么‘全部重新运行’不是可靠的批处理策略？",
    review: ["哪些错误值得重试？", "如何证明没有漏任务？", "ID为什么重要？"],
  },
  {
    day: 10, title: "浏览器自动化基础", level: "网页自动化", duration: "145 分钟",
    goal: "让浏览器自动打开页面、定位元素、填写表单、读取结果并截图。",
    concepts: [
      { name: "元素", plain: "网页中的输入框、按钮、链接和表格。" },
      { name: "选择器", plain: "告诉程序要操作页面上的哪一个元素。" },
      { name: "等待", plain: "网页加载有时间差，必须等目标出现再操作。" },
    ],
    code: `from playwright.sync_api import sync_playwright\n\nwith sync_playwright() as p:\n    page = p.chromium.launch().new_page()\n    page.goto(url)\n    page.fill("#name", "测试用户")\n    page.click("button[type=submit]")`,
    exercises: ["打开测试页", "读取标题", "填写输入框", "点击并截图"],
    project: "CSV 驱动的网页表单填写器",
    deliverable: "处理10条测试数据；每条记录状态、页面反馈、截图路径和失败原因。",
    feynman: "浏览器自动化是怎样‘看见’输入框和按钮的？",
    review: ["定位、等待、操作的顺序是什么？", "为什么不推荐固定等待5秒？"],
  },
  {
    day: 11, title: "轻学习：增强网页脚本稳定性", level: "复习日", duration: "120 分钟",
    goal: "通过故障演练，让浏览器脚本失败时可定位、可恢复。",
    concepts: [
      { name: "显式等待", plain: "等待一个明确条件，而不是盲等固定秒数。" },
      { name: "失败截图", plain: "保留失败现场，快速判断页面处于什么状态。" },
      { name: "选择器配置", plain: "页面变动时只改配置，不改核心流程。" },
    ],
    code: `try:\n    page.locator("#submit").click(timeout=5000)\nexcept Exception as error:\n    page.screenshot(path=f"failed/{task_id}.png")\n    save_failure(task_id, str(error))`,
    exercises: ["制造页面延迟", "使用错误选择器", "模拟不可点击按钮"],
    project: "升级浏览器脚本：超时＋失败截图＋断点续跑",
    deliverable: "覆盖3种故障；成功失败分开记录；完成1次断点续跑。",
    feynman: "网页自动化为什么比本地文件脚本更容易失败？",
    review: ["失败现场要保存什么？", "稳定选择器有什么特征？"], light: true,
  },
  {
    day: 12, title: "休息单元：API 流程回忆", level: "休息", duration: "5 分钟",
    goal: "用一段完整口述保持 API 知识的提取强度。",
    concepts: [{ name: "请求链路", plain: "任务数据 → 请求 → 状态码 → JSON → 校验 → 保存。" }],
    code: `# 本单元不写代码，回忆完整流程即可。`,
    exercises: ["不看资料说出 API 请求到保存的6个步骤"],
    project: "无",
    deliverable: "5分钟回忆完成；当天不写代码，也不补课。",
    feynman: "把 API 解释成餐厅点餐窗口，分别对应请求、参数、状态码和响应。",
    review: ["超时在哪里处理？", "原始响应为什么要保留？"], play: true,
  },
  {
    day: 13, title: "命令行、SQLite 与工程化", level: "工程化", duration: "145 分钟",
    goal: "把单文件脚本整理成别人也能安装、运行、测试的项目。",
    concepts: [
      { name: "argparse", plain: "运行脚本时从命令行传入文件和配置，不把路径写死。" },
      { name: "SQLite", plain: "一个本地数据库文件，适合保存任务状态。" },
      { name: "测试", plain: "用固定输入检查程序是否给出预期输出。" },
    ],
    code: `import argparse\n\nparser = argparse.ArgumentParser()\nparser.add_argument("--input", required=True)\nargs = parser.parse_args()\nprint(args.input)`,
    exercises: ["增加输入参数", "建立任务表", "写一个正常测试和一个异常测试"],
    project: "把旧脚本改造成 loader、processor、exporter、logger 四模块项目",
    deliverable: "4个模块；5个测试；SQLite状态；README可让新人独立运行。",
    feynman: "配置文件、命令行参数、数据库和日志各自负责什么？",
    review: ["为什么不把路径写死？", "测试如何帮助重构？", "任务状态为什么适合数据库？"],
  },
  {
    day: 14, title: "综合毕业项目", level: "毕业", duration: "180 分钟",
    goal: "把前面学习单元的能力组合成一条可运行、可追踪、可恢复的自动化流水线。",
    concepts: [
      { name: "流水线", plain: "输入、校验、处理、重试、保存、报告按顺序连接。" },
      { name: "可审计", plain: "任何结果都能通过任务ID、原始响应和日志追溯。" },
      { name: "验收", plain: "用明确数字证明脚本完成了什么，没有漏掉什么。" },
    ],
    code: `def main():\n    tasks = load_tasks()\n    valid, invalid = validate(tasks)\n    results = process_with_retry(valid)\n    save_results(results, invalid)\n    print_summary(tasks, results, invalid)`,
    exercises: ["画出输入—处理—输出图", "准备4类测试数据", "检查ID和数量对齐"],
    project: "100条任务的自动化数据处理流水线",
    deliverable: "80正常＋10重复＋5缺字段＋5失败；≥8个测试；无明文密钥；README完整。",
    feynman: "从一条输入开始，完整讲清它如何走到最终报告，并说明每个失败点怎样被发现。",
    review: ["哪些证据证明结果可信？", "如何安全重跑？", "怎样让另一个人复现？"],
  },
];

const storageKey = "py-auto-camp-v1";

type CuratedVideo = {
  title: string;
  duration: string;
  reason: string;
  task: string;
  bvid: string;
  page: number;
  author: string;
};

const curatedVideos: Record<number, CuratedVideo[]> = {
  1: [
    { title: "新建、书写并运行 Python 文件", duration: "9:45", reason: "先看清代码从哪里输入、怎样运行以及结果出现在哪里。", task: "运行一行 print(\"你好，Python\")。", bvid: "BV1o4411M71o", page: 9, author: "黑马程序员" },
    { title: "变量的作用", duration: "5:30", reason: "用最小知识量理解“给数据起名字”，暂时不背命名规则。", task: "创建 project_name 并打印它。", bvid: "BV1o4411M71o", page: 15, author: "黑马程序员" },
    { title: "认识数据类型", duration: "14:59", reason: "建立 str、int、float、bool 的第一层分类，不要求一次记住全部细节。", task: "为文字、整数、小数和是否状态各写一个变量。", bvid: "BV1o4411M71o", page: 20, author: "黑马程序员" },
    { title: "列表简介", duration: "4:07", reason: "理解为什么批量自动化需要把一组文件放进同一个容器。", task: "建立包含 3 个文件名的列表。", bvid: "BV1o4411M71o", page: 110, author: "黑马程序员" },
    { title: "字典的应用场景", duration: "5:35", reason: "理解怎样用多个属性描述一个文件，为后续自动化任务做准备。", task: "用字典保存文件名、类型和是否处理。", bvid: "BV1o4411M71o", page: 132, author: "黑马程序员" },
  ],
};

type CourseLink = {
  title: string;
  source: string;
  duration: string;
  why: string;
  task: string;
  tier: "必看" | "选看" | "参考";
  score?: number;
  url: string;
  bvid?: string;
  page?: number;
};

const bili = (bvid: string, page: number) => `https://www.bilibili.com/video/${bvid}/?p=${page}`;

const courseLinks: Record<number, CourseLink[]> = {
  1: curatedVideos[1].map((video, index) => ({ title: video.title, source: video.author, duration: video.duration, why: video.reason, task: video.task, tier: index === 2 ? "选看" as const : "必看" as const, score: 88, url: bili(video.bvid, video.page), bvid: video.bvid, page: video.page })),
  2: [
    { title: "if 的作用和语法", source: "黑马程序员", duration: "5:59", why: "先掌握程序怎样做判断。", task: "写一个判断 Excel 后缀的 if。", tier: "必看", score: 88, url: bili("BV1o4411M71o", 46), bvid: "BV1o4411M71o", page: 46 },
    { title: "for 循环语法和体验", source: "黑马程序员", duration: "8:21", why: "对应批量处理文件的核心动作。", task: "循环打印 5 个文件名。", tier: "必看", score: 88, url: bili("BV1o4411M71o", 84), bvid: "BV1o4411M71o", page: 84 },
    { title: "了解函数", source: "黑马程序员", duration: "7:31", why: "建立输入—处理—输出的函数思维。", task: "写一个接收文件名并返回类型的函数。", tier: "必看", score: 88, url: bili("BV1o4411M71o", 168), bvid: "BV1o4411M71o", page: 168 },
  ],
  3: [
    { title: "了解文件操作", source: "黑马程序员", duration: "5:38", why: "理解脚本怎样接触真实文件。", task: "在测试目录创建并读取一个文本文件。", tier: "必看", score: 88, url: bili("BV1o4411M71o", 244), bvid: "BV1o4411M71o", page: 244 },
    { title: "显示文件夹中的所有元素", source: "孙兴华", duration: "7:31", why: "用真实目录演示批量自动化的第一步。", task: "只列出测试文件夹，不移动或删除。", tier: "必看", score: 84, url: bili("BV1mK411p7Uv", 4), bvid: "BV1mK411p7Uv", page: 4 },
    { title: "了解异常", source: "黑马程序员", duration: "7:25", why: "让失败变成可读提示，而不是程序突然停止。", task: "故意输入错误路径并捕获异常。", tier: "必看", score: 88, url: bili("BV1o4411M71o", 316), bvid: "BV1o4411M71o", page: 316 },
  ],
  4: [
    { title: "文件读取步骤", source: "黑马程序员", duration: "9:53", why: "复习读取配置文件的通用步骤。", task: "读取 config.json 并打印一条规则。", tier: "必看", score: 88, url: bili("BV1o4411M71o", 245), bvid: "BV1o4411M71o", page: 245 },
    { title: "logging 模块怎么用", source: "隔壁的程序员老王", duration: "9:42", why: "短视频完整覆盖日志级别、格式和输出位置。", task: "把一次成功和一次失败写入 automation.log。", tier: "必看", score: 86, url: "https://www.bilibili.com/video/BV1rJv8eNE1x/", bvid: "BV1rJv8eNE1x", page: 1 },
    { title: "Python logging 官方指南", source: "Python 官方文档", duration: "按需查阅", why: "核对当前标准库写法和字段含义。", task: "只查 basicConfig 示例，不需要通读。", tier: "参考", url: "https://docs.python.org/zh-cn/3/howto/logging.html" },
  ],
  6: [
    { title: "Pandas2 读取 Excel", source: "Java1234", duration: "3:37", why: "采用较新的 Pandas2 写法，先完成读入。", task: "读取 input.xlsx 并打印前 5 行。", tier: "必看", score: 80, url: bili("BV1wNZ1YnEvp", 17), bvid: "BV1wNZ1YnEvp", page: 17 },
    { title: "只学重复值：duplicated 与 drop_duplicates", source: "数据泥石流", duration: "3:59", why: "只讲当天清洗任务中的重复值，不一次塞入整章数据清洗。", task: "先打印重复行，再按业务主键去重。", tier: "必看", score: 84, url: "https://www.bilibili.com/video/BV1VY4y187u1/", bvid: "BV1VY4y187u1", page: 1 },
    { title: "Pandas2 数据清洗完整小节", source: "Java1234", duration: "15:00", why: "仅当你完成短视频后仍不理解空值处理时再看。", task: "只定位 dropna 和 fillna 的演示部分。", tier: "选看", score: 76, url: bili("BV1wNZ1YnEvp", 32), bvid: "BV1wNZ1YnEvp", page: 32 },
    { title: "pandas read_excel 官方说明", source: "pandas 官方文档", duration: "按需查阅", why: "核对参数和当前版本行为。", task: "遇到 sheet_name 或 engine 报错时再查。", tier: "参考", url: "https://pandas.pydata.org/docs/reference/api/pandas.read_excel.html" },
  ],
  7: [
    { title: "只学 concat：把表格上下拼接", source: "数据泥石流", duration: "3:15", why: "只演示 concat 这个当天必需动作，不讲 merge、join 和整章理论。", task: "用 pd.concat 合并 3 张同字段小表。", tier: "必看", score: 85, url: "https://www.bilibili.com/video/BV1tZ4y1C7z2/", bvid: "BV1tZ4y1C7z2", page: 1 },
    { title: "按行或列聚合练习", source: "孙兴华", duration: "8:26", why: "用真实 Excel 聚合案例帮助迁移。", task: "给每一行增加来源文件列。", tier: "选看", score: 84, url: bili("BV1L5411W7wD", 11), bvid: "BV1L5411W7wD", page: 11 },
  ],
  8: [
    { title: "Requests：基本介绍与安装", source: "相信努力的意义", duration: "2:55", why: "只说明 requests 是什么并完成安装，不延伸到爬虫职业路线。", task: "在 PyCharm 项目中安装 requests。", tier: "必看", score: 80, url: bili("BV1p54y1a7Lg", 1), bvid: "BV1p54y1a7Lg", page: 1 },
    { title: "Requests：只发送一个 GET 请求", source: "相信努力的意义", duration: "5:56", why: "只演示当天需要的 GET，不讲测试框架和接口测试岗位内容。", task: "请求测试地址并打印 status_code。", tier: "必看", score: 82, url: bili("BV1p54y1a7Lg", 2), bvid: "BV1p54y1a7Lg", page: 2 },
    { title: "Requests 官方快速上手", source: "Requests 官方文档", duration: "按需查阅", why: "核对当前写法，避免只相信视频版本。", task: "只查 GET、JSON 和错误处理示例。", tier: "参考", url: "https://requests.readthedocs.io/en/latest/user/quickstart/" },
  ],
  9: [
    { title: "Requests：只学请求异常处理", source: "开发者课堂", duration: "6:47", why: "只覆盖失败如何被捕获，不讲就业、面试或测试框架。", task: "捕获 RequestException 并记录失败原因。", tier: "必看", score: 80, url: bili("BV1Ux411J7Ga", 10), bvid: "BV1Ux411J7Ga", page: 10 },
    { title: "超时与错误处理官方示例", source: "Requests 官方文档", duration: "按需查阅", why: "timeout 的写法直接以当前官方示例为准。", task: "给请求加入 timeout=10，再故意测试一次错误地址。", tier: "参考", url: "https://requests.readthedocs.io/en/latest/user/quickstart/#timeouts" },
  ],
  10: [
    { title: "只学 Playwright 安装", source: "山豆根行者", duration: "2:42", why: "只完成 PyCharm 环境安装，不在安装阶段讲框架。", task: "安装 playwright 并安装 Chromium。", tier: "必看", score: 77, url: "https://www.bilibili.com/video/BV1LE421F7Zd/", bvid: "BV1LE421F7Zd", page: 1 },
    { title: "第一条浏览器自动化", source: "山豆根行者", duration: "7:13", why: "只完成打开浏览器和页面的第一条脚本。", task: "打开测试页并打印标题。", tier: "必看", score: 82, url: "https://www.bilibili.com/video/BV1xx4y1n7UW/", bvid: "BV1xx4y1n7UW", page: 1 },
    { title: "定位并填写一个输入框", source: "山豆根行者", duration: "10:51", why: "只跟写定位、输入和读取结果，不进入测试框架设计。", task: "填写一个输入框并读取它的值。", tier: "必看", score: 80, url: "https://www.bilibili.com/video/BV1Ey411h7Bg/", bvid: "BV1Ey411h7Bg", page: 1 },
    { title: "Playwright Python 安装说明", source: "Playwright 官方文档", duration: "按需查阅", why: "安装步骤最容易随版本变化，必须以官方文档为准。", task: "视频命令失效时按官方 Python 步骤执行。", tier: "参考", url: "https://playwright.dev/python/docs/intro" },
  ],
  11: [
    { title: "录制一条浏览器自动化", source: "山豆根行者", duration: "7:24", why: "用录制理解页面操作如何变成代码，不延伸到职业测试体系。", task: "录制一次表单流程，再删掉多余代码。", tier: "必看", score: 82, url: "https://www.bilibili.com/video/BV1Pz421Y74J/", bvid: "BV1Pz421Y74J", page: 1 },
    { title: "脚本失败了怎样看日志", source: "山豆根行者", duration: "3:38", why: "只解决零基础最需要的失败定位。", task: "制造一次错误定位并读懂第一行报错。", tier: "必看", score: 82, url: "https://www.bilibili.com/video/BV1SBoaYxEU2/", bvid: "BV1SBoaYxEU2", page: 1 },
  ],
  13: [
    { title: "如何使用 pytest 进行单元测试", source: "隔壁的程序员老王", duration: "12:37", why: "原创短讲，并公开修正过示例细节，可信度较高。", task: "为一个函数写正常与异常两个测试。", tier: "必看", score: 89, url: "https://www.bilibili.com/video/BV1KZWKz3Ek5/", bvid: "BV1KZWKz3Ek5", page: 1 },
    { title: "零基础入门 SQLite", source: "鱼C-小甲鱼", duration: "13:42", why: "适合了解为什么任务状态可以保存到数据库。", task: "建立 tasks 表并插入一条记录。", tier: "选看", score: 82, url: "https://www.bilibili.com/video/BV1zy411i7UV/", bvid: "BV1zy411i7UV", page: 1 },
    { title: "argparse 官方教程", source: "Python 官方文档", duration: "按需查阅", why: "命令行参数以标准库当前说明为准。", task: "只完成 --input 一个必填参数。", tier: "参考", url: "https://docs.python.org/zh-cn/3/howto/argparse.html" },
  ],
};

function SplitPractice({ lesson }: { lesson: Lesson }) {
  if (lesson.play) return <section className="split-practice rest"><div><span>本单元不分屏</span><h3>只做 5 分钟主动回忆</h3></div><p>休息单元不打开 PyCharm，不补课，保持学习节奏即可。</p></section>;
  const steps = lesson.light
    ? [["复习", "左屏", "复习视频或旧错题"], ["修改", "右屏", "在 PyCharm 修改旧项目"], ["复盘", "双屏", "运行检查＋费曼复述"]]
    : [["输入", "左屏", "观看 1 个小节并暂停"], ["练习", "右屏", "在 PyCharm 跟写和修改"], ["检查", "双屏", "对照任务运行检查"], ["记录", "右屏", "记录报错与一句总结"]];
  return <section className="split-practice"><div className="split-head"><div><span>本单元分屏练习</span><h3>{lesson.light ? "轻学习：视频少看，旧代码多改" : "看一段，马上写一段"}</h3></div><b>左 40% 课程 · 右 60% PyCharm</b></div><div className="split-steps">{steps.map(([time, screen, action], index) => <div key={`${time}-${index}`}><i>{index + 1}</i><time>{time}</time><strong>{screen}</strong><span>{action}</span></div>)}</div><p>本单元优先完成 Boss 项目；除非输入环节没看懂，否则不重复刷长视频。</p></section>;
}

function CuratedLinks({ lesson, watched, onComplete }: { lesson: Lesson; watched: boolean; onComplete: () => void }) {
  const links = courseLinks[lesson.day] ?? [];
  const [selected, setSelected] = useState<CourseLink | null>(null);
  useEffect(() => setSelected(null), [lesson.day]);
  const required = links.filter(link => link.tier === "必看");
  const requiredSeconds = required.reduce((total, link) => {
    const [minutes, seconds] = link.duration.split(":").map(Number);
    return total + (Number.isFinite(minutes) && Number.isFinite(seconds) ? minutes * 60 + seconds : 0);
  }, 0);
  const totalLabel = `${Math.floor(requiredSeconds / 60)}分${String(requiredSeconds % 60).padStart(2, "0")}秒`;

  if (!links.length) return <div className="link-empty"><b>本单元不需要找新视频</b><span>把注意力留给主动回忆、旧代码修改或毕业项目。</span></div>;
  return <div className="video-library">
    <div className="library-summary"><div><small>审核后的观看顺序 · 非就业导向</small><strong>{required.length} 节必看 · 共 {totalLabel}</strong><span>只学本单元一个动作；不安排就业班、面试、转行、薪资或“几天精通”内容。</span></div><button className={watched ? "done" : ""} onClick={onComplete}>{watched ? "✓ 本单元视频已完成" : "完成必看后打卡"}</button></div>
    {selected?.bvid && <div className="lazy-player"><div className="player-head"><div><span>{selected.tier}</span><b>{selected.title}</b></div><button onClick={() => setSelected(null)}>收起播放器</button></div><div className="video-player-wrap"><iframe src={`https://player.bilibili.com/player.html?bvid=${selected.bvid}&page=${selected.page ?? 1}&high_quality=1&danmaku=0&autoplay=0`} title={selected.title} allow="fullscreen" loading="lazy" /></div><div className="player-task"><b>看完马上做：</b>{selected.task}</div></div>}
    <div className="course-links">{links.map((link, index) => <article className={`course-link-card ${link.tier}`} key={`${link.url}-${index}`}><i>{index + 1}</i><span><span className="link-meta"><mark>{link.tier}</mark>{link.score && <mark className="score">审核 {link.score}</mark>}</span><b>{link.title}</b><small>{link.source} · {link.duration}</small><em>{link.why}</em><u>看完动作：{link.task}</u></span><div className="link-actions">{link.bvid && <button onClick={() => setSelected(link)}>站内播放</button>}<a href={link.url} target="_blank" rel="noreferrer">打开原站 ↗</a></div></article>)}</div>
  </div>;
}

const dailySoftware: Record<number, { name: string; use: string; stage: "输入" | "实操" | "验收" }[]> = {
  1: [{ name: "课程网页", use: "看变量、类型、列表和字典小节", stage: "输入" }, { name: "PyCharm", use: "修改第 1 天文件清单统计器", stage: "实操" }, { name: "终端", use: "运行 main.py 和 4 项检查", stage: "验收" }],
  2: [{ name: "课程网页", use: "看判断、循环与函数", stage: "输入" }, { name: "PyCharm", use: "拆分并调试 5 个函数", stage: "实操" }, { name: "终端", use: "运行测试数据", stage: "验收" }],
  3: [{ name: "课程网页", use: "看文件、路径与异常", stage: "输入" }, { name: "Finder", use: "准备安全的测试文件夹", stage: "实操" }, { name: "PyCharm＋终端", use: "编写、dry run、核对结果", stage: "验收" }],
  4: [{ name: "课程网页", use: "复习 CSV、配置与文件读取", stage: "输入" }, { name: "PyCharm", use: "加入配置和日志", stage: "实操" }, { name: "Numbers/Excel", use: "打开 report.csv 核对结果", stage: "验收" }],
  5: [{ name: "课程网页", use: "完成 5 分钟主动回忆", stage: "输入" }],
  6: [{ name: "课程网页", use: "看 pandas 读取与去重", stage: "输入" }, { name: "PyCharm", use: "编写 Excel 清洗器", stage: "实操" }, { name: "Excel", use: "对照原表与输出表", stage: "验收" }],
  7: [{ name: "课程网页", use: "看筛选与 Excel 目录", stage: "输入" }, { name: "Finder＋PyCharm", use: "准备多文件并批量合并", stage: "实操" }, { name: "Excel", use: "核对行数、字段和来源", stage: "验收" }],
  8: [{ name: "课程网页", use: "看状态码与 requests", stage: "输入" }, { name: "PyCharm", use: "编写 API 下载器", stage: "实操" }, { name: "终端", use: "运行并检查 JSON/CSV", stage: "验收" }],
  9: [{ name: "课程网页", use: "看请求封装与错误处理", stage: "输入" }, { name: "PyCharm", use: "实现重试和断点续跑", stage: "实操" }, { name: "终端", use: "连续运行两次验证跳过逻辑", stage: "验收" }],
  10: [{ name: "课程网页", use: "看 Playwright 环境与定位", stage: "输入" }, { name: "PyCharm＋浏览器", use: "编写并观察表单自动化", stage: "实操" }, { name: "终端", use: "运行 10 条测试数据", stage: "验收" }],
  11: [{ name: "课程网页", use: "看等待、截图与录制", stage: "输入" }, { name: "PyCharm＋浏览器", use: "制造并修复 3 类故障", stage: "实操" }, { name: "Finder", use: "检查失败截图与日志", stage: "验收" }],
  12: [{ name: "课程网页", use: "完成 API 流程回忆", stage: "输入" }],
  13: [{ name: "课程网页", use: "看库、命令行与测试", stage: "输入" }, { name: "PyCharm", use: "拆分项目模块并写测试", stage: "实操" }, { name: "终端", use: "运行 pytest 和命令行参数", stage: "验收" }],
  14: [{ name: "课程网页", use: "确认毕业项目验收标准", stage: "输入" }, { name: "PyCharm", use: "完成自动化流水线", stage: "实操" }, { name: "终端＋输出文件", use: "跑满测试并核对 100 条任务", stage: "验收" }],
};

function DailySoftware({ lesson }: { lesson: Lesson }) {
  const tools = dailySoftware[lesson.day] ?? [];
  return <section className="daily-software"><div className="software-heading"><span>本单元软件路线</span><h3>只打开这一单元真正需要的软件</h3></div><div className="software-flow">{tools.map((tool, index) => <div key={`${tool.stage}-${tool.name}`}><i>{index + 1}</i><small>{tool.stage}</small><b>{tool.name}</b><span>{tool.use}</span></div>)}</div></section>;
}

function StudyAudio({ lesson }: { lesson: Lesson }) {
  const [reading, setReading] = useState(false);
  const [rate, setRate] = useState(0.9);
  const [music, setMusic] = useState(false);
  const audioRef = useRef<{ context: AudioContext; nodes: OscillatorNode[] } | null>(null);

  useEffect(() => () => {
    window.speechSynthesis?.cancel();
    audioRef.current?.context.close();
  }, []);

  useEffect(() => {
    window.speechSynthesis?.cancel();
    setReading(false);
  }, [lesson.day]);

  function toggleReading() {
    if (reading) {
      window.speechSynthesis.cancel();
      setReading(false);
      return;
    }
    const text = [
      `第 ${lesson.day} 天，${lesson.title}。`,
      `本单元的目标是：${lesson.goal}`,
      ...lesson.concepts.map(item => `${item.name}。${item.plain}`),
      `本单元的项目是：${lesson.project}。`,
      `完成标准：${lesson.deliverable}`,
    ].join("。\n");
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "zh-CN";
    utterance.rate = rate;
    const voices = window.speechSynthesis.getVoices();
    utterance.voice = voices.find(voice => voice.lang.toLowerCase().startsWith("zh-cn")) ?? null;
    utterance.onend = () => setReading(false);
    utterance.onerror = () => setReading(false);
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utterance);
    setReading(true);
  }

  async function toggleMusic() {
    if (audioRef.current) {
      await audioRef.current.context.close();
      audioRef.current = null;
      setMusic(false);
      return;
    }
    const context = new AudioContext();
    const master = context.createGain();
    master.gain.value = 0.035;
    const filter = context.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = 520;
    const lfo = context.createOscillator();
    const lfoGain = context.createGain();
    lfo.frequency.value = 0.08;
    lfoGain.gain.value = 0.012;
    lfo.connect(lfoGain).connect(master.gain);
    const nodes = [130.81, 164.81, 196].map((frequency, index) => {
      const oscillator = context.createOscillator();
      const gain = context.createGain();
      oscillator.type = index === 0 ? "sine" : "triangle";
      oscillator.frequency.value = frequency;
      gain.gain.value = index === 0 ? 0.5 : 0.22;
      oscillator.connect(gain).connect(filter);
      oscillator.start();
      return oscillator;
    });
    filter.connect(master).connect(context.destination);
    lfo.start();
    audioRef.current = { context, nodes: [...nodes, lfo] };
    setMusic(true);
  }

  return (
    <section className="study-audio" aria-label="学习音频辅助">
      <div><span>🎧 学习音频</span><small>朗读课程内容，或开启无歌词的低音量专注氛围</small></div>
      <div className="audio-actions">
        <label>语速<select value={rate} onChange={event => setRate(Number(event.target.value))} disabled={reading}><option value="0.8">慢速</option><option value="0.9">舒适</option><option value="1.05">稍快</option></select></label>
        <button className={reading ? "active" : ""} onClick={toggleReading}>{reading ? "■ 停止朗读" : "▶ 朗读本课"}</button>
        <button className={music ? "active" : ""} onClick={toggleMusic}>{music ? "♫ 关闭音乐" : "♫ 专注音乐"}</button>
      </div>
    </section>
  );
}

function ClickBurst({ label, kind = "spark" }: { label?: string; kind?: "spark" | "confetti" | "check" }) {
  const pieces = kind === "confetti" ? 10 : 7;
  return <span className={`click-burst ${kind}`} aria-hidden="true">{Array.from({ length: pieces }, (_, index) => <i key={index} />)}{label && <em>{label}</em>}</span>;
}

const pronunciationGuide: Record<string, { speech: string; phonetic: string; chinese: string }> = {
  print: { speech: "print", phonetic: "/prɪnt/", chinese: "打印；显示" },
  file: { speech: "file", phonetic: "/faɪl/", chinese: "文件" },
  name: { speech: "name", phonetic: "/neɪm/", chinese: "名称" },
  file_name: { speech: "file name", phonetic: "/faɪl neɪm/", chinese: "文件名称" },
  files: { speech: "files", phonetic: "/faɪlz/", chinese: "多个文件" },
  str: { speech: "string", phonetic: "/strɪŋ/", chinese: "文字类型" },
  int: { speech: "integer", phonetic: "/ˈɪntɪdʒər/", chinese: "整数类型" },
  float: { speech: "float", phonetic: "/floʊt/", chinese: "小数类型" },
  bool: { speech: "boolean", phonetic: "/ˈbuːliən/", chinese: "是否类型" },
  list: { speech: "list", phonetic: "/lɪst/", chinese: "列表" },
  dict: { speech: "dictionary", phonetic: "/ˈdɪkʃəneri/", chinese: "字典" },
  True: { speech: "true", phonetic: "/truː/", chinese: "是；真" },
  False: { speech: "false", phonetic: "/fɔːls/", chinese: "否；假" },
  len: { speech: "length", phonetic: "/leŋθ/", chinese: "长度；数量" },
};

type PronunciationVoiceProfile = "natural-female" | "clear-male" | "system";

const pronunciationVoiceKey = "python-camp-pronunciation-voice";
const voiceProfileNames: Record<Exclude<PronunciationVoiceProfile, "system">, string[]> = {
  "natural-female": ["ava", "samantha", "aria", "jenny", "serena", "karen", "moira", "tessa", "google us english"],
  "clear-male": ["daniel", "alex", "guy", "ryan", "tom", "oliver", "google uk english male"],
};

function selectEnglishVoice(voices: SpeechSynthesisVoice[], profile: PronunciationVoiceProfile) {
  if (profile === "system") return null;
  const englishVoices = voices.filter(voice => voice.lang.toLowerCase().startsWith("en"));
  for (const preferredName of voiceProfileNames[profile]) {
    const match = englishVoices.find(voice => voice.name.toLowerCase().includes(preferredName));
    if (match) return match;
  }
  return englishVoices.find(voice => voice.lang.toLowerCase() === "en-us")
    ?? englishVoices[0]
    ?? null;
}

function PronunciationSettings() {
  const [profile, setProfile] = useState<PronunciationVoiceProfile>("natural-female");
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [previewing, setPreviewing] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem(pronunciationVoiceKey) as PronunciationVoiceProfile | null;
    if (saved === "natural-female" || saved === "clear-male" || saved === "system") setProfile(saved);
    const loadVoices = () => setVoices(window.speechSynthesis.getVoices());
    loadVoices();
    window.speechSynthesis.addEventListener("voiceschanged", loadVoices);
    return () => window.speechSynthesis.removeEventListener("voiceschanged", loadVoices);
  }, []);

  function changeProfile(next: PronunciationVoiceProfile) {
    window.speechSynthesis.cancel();
    setPreviewing(false);
    setProfile(next);
    localStorage.setItem(pronunciationVoiceKey, next);
  }

  function preview() {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance("list, file, dictionary, Python");
    utterance.lang = "en-US";
    utterance.rate = 0.88;
    utterance.pitch = 1;
    utterance.voice = selectEnglishVoice(window.speechSynthesis.getVoices(), profile);
    utterance.onend = () => setPreviewing(false);
    utterance.onerror = () => setPreviewing(false);
    setPreviewing(true);
    window.speechSynthesis.speak(utterance);
  }

  const selectedVoice = selectEnglishVoice(voices, profile);
  return <div className="pronunciation-settings">
    <div><span>英文发音声线</span><small>{profile === "system" ? "使用浏览器默认声音" : selectedVoice ? `当前调用：${selectedVoice.name}` : "正在读取电脑里的英文声音"}</small></div>
    <label><span className="sr-only">选择英文发音声线</span><select value={profile} onChange={event => changeProfile(event.target.value as PronunciationVoiceProfile)}>
      <option value="natural-female">自然女声（推荐）</option>
      <option value="clear-male">清晰男声</option>
      <option value="system">系统默认</option>
    </select></label>
    <button type="button" className={previewing ? "active" : ""} onClick={preview}>{previewing ? "正在试听…" : "试听声音"}</button>
  </div>;
}

function PronounceWord({ word }: { word: keyof typeof pronunciationGuide }) {
  const [speaking, setSpeaking] = useState(false);
  const guide = pronunciationGuide[word];

  function speak(event: React.MouseEvent<HTMLButtonElement>) {
    event.stopPropagation();
    if (!("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(guide.speech);
    utterance.lang = "en-US";
    utterance.rate = 0.88;
    utterance.pitch = 1;
    const voices = window.speechSynthesis.getVoices();
    const savedProfile = localStorage.getItem(pronunciationVoiceKey) as PronunciationVoiceProfile | null;
    utterance.voice = selectEnglishVoice(voices, savedProfile ?? "natural-female");
    utterance.onend = () => setSpeaking(false);
    utterance.onerror = () => setSpeaking(false);
    setSpeaking(true);
    window.speechSynthesis.speak(utterance);
  }

  return <button type="button" className={`pronounce-word ${speaking ? "speaking" : ""}`} onClick={speak} aria-label={`朗读 ${guide.speech}，中文意思：${guide.chinese}`} title="点击听英文发音">
    <span className="speaker-icon" aria-hidden="true">{speaking ? "◖)))" : "🔊"}</span>
    <span><code>{word}</code><small>{guide.phonetic} · {guide.chinese}</small></span>
  </button>;
}

const dayOneSteps = [
  { title: "先让 Python 说一句话", code: `print("sales.xlsx")`, before: "现在只做一件事：让结果区显示一个文件名。", parts: [["print", "一个现成命令，意思是“显示出来”"], ["( )", "括号表示把里面的内容交给 print"], ['" "', "引号表示里面是普通文字"], ["sales.xlsx", "真正要显示的文字；中间的点也是文件名的一部分"]] },
  { title: "给这段文字起一个名字", code: `file_name = "sales.xlsx"\nprint(file_name)`, before: "不想每次重写文件名，就先把它保存到 file_name 这个名字下面。", parts: [["file_name", "你自己起的名字，表示“文件名”"], ["=", "把右边的内容保存到左边；这里不是数学等式"], ['"sales.xlsx"', "被保存的真正文字"], ["print(file_name)", "根据名字取出内容，再显示出来"]] },
  { title: "把两个文件名放在一起", code: `files = ["sales.xlsx", "photo.jpg"]\nprint("文件清单：", files)`, before: "一个变量只放一个文件名；现在需要一份清单，所以使用列表。", parts: [["files", "给整份清单起的名字"], ["[ ]", "方括号表示这是一份列表"], [",", "逗号把列表里的两项隔开"], ["两个引号", "每个文件名都是独立的文字"]] },
  { title: "让 Python 帮你数数量", code: `print("文件数量：", len(files))`, before: "有了列表以后，len 会数方括号里面一共有几项。", parts: [["len", "length 的缩写，用来数项目数量"], ["len(files)", "把 files 交给 len，得到数字 2"], ["外层 print", "把提示文字和数字一起显示"], ["输出", "文件数量： 2"]] },
];

const dayOneTypes = [
  { code: "str", chinese: "文字类型", example: `file_name = "sales.xlsx"`, use: "名称、编号、路径、说明等不拿来做数学运算的内容", caution: `手机号 "13800138000" 虽然由数字组成，也应当是文字，因为不会拿它加减。` },
  { code: "int", chinese: "整数类型", example: "file_count = 3", use: "没有小数的数量，例如文件个数、重试次数、任务序号", caution: `3 可以参与加减；"3" 是文字，不能直接拿来计算。` },
  { code: "float", chinese: "小数类型", example: "file_size = 2.5", use: "带小数的测量值，例如文件大小、用时、百分比", caution: "第一天只需要认得它；金额精确计算以后会使用更稳妥的方法。" },
  { code: "bool", chinese: "是否类型", example: "is_done = False", use: "只有两种答案的状态，例如完成/未完成、成功/失败、存在/不存在", caution: "只有 True 和 False 两个值，首字母必须大写，也不加引号。" },
];

const dayOneTranslations = [
  { code: `# 第 1 步：显示一段文字`, chinese: "井号 # 后面是给人看的备注，Python 不会执行这句话。" },
  { code: `print("sales.xlsx")`, chinese: "调用“显示”命令，把引号里的文件名显示在结果区。" },
  { code: `file_name = "sales.xlsx"`, chinese: "把文字 sales.xlsx 保存到名为 file_name 的变量中。" },
  { code: `print(file_name)`, chinese: "取出 file_name 保存的内容，并显示出来。" },
  { code: `files = ["sales.xlsx", "photo.jpg"]`, chinese: "创建一份包含两个文件名的列表，并把整份列表命名为 files。" },
  { code: `print("文件清单：", files)`, chinese: "先显示提示文字，再显示 files 里的完整清单。" },
  { code: `print("文件数量：", len(files))`, chinese: "先用 len 数出列表项数，再把提示文字和数字一起显示。" },
];

function DayOneFoundation() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const current = dayOneSteps[step];
  const checks = [
    { question: `运行 print("apple.txt") 后，结果区会显示什么？`, options: ['"apple.txt"', "apple.txt", "print"], correct: "apple.txt", explain: "引号用来标记文字，但显示结果时不会带出来。" },
    { question: `file_name = "a.txt" 中，等号表示什么？`, options: ["判断左右相等", "把右边保存到左边", "显示结果"], correct: "把右边保存到左边", explain: "Python 的赋值语句先看右边的数据，再把它存到左边的名字下。" },
    { question: `哪一组符号表示“这是一份列表”？`, options: ["( )", "[ ]", '" "'], correct: "[ ]", explain: "方括号包住列表；圆括号常用于把数据交给一个命令。" },
  ];

  return <section className="panel day-one-foundation">
    <div className="section-title"><span>00</span><div><h2>先别复制：看懂这 4 个小台阶</h2><p>每一步只增加一个新东西，并说明它和下一步的关系</p></div></div>
    <div className="day-one-why"><b>第 1 天到底在做什么？</b><span>显示一个文件名 → 保存它 → 把多个文件名放成清单 → 数出清单数量。最终成果只是这四步的组合，不是突然出现的新项目。</span></div>
    <PronunciationSettings />
    <div className="variable-school">
      <div className="beginner-heading"><small>先认识数据与变量</small><h3>变量不是神秘的“容器”，它是指向一份数据的名字</h3><p>电脑里有一份文字 <code>{`"sales.xlsx"`}</code>。为了以后还能找到它，我们给它起名叫 <code>file_name</code>。可以暂时想成“盒子标签”，但真正重要的是：左边是名字，右边是数据。</p></div>
      <div className="variable-equation"><div><code>file_name</code><b>变量名</b><span>你给数据起的英文名字</span></div><i>=</i><div><code>{`"sales.xlsx"`}</code><b>数据值</b><span>真正需要保存的文件名</span></div></div>
      <div className="word-translation"><PronounceWord word="file" /><b>+</b><PronounceWord word="name" /><b>→</b><PronounceWord word="file_name" /><em>点击带小喇叭的单词可以听发音。下划线 _ 用来把两个英文单词连接成一个变量名。</em></div>
      <div className="variable-compare"><article><b>变量名可以换</b><code>{`my_file = "sales.xlsx"`}</code><span>名字换成 my_file，保存的内容仍然相同。</span></article><article><b>数据值也可以换</b><code>{`file_name = "photo.jpg"`}</code><span>变量仍叫 file_name，但现在保存的是另一份文字。</span></article><article><b>不要加引号的情况</b><code>print(file_name)</code><span>这里要取变量里的内容；如果写成 {`"file_name"`}，只会显示这几个英文字母。</span></article></div>
    </div>
    <div className="type-school">
      <div className="beginner-heading"><small>什么时候用哪一种数据类型？</small><h3>先问“这份数据以后要拿来做什么”</h3><p>类型不是按长相决定，而是按用途决定。会不会计算、是不是只有两种状态，是最重要的判断线索。</p></div>
      <div className="type-grid">{dayOneTypes.map(type => <article key={type.code}><div><PronounceWord word={type.code as "str" | "int" | "float" | "bool"} /><b>{type.chinese}</b></div><pre>{type.example}</pre><p><strong>什么时候用：</strong>{type.use}</p><p><strong>容易误解：</strong>{type.caution}</p></article>)}</div>
      <div className="type-decision"><b>小白判断顺序</b><span>只有“是/否”两种答案？→ bool</span><span>需要做数学计算？→ 有小数用 float，没有小数用 int</span><span>其余名称、编号、路径和说明 → str</span></div>
    </div>
    <div className="container-school">
      <div className="beginner-heading"><small>列表和字典为什么不是一回事？</small><h3>列表管“一批东西”，字典管“一个东西的多项说明”</h3></div>
      <div className="container-compare"><article><mark>本单元必须掌握</mark><h4>列表 <PronounceWord word="list" /></h4><code>{`["sales.xlsx", "photo.jpg"]`}</code><p>这里有两个角色相同的东西：它们都是文件名。方括号把它们按顺序放成一份清单。</p><div><span>[ ] → 一份列表</span><span>, → 分开两项</span><span>每个引号 → 一项文字</span></div></article><article className="optional"><mark>本单元只看懂，不要求使用</mark><h4>字典 <PronounceWord word="dict" /></h4><code>{`{"name": "sales.xlsx", "type": "excel"}`}</code><p>这里描述的是同一个文件：它有名称，也有类型。花括号里是一组“说明名称 → 说明内容”。</p><div><span>{`{ } → 一份字典`}</span><span>: → 左边对应右边</span><span>, → 分开两项说明</span></div></article></div>
      <p className="container-rule">如果你只是保存多个文件名，用列表；如果以后要记录一个文件的名称、类型和处理状态，再使用字典。第一天不把两者嵌套在一起。</p>
    </div>
    <div className="foundation-track">{dayOneSteps.map((item, index) => <button key={item.title} className={step === index ? "active" : ""} onClick={() => setStep(index)}><i>{index + 1}</i><span>{item.title}</span></button>)}</div>
    <div className="foundation-detail">
      <div><small>第 {step + 1} 步</small><h3>{current.title}</h3><p>{current.before}</p><pre><code>{current.code}</code></pre></div>
      <dl>{current.parts.map(([symbol, meaning]) => <div key={symbol}><dt>{symbol in pronunciationGuide ? <PronounceWord word={symbol as keyof typeof pronunciationGuide} /> : symbol}</dt><dd>{meaning}</dd></div>)}</dl>
    </div>
    <div className="foundation-nav"><button disabled={step === 0} onClick={() => setStep(value => value - 1)}>← 上一步</button><span>{step + 1} / 4</span><button disabled={step === dayOneSteps.length - 1} onClick={() => setStep(value => value + 1)}>下一步 →</button></div>
    <div className="line-translations"><div className="beginner-heading"><small>整段代码逐行翻译</small><h3>每一行英文下面都有对应中文</h3></div>{dayOneTranslations.map(item => <div key={item.code}><code>{item.code}</code><span>{item.chinese}</span></div>)}</div>
    <div className="micro-checks"><div><small>立即巩固</small><h3>先猜，再点击答案</h3></div>{checks.map((check, index) => <article key={check.question}><b>{index + 1}. {check.question}</b><div>{check.options.map(option => <button key={option} className={answers[index] === option ? option === check.correct ? "correct" : "wrong" : ""} onClick={() => setAnswers(value => ({ ...value, [index]: option }))}>{option}</button>)}</div>{answers[index] && <p className={answers[index] === check.correct ? "correct" : "wrong"}>{answers[index] === check.correct ? "✓ 答对了。" : "再看一次："}{check.explain}</p>}</article>)}</div>
  </section>;
}

const phases = [
  { number: "01", days: "第 1—5 天", title: "读懂 Python", description: "从变量、容器和函数开始，建立输入—处理—输出的程序思维。", color: "orange" },
  { number: "02", days: "第 6—7 天", title: "处理本地数据", description: "掌握 Excel 清洗、合并与结果报告，做出第一类办公自动化工具。", color: "green" },
  { number: "03", days: "第 8—12 天", title: "连接网络与网页", description: "学习 API、重试和浏览器自动化，让脚本能够处理线上任务。", color: "blue" },
  { number: "04", days: "第 13—14 天", title: "做成可靠项目", description: "加入命令行、数据库、测试和文档，完成可复现的毕业项目。", color: "purple" },
];

function CourseOverview({ completed, onStart }: { completed: number[]; onStart: (day: number) => void }) {
  const progress = Math.round((completed.length / lessons.length) * 100);
  return (
    <main className="overview-page">
      <header className="overview-hero">
        <nav><div className="brand overview-brand"><span className="brand-mark">Py</span><div><strong>自动化训练营</strong><small>零基础 · 14 个学习单元</small></div></div><button onClick={() => onStart(completed.length < 14 ? completed.length + 1 : 1)}>{completed.length ? "继续学习" : "开始第一课"} →</button></nav>
        <div className="hero-copy"><span className="eyebrow">PYTHON AUTOMATION CAMP</span><h1>先看懂全貌，<br />再推进一个单元。</h1><p>这不是零散的语法课，也不要求连续学习。你可以按自己的节奏推进 14 个学习单元，从第一个变量走到一套可运行、可重试、可复现的自动化项目。</p></div>
        <div className="hero-stats"><div><strong>14</strong><span>个学习单元</span></div><div><strong>12</strong><span>个可运行成果</span></div><div><strong>50+</strong><span>练习与挑战</span></div><div><strong>{progress}%</strong><span>当前完成度</span></div></div>
      </header>

      <section className="overview-section roadmap-section">
        <div className="overview-heading"><div><span>学习地图</span><h2>四个阶段，逐步升级</h2></div><p>每个阶段都以上一阶段的代码为基础。可以隔天学习，回来后从“待学习”的单元继续。</p></div>
        <div className="phase-grid">{phases.map(phase => <article className={phase.color} key={phase.number}><div className="phase-top"><b>{phase.number}</b><span>{phase.days}</span></div><h3>{phase.title}</h3><p>{phase.description}</p></article>)}</div>
      </section>

      <section className="overview-section curriculum-section">
        <div className="overview-heading"><div><span>完整课程表</span><h2>每个单元学什么、做出什么</h2></div><p>点击任意单元，可直接进入该课程；没有日历日期限制。</p></div>
        <div className="curriculum-table">
          <div className="table-head"><span>单元</span><span>状态</span><span>课程主题</span><span>单元产出</span><span>建议量</span><span>进度</span></div>
          {lessons.map(item => <button className="table-row" key={item.day} onClick={() => onStart(item.day)}>
            <span className="day-cell">第 {item.day} 天</span><span>{completed.includes(item.day) ? <em className="status-done">已完成</em> : <em>待学习</em>}</span><span><b>{item.title}</b><small>{item.goal}</small></span><span>{item.project}</span><span><i className={item.play ? "rest" : item.light ? "light" : "normal"}>{item.play ? "休息回忆" : item.light ? "轻学习" : item.duration}</i></span><span>{completed.includes(item.day) ? <em className="status-done">已通关</em> : <em>未开始</em>}</span>
          </button>)}
        </div>
      </section>

      <section className="overview-section method-section">
        <div className="overview-heading"><div><span>单元如何学习</span><h2>一个固定的六步闭环</h2></div><p>先理解，再提取，最后做出成果；中间可以休息，不影响继续。</p></div>
        <div className="method-flow">{["精选小节视频","翻卡理解概念","即时游戏闯关","跟写并修改代码","完成 Boss 项目","费曼讲解复盘"].map((item, index) => <div key={item}><b>{index + 1}</b><span>{item}</span></div>)}</div>
        <div className="overview-callout"><div><span>准备好了吗？</span><h3>这次只需要完成当前这一关。</h3><p>平台会自动保存视频、游戏、笔记和通关进度。</p></div><button onClick={() => onStart(completed.length < 14 ? completed.length + 1 : 1)}>{completed.length ? `继续第 ${completed.length + 1} 天` : "进入第 1 天"}</button></div>
      </section>
    </main>
  );
}

export default function Home() {
  const [showOverview, setShowOverview] = useState(true);
  const [activeDay, setActiveDay] = useState(1);
  const [completed, setCompleted] = useState<number[]>([]);
  const [checks, setChecks] = useState<Record<string, boolean>>({});
  const [notes, setNotes] = useState<Record<number, string>>({});
  const [feynman, setFeynman] = useState<Record<number, string>>({});
  const [watched, setWatched] = useState<number[]>([]);
  const [flipped, setFlipped] = useState<Record<string, boolean>>({});
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [burst, setBurst] = useState("");
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied" | "error">("idle");
  const [hydrated, setHydrated] = useState(false);
  const lesson = lessons[activeDay - 1];

  useEffect(() => {
    const saved = localStorage.getItem(storageKey);
    if (saved) {
      try {
        const data = JSON.parse(saved);
        setCompleted(data.completed ?? []);
        setChecks(data.checks ?? {});
        setNotes(data.notes ?? {});
        setFeynman(data.feynman ?? {});
        setWatched(data.watched ?? []);
        setFlipped(data.flipped ?? {});
        setAnswers(data.answers ?? {});
        setActiveDay(data.activeDay ?? 1);
      } catch { /* keep a clean start */ }
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem(storageKey, JSON.stringify({ activeDay, completed, checks, notes, feynman, watched, flipped, answers }));
  }, [activeDay, completed, checks, notes, feynman, watched, flipped, answers, hydrated]);

  const progress = Math.round((completed.length / lessons.length) * 100);
  const exerciseDone = lesson.exercises.filter((_, i) => checks[`${lesson.day}-${i}`]).length;
  const cardsDone = lesson.concepts.every((_, index) => flipped[`${lesson.day}-${index}`]);
  const quizCorrect = answers[lesson.day] === lesson.project;
  const allDone = watched.includes(lesson.day) && cardsDone && quizCorrect && exerciseDone === lesson.exercises.length && Boolean(feynman[lesson.day]?.trim());
  const xp = completed.length * 100 + watched.length * 20 + Object.values(flipped).filter(Boolean).length * 5;
  const nextReview = useMemo(() => lessons.filter(l => completed.includes(l.day)).slice(-3).reverse(), [completed]);
  const quizOptions = lesson.day === 1
    ? ["背下所有 Python 符号", lesson.project, "制作复杂的文件分类系统"]
    : [lesson.review[0], lesson.project, lesson.feynman.slice(0, 30) + "…"];

  function finishLesson() {
    if (!allDone) return;
    setCompleted(prev => prev.includes(lesson.day) ? prev : [...prev, lesson.day]);
    if (activeDay < lessons.length) setActiveDay(activeDay + 1);
  }

  function triggerBurst(id: string) {
    setBurst("");
    window.setTimeout(() => setBurst(id), 10);
    window.setTimeout(() => setBurst(current => current === id ? "" : current), 900);
  }

  async function copyCode() {
    try {
      await navigator.clipboard.writeText(lesson.code);
      setCopyStatus("copied");
      triggerBurst(`copy-${lesson.day}`);
    } catch {
      setCopyStatus("error");
    }
    window.setTimeout(() => setCopyStatus("idle"), 1800);
  }

  if (showOverview) return <CourseOverview completed={completed} onStart={(day) => { setActiveDay(day); setShowOverview(false); }} />;

  return (
    <main className="app-shell">
      <aside className="sidebar">
        <div className="brand"><span className="brand-mark">Py</span><div><strong>自动化训练营</strong><small>零基础 · 14 个学习单元</small></div></div>
        <div className="progress-card">
          <div className="progress-head"><span>总体进度</span><strong>{progress}%</strong></div>
          <div className="progress-track"><i style={{ width: `${progress}%` }} /></div>
          <small>{completed.length} / 14 个单元完成</small>
        </div>
        <button className="overview-link" onClick={() => setShowOverview(true)}><span>⌂</span><div><strong>课程总览</strong><small>课程表与学习地图</small></div></button>
        <nav aria-label="课程目录">
          {lessons.map(item => (
            <button key={item.day} className={`lesson-link ${activeDay === item.day ? "active" : ""} ${completed.includes(item.day) ? "done" : ""}`} onClick={() => setActiveDay(item.day)}>
              <span>{completed.includes(item.day) ? "✓" : String(item.day).padStart(2, "0")}</span>
              <div><strong>{item.title}</strong><small>{completed.includes(item.day) ? "已完成" : "待学习"}</small></div>
            </button>
          ))}
        </nav>
      </aside>

      <section className="workspace">
        <header className="topbar">
          <div><span className="eyebrow">第 {lesson.day} 天 · {lesson.level}</span><h1>{lesson.title}</h1><p>{completed.includes(lesson.day) ? "已完成" : "待学习"} · 建议投入 {lesson.duration}</p></div>
          <div className="score-cluster"><div className="xp-pill">⚡ {xp} XP</div><div className="day-score"><strong>{exerciseDone}/{lesson.exercises.length}</strong><span>练习完成</span></div></div>
        </header>

        <section className={`mission ${lesson.play ? "play" : lesson.light ? "light" : ""}`}>
          <div><span>本单元只需要做到</span><h2>{lesson.goal}</h2></div>
          <div className="mission-tag">{lesson.play ? "轻松回忆" : lesson.light ? "低负担学习" : "输入 → 练习 → 项目"}</div>
        </section>

        <StudyAudio lesson={lesson} />
        <section className="panel video-link-panel primary-video-entry">
          <div className="section-title"><span>▶</span><div><h2>第一步：本单元超短视频</h2><p>进入当前单元后先看这里；每节只讲一个动作，按“必看 → 选看 → 官方参考”排列</p></div></div>
          <CuratedLinks lesson={lesson} watched={watched.includes(lesson.day)} onComplete={() => setWatched(value => value.includes(lesson.day) ? value : [...value, lesson.day])} />
        </section>
        {lesson.day === 1 && <DayOneFoundation />}
        <DailySoftware lesson={lesson} />
        <SplitPractice lesson={lesson} />

        <div className="content-grid">
          <div className="main-column">
            <section className="panel pycharm-panel">
              <div className="section-title"><span>⌘</span><div><h2>进入 PyCharm 真实实操</h2><p>网页负责学习引导，PyCharm 负责真正编写、运行和检查代码</p></div></div>
              {lesson.day === 1 ? <div className="pycharm-ready">
                <div><small>第 1 天工程已就绪</small><h3>文件清单统计器</h3><p>项目含有可运行的 <code>main.py</code>、4 项 TODO 和自动检查器。无需安装第三方库。</p><ol><li>下载并解压项目包</li><li>在 PyCharm 选择“文件 → 打开”</li><li>打开项目文件夹并运行 <code>day01/main.py</code></li><li>最后运行 <code>check_day01.py</code>，达到 4/4</li></ol></div>
                <div className="pycharm-actions"><a href="/downloads/day01-pycharm-lab.zip" download>下载第 1 天 PyCharm 项目</a><span>本机学习目录已经创建，可以直接在 PyCharm 中继续。</span></div>
              </div> : <div className="pycharm-coming"><b>本日工程正在匹配课程内容</b><span>通过检查后才会上线，避免只有空壳代码。</span></div>}
            </section>

            <section className="panel">
              <div className="section-title"><span>01</span><div><h2>翻卡记忆游戏</h2><p>先猜含义，再点击翻面；每张卡 +5 XP</p></div></div>
              <div className="concept-grid flip-grid">
                {lesson.concepts.map((c, index) => {
                  const cardId = `${lesson.day}-${index}`;
                  const open = Boolean(flipped[cardId]);
                  return <button className={`flip-card ${open ? "open" : ""}`} key={c.name} onClick={() => { setFlipped({ ...flipped, [cardId]: true }); if (!open) triggerBurst(`card-${cardId}`); }}><span className="card-front"><small>点击翻面</small><strong>{c.name}</strong><i>你能先说出它是什么吗？</i></span><span className="card-back"><small>生活化解释</small><strong>{c.name}</strong><i>{c.plain}</i></span>{burst === `card-${cardId}` && <ClickBurst label="+5 XP" />}</button>;
                })}
              </div>
            </section>

            <section className="panel code-panel">
              <div className="section-title"><span>02</span><div><h2>跟着敲一遍</h2><p>先运行，再逐行修改</p></div></div>
              <div className="code-head"><span>today.py</span><button className={`copy-button ${copyStatus}`} onClick={copyCode} aria-live="polite">{copyStatus === "copied" ? "✓ 已复制" : copyStatus === "error" ? "复制失败，请手动选择" : "复制代码"}{burst === `copy-${lesson.day}` && <ClickBurst label="复制成功" kind="check" />}</button></div>
              <pre><code>{lesson.code}</code></pre>
              <div className="code-tip"><b>零基础提示</b>：不要整段背诵。每运行成功一次，就修改一个变量，观察输出怎么变化。</div>
            </section>

            <section className="panel game-panel">
              <div className="section-title"><span>03</span><div><h2>快速闯关</h2><p>看完微课后立即提取记忆</p></div></div>
              <h3>{lesson.day === 1 ? "前面四个小台阶组合起来，第 1 天真正要完成什么？" : "本单元最终需要完成哪个项目？"}</h3>
              <div className="answer-grid">
                {quizOptions.map(option => <button key={option} className={`${answers[lesson.day] === option ? "selected" : ""} ${answers[lesson.day] && option === lesson.project ? "correct" : ""}`} onClick={() => { setAnswers({ ...answers, [lesson.day]: option }); if (option === lesson.project) triggerBurst(`quiz-${lesson.day}`); }}>{option}{burst === `quiz-${lesson.day}` && option === lesson.project && <ClickBurst label="答对了！" kind="confetti" />}</button>)}
              </div>
              {answers[lesson.day] && <p className={`game-feedback ${quizCorrect ? "success" : "retry"}`}>{quizCorrect ? "回答正确！你已经抓住了本单元的最终成果。+15 XP" : "再想一想：本单元要交付的是一个可以运行的成果。"}</p>}
            </section>

            <section className="panel">
              <div className="section-title"><span>04</span><div><h2>动手任务清单</h2><p>点击完成，进度会自动保存在当前设备</p></div></div>
              <div className="check-list">
                {lesson.exercises.map((item, i) => {
                  const id = `${lesson.day}-${i}`;
                  return <label key={id}><input type="checkbox" checked={Boolean(checks[id])} onChange={e => { setChecks({ ...checks, [id]: e.target.checked }); if (e.target.checked) triggerBurst(`check-${id}`); }} /><span>{item}</span>{burst === `check-${id}` && <ClickBurst label="完成" kind="check" />}</label>;
                })}
              </div>
            </section>

            <section className="panel project-panel">
              <div className="section-title"><span>05</span><div><h2>Boss 项目</h2><p>把知识变成一个可运行成果</p></div></div>
              <h3>{lesson.project}</h3>
              <p className="deliverable"><b>量化验收：</b>{lesson.deliverable}</p>
              <textarea value={notes[lesson.day] ?? ""} onChange={e => setNotes({ ...notes, [lesson.day]: e.target.value })} placeholder="记录：代码保存在哪里？遇到了什么报错？你修改了哪个需求？" />
            </section>

            <section className="panel feynman-panel">
              <div className="section-title"><span>06</span><div><h2>费曼通关</h2><p>不用术语堆砌，像讲给朋友听</p></div></div>
              <blockquote>{lesson.feynman}</blockquote>
              <textarea value={feynman[lesson.day] ?? ""} onChange={e => setFeynman({ ...feynman, [lesson.day]: e.target.value })} placeholder="先写下你的口头讲解提纲：它解决什么问题？输入是什么？怎么处理？输出是什么？" />
            </section>

            <button className="finish-button" disabled={!allDone} onClick={finishLesson}>{completed.includes(lesson.day) ? "这一单元已经通关 ✓" : allDone ? "领取 100 XP，进入下一关" : "看完微课并完成全部游戏后解锁"}</button>
          </div>

          <aside className="right-column">
            <section className="side-panel schedule">
              <h3>本单元节奏</h3>
              {lesson.play ? <ul><li><time>回忆</time><span>5分钟口头回忆</span></li><li><time>休息</time><span>不写新代码</span></li><li><time>收尾</time><span>想不起来再翻卡核对</span></li></ul> : lesson.light ? <ul><li><time>复习</time><span>回看前面关键概念</span></li><li><time>修复</time><span>修改旧脚本中的问题</span></li><li><time>整合</time><span>轻量整合成一个小成果</span></li><li><time>讲解</time><span>用费曼法复述</span></li></ul> : <ul><li><time>复习</time><span>回忆前面相关知识</span></li><li><time>输入</time><span>看超短视频和概念卡</span></li><li><time>练习</time><span>完成小练习</span></li><li><time>项目</time><span>完成 Boss 项目和费曼讲解</span></li></ul>}
            </section>

            <section className="side-panel review">
              <h3>艾宾浩斯复习卡</h3>
              <p>先遮住答案，主动回忆。</p>
              {lesson.review.map((q, i) => <details key={q}><summary>{i + 1}. {q}</summary><span>请先口头回答，再回到本课概念或代码中核对。</span></details>)}
            </section>

            <section className="side-panel history">
              <h3>最近完成</h3>
              {nextReview.length ? nextReview.map(item => <button key={item.day} onClick={() => setActiveDay(item.day)}><span>第 {item.day} 天</span>{item.title}</button>) : <p>完成第一课后，这里会形成你的复习队列。</p>}
            </section>
          </aside>
        </div>
      </section>
    </main>
  );
}
