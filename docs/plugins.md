# 插件系统与按需扩展指南

为了兼顾跨端一致性、客户端体积与运行安全，AIBOX 采用 **`native-js` 声明式插件机制**（由 JavaScript 驱动数据与事件，Flutter 原生组件负责渲染界面），不允许第三方插件直接注入未经审核的原生动态库。

---

## 当前宿主契约信息

```yaml
contractVersion: 5
manifestVersion: 2
apiVersion: 2
runtime: native-js
uiSchemaVersion: 1
pluginHostVersion: 0.2.2
```

*具体可用字段与组件以你所安装的最新版客户端内置示例及 SDK 契约文档为准。*

## 插件能扩展什么

在取得用户授权后，插件可以安全地为 AIBOX 扩充以下入口与流程：

- 首页内容卡片、独立全屏页面、导航栏快捷入口或工具箱小工具。
- 源管理器扩展功能与多层级详情页。
- 自定义搜索、选片、嗅探联动、下载发起或工具流页面。
- 受命名空间隔离的插件私有 KV 本地存储，以及受域名白名单约束的网络请求。

### 常用声明式 UI 组件

`screen`、`scroll`、`section`、`row`、`column`、`text`、`icon`、`image`、`badge`、`card`、`contentCollection`、`contentCard`、`listTile`、`button`、`iconButton`、`chipGroup`、`segmented`、`textField`、`switch`、`progress`、`loadingState`、`emptyState`、`errorState`

---

## 最简 `manifest.json` 结构示例

```json
{
  "manifestVersion": 2,
  "apiVersion": 2,
  "runtime": "native-js",
  "id": "example.tool",
  "name": "示例工具",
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
      "title": "示例工具",
      "placements": ["toolbox"]
    }
  ]
}
```

> 应用内「插件管理 -> 示例插件」提供了可编辑的原生演示项目，并内置实时预览调试器（支持语法高亮、行号、surface 与设备尺寸切换、深浅主题与字体缩放预览）。

---

## 权限与沙盒安全隔离

- 每个插件拥有独立目录与沙盒 KV 存储空间，宿主严格校验 ID 合法性、入口路径与版本兼容性。
- 涉及网络、下载、收藏、历史、本地文件选择或 BT 等敏感权限，建议优先申明为 `optional` 并由用户手动开启，同时通过 `allowedHosts` 锁定允许通信的域名。
- 公开分享自己开发的插件前，请检查并移除一切个人账号、Cookie、Token 或测试路径。

---

## 按需 Python 运行时插件

对于需要使用 Python 编写规则的进阶用户，AIBOX 提供了独立源码构建与自动分发的按需扩展组件：[yunwuee/AIBOX-python-runtime](https://github.com/yunwuee/AIBOX-python-runtime)。

- 在设置中启用 Python 源支持时，客户端会自动按当前操作系统与 CPU 架构拉取对应资源包、校对 `SHA-256` 并安装至应用私有目录。
- 无需用户在系统环境变量中提前配置或安装独立 Python 解释器。
