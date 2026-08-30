# Python 自动化训练营

面向零基础学习者的 14 个 Python 自动化学习单元。课程把知识讲解、可复制代码、小练习、项目验收、费曼学习法和艾宾浩斯复习放在同一个页面中；学习者可以按自己的节奏推进，不需要连续完成。

## 在线使用

访问：https://python-auto-camp.lllclercy.chatgpt.site

无需登录。勾选进度、学习笔记与费曼提纲会保存在当前浏览器中。

## 课程内容

- Python 变量、数据类型、列表和字典
- 条件、循环与函数
- 文件路径、异常处理与安全预演
- JSON、CSV、配置与日志
- Excel 清洗与批量合并
- API、批量请求、重试与断点续跑
- Playwright 浏览器自动化
- 命令行、SQLite、测试与工程化
- 100 条任务综合毕业项目

## 本地运行

需要 Node.js 22.13 或更高版本。

```bash
npm install
npm run dev
```

打开终端输出的本地地址即可使用。

## 分享离线 ZIP 包

如果希望别人断网使用课程，请先生成离线发布包：

```bash
npm run offline:package
```

生成的文件位于项目外层 `outputs/python-auto-camp-offline.zip`。对方解压后无需安装 Node.js 或项目依赖，只需安装 Python 3，然后双击 `start.command`（macOS/Linux）或 `start.bat`（Windows），即可打开本地课程页面。

离线包包含课程页面、交互练习、浏览器本地进度和第 1 天实操资料。Bilibili、官方文档等外部视频/网页链接仍需要网络；项目不会复制或重新分发第三方视频。

## 部署与自定义域名

### 方案一：继续使用当前在线版本

本项目已可通过 Sites 托管。购买域名后，可以把域名绑定到现有站点：

1. 在站点中添加需要绑定的完整域名，例如 `learn.example.com`。
2. 托管平台会返回需要配置的 CNAME、A 记录及验证记录。
3. 登录域名服务商的 DNS 控制台，逐条添加这些记录。
4. 等待 DNS 与 HTTPS 证书验证完成。

这种方式最省事，不需要自己维护服务器。

### 方案二：从 GitHub 部署到其他平台

项目采用 Node.js 22.13+ 和 vinext 构建。支持 Cloudflare Workers 的平台可以直接使用构建产物：

```bash
npm install
npm run build
```

部署前请保留 `.openai/hosting.json`，并确认平台能够运行 Cloudflare Workers 兼容的 ESM 输出。不同平台的构建适配可能不同，不能简单当作纯静态 HTML 上传。

## 修改课程

- 课程内容与交互：`app/page.tsx`
- 页面样式：`app/globals.css`
- 网站标题与分享信息：`app/layout.tsx`
- 分享封面：`public/og.png`

## 构建检查

```bash
npm run build
```

## 开源许可

本项目使用 MIT License。你可以学习、修改、复制和再次发布，但需保留许可证与版权声明。

## 外部课程与版权

本项目不会复制、下载或重新分发第三方教学视频。课程页面只保存公开页面链接，并在用户主动点击时调用原站播放器。视频版权归各自作者和平台所有。

如果你公开分发修改版，请保留视频来源信息；若某个来源失效或权利人要求移除，请及时替换或删除对应链接。

## 贡献

欢迎提交 Issue 或 Pull Request，尤其是：

- 失效视频链接与更短、更清晰的替代课程
- 零基础学习体验和无障碍改进
- 每日练习、自动检查器与示例数据
- 错别字、代码兼容性和移动端问题
