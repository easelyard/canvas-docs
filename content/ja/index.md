---
title: Canvas — herdr ウィンドウのためのブラウザワークスペース
description: Canvas は各マシンの herdr ウィンドウを 1 つのズーム可能なキャンバスに集約します。概要で全体を俯瞰したり、カスタムキャンバス上にターミナル・メモ・ファイルを自由に配置できます。
---

::u-page-hero
---
orientation: horizontal
---
#top
:hero-background

#title
すべての [herdr]{.text-primary} ウィンドウを 1 枚のズーム可能なキャンバスへ。

#description
ローカル、SSH、Canvas Connect で各マシンの herdr ターミナルに接続。メモやファイルと一緒に配置し、別のデバイスでも同じ画面から作業を続けられます。

#links
  :::u-button
  ---
  to: /ja/getting-started
  size: xl
  trailing-icon: i-lucide-arrow-right
  ---
  はじめる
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
  GitHub で見る
  :::

#default
  :::prose-pre
  ---
  code: |
    # Canvas サーバーをインストールして起動
    npm install --global @easelyard/canvas
    canvas serve

    # 接続済みの herdr ペイン内で実行
    canvas open ./report.pdf
    canvas open http://localhost:5173/
  filename: terminal
  icon: i-lucide-terminal
  ---

  ```sh
  # Canvas サーバーをインストールして起動
  npm install --global @easelyard/canvas
  canvas serve

  # 接続済みの herdr ペイン内で実行
  canvas open ./report.pdf
  canvas open http://localhost:5173/
  ```
  :::
::

::u-page-section
#title
ネイティブ herdr プロトコルを直接サポート

#description
Canvas は herdr と herdr-core のプロトコルを直接話します。ペイン・レイアウト・プロセスは常に herdr が管理し、ブラウザはサーバーからミラーリングされたセルを描画します。

#features
  :::u-page-feature
  ---
  icon: i-lucide-layout-grid
  ---
  #title
  概要とステータスフィルタ

  #description
  ランタイムごとにターミナルを一覧表示し、エージェントの状態で絞り込めます。ミニマップで移動したり、1 件ずつページをめくったりできます。
  :::

  :::u-page-feature
  ---
  icon: i-lucide-layers
  ---
  #title
  同期カスタムキャンバス

  #description
  ターミナルの横にチェックリストを置き、履歴のあるファイルを複数のキャンバスで共有できます。変更は他のデバイスにも反映されます。
  :::

  :::u-page-feature
  ---
  icon: i-lucide-terminal
  ---
  #title
  ネイティブセルミラーリング端末

  #description
  マウストラッキング、クリップボード転送、ブラケットペースト、ペイン操作、Kitty インライン画像までネイティブに動作します。
  :::

  :::u-page-feature
  ---
  icon: i-lucide-folder-open
  ---
  #title
  ファイルプレビューとリンク転送

  #description
  接続済みペイン内で `canvas open` を実行するだけで、ファイルプレビュー、VS Code Remote SSH、ループバック URL 転送が使えます。
  :::

  :::u-page-feature
  ---
  icon: i-lucide-upload
  ---
  #title
  ドラッグ＆ペーストでアップロード

  #description
  スクリーンショットの貼り付けやファイルのドロップで `~/.local/share/canvas/inbox` へ転送し、クォート済みパスを自動挿入します。
  :::

  :::u-page-feature
  ---
  icon: i-lucide-smartphone
  ---
  #title
  モバイル＆PWA 対応

  #description
  タッチ操作向けプレビュー、フルスクリーン端末、補助キーボード、通知を備えた PWA（アプリ UI は英語・簡体字中国語対応）。
  :::
::

::u-page-section
  :::u-page-c-t-a
  ---
  links:
    - label: ドキュメントを読む
      to: /ja/getting-started
      trailingIcon: i-lucide-arrow-right
    - label: "npm: @easelyard/canvas"
      to: https://www.npmjs.com/package/@easelyard/canvas
      target: _blank
      variant: subtle
      icon: i-simple-icons-npm
  title: ターミナルをキャンバスに広げてみませんか？
  description: Node.js 26.15.1 以上を備えた POSIX ホストに @easelyard/canvas をインストールし、数分で herdr セッションを接続できます。
  ---
  :::
::
