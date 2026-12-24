---
title: Canvas — 面向 herdr 窗口的浏览器工作台
description: Canvas 将你所有机器上的 herdr 窗口汇聚到同一块可缩放画布上。在总览中纵览全局，或在自定义画布上自由排布终端、便签与文件。
---

::u-page-hero
---
orientation: horizontal
---
#top
:hero-background

#title
把所有 [herdr]{.text-primary} 窗口铺在一块可缩放画布上。

#description
通过本机、SSH 或 Canvas Connect 接入多台机器的 herdr 终端。把终端、便签和文件放在同一块画布上，换台设备也能回到刚才的位置。

#links
  :::u-button
  ---
  to: /zh/getting-started
  size: xl
  trailing-icon: i-lucide-arrow-right
  ---
  快速开始
  :::

  :::u-button
  ---
  icon: i-simple-icons-github
  color: neutral
  variant: outline
  size: xl
  to: https://github.com/easelyard/canvas
  target: _blank
  ---
  GitHub 仓库
  :::

#default
  :::prose-pre
  ---
  code: |
    # 安装并启动 Canvas 服务
    npm install --global @easelyard/canvas
    canvas serve

    # 在任意已连接的 herdr 窗格内运行
    canvas open ./report.pdf
    canvas open http://localhost:5173/
  filename: terminal
  icon: i-lucide-terminal
  ---

  ```sh
  # 安装并启动 Canvas 服务
  npm install --global @easelyard/canvas
  canvas serve

  # 在任意已连接的 herdr 窗格内运行
  canvas open ./report.pdf
  canvas open http://localhost:5173/
  ```
  :::
::

::u-page-section
#title
原生对接 herdr 协议

#description
Canvas 直接与 herdr 和 herdr-core 协议通信。面板、布局与进程始终由 herdr 原生管理，浏览器仅以单元格镜像呈现屏幕。

#features
  :::u-page-feature
  ---
  icon: i-lucide-layout-grid
  ---
  #title
  总览与状态筛选

  #description
  按运行时查看终端，按 Agent 状态筛选。用小地图跳转到目标终端，或逐个翻页查看。
  :::

  :::u-page-feature
  ---
  icon: i-lucide-layers
  ---
  #title
  跨端同步自定义画布

  #description
  在终端旁放一份任务清单，让多块画布共用同一份带版本记录的文件。修改会同步到其他设备。
  :::

  :::u-page-feature
  ---
  icon: i-lucide-terminal
  ---
  #title
  原生单元格镜像终端

  #description
  由服务端直接同步终端单元格，完整支持鼠标追踪、剪贴板转发、括号粘贴、窗格操作与 Kitty 行内图片。
  :::

  :::u-page-feature
  ---
  icon: i-lucide-folder-open
  ---
  #title
  文件预览与链接转发

  #description
  在任意已连接窗格内运行 `canvas open`，即可预览文件、用 VS Code Remote SSH 打开目录或转发本地回环地址。
  :::

  :::u-page-feature
  ---
  icon: i-lucide-upload
  ---
  #title
  拖拽与粘贴上传

  #description
  直接向终端粘贴截图或拖入文件，自动上传至目标机器的 `~/.local/share/canvas/inbox` 并插入转义后的路径。
  :::

  :::u-page-feature
  ---
  icon: i-lucide-smartphone
  ---
  #title
  移动端与 PWA

  #description
  支持安装为渐进式 Web 应用，提供移动端只读预览、全屏终端、辅助键盘、系统通知与中英双语界面。
  :::
::

::u-page-section
  :::u-page-c-t-a
  ---
  links:
    - label: 阅读完整文档
      to: /zh/getting-started
      trailingIcon: i-lucide-arrow-right
    - label: "npm: @easelyard/canvas"
      to: https://www.npmjs.com/package/@easelyard/canvas
      target: _blank
      variant: subtle
      icon: i-simple-icons-npm
  title: 准备好把你的终端搬上画布了吗？
  description: 在装有 Node.js 26.15.1 或更高版本的 POSIX 主机上安装 @easelyard/canvas，几分钟内即可接入现有的 herdr 会话。
  ---
  :::
::
