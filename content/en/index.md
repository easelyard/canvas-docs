---
title: Canvas — A browser workspace for herdr windows
description: Canvas shows every herdr window from your machines on one zoomable surface. Browse them in the overview, or arrange terminals, notes and files on your own canvases.
---

::u-page-hero
---
orientation: horizontal
---
#top
:hero-background

#title
A zoomable browser workspace for [herdr]{.text-primary} windows.

#description
Connect herdr terminals on this machine, over SSH or through Canvas Connect. Arrange them alongside notes and files, then pick up the same view on another device.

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
  icon: i-simple-icons-github
  color: neutral
  variant: outline
  size: xl
  to: https://github.com/easelyard/canvas
  target: _blank
  ---
  View on GitHub
  :::

#default
  :::prose-pre
  ---
  code: |
    # Install and start the Canvas server
    npm install --global @easelyard/canvas
    canvas serve

    # Inside any connected herdr pane
    canvas open ./report.pdf
    canvas open http://localhost:5173/
  filename: terminal
  icon: i-lucide-terminal
  ---

  ```sh
  # Install and start the Canvas server
  npm install --global @easelyard/canvas
  canvas serve

  # Inside any connected herdr pane
  canvas open ./report.pdf
  canvas open http://localhost:5173/
  ```
  :::
::

::u-page-section
#title
Built around native herdr protocols

#description
Canvas speaks the herdr and herdr-core protocols directly. Herdr continues to own panes, layouts, and processes while browsers mirror the screen as cells.

#features
  :::u-page-feature
  ---
  icon: i-lucide-layout-grid
  ---
  #title
  Overview & status filters

  #description
  Find a terminal by runtime or agent status. Use the minimap to jump to it, or page through one terminal at a time.
  :::

  :::u-page-feature
  ---
  icon: i-lucide-layers
  ---
  #title
  Synchronized custom canvases

  #description
  Keep a checklist next to a terminal and share a versioned file across canvases. Changes follow you across devices.
  :::

  :::u-page-feature
  ---
  icon: i-lucide-terminal
  ---
  #title
  Native mirrored terminals

  #description
  Server-rendered cell mirrors with mouse tracking, clipboard forwarding, bracketed paste, pane actions, and inline Kitty images.
  :::

  :::u-page-feature
  ---
  icon: i-lucide-folder-open
  ---
  #title
  Files, previews & links

  #description
  Run `canvas open` inside any connected pane to preview files, open folders in VS Code Remote SSH, or forward loopback URLs.
  :::

  :::u-page-feature
  ---
  icon: i-lucide-upload
  ---
  #title
  Drag & paste uploads

  #description
  Paste screenshots or drop files directly into a terminal to upload them to `~/.local/share/canvas/inbox` and insert quoted paths.
  :::

  :::u-page-feature
  ---
  icon: i-lucide-smartphone
  ---
  #title
  Mobile & PWA ready

  #description
  Installable Progressive Web App with touch previews, fullscreen terminals, an auxiliary keyboard, and bilingual UI.
  :::
::

::u-page-section
  :::u-page-c-t-a
  ---
  links:
    - label: Read the documentation
      to: /en/getting-started
      trailingIcon: i-lucide-arrow-right
    - label: "@easelyard/canvas on npm"
      to: https://www.npmjs.com/package/@easelyard/canvas
      target: _blank
      variant: subtle
      icon: i-simple-icons-npm
  title: Ready to put your terminals on a canvas?
  description: Install @easelyard/canvas on a POSIX host with Node.js 26.15.1 or newer and connect your herdr sessions in minutes.
  ---
  :::
::
