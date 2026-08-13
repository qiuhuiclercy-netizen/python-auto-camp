import { chmod, cp, mkdir, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const outputRoot = path.resolve(projectRoot, "../../outputs/python-auto-camp-offline");
const zipPath = path.resolve(projectRoot, "../../outputs/python-auto-camp-offline.zip");
const clientRoot = path.join(projectRoot, "dist/client");

const startServer = `#!/usr/bin/env python3
"""Start the Python 自动化训练营 offline package on localhost."""
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import argparse
import os


class OfflineHandler(SimpleHTTPRequestHandler):
    def do_GET(self):
        requested = Path(self.translate_path(self.path.split("?", 1)[0]))
        if self.path.split("?", 1)[0] in ("", "/") or not requested.exists():
            self.path = "/index.html"
        return super().do_GET()

    def log_message(self, format, *args):
        print(format % args)


parser = argparse.ArgumentParser(description="Python 自动化训练营离线启动器")
parser.add_argument("--port", type=int, default=int(os.environ.get("PORT", "4173")))
args = parser.parse_args()
root = Path(__file__).resolve().parent
os.chdir(root)
server = ThreadingHTTPServer(("127.0.0.1", args.port), OfflineHandler)
print(f"课程已启动：http://127.0.0.1:{args.port}")
print("关闭窗口即可停止。")
try:
    server.serve_forever()
except KeyboardInterrupt:
    pass
finally:
    server.server_close()
`;

const startCommand = `#!/bin/sh
set -eu
SCRIPT_DIR="$(CDPATH= cd -- "$(dirname -- "$0")" && pwd)"
if command -v python3 >/dev/null 2>&1; then
  PYTHON_BIN="python3"
elif command -v python >/dev/null 2>&1; then
  PYTHON_BIN="python"
else
  echo "未找到 Python 3，请先安装 Python 3：https://www.python.org/downloads/"
  exit 1
fi
"$PYTHON_BIN" "$SCRIPT_DIR/start_server.py" &
SERVER_PID=$!
trap 'kill "$SERVER_PID" 2>/dev/null || true' EXIT INT TERM
sleep 0.6
if command -v open >/dev/null 2>&1; then
  open "http://127.0.0.1:4173"
elif command -v xdg-open >/dev/null 2>&1; then
  xdg-open "http://127.0.0.1:4173"
fi
wait "$SERVER_PID"
`;

const startBat = `@echo off
setlocal
cd /d "%~dp0"
where py >nul 2>nul
if %errorlevel%==0 (
  start "Python 自动化训练营" py -3 start_server.py
) else (
  where python >nul 2>nul
  if not %errorlevel%==0 (
    echo 未找到 Python 3，请先安装：https://www.python.org/downloads/
    pause
    exit /b 1
  )
  start "Python 自动化训练营" python start_server.py
)
timeout /t 1 /nobreak >nul
start "" "http://127.0.0.1:4173"
echo 课程已启动。关闭启动的 Python 窗口即可停止。
`;

const readme = `# Python 自动化训练营｜离线运行包

这是一个已经构建好的本地网页版本。解压后，只需要电脑安装 **Python 3**，就可以在没有网络的情况下使用课程页面。

## 启动方式

### macOS / Linux

双击 **start.command**。如果系统阻止运行：右键文件 → 打开；或在终端执行：

\`\`\`bash
python3 start_server.py
\`\`\`

然后打开 <http://127.0.0.1:4173>。

### Windows

双击 **start.bat**。它会启动本地服务并打开浏览器。

### 通用方式

在本文件夹打开终端，执行：

\`\`\`bash
python3 start_server.py
\`\`\`

再打开 <http://127.0.0.1:4173>。关闭终端窗口即可停止。

## 断网时可以做什么

- 查看完整课程表、概念解释、代码示例和练习
- 勾选完成状态、写学习笔记、填写费曼讲解
- 复制代码、使用页面内的交互练习
- 使用浏览器本地语音播报（是否有声音取决于电脑已经安装的语音）
- 下载并查看已随包附带的 Day 1 实操资料

## 断网时不能做什么

课程中的 Bilibili、官方文档等外部链接需要网络才能打开。离线包不会复制或重新分发第三方视频；如需离线观看，请使用自己制作或已获得授权的视频文件。

## 安全与隐私

页面只在当前浏览器保存学习进度和笔记，不上传到服务器。这个离线包使用本机地址 \`127.0.0.1\`，不是公网服务。

## 分享给别人

你可以直接把本 ZIP 文件发送给别人，也可以把它作为 GitHub Release 附件。对方下载、解压、安装 Python 3 后即可离线使用。
`;

await rm(outputRoot, { recursive: true, force: true });
await mkdir(outputRoot, { recursive: true });
await cp(clientRoot, outputRoot, { recursive: true });
const html = await (async () => {
  const { default: worker } = await import(path.join(projectRoot, "dist/server/index.js"));
  const response = await worker.fetch(
    new Request("http://127.0.0.1/", { headers: { accept: "text/html" } }),
    { ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) } },
    { waitUntil() {}, passThroughOnException() {} },
  );
  if (!response.ok) throw new Error(`静态页面渲染失败：${response.status}`);
  return response.text();
})();
await writeFile(path.join(outputRoot, "index.html"), await html, "utf8");
await writeFile(path.join(outputRoot, "start_server.py"), startServer, "utf8");
await writeFile(path.join(outputRoot, "start.command"), startCommand, "utf8");
await chmod(path.join(outputRoot, "start.command"), 0o755);
await writeFile(path.join(outputRoot, "start.bat"), startBat, "utf8");
await writeFile(path.join(outputRoot, "README.md"), readme, "utf8");
await cp(path.join(projectRoot, "LICENSE"), path.join(outputRoot, "LICENSE"));

const zipResult = await import("node:child_process").then(({ execFileSync }) => {
  execFileSync("rm", ["-f", zipPath]);
  execFileSync("zip", ["-qr", "-X", zipPath, path.basename(outputRoot)], {
    cwd: path.dirname(outputRoot),
    stdio: "inherit",
  });
  return zipPath;
});

console.log(`离线目录：${outputRoot}`);
console.log(`离线 ZIP：${zipResult}`);
