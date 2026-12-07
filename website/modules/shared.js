import {
  CAPABILITIES,
  DISCLAIMER,
  ECOSYSTEM,
  LINKS,
  PLATFORMS,
  STEPS,
  formatDate,
  formatSize,
  h,
  icon,
} from "./kit.js";

export function shaButton(ctx, pkg) {
  if (!pkg?.sha256) return null;
  return h("button", {
    type: "button",
    class: "ab-hash",
    title: "点击复制完整 SHA-256 校验值",
    onclick: () => ctx.copy(pkg.sha256, `已复制 ${pkg.file} 的 SHA-256`),
  }, icon("copy"), h("span", null, `SHA-256 ${pkg.sha256.slice(0, 8)}...${pkg.sha256.slice(-6)}`));
}

export function createDownloadsSection(ctx, opts = {}) {
  const id = opts.id || "downloads";
  const dlBody = h("div", { "aria-live": "polite" });
  const platformBtns = PLATFORMS.map((p) =>
    h("button", {
      type: "button",
      role: "tab",
      class: "ab-platform-btn",
      dataset: { platform: p.id },
      onclick: () => ctx.setPlatform(p.id),
    }, icon(p.icon), h("span", null, p.label))
  );

  function render() {
    const pMeta = PLATFORMS.find((p) => p.id === ctx.platform) || PLATFORMS[0];
    platformBtns.forEach((b) => b.setAttribute("aria-selected", String(b.dataset.platform === ctx.platform)));

    if (!ctx.manifest) {
      dlBody.replaceChildren(
        h("div", { class: "ab-dl-note" },
          h("span", null, ctx.error || "暂时无法读取最新版本清单，请前往 GitHub Releases 页面直接下载。"),
          h("a", { class: "ab-btn ab-btn-sm ab-btn-primary", href: LINKS.latest, target: "_blank", rel: "noreferrer" }, "打开 Releases")
        )
      );
      return;
    }

    const featured = ctx.featuredInstaller(ctx.platform);
    const allForPlatform = ctx.installersFor(ctx.platform);
    const secondaryInstallers = allForPlatform.filter((item) => item.id !== featured?.id);
    const platformRuntimes = ctx.runtimesFor(ctx.platform);
    const pyPlugin = ctx.pythonPlugin;

    const nodes = [];
    if (featured) {
      nodes.push(
        h("article", { class: "ab-dl-featured", id: `pkg-${featured.id}` },
          h("div", { class: "ab-dl-featured-icon" },
            h("img", { src: "./assets/aibox-logo.png?v=0.1.60", alt: "", width: 64, height: 64, decoding: "sync" })
          ),
          h("div", null,
            h("h3", null, featured.title),
            h("p", { class: "ab-dl-featured-meta" }, `${ctx.release?.tag || ""} · ${featured.archShort} · ${formatSize(featured.size)} · ${featured.archBits}`),
            h("p", { style: { margin: 0, fontSize: "14px", opacity: 0.88 } }, featured.summary)
          ),
          h("div", { class: "ab-dl-featured-actions" },
            h("a", { class: "ab-btn ab-btn-lg ab-btn-primary", href: featured.url, rel: "noreferrer" },
              icon("download"),
              h("span", null, `下载 ${pMeta.label} 版`)
            ),
            shaButton(ctx, featured)
          )
        )
      );
    }

    const extraCards = [];
    secondaryInstallers.forEach((pkg) => {
      extraCards.push(
        h("article", { class: "ab-pkg-card", id: `pkg-${pkg.id}` },
          h("div", { class: "ab-pkg-top" },
            h("span", { class: "ab-pkg-mark" }, pkg.archShort.slice(0, 4)),
            h("div", { class: "ab-pkg-title" },
              h("h4", null, pkg.title),
              h("span", { class: "ab-pkg-sub" }, `${pkg.arch} · ${pkg.archBits}`)
            ),
            pkg.recommended && h("span", { class: "ab-pkg-badge" }, "推荐")
          ),
          h("p", { class: "ab-pkg-desc" }, pkg.summary),
          h("div", { class: "ab-pkg-foot" },
            h("span", { class: "ab-pkg-size" }, formatSize(pkg.size)),
            h("a", { class: "ab-btn ab-btn-sm ab-btn-quiet", href: pkg.url, rel: "noreferrer" }, icon("download"), h("span", null, "下载"))
          ),
          shaButton(ctx, pkg)
        )
      );
    });

    platformRuntimes.forEach((rt) => {
      extraCards.push(
        h("article", { class: "ab-pkg-card", id: `pkg-${rt.id}` },
          h("div", { class: "ab-pkg-top" },
            h("span", { class: "ab-pkg-mark" }, "JS"),
            h("div", { class: "ab-pkg-title" },
              h("h4", null, rt.title),
              h("span", { class: "ab-pkg-sub" }, rt.file)
            ),
            h("span", { class: "ab-pkg-badge" }, "运行时")
          ),
          h("p", { class: "ab-pkg-desc" }, "内置 drpy-node 引擎采用外置托管分发；客户端通常会在应用内自动按清单下载，也可手动留存离线包。"),
          h("div", { class: "ab-pkg-foot" },
            h("span", { class: "ab-pkg-size" }, formatSize(rt.size)),
            h("a", { class: "ab-btn ab-btn-sm ab-btn-quiet", href: rt.url, rel: "noreferrer" }, icon("download"), h("span", null, "获取"))
          ),
          shaButton(ctx, rt)
        )
      );
    });

    if (pyPlugin) {
      extraCards.push(
        h("article", { class: "ab-pkg-card", id: "pkg-python" },
          h("div", { class: "ab-pkg-top" },
            h("span", { class: "ab-pkg-mark" }, "PY"),
            h("div", { class: "ab-pkg-title" },
              h("h4", null, `${pyPlugin.name} (按需扩展)`),
              h("span", { class: "ab-pkg-sub" }, `${pyPlugin.tag} (${pyPlugin.packages.length} 平台包)`)
            ),
            h("span", { class: "ab-pkg-badge" }, "可选")
          ),
          h("p", { class: "ab-pkg-desc" }, "运行 Python 源规则时，在应用内按系统与架构自动下载并校验安装，无需电脑预先配置 Python。"),
          h("div", { class: "ab-pkg-foot" },
            h("span", { class: "ab-pkg-size" }, "按需加载"),
            h("a", { class: "ab-btn ab-btn-sm ab-btn-quiet", href: pyPlugin.url, target: "_blank", rel: "noreferrer" }, h("span", null, "查看资源包"))
          )
        )
      );
    }

    if (extraCards.length) {
      nodes.push(h("div", { class: "ab-dl-grid" }, extraCards));
    }

    nodes.push(
      h("div", { class: "ab-dl-note" },
        h("span", null, pMeta.guide),
        h("a", { class: "ab-link", href: ctx.release?.releaseUrl || LINKS.latest, target: "_blank", rel: "noreferrer" },
          `查看 ${ctx.release?.tag || "最新"} 全部资产`,
          icon("arrowRight")
        )
      )
    );

    dlBody.replaceChildren(...nodes);
  }

  render();
  const unsub = ctx.onPlatform(render);

  const section = h("section", { class: "ab-section ab-wrap", id, "aria-labelledby": `${id}-title` },
    h("div", { class: "ab-dl-head" },
      h("div", { class: "ab-head" },
        h("h2", { id: `${id}-title` }, opts.title || "选择你的系统，直达对应安装包"),
        h("p", null, opts.lead || "告别在十几个 Release 文件里翻找。切换下方平台，直接下载本体安装包或校验哈希值。")
      ),
      h("div", { class: "ab-platform-tabs", role: "tablist", "aria-label": "操作系统切换" }, platformBtns)
    ),
    dlBody
  );
  section.dispose = unsub;
  return section;
}

