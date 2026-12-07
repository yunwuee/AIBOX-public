import { LINKS, PLATFORMS, clamp, disposer, formatSize, h, icon, loop } from "../../modules/kit.js";
import { createShowcase } from "../../modules/showcase.js";
import { createAiWorkbench } from "../../modules/ai-workbench.js";
import { createQuickstartSection, createVerifyAndEcosystem, shaButton } from "../../modules/shared.js";

const TAU = Math.PI * 2;
const GLYPHS = "ABCDEFGHJKLMNPQRSTUVWXYZ0123456789#%&*+=<>/|";
const KIND_COLOR = { android: "#00f0ff", desktop: "#ffb547", ios: "#ff2e63", runtime: "#38bdf8" };

function decodeText(el, target, { duration = 850, reduced = false } = {}) {
  if (reduced) { el.textContent = target; return () => {}; }
  const start = performance.now();
  const chars = [...target];
  let raf = 0;
  const tick = (now) => {
    const t = clamp((now - start) / duration, 0, 1);
    const fixed = Math.floor(t * chars.length);
    el.textContent = chars.map((ch, i) => {
      if (i < fixed || ch === " " || /[，。、：；]/.test(ch)) return ch;
      return GLYPHS[(Math.random() * GLYPHS.length) | 0];
    }).join("");
    if (t < 1) raf = requestAnimationFrame(tick);
    else el.textContent = target;
  };
  raf = requestAnimationFrame(tick);
  return () => cancelAnimationFrame(raf);
}

function sinceText(iso) {
  const ms = Date.now() - new Date(iso).getTime();
  if (!Number.isFinite(ms) || ms < 0) return "最新";
  const hrs = ms / 3600000;
  if (hrs < 24) return `${Math.max(1, Math.round(hrs))} 小时前`;
  return `${Math.round(hrs / 24)} 天前`;
}

