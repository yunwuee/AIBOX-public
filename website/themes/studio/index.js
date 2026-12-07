import { FACTS, LINKS, ORBIT_NODES, PLATFORMS, disposer, formatDate, formatSize, h, icon } from "../../modules/kit.js";
import { createShowcase } from "../../modules/showcase.js";
import { createAiWorkbench } from "../../modules/ai-workbench.js";
import {
  createCapabilitiesSection,
  createDownloadsSection,
  createQuickstartSection,
  createVerifyAndEcosystem,
} from "../../modules/shared.js";

export default {
  mount(root, ctx) {
    const d = disposer();
    const release = ctx.release;
    const featured = ctx.featuredInstaller();
    const platformLabel = PLATFORMS.find((p) => p.id === ctx.platform)?.label || "全平台";
    const badgeText = release ? `${release.tag} · ${formatDate(release.publishedAt)}发布` : "四端发行版 · 同步 GitHub Releases";

    const nav = h("header", { class: "st-nav" },
      h("div", { class: "st-nav-inner" },
        h("a", { class: "st-brand", href: "#top", "aria-label": "AIBOX 首页" },
          h("img", { src: "./assets/aibox-logo.png?v=0.1.60", alt: "", width: 32, height: 32 }),
          h("span", null, "AIBOX")
        ),
        h("nav", { class: "st-nav-links", "aria-label": "主导航" },
          h("a", { href: "#screens" }, "界面"),
          h("a", { href: "#ai-source" }, "AI 写源"),
          h("a", { href: "#capabilities" }, "能力"),
          h("a", { href: "#downloads" }, "下载"),
          h("a", { href: "#verify" }, "校验"),
          h("a", { href: LINKS.repo, target: "_blank", rel: "noreferrer" }, "GitHub")
        ),
        h("a", { class: "ab-btn ab-btn-sm ab-btn-primary", href: "#downloads" }, "获取客户端")
      )
    );

    const stage = h("div", { class: "st-stage", "aria-hidden": "true" },
      (() => {
        const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
        svg.setAttribute("class", "st-stage-rings");
        svg.setAttribute("viewBox", "0 0 100 100");
        svg.setAttribute("preserveAspectRatio", "none");
        svg.innerHTML =
          '<circle cx="50" cy="50" r="34"></circle>' +
          '<circle cx="50" cy="50" r="22"></circle>' +
          ORBIT_NODES.map((n) => `<line x1="50" y1="50" x2="${parseFloat(n.x)}" y2="${parseFloat(n.y)}"></line>`).join("");
        return svg;
      })(),
      h("div", { class: "st-stage-core" }, h("img", { src: "./assets/aibox-logo.png?v=0.1.60", alt: "AIBOX" })),
      ORBIT_NODES.map((n) =>
        h("div", { class: `st-orbit-node${n.warm ? " is-warm" : ""}`, style: { "--x": n.x, "--y": n.y } },
          h("span", { class: "st-orbit-icon" }, icon(n.icon)),
          h("span", { class: "st-orbit-text" }, h("b", null, n.label), h("small", null, n.sub))
        )
      )
    );

    const hero = h("section", { class: "st-hero ab-wrap", id: "top", "aria-labelledby": "st-hero-title" },
      h("div", { class: "st-hero-grid" },
        h("div", { class: "st-hero-copy" },
          h("p", { class: "st-badge" },
            h("span", { class: "st-badge-dot", "aria-hidden": "true" }),
            h("span", null, badgeText)
          ),
          h("h1", { id: "st-hero-title" }, "一个盒子，装下", h("br"), "全端影音书漫。"),
          h("p", { class: "st-lead" }, "AIBOX 是面向 Android、Windows、Linux 与 iOS 的本地内容聚合客户端。导入你自己的内容源，在一个克制顺手的界面里看番、读书、看漫画、听音乐。"),
          h("div", { class: "st-actions" },
            h("a", { class: "ab-btn ab-btn-lg ab-btn-primary", href: featured?.url || "#downloads" },
              icon("download"),
              h("span", null, featured ? `下载 ${platformLabel} 版` : "选择安装包")
            ),
            h("a", { class: "ab-btn ab-btn-lg ab-btn-quiet", href: "#screens" }, "探索界面")
          ),
          h("p", { class: "st-hero-meta" },
            featured
              ? `已匹配当前设备 · ${featured.file} (${formatSize(featured.size)})`
              : "Android / Windows / Linux / iOS 四端同步发布"
          )
        ),
        stage
      )
    );

    const facts = h("section", { class: "st-facts ab-wrap", "aria-label": "核心理念" },
      h("div", { class: "st-facts-grid" },
        FACTS.map((f) => h("article", { class: "st-fact" }, h("h2", null, f.title), h("p", null, f.text)))
      )
    );

    const showcase = createShowcase({ layout: "stage", variant: "studio" });
    const aiWorkbench = createAiWorkbench();
    const capabilities = createCapabilitiesSection();
    const downloads = createDownloadsSection(ctx);
    const quickstart = createQuickstartSection();
    const [verify, ecosystem, footer] = createVerifyAndEcosystem(ctx);

    const sentinel = h("div", {
      "aria-hidden": "true",
      style: { position: "absolute", top: "0", left: "0", width: "1px", height: "12px", pointerEvents: "none" },
    });

    root.append(
      sentinel,
      nav,
      h("main", null, hero, facts, showcase, aiWorkbench, capabilities, downloads, quickstart, verify, ecosystem),
      footer
    );

    const obs = new IntersectionObserver(([entry]) => nav.classList.toggle("is-scrolled", !entry.isIntersecting), { threshold: 0 });
    obs.observe(sentinel);
    d.add(() => obs.disconnect());
    if (showcase.dispose) d.add(showcase.dispose);
    if (downloads.dispose) d.add(downloads.dispose);

    return () => d.run();
  },
};