export function createCapabilitiesSection(opts = {}) {
  return h("section", { class: "ab-section ab-wrap", id: opts.id || "capabilities", "aria-labelledby": "cap-title" },
    h("div", { class: "ab-head" },
      h("h2", { id: "cap-title" }, "不止是播放器，是一套顺手的个人内容工作台"),
      h("p", null, "从追番看片到写源调试，每一块功能都围绕“低打扰、可长期维护、跨端一致”来设计。")
    ),
    h("div", { class: "ab-bento" },
      CAPABILITIES.map((c) =>
        h("article", { class: `ab-bento-card ${c.span} ${c.style}`.trim() },
          h("div", { class: "ab-bento-top" },
            h("span", { class: "ab-bento-icon" }, icon(c.icon)),
            h("span", { class: "ab-chip-tag" }, c.tag)
          ),
          h("div", null, h("h3", null, c.title), h("p", null, c.desc)),
          h("div", { class: "ab-pill-row" }, c.pills.map((p) => h("span", { class: "ab-pill-item" }, p)))
        )
      )
    )
  );
}

export function createQuickstartSection(opts = {}) {
  return h("section", { class: "ab-section ab-wrap", id: opts.id || "quickstart", "aria-labelledby": "qs-title" },
    h("div", { class: "ab-head" },
      h("h2", { id: "qs-title" }, "四步完成安装与配置"),
      h("p", null, "没有捆绑内容或预设站源，一切从干净的本地盒子开始。")
    ),
    h("ol", { class: "ab-steps" },
      STEPS.map((s) => h("li", null, h("h3", null, s.title), h("p", null, s.text)))
    )
  );
}