export default {
  mount(root, ctx) {
    const d = disposer();
    const reduced = ctx.reducedMotion;
    const release = ctx.release;
    const featured = ctx.featuredInstaller();

    /* ---------- 1. Background Honeycomb Pulse Canvas ---------- */
    const hexCanvas = h("canvas", { class: "ho-hex", "aria-hidden": "true" });
    const scanline = h("div", { class: "ho-scanline", "aria-hidden": "true" });
    const hc = hexCanvas.getContext("2d");
    let HW = 0;
    let HH = 0;
    const pointer = { x: -9999, y: -9999 };
    const pulses = [];

    const sizeHex = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      HW = window.innerWidth;
      HH = window.innerHeight;
      hexCanvas.width = Math.round(HW * dpr);
      hexCanvas.height = Math.round(HH * dpr);
      hc.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    sizeHex();
    d.on(window, "resize", sizeHex);
    d.on(window, "pointermove", (e) => { pointer.x = e.clientX; pointer.y = e.clientY; }, { passive: true });

    let nextPulseAt = 0;
    const drawHex = (nowSec) => {
      if (!HW) return;
      hc.clearRect(0, 0, HW, HH);
      if (!reduced && nowSec > nextPulseAt) {
        pulses.push({ x: Math.random() * HW, y: Math.random() * HH, born: nowSec });
        if (pulses.length > 4) pulses.shift();
        nextPulseAt = nowSec + 2.2 + Math.random() * 2;
      }

      const R = 30;
      const dx = R * 1.5;
      const dy = R * Math.sqrt(3);
      const cols = Math.ceil(HW / dx) + 2;
      const rows = Math.ceil(HH / dy) + 2;

      hc.lineWidth = 1;
      for (let col = 0; col < cols; col++) {
        for (let row = 0; row < rows; row++) {
          const cx = col * dx;
          const cy = row * dy + (col % 2 ? dy / 2 : 0);
          let alpha = 0.045;
          const md = Math.hypot(cx - pointer.x, cy - pointer.y);
          if (md < 180) alpha += (1 - md / 180) * 0.24;
          for (const p of pulses) {
            const age = nowSec - p.born;
            const ring = age * 260;
            const dist = Math.abs(Math.hypot(cx - p.x, cy - p.y) - ring);
            if (age < 2.2 && dist < 52) {
              alpha += (1 - dist / 52) * (1 - age / 2.2) * 0.28;
            }
          }
          hc.strokeStyle = `rgba(0, 240, 255, ${alpha.toFixed(3)})`;
          hc.beginPath();
          for (let k = 0; k < 6; k++) {
            const a = (k * Math.PI) / 3;
            const vx = cx + Math.cos(a) * (R - 2);
            const vy = cy + Math.sin(a) * (R - 2);
            if (k === 0) hc.moveTo(vx, vy);
            else hc.lineTo(vx, vy);
          }
          hc.closePath();
          hc.stroke();
        }
      }
    };

    /* ---------- 2. Header & Telemetry ---------- */
    const clockEl = h("span", { class: "ho-clock" });
    const updateClock = () => {
      const now = new Date();
      clockEl.textContent = [now.getHours(), now.getMinutes(), now.getSeconds()]
        .map((n) => String(n).padStart(2, "0"))
        .join(":");
    };
    updateClock();
    const clockTimer = setInterval(updateClock, 1000);
    d.add(() => clearInterval(clockTimer));

    const nav = h("header", { class: "ho-nav" },
      h("a", { class: "ho-brand", href: "#ho-top" },
        h("img", { src: "./assets/aibox-logo.png?v=0.1.60", alt: "", width: 26, height: 26 }),
        h("span", null, "AIBOX"),
        h("i", null, "//"),
        h("small", null, "全息控制台")
      ),
      h("nav", { "aria-label": "全息导航" },
        h("a", { href: "#ho-screens" }, "界面采样"),
        h("a", { href: "#ai-source" }, "AI 写源"),
        h("a", { href: "#downloads" }, "矩阵下载"),
        h("a", { href: LINKS.repo, target: "_blank", rel: "noreferrer" }, "GitHub")
      ),
      clockEl
    );

    const tele = {};
    const teleItem = (key, label) => {
      tele[key] = h("dd", null, "--");
      return h("div", null, h("dt", null, label), tele[key]);
    };

    const titleEl = h("h1", { class: "ho-title", id: "ho-title-id" }, "");
    d.add(decodeText(titleEl, "全端内容聚合雷达系统", { reduced }));

    const radarCanvas = h("canvas", { class: "ho-radar-canvas", role: "img", "aria-label": "AIBOX 全端包体与扩展雷达" });
    const radarTip = h("div", { class: "ho-tip", "aria-hidden": "true" });

    const hero = h("section", { class: "ho-hero", id: "ho-top", "aria-labelledby": "ho-title-id" },
      h("div", null,
        h("p", { class: "ho-tag" }, h("span", { class: "ho-blink" }), `SYSTEM ONLINE · ${release ? release.tag : "OFFLINE"}`),
        titleEl,
        h("p", { class: "ho-lead" }, "整合 Android、Windows、Linux 与 iOS 四端。影视追番、小说阅读、漫画连载与黑胶音乐统一调度，配合 AI 写源与可审计沙盒插件。"),
        h("div", { class: "ho-actions" },
          h("a", { class: "ho-btn", href: featured?.url || "#downloads" }, icon("download"), h("span", null, featured ? `部署 ${ctx.platform.toUpperCase()} 包` : "检视矩阵")),
          h("a", { class: "ho-btn is-ghost", href: "#downloads" }, h("span", null, "扫描全部资产"))
        ),
        h("p", { class: "ho-meta" }, featured ? `${featured.file} · ${formatSize(featured.size)} · SHA-256 VERIFIED` : "等待清单响应"),
        h("dl", { class: "ho-tele" },
          teleItem("ver", "当前版本"),
          teleItem("age", "发布距今"),
          teleItem("plat", "目标平台"),
          teleItem("count", "全部资产"),
          teleItem("fps", "帧率"),
          teleItem("scroll", "页面进度")
        )
      ),
      h("div", { class: "ho-radar" },
        h("span", { class: "ho-corner is-tl" }), h("span", { class: "ho-corner is-tr" }),
        h("span", { class: "ho-corner is-bl" }), h("span", { class: "ho-corner is-br" }),
        radarCanvas,
        radarTip,
        h("div", { class: "ho-radar-foot" },
          h("span", null, "点击雷达光点可直接定位对应模块"),
          h("ul", { class: "ho-legend" },
            h("li", { style: { "--c": KIND_COLOR.android } }, "Android"),
            h("li", { style: { "--c": KIND_COLOR.desktop } }, "桌面端"),
            h("li", { style: { "--c": KIND_COLOR.ios } }, "iOS / 扩展")
          )
        )
      )
    );

    /* ---------- 3. Radar Logic ---------- */
    const rc = radarCanvas.getContext("2d");
    let RW = 0;
    let RH = 0;
    let rdpr = 1;
    const blips = [];

    const buildBlips = () => {
      blips.length = 0;
      const items = [
        ...ctx.installers.map((p) => ({
          id: `pkg-${p.id}`,
          label: p.archShort,
          size: p.size,
          kind: p.platform === "android" ? "android" : p.platform === "ios" ? "ios" : "desktop",
          sub: `${p.platform.toUpperCase()} · ${formatSize(p.size)}`,
        })),
        ...ctx.runtimes.slice(0, 3).map((r) => ({
          id: `pkg-${r.id}`,
          label: r.platform.toUpperCase() + " JS",
          size: r.size,
          kind: "runtime",
          sub: `外置运行时 · ${formatSize(r.size)}`,
        })),
      ];
      if (!items.length) return;
      const sizes = items.map((i) => Math.max(1024, i.size));
      const lo = Math.log(Math.min(...sizes));
      const hi = Math.log(Math.max(...sizes));
      items.forEach((item, idx) => {
        const a = (idx / items.length) * TAU - Math.PI / 2;
        const r = 0.28 + 0.62 * ((Math.log(Math.max(1024, item.size)) - lo) / Math.max(0.01, hi - lo));
        blips.push({ ...item, a, r, glow: 0.3, x: 0, y: 0 });
      });
    };
    buildBlips();

    const sizeRadar = () => {
      const rect = radarCanvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      RW = rect.width;
      RH = rect.height;
      rdpr = Math.min(window.devicePixelRatio || 1, 2);
      radarCanvas.width = Math.round(RW * rdpr);
      radarCanvas.height = Math.round(RH * rdpr);
    };
    const radarObserver = typeof ResizeObserver === "function" ? new ResizeObserver(sizeRadar) : null;
    radarObserver?.observe(radarCanvas);
    d.add(() => radarObserver?.disconnect());
    d.on(window, "resize", sizeRadar);
    requestAnimationFrame(sizeRadar);

    let sweep = -Math.PI / 2;
    let hoverBlip = null;
    const drawRadar = (dt) => {
      if (!RW) {
        sizeRadar();
        if (!RW) return;
      }
      const cx = RW / 2;
      const cy = RH / 2;
      const R = Math.min(RW, RH) / 2 - 14;
      rc.setTransform(rdpr, 0, 0, rdpr, 0, 0);
      rc.clearRect(0, 0, RW, RH);

      rc.strokeStyle = "rgba(0, 240, 255, 0.16)";
      rc.lineWidth = 1;
      for (let k = 1; k <= 4; k++) {
        rc.beginPath();
        rc.arc(cx, cy, (R * k) / 4, 0, TAU);
        rc.stroke();
      }
      rc.setLineDash([2, 6]);
      for (let k = 0; k < 8; k++) {
        const a = (k / 8) * TAU;
        rc.beginPath();
        rc.moveTo(cx + Math.cos(a) * R * 0.12, cy + Math.sin(a) * R * 0.12);
        rc.lineTo(cx + Math.cos(a) * R, cy + Math.sin(a) * R);
        rc.stroke();
      }
      rc.setLineDash([]);

      if (!reduced) sweep = (sweep + dt * 1.15) % TAU;
      const grad = rc.createConicGradient ? rc.createConicGradient(sweep - 0.9, cx, cy) : null;
      if (grad) {
        grad.addColorStop(0, "rgba(0, 240, 255, 0)");
        grad.addColorStop(0.15, "rgba(0, 240, 255, 0.24)");
        grad.addColorStop(0.151, "rgba(0, 240, 255, 0)");
        rc.fillStyle = grad;
        rc.beginPath();
        rc.moveTo(cx, cy);
        rc.arc(cx, cy, R, 0, TAU);
        rc.fill();
      }

      rc.strokeStyle = "rgba(0, 240, 255, 0.9)";
      rc.lineWidth = 1.5;
      rc.beginPath();
      rc.moveTo(cx, cy);
      rc.lineTo(cx + Math.cos(sweep) * R, cy + Math.sin(sweep) * R);
      rc.stroke();

      for (const b of blips) {
        const delta = ((sweep - b.a) % TAU + TAU) % TAU;
        if (delta < 0.08) b.glow = 1;
        b.glow = Math.max(reduced ? 0.75 : 0.22, b.glow - dt * 0.45);
        if (b === hoverBlip) b.glow = 1;
        b.x = cx + Math.cos(b.a) * b.r * R;
        b.y = cy + Math.sin(b.a) * b.r * R;
        const col = KIND_COLOR[b.kind] || "#00f0ff";

        rc.save();
        rc.globalAlpha = b.glow;
        rc.shadowColor = col;
        rc.shadowBlur = 14 * b.glow;
        rc.fillStyle = col;
        rc.beginPath();
        rc.arc(b.x, b.y, 4.5 + b.glow * 2, 0, TAU);
        rc.fill();
        rc.restore();

        rc.save();
        rc.globalAlpha = 0.4 + b.glow * 0.6;
        rc.fillStyle = "#d9faff";
        rc.font = "600 11.5px ui-monospace, Consolas, monospace";
        rc.textAlign = b.x < cx ? "right" : "left";
        rc.textBaseline = "middle";
        rc.fillText(b.label, b.x + (b.x < cx ? -10 : 10), b.y);
        rc.restore();
      }

      rc.save();
      rc.shadowColor = "#00f0ff";
      rc.shadowBlur = 22;
      rc.fillStyle = "#e8fcff";
      rc.beginPath();
      rc.arc(cx, cy, 6, 0, TAU);
      rc.fill();
      rc.restore();
    };

    const findBlip = (e, radius = 24) => {
      const rect = radarCanvas.getBoundingClientRect();
      const px = e.clientX - rect.left;
      const py = e.clientY - rect.top;
      return blips.find((b) => Math.hypot(b.x - px, b.y - py) < radius) || null;
    };

    d.on(radarCanvas, "pointermove", (e) => {
      hoverBlip = findBlip(e, 22);
      if (hoverBlip) {
        radarTip.textContent = `${hoverBlip.label} · ${hoverBlip.sub}`;
        radarTip.style.left = `${clamp(hoverBlip.x + 20, 68, Math.max(68, RW - 48))}px`;
        radarTip.style.top = `${clamp(hoverBlip.y + 20, 44, Math.max(44, RH - 12))}px`;
        radarTip.classList.add("is-on");
      } else {
        radarTip.classList.remove("is-on");
      }
    });
    d.on(radarCanvas, "pointerleave", () => { hoverBlip = null; radarTip.classList.remove("is-on"); });
    d.on(radarCanvas, "click", (e) => {
      const targetBlip = hoverBlip || findBlip(e, 28);
      if (!targetBlip) return;
      const target = document.getElementById(targetBlip.id);
      if (target) {
        target.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "center" });
        target.classList.remove("is-pulse");
        void target.offsetWidth;
        target.classList.add("is-pulse");
      }
    });

    /* ---------- 4. Matrix Deck (All 4 platforms at once with 3D tilt!) ---------- */
    const deck = h("div", { class: "ho-deck" });
    const platButtons = PLATFORMS.map((p) =>
      h("button", {
        type: "button",
        role: "tab",
        class: "ab-platform-btn",
        dataset: { platform: p.id },
        onclick: () => ctx.setPlatform(p.id),
      }, icon(p.icon), h("span", null, p.label))
    );

    const renderMatrix = () => {
      platButtons.forEach((b) => b.setAttribute("aria-selected", String(b.dataset.platform === ctx.platform)));
      const items = [
        ...ctx.installersFor(ctx.platform).map((p, idx) => ({
          id: `pkg-${p.id}`,
          code: `INST-${String(idx + 1).padStart(2, "0")}`,
          kind: p.platform.toUpperCase(),
          color: p.platform === "android" ? "#00f0ff" : p.platform === "ios" ? "#ff2e63" : "#ffb547",
          title: p.title,
          desc: p.summary,
          pkg: p,
        })),
        ...ctx.runtimesFor(ctx.platform).map((r, idx) => ({
          id: `pkg-${r.id}`,
          code: `RUN-${String(idx + 1).padStart(2, "0")}`,
          kind: "RUNTIME",
          color: "#38bdf8",
          title: r.title,
          desc: "外置引擎托管运行时，客户端自动按需校验加载，支持手动备份。",
          pkg: r,
        })),
      ];

      const maxSz = Math.max(1, ...items.map((i) => i.pkg.size || 1));
      deck.replaceChildren(
        ...items.map((item) =>
          h("article", { class: "ho-card", id: item.id, style: { "--c": item.color } },
            h("div", { class: "ho-card-head" },
              h("span", { class: "ho-card-id" }, item.code),
              h("span", { class: "ho-card-kind" }, item.kind)
            ),
            h("h3", null, item.title),
            h("p", null, item.desc),
            h("div", { class: "ho-card-bar" }, h("i", { style: { "--w": `${Math.max(8, (item.pkg.size / maxSz) * 100).toFixed(1)}%` } })),
            h("div", { class: "ho-card-foot" },
              h("span", { class: "ho-card-size" }, formatSize(item.pkg.size)),
              h("div", { class: "ho-card-actions" },
                shaButton(ctx, item.pkg),
                h("a", { class: "ab-btn ab-btn-sm ab-btn-primary", href: item.pkg.url, rel: "noreferrer" }, icon("download"), h("span", null, "下载"))
              )
            )
          )
        )
      );
    };
    renderMatrix();
    d.add(ctx.onPlatform(() => { renderMatrix(); updateTelemetry(); }));

    d.on(deck, "pointermove", (e) => {
      if (reduced) return;
      const card = e.target.closest(".ho-card");
      if (!card) return;
      const r = card.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      card.style.setProperty("--rx", `${((0.5 - py) * 9).toFixed(2)}deg`);
      card.style.setProperty("--ry", `${((px - 0.5) * 10).toFixed(2)}deg`);
    });
    d.on(deck, "pointerout", (e) => {
      const card = e.target.closest(".ho-card");
      if (card) { card.style.setProperty("--rx", "0deg"); card.style.setProperty("--ry", "0deg"); }
    });

    const matrixSection = h("section", { class: "ab-section ab-wrap", id: "downloads" },
      h("div", { class: "ab-dl-head" },
        h("div", { class: "ab-head" },
          h("span", { class: "ab-eyebrow" }, "01 // DEPLOYMENT MATRIX"),
          h("h2", null, "全端矩阵安装包"),
          h("p", null, "卡片宽度能量条直观反映包体体积。切换平台查看对应安装包与外置运行时。")
        ),
        h("div", { class: "ab-platform-tabs", role: "tablist" }, platButtons)
      ),
      deck
    );

    /* ---------- 5. Telemetry & Animation Loop ---------- */
    let fpsFrames = 0;
    let fpsClock = performance.now();
    const updateTelemetry = () => {
      tele.ver.textContent = release ? release.tag : "offline";
      tele.age.textContent = release ? sinceText(release.publishedAt) : "--";
      tele.plat.textContent = ctx.platform.toUpperCase();
      tele.count.textContent = `${ctx.installers.length + ctx.runtimes.length} 项`;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      tele.scroll.textContent = `${Math.round((window.scrollY / maxScroll) * 100)}%`;
    };
    updateTelemetry();

    const stopLoop = loop((dt, nowSec) => {
      drawHex(nowSec);
      drawRadar(dt);
      fpsFrames += 1;
      const now = performance.now();
      if (now - fpsClock >= 500) {
        tele.fps.textContent = `${Math.round((fpsFrames * 1000) / (now - fpsClock))} FPS`;
        fpsFrames = 0;
        fpsClock = now;
        const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        tele.scroll.textContent = `${Math.round((window.scrollY / maxScroll) * 100)}%`;
      }
    });
    d.add(stopLoop);

    const showcase = createShowcase({ id: "ho-screens", layout: "stage", variant: "holo", eyebrow: "02 // INTERFACE SAMPLING" });
    const aiWorkbench = createAiWorkbench();
    const quickstart = createQuickstartSection();
    const [verify, ecosystem, footer] = createVerifyAndEcosystem(ctx);

    root.append(
      hexCanvas,
      scanline,
      nav,
      h("main", null, hero, matrixSection, showcase, aiWorkbench, quickstart, verify, ecosystem),
      footer
    );

    if (showcase.dispose) d.add(showcase.dispose);
    return () => d.run();
  },
};
