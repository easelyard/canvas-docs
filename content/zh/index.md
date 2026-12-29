---
title: Canvas — 面向 herdr 终端的浏览器工作台
description: Canvas 将你所有机器上的 herdr 与 herdr-core 终端汇聚到同一块可缩放画布上，整合总览、工作集、便签、带版本资源、预览捕获与受控自动化。
---

::u-page-hero
---
orientation: horizontal
---
#top
:hero-background

#title
[一事，]{.whitespace-nowrap}[一画布。]{.whitespace-nowrap}

#description
Canvas 通过服务器本机、远程 SSH 或 Canvas Connect 统一接入多台机器的 herdr 与 herdr-core 会话。将终端、便签与带版本资源排布在同一块画布上，随时在桌面或移动端继续刚才的工作。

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
  icon: i-lucide-terminal
  color: neutral
  variant: outline
  size: xl
  to: /zh/reference/cli
  ---
  CLI 参考
  :::

#default
  :::prose-pre
  ---
  code: |
    # 需要 Node.js 26.15.1 或更高版本
    npm install --global @easelyard/canvas
    canvas serve

    # 在任意已连接的终端窗格内运行
    canvas open ./report.pdf
    canvas open http://localhost:5173/
    canvas preview ./dist
    canvas doctor
  filename: terminal
  icon: i-lucide-terminal
  ---

  ```sh
  # 需要 Node.js 26.15.1 或更高版本
  npm install --global @easelyard/canvas
  canvas serve

  # 在任意已连接的终端窗格内运行
  canvas open ./report.pdf
  canvas open http://localhost:5173/
  canvas preview ./dist
  canvas doctor
  ```
  :::
::

::u-page-section
#title
Canvas 核心能力

#description
原生对接 herdr 与 herdr-core 协议，面板、布局与进程始终由运行时管理，浏览器以单元格镜像呈现屏幕。

#features
  :::u-page-feature
  ---
  icon: i-lucide-plug
  to: /zh/connections/architecture
  ---
  #title
  统一连接架构

  #description
  通过服务器本机、远程 SSH 或 Canvas Connect 接入多台机器。按机器与系统用户建立连接，CLI 自动匹配服务端版本。
  :::

  :::u-page-feature
  ---
  icon: i-lucide-layout-grid
  to: /zh/workspace/canvases
  ---
  #title
  画布、总览与工作集

  #description
  在总览中按连接、运行时与 Agent 状态筛选和逐窗翻页；在工作集环形浏览最近终端；在跨端同步的自定义画布上自由排布卡片。
  :::

  :::u-page-feature
  ---
  icon: i-lucide-terminal
  to: /zh/workspace/terminals
  ---
  #title
  原生单元格镜像终端

  #description
  完整支持 Kitty 行内图片、鼠标透传与窗格菜单；提供粘贴/拖拽上传至 `~/.local/share/canvas/inbox`、共享 Composer 草稿箱、屏幕内容扫描与画中画。
  :::

  :::u-page-feature
  ---
  icon: i-lucide-eye
  to: /zh/preview
  ---
  #title
  打开、预览与捕获

  #description
  使用 `canvas open` 预览文件、通过 VS Code Remote SSH 打开目录或转发回环 URL；支持静态站点预览与 `canvas capture` 应用捕获。
  :::

  :::u-page-feature
  ---
  icon: i-lucide-layers
  to: /zh/workspace/assets
  ---
  #title
  便签与带版本资源

  #description
  便签支持跨端同步纯文本、任务清单与行内附件；资源基于 SHA-256 内容寻址存储多文件目录、版本历史与未读状态。
  :::

  :::u-page-feature
  ---
  icon: i-lucide-bot
  to: /zh/automation
  ---
  #title
  受控自动化

  #description
  以独立自动化会话和观察、协作、自主、危险四档预设调度终端、画布、便签与资源，配合浏览器审批弹窗、人工独占与可撤销操作。
  :::

  :::u-page-feature
  ---
  icon: i-lucide-smartphone
  to: /zh/workspace/mobile-and-devices
  ---
  #title
  移动端、设备与直播录制

  #description
  支持安装为 PWA，配备辅助键盘、Agent 通知、跨设备视野与活动记录，以及终端录屏、行车记录和 asciinema 直播。
  :::

  :::u-page-feature
  ---
  icon: i-lucide-shield
  to: /zh/deployment/configuration
  ---
  #title
  灵活部署与配置

  #description
  通过环境变量配置监听地址、允许的来源与连接方式，支持 TLS 反向代理、前后端分离托管、访问令牌与一致性备份恢复。
  :::
::

::u-page-section
  :::u-page-c-t-a
  ---
  links:
    - label: 阅读快速开始
      to: /zh/getting-started
      trailingIcon: i-lucide-arrow-right
    - label: 了解连接架构
      to: /zh/connections/architecture
      variant: subtle
      icon: i-lucide-plug
    - label: 查看部署配置
      to: /zh/deployment/configuration
      variant: subtle
      icon: i-lucide-settings
    - label: GitHub 仓库
      to: https://github.com/easelyard/canvas
      target: _blank
      variant: ghost
      icon: i-simple-icons-github
  title: 准备好体验 Canvas 了吗？
  description: 在装有 Node.js 26.15.1 或更高版本的机器上安装 @easelyard/canvas，几分钟内即可接入现有的 herdr 与 herdr-core 会话。
  ---
  :::
::
