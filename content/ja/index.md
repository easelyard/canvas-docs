---
title: Canvas — herdr ターミナルのためのブラウザワークスペース
description: Canvas はあらゆるマシン上の herdr・herdr-core ターミナルを 1 枚のズーム可能なキャンバスに集約し、概要、ワーキングセット、メモ、バージョン管理されたアセット、プレビュー・キャプチャ、制御された自動化を統合します。
---

::u-page-hero
---
orientation: horizontal
---
#top
:hero-background

#title
[ひと仕事、]{.whitespace-nowrap}[ひとキャンバス。]{.whitespace-nowrap}

#description
Canvas は、サーバーローカル、リモート SSH、または Canvas Connect を介して複数マシンの herdr・herdr-core セッションを統一的に接続します。ターミナル、メモ、バージョン管理されたアセットを同じキャンバス上に配置し、デスクトップでもモバイルでもいつでも作業を続けられます。

#links
  :::u-button
  ---
  to: /ja/getting-started
  size: xl
  trailing-icon: i-lucide-arrow-right
  ---
  クイックスタート
  :::

  :::u-button
  ---
  icon: i-lucide-terminal
  color: neutral
  variant: outline
  size: xl
  to: /ja/reference/cli
  ---
  CLI リファレンス
  :::

#default
  :::prose-pre
  ---
  code: |
    # Node.js 26.15.1 以上が必要です
    npm install --global @easelyard/canvas
    canvas serve

    # 接続済みの任意のターミナルペイン内で実行
    canvas open ./report.pdf
    canvas open http://localhost:5173/
    canvas preview ./dist
    canvas doctor
  filename: terminal
  icon: i-lucide-terminal
  ---

  ```sh
  # Node.js 26.15.1 以上が必要です
  npm install --global @easelyard/canvas
  canvas serve

  # 接続済みの任意のターミナルペイン内で実行
  canvas open ./report.pdf
  canvas open http://localhost:5173/
  canvas preview ./dist
  canvas doctor
  ```
  :::
::

::u-page-section
#title
Canvas の主な機能

#description
herdr と herdr-core のプロトコルをネイティブにサポートします。ペイン、レイアウト、プロセスは常にランタイム側が管理し、ブラウザはセルミラーリングによって画面を描画します。

#features
  :::u-page-feature
  ---
  icon: i-lucide-plug
  to: /ja/connections/architecture
  ---
  #title
  統一接続アーキテクチャ

  #description
  サーバーローカル、リモート SSH、Canvas Connect で複数マシンを接続できます。マシンと OS ユーザーごとに接続を管理し、CLI はサーバーのバージョンに自動で一致します。
  :::

  :::u-page-feature
  ---
  icon: i-lucide-layout-grid
  to: /ja/workspace/canvases
  ---
  #title
  キャンバス・概要・ワーキングセット

  #description
  概要では接続・ランタイム・エージェント状態で絞り込みやページめくりができ、ワーキングセットでは最近のターミナルを循環表示できます。デバイス間で同期されるカスタムキャンバスにカードを自由に配置できます。
  :::

  :::u-page-feature
  ---
  icon: i-lucide-terminal
  to: /ja/workspace/terminals
  ---
  #title
  ネイティブセルミラーリングターミナル

  #description
  Kitty インライン画像、マウスパススルー、ペインメニューに完全対応しています。`~/.local/share/canvas/inbox` への貼り付け・ドロップアップロード、共有 Composer 下書き、画面コンテンツスキャン、ピクチャーインピクチャーを備えています。
  :::

  :::u-page-feature
  ---
  icon: i-lucide-eye
  to: /ja/preview
  ---
  #title
  オープン・プレビュー・キャプチャ

  #description
  `canvas open` でファイルプレビュー、VS Code Remote SSH でのディレクトリ表示、ループバック URL の転送が可能です。静的サイトプレビューや `canvas capture` によるアプリキャプチャにも対応しています。
  :::

  :::u-page-feature
  ---
  icon: i-lucide-layers
  to: /ja/workspace/assets
  ---
  #title
  メモとバージョン管理されたアセット

  #description
  メモはプレーンテキスト、チェックリスト、インライン添付ファイルをデバイス間で同期します。アセットは SHA-256 コンテンツアドレス型ストレージで複数ファイルディレクトリ、バージョン履歴、未読状態を管理します。
  :::

  :::u-page-feature
  ---
  icon: i-lucide-bot
  to: /ja/automation
  ---
  #title
  制御された自動化

  #description
  独立した自動化セッションと「閲覧」「アシスト」「自動」「危険」の 4 段階プリセットで、ターミナル・キャンバス・メモ・アセットを操作できます。ブラウザの承認ダイアログ、人間専用モード、取り消し可能な操作に対応しています。
  :::

  :::u-page-feature
  ---
  icon: i-lucide-smartphone
  to: /ja/workspace/mobile-and-devices
  ---
  #title
  モバイル・デバイス・ライブ録画

  #description
  PWA インストール、補助キーボード、エージェント通知、デバイス間の表示範囲・アクティビティ履歴に加え、ターミナル録画、ダッシュカム、asciinema ライブ配信をサポートしています。
  :::

  :::u-page-feature
  ---
  icon: i-lucide-shield
  to: /ja/deployment/configuration
  ---
  #title
  柔軟なデプロイと設定

  #description
  環境変数でリッスンアドレス、許可オリジン、接続方式を設定できます。TLS リバースプロキシ、フロントエンド・バックエンド分離ホスティング、アクセストークン、整合性のあるバックアップ・復元に対応しています。
  :::
::

::u-page-section
  :::u-page-c-t-a
  ---
  links:
    - label: クイックスタートを読む
      to: /ja/getting-started
      trailingIcon: i-lucide-arrow-right
    - label: 接続アーキテクチャを見る
      to: /ja/connections/architecture
      variant: subtle
      icon: i-lucide-plug
    - label: デプロイ設定を確認
      to: /ja/deployment/configuration
      variant: subtle
      icon: i-lucide-settings
    - label: GitHub リポジトリ
      to: https://github.com/easelyard/canvas
      target: _blank
      variant: ghost
      icon: i-simple-icons-github
  title: Canvas をはじめる準備はできましたか？
  description: Node.js 26.15.1 以上を備えたマシンに @easelyard/canvas をインストールすれば、数分で既存の herdr・herdr-core セッションを接続できます。
  ---
  :::
::
