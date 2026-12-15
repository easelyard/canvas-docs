---
title: Canvas — 面向 herdr 窗口的浏览器工作台
description: Canvas 将你所有机器上的 herdr 窗口汇聚到同一块可缩放画布上。在总览中纵览全局，或在自定义画布上自由排布终端、笔记与文件。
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
Canvas 将本地与 SSH 机器上的所有 herdr 窗口汇聚到同一块浏览器画布。既可在总览中按连接与 Space 快速巡检，也能在自定义画布上自由组合终端、笔记与资产文件。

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
  按连接与 Space 自动分组展示全部窗口，支持 Agent 状态筛选、小地图导航与逐窗口翻页模式。
  :::

  :::u-page-feature
  ---
  icon: i-lucide-layers
  ---
  #title
  跨端同步自定义画布

  #description
  在自定义画布上自由排布终端引用、共享纯文本笔记与版本化资产文件，多浏览器实时同步。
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
  description: 在任意 Node.js 24+ 的 POSIX 主机上安装 @easelyard/canvas，几分钟内即可接入现有的 herdr 会话。
  ---
  :::
::
