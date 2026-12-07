<div align="center">

<a href="https://yunwuee.github.io/AIBOX-public/">
  <img src="assets/banner.png" alt="AIBOX マルチプラットフォーム コンテンツ集約クライアント" width="100%" />
</a>

# AIBOX

**動画・アニメ、小説、漫画、音楽をひとつのアプリに。スマートフォンでもパソコンでも。**

[简体中文](README.md) · [English](README.en.md) · [日本語](README.ja.md)

[![公式サイト](https://img.shields.io/badge/Website-AIBOX_%E5%85%AC%E5%BC%8F%E3%82%B5%E3%82%A4%E3%83%88-4a5d7a?style=flat)](https://yunwuee.github.io/AIBOX-public/)
[![最新リリース](https://img.shields.io/endpoint?url=https://yunwuee.github.io/AIBOX-public/data/badge.json)](https://github.com/yunwuee/AIBOX-public/releases/latest)
[![対応プラットフォーム](https://img.shields.io/badge/Platform-Android%20%7C%20Windows%20%7C%20Linux%20%7C%20iOS-2f80ed?style=flat)](https://yunwuee.github.io/AIBOX-public/#downloads)
[![GitHub Stars](https://img.shields.io/github/stars/yunwuee/AIBOX-public?style=flat&color=c9a86a)](https://github.com/yunwuee/AIBOX-public/stargazers)

**[公式サイトを開く（OS別ダウンロード / SHA-256 検証 / UI プレビュー）->](https://yunwuee.github.io/AIBOX-public/)**

<sup>6種類のインタラクティブテーマを切り替え可能: [スタジオ](https://yunwuee.github.io/AIBOX-public/?theme=studio) · [ホログラム](https://yunwuee.github.io/AIBOX-public/?theme=holo) · [ネビュラ](https://yunwuee.github.io/AIBOX-public/?theme=nebula) · [量子粒子](https://yunwuee.github.io/AIBOX-public/?theme=quantum) · [ターミナル](https://yunwuee.github.io/AIBOX-public/?theme=terminal) · [シネマ](https://yunwuee.github.io/AIBOX-public/?theme=cinema)</sup>

</div>

> **ご利用にあたって**
> - **コンテンツは同梱していません**：AIBOX はローカル向けのコンテンツ集約・デバッグ用クライアントです。初期ソースや第三者の動画・書籍・音楽データは含まれません。
> - **公開配布リポジトリ**：本リポジトリでは各 OS 向けインストーラーと公式ドキュメントを公開しています。本体およびプラグイン SDK、内蔵エンジンのソースコードは非公開リポジトリで開発しています。

---

## 主な特長

- **4 つのコンテンツをひとつに**：**動画・アニメ視聴**、**小説リーダー**、**漫画ビューアー**、**レコード風音楽プレイヤー**を統合。週間放送スケジュールやホーム DIY テーマにも対応しています。
- **AI によるソース作成と修復**：公開の [aibox-drpy-source](https://github.com/yunwuee/aibox-drpy-source) Skill と連携し、実際の Web 応答を取得して単一ルールファイルを生成し、**L1 / L2 / L3** の 3 段階テストを自動実行します。
- **内蔵 IDE とネイティブプラグイン**：構文ハイライト対応エディター、CSS/XPath セレクター検証、内蔵ブラウザーでのメディア検出、`native-js` 宣言型プラグインおよびオンデマンド Python 拡張に対応。
- **4 プラットフォームとローカル保存**：**Android / Windows / Linux / iOS** に対応。本棚・履歴・ダウンロード済みデータはキャッシュ削除から保護され、**WebDAV** バックアップも利用できます。

---

## ダウンロードとインストール

OS ごとの正確なインストーラー選択と SHA-256 ハッシュのコピーには **[AIBOX 公式サイト](https://yunwuee.github.io/AIBOX-public/#downloads)** のご利用が便利です。[GitHub Releases](https://github.com/yunwuee/AIBOX-public/releases/latest) からも直接入手できます。

| プラットフォーム | ファイル名 | 選び方 |
| :--- | :--- | :--- |
| **Android** | `AIBOX-v<ver>-android-arm64-v8a.apk` | **推奨**：一般的な 64 ビット Android スマートフォン・タブレット向け。 |
| **Android** | `AIBOX-v<ver>-android-universal.apk` | ARM64 / ARMv7 / x86_64 を含む汎用パッケージ（容量は大きめ）。 |
| **Android** | `AIBOX-v<ver>-android-armeabi-v7a.apk` / `x86_64.apk` | 古い 32 ビット ARM 端末 / PC 上の Android エミュレーター向け。 |
| **Windows** | `AIBOX-v<ver>-windows-setup.exe` | 標準インストーラー。データ保存ディレクトリの選択や別ドライブへの移行に対応。 |
| **Linux** | `AIBOX-v<ver>-linux-x64.tar.gz` | Ubuntu 24.04 x64 基準。解凍後 `bundle/aibox` を実行（GTK 3 / glibc 2.38+ が必要）。 |
| **iOS** | `AIBOX-v<ver>-ios-unsigned.ipa` | 未署名 IPA。個人の署名証明書やサイドロード環境での署名が必要です。 |

> **ヒント**：GitHub Release ページでは資産数が 10 件を超えると一部ファイルが折りたたまれます。`windows-setup.exe` が見当たらない場合は画面下部の **Show all assets** を開くか、**[公式サイトのダウンロード欄](https://yunwuee.github.io/AIBOX-public/#downloads)** をご利用ください。

---

## ドキュメント一覧

詳細な技術仕様やトラブルシューティングは [`docs/`](docs) ディレクトリにまとめています（中国語原文ガイド）。

| 項目 | 概要 | リンク |
| :--- | :--- | :--- |
| **AI ソース開発** | `aibox-drpy-source` Skill の導入、L1/L2/L3 検証基準と修復手順 | [docs/ai-source.md](docs/ai-source.md) |
| **プレイヤー・弾幕・OCR** | `media_kit` デコードフォールバック、並列弾幕検索、ローカル画面 OCR、メディア検出 | [docs/player-and-danmaku.md](docs/player-and-danmaku.md) |
| **プラグインと Python 拡張** | `native-js` 契約（Manifest v2 / Contract v5）、ドメイン制限、Python プラグイン | [docs/plugins.md](docs/plugins.md) |
| **FAQ とデータ管理** | 検索結果が出ない場合の対処、音のみで映像が出ない場合、キャッシュ保護と WebDAV | [docs/faq.md](docs/faq.md) |

---

## 関連公開リポジトリ

| リポジトリ | 役割 |
| :--- | :--- |
| [yunwuee/aibox-drpy-source](https://github.com/yunwuee/aibox-drpy-source) | AI が実際のページ検証を通じて DS ソースルールを生成・検証する Skill |
| [yunwuee/AIBOX-python-runtime](https://github.com/yunwuee/AIBOX-python-runtime) | 4 OS 対応のオンデマンド Python ランタイムプラグイン |
| [yunwuee/AIBOX-danmaku-runtime](https://github.com/yunwuee/AIBOX-danmaku-runtime) | 内蔵 Node エンジン向けの監査可能な弾幕ランタイム |
| [yunwuee/aibox-rules](https://github.com/yunwuee/aibox-rules) | オンラインソース購読フォーマットと構造例 |

---

## 利用上の注意

AIBOX は汎用的なローカル集約・ルールデバッグツールであり、第三者サイトのコンテンツをホスト・配布・保証するものではありません。

- 利用権限のあるコンテンツのみにアクセスし、現地の法令および各サービスの利用規約を遵守してください。
- [GitHub Issues](https://github.com/yunwuee/AIBOX-public/issues) へログやスクリーンショットを投稿する際は、**Cookie・Token・パスワード・個人ソース URL を必ず削除してください**。

---

## Star の推移

<a href="https://www.star-history.com/?repos=yunwuee%2FAIBOX-public&amp;type=date">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/chart?repos=yunwuee%2FAIBOX-public&amp;type=date&amp;theme=dark" />
    <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/chart?repos=yunwuee%2FAIBOX-public&amp;type=date" />
    <img alt="AIBOX GitHub Star History" src="https://api.star-history.com/chart?repos=yunwuee%2FAIBOX-public&amp;type=date" width="800" />
  </picture>
</a>
