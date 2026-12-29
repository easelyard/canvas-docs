---
title: Canvas — A browser workspace for herdr terminals
description: Canvas brings herdr and herdr-core terminals from all your machines onto one zoomable canvas, uniting Overview, Working set, Notes, versioned Assets, preview and capture, and controlled automation.
---

::u-page-hero
---
orientation: horizontal
---
#top
:hero-background

#title
[One task,]{.whitespace-nowrap} [one canvas.]{.whitespace-nowrap}

#description
Canvas connects herdr and herdr-core sessions across multiple machines over the server host, Remote SSH, or Canvas Connect. Arrange terminals, Notes, and versioned Assets on a single canvas and pick up where you left off on desktop or mobile.

#links
  :::u-button
  ---
  to: /en/getting-started
  size: xl
  trailing-icon: i-lucide-arrow-right
  ---
  Get started
  :::

  :::u-button
  ---
  icon: i-lucide-terminal
  color: neutral
  variant: outline
  size: xl
  to: /en/reference/cli
  ---
  CLI reference
  :::

#default
  :::prose-pre
  ---
  code: |
    # Requires Node.js 26.15.1 or newer
    npm install --global @easelyard/canvas
    canvas serve

    # Run inside any connected terminal pane
    canvas open ./report.pdf
    canvas open http://localhost:5173/
    canvas preview ./dist
    canvas doctor
  filename: terminal
  icon: i-lucide-terminal
  ---

  ```sh
  # Requires Node.js 26.15.1 or newer
  npm install --global @easelyard/canvas
  canvas serve

  # Run inside any connected terminal pane
  canvas open ./report.pdf
  canvas open http://localhost:5173/
  canvas preview ./dist
  canvas doctor
  ```
  :::
::

::u-page-section
#title
Canvas core capabilities

#description
Built natively on the herdr and herdr-core protocols. Panes, layouts, and processes stay managed by the runtime while the browser mirrors the screen cell by cell.

#features
  :::u-page-feature
  ---
  icon: i-lucide-plug
  to: /en/connections/architecture
  ---
  #title
  Unified connection architecture

  #description
  Connect multiple machines via Server host, Remote SSH, or Canvas Connect. Connections are scoped by machine and OS user, and the CLI automatically follows the server version.
  :::

  :::u-page-feature
  ---
  icon: i-lucide-layout-grid
  to: /en/workspace/canvases
  ---
  #title
  Canvases, Overview, and Working set

  #description
  Filter and step through terminals in Overview by connection, runtime, and Agent status; cycle recent terminals in Working set; and arrange cards freely on synced custom canvases.
  :::

  :::u-page-feature
  ---
  icon: i-lucide-terminal
  to: /en/workspace/terminals
  ---
  #title
  Native cell-mirrored terminals

  #description
  Supports Kitty inline graphics, mouse passthrough, and pane menus, plus paste/drag uploads to `~/.local/share/canvas/inbox`, a shared Composer draft box, screen content scanning, and picture-in-picture.
  :::

  :::u-page-feature
  ---
  icon: i-lucide-eye
  to: /en/preview
  ---
  #title
  Open, preview, and capture

  #description
  Use `canvas open` to preview files, open directories in VS Code Remote SSH, or forward loopback URLs; plus static site previews and `canvas capture` app capture.
  :::

  :::u-page-feature
  ---
  icon: i-lucide-layers
  to: /en/workspace/assets
  ---
  #title
  Notes and versioned Assets

  #description
  Notes sync plain text, checklists, and inline attachments across devices. Assets store multi-file directories with SHA-256 content addressing, version history, and unread state.
  :::

  :::u-page-feature
  ---
  icon: i-lucide-bot
  to: /en/automation
  ---
  #title
  Controlled automation

  #description
  Coordinate terminals, canvases, Notes, and Assets through dedicated automation sessions and four presets — View, Assist, Auto, and Unsafe — backed by browser approval prompts, Human only lockouts, and undo.
  :::

  :::u-page-feature
  ---
  icon: i-lucide-smartphone
  to: /en/workspace/mobile-and-devices
  ---
  #title
  Mobile, devices, and live recording

  #description
  Install as a PWA with helper keys, Agent notifications, cross-device views and activity history, terminal recordings, Dashcam, and asciinema live streaming.
  :::

  :::u-page-feature
  ---
  icon: i-lucide-shield
  to: /en/deployment/configuration
  ---
  #title
  Flexible deployment and configuration

  #description
  Configure bind addresses, allowed origins, and transports with environment variables. Supports TLS reverse proxies, split frontend/backend hosting, access tokens, and consistent backups.
  :::
::

::u-page-section
  :::u-page-c-t-a
  ---
  links:
    - label: Read getting started
      to: /en/getting-started
      trailingIcon: i-lucide-arrow-right
    - label: Connection architecture
      to: /en/connections/architecture
      variant: subtle
      icon: i-lucide-plug
    - label: Deployment configuration
      to: /en/deployment/configuration
      variant: subtle
      icon: i-lucide-settings
    - label: GitHub repository
      to: https://github.com/easelyard/canvas
      target: _blank
      variant: ghost
      icon: i-simple-icons-github
  title: Ready to try Canvas?
  description: Install @easelyard/canvas on a machine running Node.js 26.15.1 or newer and connect your existing herdr and herdr-core sessions in minutes.
  ---
  :::
::
