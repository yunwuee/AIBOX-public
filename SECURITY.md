# 安全政策与使用边界 (Security Policy)

## 支持的版本与发布渠道

AIBOX 仅通过以下官方公开渠道分发构建产物与文档：

- **官方网站**：[https://yunwuee.github.io/AIBOX-public/](https://yunwuee.github.io/AIBOX-public/)
- **GitHub Releases**：[https://github.com/yunwuee/AIBOX-public/releases](https://github.com/yunwuee/AIBOX-public/releases)

所有正式安装包与外置运行时资源均附带 `SHA-256` 哈希校验摘要。安装前建议核对 `SHA256SUMS` 文件或官网页面提供的校验值。

## 安全漏洞与敏感信息反馈

如果你在正式发布客户端、官网站点或公开生态工具中发现了潜在的安全隐患（例如插件沙盒越界、XSS、路径穿越、凭据泄露风险等）：

1. **请勿在公开 Issue 中直接披露可被利用的细节或个人凭据**。
2. 请勿在任何公开截图、日志或规则示例里包含个人 `Cookie`、`Authorization` 请求头、`Token` 或私有接口密钥。
3. 如涉及需私下沟通的安全隐患或权属核实，请先在 GitHub Issue 中仅提交概述与非敏感联系方式，或使用 GitHub Private Vulnerability Reporting（如已开启）。

## 合规与使用边界

- AIBOX 是一款本地内容聚合、播放阅读与源调试工具，**不托管、不上传、不维护任何第三方影视、小说、漫画或音乐内容**。
- 请勿导入来源不明的第三方规则或插件脚本；使用自定义 `native-js` 插件时请谨慎审查其声明的权限及 `allowedHosts` 域名白名单。
