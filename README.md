<div align="center">

<a href="https://yunwuee.github.io/AIBOX-public/">
  <img src="assets/banner.png" alt="AIBOX · 四端本地内容聚合客户端" width="100%" />
</a>

# AIBOX

**把影视追番、小说阅读、漫画连载与黑胶音乐装进同一个盒子，手机电脑都能用。**

[简体中文](README.md) · [English](README.en.md) · [日本語](README.ja.md)

[![官方网站](https://img.shields.io/badge/Website-AIBOX_%E5%AE%98%E7%BD%91-4a5d7a?style=flat)](https://yunwuee.github.io/AIBOX-public/)
[![最新版本](https://img.shields.io/endpoint?url=https://yunwuee.github.io/AIBOX-public/data/badge.json)](https://github.com/yunwuee/AIBOX-public/releases/latest)
[![支持平台](https://img.shields.io/badge/Platform-Android%20%7C%20Windows%20%7C%20Linux%20%7C%20iOS-2f80ed?style=flat)](https://yunwuee.github.io/AIBOX-public/#downloads)
[![GitHub Stars](https://img.shields.io/github/stars/yunwuee/AIBOX-public?style=flat&color=c9a86a)](https://github.com/yunwuee/AIBOX-public/stargazers)

**[访问官方网站（选系统直达下载 / SHA-256 校验 / 界面预览）->](https://yunwuee.github.io/AIBOX-public/)**

<sup>站点提供 6 套独立交互主题：[石墨工作室](https://yunwuee.github.io/AIBOX-public/?theme=studio) · [全息雷达](https://yunwuee.github.io/AIBOX-public/?theme=holo) · [流体星云](https://yunwuee.github.io/AIBOX-public/?theme=nebula) · [量子粒子](https://yunwuee.github.io/AIBOX-public/?theme=quantum) · [交互终端](https://yunwuee.github.io/AIBOX-public/?theme=terminal) · [胶片影院](https://yunwuee.github.io/AIBOX-public/?theme=cinema)</sup>

</div>

> **使用前须知**
> - **本工具不提供内容**：AIBOX 是本地内容聚合与调试客户端，不提供任何预置片源或书源，也不托管任何第三方影视、小说、漫画或音乐内容。
> - **本仓库用于公开发行**：本仓库存放正式构建安装包、文档与官方网站；主程序源码、插件 SDK 与内置引擎在私有仓库开发。

---

## 为什么选择 AIBOX

- **四合一娱乐体验**：统一管理 **影视追番**、**小说阅读**、**漫画连载** 与 **黑胶音乐**；支持番剧周表、封面动态取色、5 款音乐唱片皮肤及「首页 DIY 主题库」。
- **AI 帮你写源与修源**：搭配公开的 [aibox-drpy-source](https://github.com/yunwuee/aibox-drpy-source) AI Skill，根据真实网页与接口响应自动生成、修复单文件规则，并跑通 **L1 / L2 / L3** 三级验收。
- **内置调试工作台与原生插件**：内置源码高亮 IDE、CSS/XPath 选择器测试、WebView 视频嗅探与工具箱；支持 `native-js` 声明式插件及按需 Python 扩展。
- **跨端本地数据与备份**：覆盖 **Android、Windows、Linux、iOS** 四端，书架、历史与下载受独立保护，支持通过 **WebDAV** 云端备份。

---

## 下载与安装

推荐直接前往 **[AIBOX 官方网站下载页](https://yunwuee.github.io/AIBOX-public/#downloads)**，按操作系统一键匹配正确安装包并复制 SHA-256 校验值；也可以前往 [GitHub Releases](https://github.com/yunwuee/AIBOX-public/releases/latest) 展开全部发布资产获取。

| 平台 | 推荐安装包文件名 | 适用说明 |
| :--- | :--- | :--- |
| **Android** | `AIBOX-v<版本>-android-arm64-v8a.apk` | **首选！** 绝大多数现代 64 位安卓手机与平板。 |
| **Android** | `AIBOX-v<版本>-android-universal.apk` | 包含 ARM64 / ARMv7 / x86_64 全架构（体积较大，不确定架构时选）。 |
| **Android** | `AIBOX-v<版本>-android-armeabi-v7a.apk` / `x86_64.apk` | 分别对应老旧 32 位安卓设备 / 电脑安卓模拟器。 |
| **Windows** | `AIBOX-v<版本>-windows-setup.exe` | 标准安装向导，软件本体与数据目录分离，支持一键迁移至其他磁盘。 |
| **Linux** | `AIBOX-v<版本>-linux-x64.tar.gz` | 基于 Ubuntu 24.04 构建，解压后运行 `bundle/aibox`（需 GTK 3 与 glibc 2.38+）。 |
| **iOS** | `AIBOX-v<版本>-ios-unsigned.ipa` | 未签名 IPA 安装包，需使用个人证书或常用侧载工具自行签名安装。 |

> **提示**：GitHub Release 默认折叠前 10 个以上文件（含外置运行时压缩包），若在 Releases 页面未直接看到 `windows-setup.exe`，请点击底部的 **Show all assets**，或直接使用 **[官网下载台](https://yunwuee.github.io/AIBOX-public/#downloads)**。

---

## 核心能力与深入文档

为了保持首页清爽易读，详细的进阶教程、契约说明与常见问题已拆分到 [`docs/`](docs) 目录：

| 专题方向 | 核心内容摘要 | 详细指南 |
| :--- | :--- | :--- |
| **AI 写源与规则开发** | `aibox-drpy-source` Skill 安装、工作流、L1/L2/L3 三级验收标准与规则排错 | [阅读 AI 写源指南](docs/ai-source.md) |
| **播放器、弹幕与 OCR** | `media_kit` 硬解回退策略、多源并发弹幕、双语字幕与本地画面 OCR、网页嗅探、离线下载 | [阅读播放与弹幕指南](docs/player-and-danmaku.md) |
| **插件系统与 Python 扩展** | `native-js` 声明式插件契约（Manifest v2 / Contract v5）、域名白名单安全隔离与按需 Python 运行时 | [阅读插件开发指南](docs/plugins.md) |
| **常见问题与数据管理** | 搜索无结果排查、有声无画解决、缓存与下载防误删保护、WebDAV 云端同步 | [阅读 FAQ 手册](docs/faq.md) |

---

## 公开生态仓库

| 仓库 | 定位 |
| :--- | :--- |
| [yunwuee/aibox-drpy-source](https://github.com/yunwuee/aibox-drpy-source) | AI 写源 Skill，自动抓取证据并完成 L1/L2/L3 验收生成单文件源规则 |
| [yunwuee/AIBOX-python-runtime](https://github.com/yunwuee/AIBOX-python-runtime) | 按需下载的 Python 源运行时插件（独立源码与四端自动构建） |
| [yunwuee/AIBOX-danmaku-runtime](https://github.com/yunwuee/AIBOX-danmaku-runtime) | 内置 Node 使用的可审计弹幕运行时适配模块 |
| [yunwuee/aibox-rules](https://github.com/yunwuee/aibox-rules) | 在线源订阅结构与配置模板仓库 |

---

<details>
<summary><strong>高频问题速查（点击展开）</strong></summary>

1. **为什么什么都搜不到？** 请先在源管理器确认该源已启用，并用「测试搜索」检查接口。搜索失败多为原网站改版、网络波动或限流导致，停用失效源即可不影响其他源并发搜索。
2. **点“清理缓存”会把下载好的视频、小说或书架清空吗？** 不会。已下载内容、书架、收藏与播放记录均受保护，常规清理仅移除临时缓冲与图片缓存。
3. **提交 Bug 需要注意什么？** 欢迎前往 [Issues](https://github.com/yunwuee/AIBOX-public/issues) 提交反馈。公开粘贴日志或截图前，**请务必删除 Cookie、Token、账号密码与私有接口地址**。

</details>

---

## 使用边界与责任说明

AIBOX 仅作为本地内容聚合、规则调试与播放阅读辅助工具，**不托管、不上传、不维护**任何第三方网站的影视、小说、漫画、音乐、字幕或弹幕内容；你通过规则、网页或插件访问的所有内容均由对应第三方提供。

- 请仅访问、保存与使用你有权访问的内容，严格遵守当地法律法规、版权规定与目标网站服务条款。
- 不要导入来源不明的脚本或未审查权限的插件，分享配置与规则前务必清除个人隐私凭据。
- 如发现相关内容侵犯合法权益，请通过 [GitHub Issues](https://github.com/yunwuee/AIBOX-public/issues) 提供清晰对象与权属说明（切勿在公开回复中泄露个人敏感信息）。

---

## Star 历史

感谢每一位支持与使用 AIBOX 的朋友！

<a href="https://www.star-history.com/?repos=yunwuee%2FAIBOX-public&amp;type=date">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/chart?repos=yunwuee%2FAIBOX-public&amp;type=date&amp;theme=dark" />
    <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/chart?repos=yunwuee%2FAIBOX-public&amp;type=date" />
    <img alt="AIBOX GitHub Star 历史趋势图" src="https://api.star-history.com/chart?repos=yunwuee%2FAIBOX-public&amp;type=date" width="800" />
  </picture>
</a>