export function createVerifyAndEcosystem(ctx, opts = {}) {
  const verify = h("section", { class: "ab-section ab-wrap", id: opts.verifyId || "verify", "aria-labelledby": "verify-title" },
    h("div", { class: "ab-head" },
      h("h2", { id: "verify-title" }, "完整性校验与最近更新"),
      h("p", null, "全部正式安装包均托管于 GitHub Releases，并附带完整 SHA-256 摘要供安装前核对。")
    ),
    h("div", { class: "ab-verify-grid" },
      h("article", { class: "ab-verify-card" },
        h("div", null,
          h("h3", null, "核对下载文件完整性"),
          h("p", null, "每个安装包与外置运行时均提供 SHA-256 摘要。你可以通过卡片按钮一键复制，或下载完整的 SHA256SUMS 校验文件进行本地批量核对。")
        ),
        h("a", { class: "ab-link", href: ctx.checksums, download: "SHA256SUMS" },
          "下载 SHA256SUMS 校验文件",
          icon("download")
        )
      ),
      h("article", { class: "ab-verify-card" },
        h("div", null,
          h("h3", null, "隐私与反馈规范"),
          h("p", null, "遇到安装、播放或插件兼容问题时，欢迎前往仓库提交 Issue。提交日志与截图前，请务必删除个人 Cookie、Token 与私有源地址。")
        ),
        h("a", { class: "ab-link", href: LINKS.issues, target: "_blank", rel: "noreferrer" },
          "前往 GitHub Issues 反馈",
          icon("arrowRight")
        )
      )
    ),
    ctx.changelog?.length
      ? h("div", { class: "ab-changelog-list", style: { marginTop: "20px" } },
          ctx.changelog.slice(0, 4).map((rel) =>
            h("article", { class: "ab-release-row" },
              h("div", { class: "ab-release-meta" },
                h("a", { href: rel.url, target: "_blank", rel: "noreferrer" }, rel.tag),
                h("span", null, formatDate(rel.publishedAt))
              ),
              h("ul", { class: "ab-release-notes" },
                (rel.highlights.length ? rel.highlights.slice(0, 4) : [`查看 ${rel.tag} 完整发布说明与安装包。`]).map((line) => h("li", null, line))
              )
            )
          )
        )
      : null
  );

  const ecosystem = h("section", { class: "ab-section ab-wrap", id: opts.ecoId || "ecosystem", "aria-labelledby": "eco-title" },
    h("div", { class: "ab-head" },
      h("h2", { id: "eco-title" }, "AIBOX 公开生态仓库"),
      h("p", null, "主应用源码保留在私有仓库开发，外围写源工具、Python 扩展、弹幕运行时与订阅规范已全部开源。")
    ),
    h("div", { class: "ab-eco-grid" },
      ECOSYSTEM.map((item) =>
        h("a", { class: "ab-eco-card", href: item.url, target: "_blank", rel: "noreferrer" },
          h("div", null, h("h3", null, item.title), h("p", null, item.desc)),
          h("span", { class: "ab-eco-repo" }, `yunwuee/${item.name} ->`)
        )
      )
    )
  );

  const footer = h("footer", { class: "ab-footer" },
    h("div", { class: "ab-footer-inner" },
      h("div", { class: "ab-footer-top" },
        h("div", { class: "ab-footer-brand" },
          h("img", { src: "./assets/aibox-logo.png?v=0.1.60", alt: "", width: 26, height: 26 }),
          h("span", null, "AIBOX")
        ),
        h("nav", { class: "ab-footer-links", "aria-label": "页脚链接" },
          h("a", { href: LINKS.releases, target: "_blank", rel: "noreferrer" }, "全部版本"),
          h("a", { href: LINKS.docsAiSource, target: "_blank", rel: "noreferrer" }, "AI 写源文档"),
          h("a", { href: LINKS.docsPlugins, target: "_blank", rel: "noreferrer" }, "插件契约"),
          h("a", { href: LINKS.docsFaq, target: "_blank", rel: "noreferrer" }, "常见问题"),
          h("a", { href: LINKS.issues, target: "_blank", rel: "noreferrer" }, "问题反馈")
        )
      ),
      h("p", { class: "ab-footer-note" }, DISCLAIMER)
    )
  );

  return [verify, ecosystem, footer];
}
