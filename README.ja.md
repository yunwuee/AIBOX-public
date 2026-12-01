# AIBOX

[简体中文](README.md) · [English](README.en.md) · [日本語](README.ja.md)

[![最新リリース](https://img.shields.io/github/v/release/yunwuee/AIBOX-public?display_name=tag&sort=semver)](https://github.com/yunwuee/AIBOX-public/releases)
[![対応プラットフォーム](https://img.shields.io/badge/platform-Android%20%7C%20Windows%20%7C%20Linux%20%7C%20iOS-2f80ed)](https://github.com/yunwuee/AIBOX-public/releases)
[![GitHub Stars](https://img.shields.io/github/stars/yunwuee/AIBOX-public?style=flat&color=e3b341)](https://github.com/yunwuee/AIBOX-public/stargazers)

**動画、小説、漫画、音楽をひとつのアプリで。スマートフォンでもパソコンでも。**

AIBOX は Flutter 製のローカルコンテンツ集約ツールです。普段使っているコンテンツソースをインポートすると、動画視聴、小説・漫画の閲覧、音楽再生、オフライン用のダウンロードを同じアプリで利用できます。Android、Windows、Linux、iOS に対応しています。

- **視聴と読書**に必要なプレイヤー、リーダー、弾幕コメント、字幕、ダウンロード、Web ページのメディア検出を統合。
- **AI によるソース作成と修復**。公開の [aibox-drpy-source Skill](https://github.com/yunwuee/aibox-drpy-source) を使い、実際の Web ページや API の応答からルールを作成・検証。
- **拡張機能**。ルール編集、デバッグ、プラグイン、ツールボックスのページを利用可能。
- **ローカル保存とバックアップ**。データを端末で管理し、WebDAV バックアップにも対応。

> AIBOX に動画・書籍のソースは付属していません。コンテンツの検索結果や再生の可否は、設定したソースと配信元の状態に依存します。
>
> このリポジトリではインストール用ファイルと更新情報を公開しています。アプリ本体、プラグイン SDK、内蔵ランタイムのソースコードは非公開リポジトリで開発しています。

## 目次

- [ダウンロードとインストール](#ダウンロードとインストール)
- [主な機能](#主な機能)
- [動画・小説・漫画](#動画小説漫画)
- [AI でソースを作成](#ai-でソースを作成)
- [プレイヤー](#プレイヤー)
- [弾幕コメント](#弾幕コメント)
- [字幕とローカル OCR](#字幕とローカル-ocr)
- [内蔵ブラウザーとメディア検出](#内蔵ブラウザーとメディア検出)
- [ダウンロードとオフライン利用](#ダウンロードとオフライン利用)
- [drpy ソース管理](#drpy-ソース管理)
- [プラグイン](#プラグイン)
- [データ・キャッシュ・バックアップ](#データキャッシュバックアップ)
- [使い始める](#使い始める)
- [よくある質問](#よくある質問)
- [利用上の注意](#利用上の注意)
- [リリース情報](#リリース情報)
- [Star の推移](#star-の推移)

## ダウンロードとインストール

インストール用ファイルは [Releases](https://github.com/yunwuee/AIBOX-public/releases) または [最新リリース](https://github.com/yunwuee/AIBOX-public/releases/latest) から取得できます。更新内容、ビルド情報、チェックサムは各リリースの記載を確認してください。

| プラットフォーム | ファイル | 選び方 |
| --- | --- | --- |
| Android | `AIBOX-v<version>-android-arm64-v8a.apk` | 一般的な ARM64 Android スマートフォン向け。 |
| Android | `AIBOX-v<version>-android-armeabi-v7a.apk` | 32 ビット ARM 端末向け。 |
| Android | `AIBOX-v<version>-android-x86_64.apk` | x86_64 の Android エミュレーターや端末向け。 |
| Android | `AIBOX-v<version>-android-universal.apk` | ARM64、ARMv7、x86_64 を含む汎用パッケージ。サイズは大きめです。 |
| Windows | `AIBOX-v<version>-windows-setup.exe` | Windows 用インストーラー。 |
| Linux | `AIBOX-v<version>-linux-x64.tar.gz` | Ubuntu 24.04 を基準とする Linux x64 環境向け。 |
| iOS | `AIBOX-v<version>-ios-unsigned.ipa` | 自分で署名・サイドロードできるユーザー向け。 |

**Android** は端末の CPU アーキテクチャに合う APK をインストールします。必要に応じてファイルマネージャーからのインストールを許可し、起動後に設定でデータとダウンロード先を確認してください。通常の実機では ARM64 版を選びます。

**Windows** はインストーラーを実行します。初回起動時にデータの保存先を選択でき、後から設定で別のドライブへ移動できます。プラグイン、ダウンロード、キャッシュの保存場所を管理できます。

**Linux** は解凍して `bundle/aibox` を実行します。現在のビルドは Ubuntu 24.04 を基準とし、GTK 3、ALSA、PulseAudio、libsecret などが必要です。プレイヤーには glibc 2.38 と対応する C++ ランタイムが必要です。

**iOS** は未署名 IPA を提供しています。署名証明書、プロビジョニングプロファイル、または利用するサイドロード環境を用意してください。Apple アカウントなどの要件は利用方法によって異なります。

## 主な機能

| モジュール | 機能 |
| --- | --- |
| 動画 | 複数ソースのホーム、カテゴリ、絞り込み、検索、作品詳細、再生ルート、エピソード、履歴、お気に入り。 |
| 小説 | 書籍ソース管理、検索、目次、リーダー、読書位置、本棚、章のダウンロード。 |
| 漫画 | ソース管理、検索、目次、リーダー、読書位置、画像の一括ダウンロード。 |
| AI ソース作成 | 実際の Web ページや API を基に動画・小説・漫画・BT のルールを生成、修復、検証。 |
| プレイヤー | HLS/m3u8、MP4、対応する直リンク、リクエストヘッダー、ローカルファイル、速度変更、全画面、PiP、字幕、弾幕、デコードのフォールバック。 |
| ルール管理 | インポート、分類、並べ替え、有効・無効、編集、デバッグ、プレビュー、共有、内蔵 IDE。 |
| ブラウザー | ソースサイトを開き、メディアのリクエストを検出して再生・ダウンロード。 |
| ダウンロード | HTTP、Range、HLS 分割、再開、並列タスク、章・画像の一括処理、BT の入口。 |
| プラグイン | `native-js`、宣言的ページ、ツールボックス、独立ストレージ、権限に基づくホスト API。 |
| データ管理 | 本棚、お気に入り、履歴、ダウンロード、ソースとプラグインの設定、キャッシュ、WebDAV バックアップ。 |

## 動画・小説・漫画

動画、小説、漫画はそれぞれ独立したモジュールで、ソース、グループ、表示順を管理します。

- **動画**ではおすすめ、カテゴリ、ソース切り替え、検索、詳細、ルートとエピソード選択、再生を利用できます。
- **小説**では書籍ソース、検索、目次、読書、本棚、章のダウンロードを利用できます。
- **漫画**ではソース、カテゴリ、詳細、目次、読書、画像のダウンロードを利用できます。
- **ライブラリ**にはお気に入り、視聴・読書履歴、続きから開く操作、ダウンロード済みコンテンツがまとまります。

ソースは有効・無効、グループ分け、並べ替えができます。配信元の変更でルールが動作しなくなった場合は、該当ソースを無効化、修正、または置き換えてください。

## AI でソースを作成

公開プロジェクト [yunwuee/aibox-drpy-source](https://github.com/yunwuee/aibox-drpy-source) は、ルールの文法、トラブルシューティング、CLI を AI Skill としてまとめています。Codex などの `SKILL.md` 対応エージェントで、実際の応答を根拠にルールを作成・修復できます。

```text
対象のサイトや API を指定
    → 実際の応答を取得してサイト構造を判断
    → 単一ファイルの DS ルールを生成：var rule = { ... }
    → L1 / L2 / L3 を検証
    → AIBOX にインポートしてコンテンツ分類を選択
    → 実機で再生や読書を確認
```

利用・テストする権限のある対象を指定してください。Skill がルールの作成と修復を支援し、AIBOX が端末上で実行します。

### 対応する 4 種類

| 内容 | DS タイプ | 検証するもの |
| --- | --- | --- |
| 動画・アニメ・映画・ドラマ | `video` | ホーム、カテゴリ、検索、詳細、ルート、エピソード、実際の再生 URL。 |
| 小説 | `novel` | 詳細、目次、最初と最後の章の本文、読み込み可能な `novel://`。 |
| 漫画 | `comic` | 詳細、章、実画像。`pics://`、ヘッダー、プロキシ、WebP、分割画像などを必要に応じて処理。 |
| Magnet / BT | `bt` | ローカル BT エンジンで扱える完全な magnet リンクや公開 torrent。 |

テンプレート、HTML、API、JSON、SPA などから実装方法を選びます。動的ドメイン、Cookie、ヘッダー、署名、復号、単純な CAPTCHA/OCR、海闊視界ルールの移行なども、対応可能な範囲で支援します。ログイン、Cloudflare、スライダー、DRM、認証情報不足などで完了できない場合は、失敗の根拠を残します。

### Skill のインストール

1. [最新リリース](https://github.com/yunwuee/aibox-drpy-source/releases/latest) から `aibox-drpy-source-skill.zip` をダウンロード。
2. 解凍した `aibox-drpy-source` を Codex の Skills ディレクトリに配置。
3. そのディレクトリで `npm ci` を実行し、Codex を再起動または Skills を再読み込み。
4. CLI の `help` と `doctor` で環境を確認。

Windows PowerShell の例です。解凍先で実行します。

```powershell
Copy-Item .\aibox-drpy-source "$env:USERPROFILE\.codex\skills\aibox-drpy-source" -Recurse -Force
npm ci --prefix "$env:USERPROFILE\.codex\skills\aibox-drpy-source"
node "$env:USERPROFILE\.codex\skills\aibox-drpy-source\scripts\aibox-skill-cli.mjs" help
node "$env:USERPROFILE\.codex\skills\aibox-drpy-source\scripts\aibox-skill-cli.mjs" doctor
```

macOS、Linux、Git インストール、更新・削除は [インストールガイド](https://github.com/yunwuee/aibox-drpy-source#安装) を参照してください。

### AI への依頼例

```text
$aibox-drpy-source を使用して https://example.com の動画・アニメ用 DS ルールを作成してください。
最初に実際のページと API の応答を確認し、サイト構造を判断してください。
実際の ID でホーム、カテゴリ、詳細、検索、再生を L1/L2/L3 まで検証してください。
完成したソースを現在のワークスペースの output/source.js に保存してください。
ソースのアップロードや共有は行わないでください。
```

小説は `novel`、漫画は `comic` を指定します。修復時は既存のファイル、ログ、失敗した段階を伝えると、動作中の処理を維持しながら問題箇所を修正できます。

### L1 / L2 / L3 の検証

| 段階 | チェック | 確認できること |
| --- | --- | --- |
| L1 | JavaScript 文法、AST、テンプレート、フィールド、プロトコル。 | 実行テストに進めるファイル構造か。 |
| L2 | ホーム、カテゴリ、詳細、検索、再生・本文を個別に取得。 | 対象が現在有効なデータを返すか。 |
| L3 | 実際のカテゴリ・作品・章・再生 ID を連結。 | 検索から再生・読書までつながるか。 |

動画は実際の再生結果、小説は最初と最後の章の本文、漫画は章の先頭・末尾画像とファイルヘッダーを確認します。AIBOX にインポートして実機でも検証してください。

CLI には `triage`、`compose`、`lint`、`check`、`heal`、`save`、`share`、`hiker-import`、`debug-selector` もあります。`heal --apply` はファイルを変更し、`share` はソースをアップロードするため、実行にはユーザーの明確な承認が必要です。[Skill の説明](https://github.com/yunwuee/aibox-drpy-source#readme) を参照してください。

## プレイヤー

Predidit/Kazumi 系の `media_kit` を統合し、AIBOX 側でバッファリング、弾幕、字幕、ダウンロード、再生セッションを管理しています。

### 再生機能

HLS/m3u8、MP4、一般的な直リンク動画、対応するローカルファイルを再生できます。ソースが指定する Referer、User-Agent、Cookie などのヘッダーも利用できます。

ルート・エピソード切り替え、次のエピソード、速度変更、全画面、対応環境での PiP、進捗保存に対応。音声・字幕トラック、弾幕の領域・透明度・フィルターを調整できます。端末と描画経路が対応する場合は Anime4K シェーダーを利用でき、弱回線のバッファリング、巻き戻し用キャッシュ、対応する VOD HLS の先読みも行います。

### ハードウェアデコード

| OS | デコーダー・レンダラー |
| --- | --- |
| Android | `auto-safe`、`auto`、`auto-copy`、`mediacodec`、`mediacodec-copy`、`vulkan`、`vulkan-copy`。描画は `gpu`、`gpu-next`、`mediacodec_embed`。 |
| Windows | `auto-safe`、`d3d11va`、`d3d11va-copy`、`nvdec`、`nvdec-copy`、`vulkan`、`vulkan-copy`、`dxva2`、`dxva2-copy`。 |
| iOS | `auto-safe`、`videotoolbox`、`videotoolbox-copy`。 |

利用可否は GPU、ドライバー、コーデック、ビルドに依存します。音声のみで画面が出ない場合や初期化に失敗した場合は、現在のセッションでソフトウェアデコードへフォールバックできます。保存済みの設定は維持します。

一時停止、シーク、全画面変更ではプレイヤーを再利用します。エピソードやソースの変更、再生終了、メディア読み込み失敗では、対応するセッションを整理します。

## 弾幕コメント

DanDanPlay と、ユーザーが設定した `danmu_api` 互換サービスに対応します。

- ソースの追加、編集、テスト、有効・無効、並べ替え、削除。
- 有効なソースを並列検索し、読み込み中・成功・空・タイムアウト・制限・エラーを個別表示。
- 失敗したソースだけを再試行。
- 選択したソースの作品・エピソードから弾幕を読み込み。
- ソースを識別してマッチ結果を保存し、リモート ID 失効時に再マッチを試行。
- プレイヤーで表示を切り替え、長押しで手動マッチ。全体設定は設定画面で管理。

DanDanPlay の公式キーがない場合でも、設定済みの独自ソースは利用できる場合があります。アドレス、Token、ヘッダーは端末で管理します。ログを共有する前に機密情報を除去してください。

## 字幕とローカル OCR

利用できる機能はバージョンと OS によって異なります。

- 埋め込み字幕、外部字幕 URL、字幕テキスト、ソースから渡された字幕に対応。
- 原文のみ、対訳、訳文のみを切り替え。対訳では原文を上に表示。
- 繁体字から簡体字への変換。対応するオフライン翻訳言語パックは設定で管理。
- 画面下部の字幕領域の自動 OCR と、手動で指定した領域の OCR。
- 連続フレームの重複排除。
- 動画・弾幕より上、再生ジェスチャーより下に字幕を配置し、長押しで移動。

OCR・翻訳はバックグラウンドで処理します。モデル不足、メモリー不足、認識失敗時には原文を維持するか、その変換を終了します。

## 内蔵ブラウザーとメディア検出

`flutter_inappwebview` を利用し、ソースの Web サイトや Web ページの情報が必要な動画を開けます。

1. ツールボックス、またはソースの「サイトのホームページ」から開く。
2. 読み込み後、必要に応じて Web 上の再生ボタンを押す。
3. 検出したメディアの数を示すバッジを開く。
4. 必要なメディア URL を選ぶ。
5. AIBOX で再生、またはページタイトルを使ってダウンロードを作成。

一般的なメディア、XHR/fetch リクエストを監視します。DRM、WebRTC、暗号化、動的署名、ブラウザー内部のデコードなどにより検出できない場合があります。空の場合はページを再読み込みして再生を試してください。

## ダウンロードとオフライン利用

HTTP/Range、HLS 分割、動画、小説の章、漫画の画像、対応環境での BT・magnet に対応します。一時停止、再開、リトライ、キャンセル、詳細確認、完了後の再生・読書が可能です。対応する非暗号化 HLS は結合・共有できる場合があります。

並列数を増やしても速度が上がるとは限りません。配信元の制限、通信、ストレージ、端末温度、処理内容に左右されます。DRM や特殊な暗号化があるファイルは取得・書き出しできない場合があります。

保存済みの動画・小説・漫画はユーザーデータとして扱い、通常のキャッシュ削除では保持します。削除する場合はダウンロード管理の確認画面で対象を確認してください。

## drpy ソース管理

ローカルの `drpy-node` でインポートしたルールを実行します。主な形式は JS/drpy JavaScript です。ルールとランタイムの組み合わせにより互換性が異なります。

### ソース管理でできること

ローカル JS、クラウドクリップボード、共有テキストからインポートできます。宣言された `_lib*.js` 補助ファイルも処理します。名前、エンジン、コンテンツ分類を判定し、必要な場合は分類を選択します。

有効・無効、並べ替え、グループ、名前変更、削除、エクスポート、共有、サイト表示、コード編集、プレビュー、セレクターテストを利用できます。AI Skill で検証した DS ファイルもインポートできます。

### ルールの最小例

```javascript
var rule = {
  title: 'サンプルソース',
  host: 'https://example.invalid',
  url: '/search/**',
  searchUrl: '/search/**',
  searchable: 1,
  quickSearch: 0,
  filterable: 0,
  class_name: 'カテゴリ1&カテゴリ2',
  class_url: '1&2',
  detailUrl: '/detail/fyid',
  play_parse: true,
};
```

構造を示すサンプルです。アクセス権限のある対象を利用し、配信元の規約を守ってください。

### 動作しないとき

エンジンと分類を確認し、検索・詳細・エピソード・再生を個別にテストします。サイト変更、ログイン、ヘッダー、アクセス頻度も確認してください。共有前には Cookie、Token、パスワード、鍵を除去してください。

## プラグイン

`native-js`、manifest、宣言的 UI を使って拡張します。利用可能なホスト API は権限、ドメイン、ファイルアクセス制御によって決まります。

### 拡張できる項目

ホームのカード、独立ページ、ナビゲーション、ツールボックス、ソース管理、階層ページ、検索、メディア選択、検出、ダウンロード、詳細表示、独立した KV ストレージ、許可ドメインへのリクエストを提供できます。

### 契約バージョン

公開済み v0.1.58 の例です。開発時には使用するアプリと一致する SDK を確認してください。

```yaml
contractVersion: 5
manifestVersion: 2
apiVersion: 2
runtime: native-js
uiSchemaVersion: 1
pluginHostVersion: 0.2.2
```

主な UI 部品には `screen`、`scroll`、`section`、`row`、`column`、`text`、`icon`、`image`、`badge`、`card`、`contentCollection`、`contentCard`、`listTile`、`button`、`iconButton`、`chipGroup`、`segmented`、`textField`、`switch`、`progress`、`loadingState`、`emptyState`、`errorState` があります。

### manifest の最小例

```json
{
  "manifestVersion": 2,
  "apiVersion": 2,
  "runtime": "native-js",
  "id": "example.tool",
  "name": "サンプルツール",
  "version": "1.0.0",
  "type": "page",
  "entry": "main.js",
  "placements": ["toolbox"],
  "permissions": {
    "required": ["network", "storage"],
    "optional": ["download"]
  },
  "allowedHosts": ["example.com"],
  "surfaces": [
    {
      "id": "main",
      "kind": "page",
      "title": "サンプルツール",
      "placements": ["toolbox"]
    }
  ]
}
```

フィールドの関係を示す例です。実際の開発では内蔵テンプレートと対象バージョンの SDK を使用してください。

### 権限と分離

ホストは ID、パス、バージョン、必須権限、許可ドメインを確認し、プラグインごとのストレージを分離します。必要に応じて高リスクな機能を optional 権限として要求し、共有前に個人アカウント、Cookie、Token、非公開 API、ローカルパスを除去してください。

## データ・キャッシュ・バックアップ

Windows ではアプリのデータディレクトリを別ドライブへ移動できます。

- **ユーザーデータ**は本棚、お気に入り、履歴、読書位置、完了済みダウンロード。
- **キャッシュ**は画像、再生バッファー、翻訳結果、一時ファイル。
- **設定のバックアップ**はルールやプラグインを大きく変更する前の保全に利用。
- **WebDAV バックアップ**は設定、ソース、お気に入り、履歴などの構造化データに対応。大きなファイルを含めるかはバックアップ画面で確認。

キャッシュ削除では対象を確認してください。使用中の再生、リーダー、モデルは処理を終了してから削除する場合があります。復元後に不足するモデルやルールの依存ファイル、オフライン動画などは別途取得が必要です。

## 使い始める

### 初回起動

1. AIBOX をインストールして起動。
2. 設定でデータ、ダウンロード、キャッシュの場所を確認。
3. ソース管理で自分のルールをインポート。
4. 動画、小説、漫画の分類を選択。
5. 該当ホームでソースを選び、検索。

### 動画を視聴

ソースを選び、作品を検索して詳細を開きます。ルート・エピソードを選択して再生し、字幕、弾幕、速度、画面を調整します。保存した進捗はライブラリから再開できます。

### 小説・漫画を読む

ソースから作品を検索して章を開き、フォント、背景、ページ送り、画像表示を調整します。本棚へ追加し、必要な章を事前にダウンロードするとオフラインでも利用できます。

### Web メディアを検出

サイトを開いて再生を開始し、メディア数のバッジから「再生」または「ダウンロード」を選びます。

## よくある質問

**検索結果が出ない場合は？**

ソースが有効か確認し、検索 API をテストしてください。サイト変更、通信、ログイン、制限が影響します。別ソースや時間を置いた再試行も試せます。

**一部のソースだけエラーになるのは？**

ソースごとに状態を表示します。正常な結果を開き、失敗したソースだけを再試行できます。

**音声だけで映像が出ない場合は？**

既定の `auto-safe` と自動描画を試してください。必要に応じてハードウェアデコードを無効化するか、Android の `gpu` / `gpu-next` を試せます。

**Web の動画が検出されない場合は？**

DRM、WebRTC、暗号化、署名、ブラウザー内部の処理などで有効な URL を取り出せない場合があります。ページの再読み込みや再生のやり直しを試してください。

**キャッシュ削除でダウンロードや本棚も消えますか？**

通常のキャッシュ削除ではユーザーデータを保持します。ダウンロード済みファイルはダウンロード管理から削除します。

**iOS に署名が必要なのは？**

公開 IPA が未署名のためです。有効な署名・プロビジョニング、または対応するサイドロード環境を利用してください。

**プラグインが表示されない場合は？**

manifest/API バージョン、runtime、entry、surface、必須権限、パス、ドメインを対象バージョンの SDK と照合してください。

## 利用上の注意

AIBOX はローカル集約ツールです。ソース、Web ページ、プラグインから利用する動画、小説、漫画、字幕、弾幕、ルールは各提供元に属します。

権限のあるコンテンツだけをアクセス、保存、変換、共有し、適用される法律、著作権、利用規約、セキュリティ要件を守ってください。第三者のスクリプトとコンテンツを確認し、共有物に認証情報や非公開 API を含めないでください。

権利侵害に関する連絡は、対象、権利の根拠、連絡先を明記して Issues または該当リリースへお寄せください。パスワードや完全な Cookie を公開投稿に記載しないでください。

## リリース情報

インストール用ファイル、各プラットフォームの更新内容、チェックサムは [Releases](https://github.com/yunwuee/AIBOX-public/releases) を参照してください。ルールやプラグインは、対応するアプリと SDK のバージョンで検証してください。

インストール、再生、ソース管理、プラグイン、OS 互換性の不具合は [Issues](https://github.com/yunwuee/AIBOX-public/issues) へお寄せください。ログを添付する前に、動画 URL、Cookie、Token、アカウント情報、非公開ソースを除去してください。

## Star の推移

AIBOX を見守り、応援してくださる皆さまに感謝します。

<a href="https://www.star-history.com/?repos=yunwuee%2FAIBOX-public&amp;type=date">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/chart?repos=yunwuee%2FAIBOX-public&amp;type=date&amp;theme=dark" />
    <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/chart?repos=yunwuee%2FAIBOX-public&amp;type=date" />
    <img alt="AIBOX の GitHub Star 推移" src="https://api.star-history.com/chart?repos=yunwuee%2FAIBOX-public&amp;type=date" width="800" />
  </picture>
</a>
