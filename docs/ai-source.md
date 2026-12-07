# AI 写源与规则开发指南

AIBOX 内置本地 `drpy-node` 等多引擎运行环境。除了手动编写与调试规则之外，你可以配合公开的 [aibox-drpy-source](https://github.com/yunwuee/aibox-drpy-source) AI Skill，让 AI 根据真实网页与接口响应自动生成、修复并验证单文件规则。

> **使用边界**：AIBOX 与写源 Skill 均不提供预设第三方资源站。请仅对你拥有访问权限与测试资格的目标网站编写规则，并遵守目标站点条款及当地法律法规。

---

## 工作流程

```text
提供目标网站或接口
        │
        ▼
AI 抓取真实页面/接口并判断站型（HTML / API / JSON / SPA）
        │
        ▼
生成单文件 DS 规则（var rule = { ... }）
        │
        ▼
自动执行 L1 / L2 / L3 三级实测验收
        │
        ▼
导入 AIBOX 并指定分类（影视 / 小说 / 漫画）
```

### 覆盖的四类内容

| 内容类型 | 对应 DS 类型 | AI 写源验收目标 |
| :--- | :--- | :--- |
| **影视 / 番剧 / 剧集** | `video` | 跑通首页、分类、搜索、详情、线路、选集，拿到真实可播地址。 |
| **小说** | `novel` | 跑通书籍详情、目录以及首末章正文，返回可阅读的 `novel://` 结构。 |
| **漫画** | `comic` | 跑通漫画详情、章节与真实图片，按需处理 `pics://`、防盗链请求头或图片切片。 |
| **磁力 / BT** | `bt` | 提取完整 `magnet` 或公开 `torrent` 地址，交给客户端本地 BT 入口处理。 |

---

## 安装 aibox-drpy-source Skill

1. 前往 [aibox-drpy-source Releases](https://github.com/yunwuee/aibox-drpy-source/releases/latest) 下载 `aibox-drpy-source-skill.zip`。
2. 解压后将 `aibox-drpy-source` 目录放入 Codex 的 Skills 目录。
3. 执行依赖安装并运行内置诊断命令检查环境。

Windows PowerShell 示例：

```powershell
Copy-Item .\aibox-drpy-source "$env:USERPROFILE\.codex\skills\aibox-drpy-source" -Recurse -Force
npm ci --prefix "$env:USERPROFILE\.codex\skills\aibox-drpy-source"
node "$env:USERPROFILE\.codex\skills\aibox-drpy-source\scripts\aibox-skill-cli.mjs" help
node "$env:USERPROFILE\.codex\skills\aibox-drpy-source\scripts\aibox-skill-cli.mjs" doctor
```

---

## 提示词写法示例

```text
使用 $aibox-drpy-source，为 https://example.com 编写一个影视/番剧 DS 源。
先获取真实页面和接口证据，再判断站型并生成规则。
使用真实 ID 跑通首页、分类、详情、搜索和播放，完成 L1/L2/L3 验收。
把最终源码保存到当前工作区 output/source.js，不要上传或分享。
```

- 写小说或漫画源时，将类型替换为 `novel` 或 `comic`，AI 会自动校验证文正文内容或漫画图片文件头。
- 修复已失效旧源时，把旧源文件路径、客户端报错环节发给 AI，它会尽量保留原本可运行部分。

---

## L1 / L2 / L3 三级验收说明

| 级别 | 校验内容 | 验证意义 |
| :--- | :--- | :--- |
| **L1（静态检查）** | JS 语法、AST 结构、模板继承、协议字段 | 确保代码结构符合引擎要求，具备实测资格。 |
| **L2（单点实测）** | 单独测试首页、分类、详情、搜索、播放或正文接口 | 证明目标网站当前可以稳定吐出有效数据。 |
| **L3（全链路跑通）** | 使用真实分类 ID -> 作品 ID -> 章节/播放 ID 串通整条链路 | 证明相邻页面间 ID 与请求参数可以无缝衔接。 |

---

## 最简 drpy JS 规则示例

```javascript
var rule = {
  title: '示例来源',
  host: 'https://example.invalid',
  url: '/search/**',
  searchUrl: '/search/**',
  searchable: 1,
  quickSearch: 0,
  filterable: 0,
  class_name: '分类1&分类2',
  class_url: '1&2',
  detailUrl: '/detail/fyid',
  play_parse: true,
};
```

> 以上仅为结构演示。分享规则给他人前，**请务必清理掉个人 Cookie、Token、账号密码或私有接口密钥**。

## 规则失效排查步骤

1. 在源管理器中核对分组分类（影视 / 小说 / 漫画）和引擎类型（JS / PY / CAT / XBPQ）是否选错。
2. 使用客户端内置**“规则预览 / 测试”**定位卡在搜索、详情、选集还是播放解析。
3. 检查目标站点是否改版、需要登录、需要特定请求头或访问过于频繁被限流。
4. 先停用失效的源，只保留稳定来源，搜索并发速度会明显提升。
