import { LINKS, PLATFORMS, disposer, formatDate, formatSize, h, icon } from "../../modules/kit.js";
import { createShowcase } from "../../modules/showcase.js";
import { createAiWorkbench } from "../../modules/ai-workbench.js";
import { createQuickstartSection, createVerifyAndEcosystem, shaButton } from "../../modules/shared.js";

function grainTiles(count = 4, size = 140) {
  const cv = document.createElement("canvas");
  cv.width = cv.height = size;
  const c = cv.getContext("2d");
  const tiles = [];
  for (let n = 0; n < count; n++) {
    const img = c.createImageData(size, size);
    for (let i = 0; i < img.data.length; i += 4) {
      const v = (Math.random() * 255) | 0;
      img.data[i] = img.data[i + 1] = img.data[i + 2] = v;
      img.data[i + 3] = 24;
    }
    c.putImageData(img, 0, 0);
    tiles.push(`url(${cv.toDataURL()})`);
  }
  return tiles;
}

export default {
  mount(root, ctx) {
    const d = disposer();
    const reduced = ctx.reducedMotion;
    const release = ctx.release;
    const featured = ctx.featuredInstaller();
    const platLabel = PLATFORMS.find((p) => p.id === ctx.platform)?.label || "客户端";

    const grain = h("div", { class: "cn-grain", "aria-hidden": "true" });
    const tiles = grainTiles();
    let idx = 0;
    grain.style.backgroundImage = tiles[0];
    if (!reduced) {
      const gt = setInterval(() => {
        idx = (idx + 1) % tiles.length;
        grain.style.backgroundImage = tiles[idx];
        grain.style.backgroundPosition = `${(Math.random() * 140) | 0}px ${(Math.random() * 140) | 0}px`;
      }, 75);
      d.add(() => clearInterval(gt));
    }

    const bars = h("div", { class: "cn-bars", "aria-hidden": "true" }, h("i"), h("i"));

    const nav = h("header", { class: "cn-nav" },
      h("a", { class: "cn-brand", href: "#cn-top" }, "AIBOX", h("small", null, "影院映绘")),
      h("nav", { "aria-label": "影院导览" },
        h("a", { href: "#cn-strip" }, "胶片长廊"),
        h("a", { href: "#downloads" }, "场记片单"),
        h("a", { href: "#ai-source" }, "AI 编剧"),
        h("a", { href: LINKS.repo, target: "_blank", rel: "noreferrer" }, "GitHub")
      )
    );

    const hero = h("section", { class: "cn-hero", id: "cn-top" },
      h("div", { class: "cn-beam", "aria-hidden": "true" }),
      h("p", { class: "cn-present" }, `AIBOX PRODUCTION · ${release ? release.tag : "OFFICIAL"}`),
      h("h1", null,
        h("span", { class: "cn-title-en" }, "AIBOX"),
        h("span", { class: "cn-title-zh" }, "一个盒子，放映你的全端影音书漫")
      ),
      h("p", { class: "cn-tagline" }, "Android、Windows、Linux 与 iOS 四端同步映绘。集追番剧场、护眼书斋、黑胶唱片与 AI 写源工具于一卷。"),
      h("div", { class: "cn-hero-actions" },
        h("a", { class: "ab-btn ab-btn-lg ab-btn-primary", href: featured?.url || "#downloads" }, icon("play"), h("span", null, `获取 ${platLabel} 版`)),
        h("a", { class: "ab-btn ab-btn-lg ab-btn-quiet", href: "#downloads" }, "检阅四端场记片单")
      ),
      h("p", { class: "cn-rating" },
        h("span", { class: "cn-rating-box" }, "4 OS"),
        release ? `${release.tag} · ${formatDate(release.publishedAt)}映出` : "随时下载本地运行"
      )
    );

    const reelGrid = h("div", { class: "cn-reel-grid" });
    const platButtons = PLATFORMS.map((p) =>
      h("button", {
        type: "button",
        role: "tab",
        class: "ab-platform-btn",
        dataset: { platform: p.id },
        onclick: () => ctx.setPlatform(p.id),
      }, icon(p.icon), h("span", null, p.label))
    );

    const renderReel = () => {
      platButtons.forEach((b) => b.setAttribute("aria-selected", String(b.dataset.platform === ctx.platform)));
      const pkgs = [
        ...ctx.installersFor(ctx.platform),
        ...ctx.runtimesFor(ctx.platform).map((r) => ({ ...r, archShort: "RUNTIME", archBits: "外置运行", summary: "外置 drpy-node 引擎运行时扩展。" })),
      ];
      reelGrid.replaceChildren(
        ...pkgs.map((pkg, i) =>
          h("article", { class: "cn-frame" },
            h("div", { class: "cn-clapper" },
              h("span", null, `SCENE ${String(i + 1).padStart(2, "0")}`),
              h("span", null, pkg.platform ? pkg.platform.toUpperCase() : "ALL")
            ),
            h("div", { class: "cn-frame-body" },
              h("div", null,
                h("h3", null, pkg.title),
                h("p", null, pkg.summary || "官方构建安装包。")
              ),
              h("div", { class: "cn-frame-meta" },
                h("span", null, release ? release.tag : "latest"),
                h("span", null, pkg.archShort || ""),
                h("span", null, formatSize(pkg.size))
              ),
              h("div", { class: "cn-frame-actions" },
                shaButton(ctx, pkg),
                h("a", { class: "ab-btn ab-btn-sm ab-btn-primary", href: pkg.url, rel: "noreferrer" }, icon("download"), h("span", null, "下载"))
              )
            )
          )
        )
      );
    };
    renderReel();
    d.add(ctx.onPlatform(renderReel));

    const reelSection = h("section", { class: "ab-section ab-wrap", id: "downloads" },
      h("div", { class: "ab-dl-head" },
        h("div", { class: "ab-head" },
          h("span", { class: "ab-eyebrow" }, "CLAPPERBOARD REEL"),
          h("h2", null, "四端场记片单"),
          h("p", null, "每一卷安装包都带有场记编号与完整 SHA-256 指纹，切换上方机位选定你的设备。")
        ),
        h("div", { class: "ab-platform-tabs", role: "tablist" }, platButtons)
      ),
      reelGrid
    );

    const showcase = createShowcase({
      id: "cn-strip",
      layout: "strip",
      variant: "cinema",
      eyebrow: "35MM FILM STRIP",
      title: "35mm 胶片界面长廊",
      lead: "像翻阅电影胶片一样横向滑动查看 AIBOX 的 7 种经典页面。",
    });
    const aiWorkbench = createAiWorkbench();
    const quickstart = createQuickstartSection();
    const [verify, ecosystem, footer] = createVerifyAndEcosystem(ctx);

    root.append(
      grain,
      bars,
      nav,
      h("main", null, hero, showcase, reelSection, aiWorkbench, quickstart, verify, ecosystem),
      footer
    );

    if (showcase.dispose) d.add(showcase.dispose);
    return () => d.run();
  },
};
