<div align="center">

<a href="https://yunwuee.github.io/AIBOX-public/">
  <img src="assets/banner.png" alt="AIBOX Cross-Platform Local Content Aggregator" width="100%" />
</a>

# AIBOX

**Watch anime and videos, read novels and manga, and enjoy vinyl-styled music in one local app.**

[简体中文](README.md) · [English](README.en.md) · [日本語](README.ja.md)

[![Official Website](https://img.shields.io/badge/Website-AIBOX_Portal-4a5d7a?style=flat)](https://yunwuee.github.io/AIBOX-public/)
[![Latest Release](https://img.shields.io/endpoint?url=https://yunwuee.github.io/AIBOX-public/data/badge.json)](https://github.com/yunwuee/AIBOX-public/releases/latest)
[![Platforms](https://img.shields.io/badge/Platform-Android%20%7C%20Windows%20%7C%20Linux%20%7C%20iOS-2f80ed?style=flat)](https://yunwuee.github.io/AIBOX-public/#downloads)
[![GitHub Stars](https://img.shields.io/github/stars/yunwuee/AIBOX-public?style=flat&color=c9a86a)](https://github.com/yunwuee/AIBOX-public/stargazers)

**[Open Official Portal (Platform Picker / SHA-256 Verification / UI Preview) ->](https://yunwuee.github.io/AIBOX-public/)**

<sup>Explore 6 interactive portal themes: [Studio](https://yunwuee.github.io/AIBOX-public/?theme=studio) · [Holo Radar](https://yunwuee.github.io/AIBOX-public/?theme=holo) · [Nebula 3D](https://yunwuee.github.io/AIBOX-public/?theme=nebula) · [Quantum Particles](https://yunwuee.github.io/AIBOX-public/?theme=quantum) · [Terminal CLI](https://yunwuee.github.io/AIBOX-public/?theme=terminal) · [Cinema Strip](https://yunwuee.github.io/AIBOX-public/?theme=cinema)</sup>

</div>

> **Notice**
> - **No built-in media content**: AIBOX is a local content aggregation and debugging tool. It does not bundle media sources or host third-party videos, books, manga, or audio.
> - **Distribution repository**: This repository hosts official installers, documentation, and the project portal. The main application source code, plugin SDK, and bundled engine are developed in a private repository.

---

## Highlights

- **Four media modes in one box**: Unified experience for **video & anime**, **novels**, **manga**, and **music** with anime airdate schedules, dynamic cover-color theming, 5 music vinyl skins, and customizable home themes.
- **AI-assisted source authoring**: Pair with [aibox-drpy-source](https://github.com/yunwuee/aibox-drpy-source) so AI inspects real webpages/APIs, generates or repairs single-file rules, and runs **L1 / L2 / L3** validation checks.
- **Built-in Source IDE & native plugins**: Includes a syntax-highlighted rule editor, CSS/XPath selector tester, WebView media sniffer, `native-js` declarative plugins, and optional on-demand Python runtime support.
- **Cross-platform & local-first**: Runs on **Android, Windows, Linux, and iOS**. Bookshelf, history, and completed downloads are separated from clearable caches and support **WebDAV** backup.

---

## Download and Install

Visit the **[AIBOX Official Portal](https://yunwuee.github.io/AIBOX-public/#downloads)** to pick the exact installer for your OS with one-click SHA-256 verification, or browse [GitHub Releases](https://github.com/yunwuee/AIBOX-public/releases/latest).

| Platform | Package Name | Recommendation |
| :--- | :--- | :--- |
| **Android** | `AIBOX-v<ver>-android-arm64-v8a.apk` | **Recommended** for most modern 64-bit Android phones and tablets. |
| **Android** | `AIBOX-v<ver>-android-universal.apk` | Larger universal APK combining ARM64, ARMv7, and x86_64 builds. |
| **Android** | `AIBOX-v<ver>-android-armeabi-v7a.apk` / `x86_64.apk` | For legacy 32-bit ARM devices / desktop Android emulators. |
| **Windows** | `AIBOX-v<ver>-windows-setup.exe` | Standard Windows installer with selectable and migratable data directory. |
| **Linux** | `AIBOX-v<ver>-linux-x64.tar.gz` | Built on Ubuntu 24.04 x64; extract and run `bundle/aibox` (requires GTK 3 & glibc 2.38+). |
| **iOS** | `AIBOX-v<ver>-ios-unsigned.ipa` | Unsigned IPA requiring personal developer signing or sideloading tools. |

> **Tip**: GitHub Release pages collapse assets beyond the first 10 items (due to runtime archives). If `windows-setup.exe` is hidden, click **Show all assets** at the bottom or download directly from the **[AIBOX Official Portal](https://yunwuee.github.io/AIBOX-public/#downloads)**.

---

## Documentation Index

Detailed guides (in Chinese, mirroring full client behavior) are organized inside [`docs/`](docs):

| Guide | Topics Covered | Link |
| :--- | :--- | :--- |
| **AI Source Authoring** | Installing `aibox-drpy-source` Skill, L1/L2/L3 validation workflow, rule debugging | [docs/ai-source.md](docs/ai-source.md) |
| **Player, Danmaku & OCR** | `media_kit` decoder fallback, concurrent danmaku, local subtitle OCR, media sniffing, offline downloads | [docs/player-and-danmaku.md](docs/player-and-danmaku.md) |
| **Plugins & Python Runtime** | `native-js` plugin contract (Manifest v2 / Contract v5), domain whitelist sandbox, Python runtime | [docs/plugins.md](docs/plugins.md) |
| **FAQ & Data Management** | Troubleshooting empty search, black screen audio-only playback, cache vs user data, WebDAV sync | [docs/faq.md](docs/faq.md) |

---

## Public Ecosystem Repositories

| Repository | Purpose |
| :--- | :--- |
| [yunwuee/aibox-drpy-source](https://github.com/yunwuee/aibox-drpy-source) | AI Skill for generating, healing, and verifying DS source rules against live evidence |
| [yunwuee/AIBOX-python-runtime](https://github.com/yunwuee/AIBOX-python-runtime) | On-demand Python runtime plugin across Android, Windows, Linux, and iOS |
| [yunwuee/AIBOX-danmaku-runtime](https://github.com/yunwuee/AIBOX-danmaku-runtime) | Auditable danmaku runtime used by the embedded Node engine |
| [yunwuee/aibox-rules](https://github.com/yunwuee/aibox-rules) | Online source subscription layout and example repository |

---

## Responsible Use

AIBOX is a general-purpose local aggregation and rule-debugging client. It **does not host, upload, or endorse** third-party media streams, books, manga, subtitles, or rules.

- Only access and manage content you are authorized to use in compliance with local laws and service terms.
- Never paste personal cookies, tokens, passwords, or private source URLs when submitting logs or screenshots to [GitHub Issues](https://github.com/yunwuee/AIBOX-public/issues).

---

## Star History

<a href="https://www.star-history.com/?repos=yunwuee%2FAIBOX-public&amp;type=date">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/chart?repos=yunwuee%2FAIBOX-public&amp;type=date&amp;theme=dark" />
    <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/chart?repos=yunwuee%2FAIBOX-public&amp;type=date" />
    <img alt="AIBOX GitHub Star History" src="https://api.star-history.com/chart?repos=yunwuee%2FAIBOX-public&amp;type=date" width="800" />
  </picture>
</a>
