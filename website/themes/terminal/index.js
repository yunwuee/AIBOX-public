import { LINKS, PLATFORMS, disposer, formatDate, formatSize, h, loop } from "../../modules/kit.js";
import { createShowcase } from "../../modules/showcase.js";
import { createAiWorkbench } from "../../modules/ai-workbench.js";
import { createVerifyAndEcosystem } from "../../modules/shared.js";

const ASCII_LOGO = [
  "     ▄▄▄▄▄▄     ",
  "    ████████    ",
  "   ████▀▀████   ",
  "  ████ ▶  ████  ",
  " █████▄▄▄▄█████ ",
  "████        ████",
];

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

export default {
  mount(root, ctx) {
    const d = disposer();
    const reduced = ctx.reducedMotion;
    const release = ctx.release;
    const featured = ctx.featuredInstaller();
    let alive = true;
    d.add(() => { alive = false; });

    const output = h("div", { class: "tm-output", role: "log", "aria-live": "polite" });
    const input = h("input", {
      class: "tm-input",
      type: "text",
      autocomplete: "off",
      autocapitalize: "off",
      spellcheck: "false",
      "aria-label": "输入终端命令，输入 help 查看命令列表",
    });

    const promptLine = h("label", { class: "tm-prompt-line" },
      h("span", { class: "tm-ps1" }, h("b", null, "guest@aibox"), ":", h("i", null, "~"), "$ "),
      h("span", { class: "tm-input-wrap" }, input)
    );
    const screen = h("div", { class: "tm-screen" }, output, promptLine);
    d.on(screen, "click", () => input.focus());

    const chips = ["help", "ls", "os android", "os windows", "ai-check", "neofetch", "matrix", "clear"].map((cmd) =>
      h("button", { class: "tm-chip", type: "button", onclick: () => runCommand(cmd, true) }, cmd)
    );

    const termPane = h("section", { class: "tm-pane tm-term", "aria-label": "交互式终端" },
      h("header", { class: "tm-pane-head" },
        h("span", { class: "tm-dots" }, h("i"), h("i"), h("i")),
        h("span", null, "aibox · zsh · interactive"),
        h("span", { class: "tm-pane-tag" }, "可输入命令")
      ),
      screen,
      h("div", { class: "tm-chips" }, chips)
    );

    const table = h("div", { class: "tm-table" });
    const osKeys = PLATFORMS.map((p, idx) =>
      h("button", {
        type: "button",
        class: "tm-key",
        dataset: { platform: p.id },
        onclick: () => ctx.setPlatform(p.id),
      }, h("kbd", null, `F${idx + 1}`), h("span", null, p.label))
    );

    const sidePane = h("section", { class: "tm-pane", id: "downloads" },
      h("header", { class: "tm-pane-head" },
        h("span", null, "pkgtop · 四端发布资产"),
        h("span", { class: "tm-pane-tag" }, "F1-F4 切系统")
      ),
      h("div", { class: "tm-keys" }, osKeys),
      table
    );

    const statusPlat = h("span", null, ctx.platform.toUpperCase());
    const clockEl = h("span", null, "00:00:00");
    const tickClock = () => {
      const now = new Date();
      clockEl.textContent = [now.getHours(), now.getMinutes(), now.getSeconds()].map((n) => String(n).padStart(2, "0")).join(":");
    };
    tickClock();
    const tId = setInterval(tickClock, 1000);
    d.add(() => clearInterval(tId));

    const statusBar = h("footer", { class: "tm-status" },
      h("span", { class: "tm-status-mode" }, "AIBOX CLI"),
      h("span", null, release ? release.tag : "offline"),
      statusPlat,
      h("span", { class: "tm-status-spacer" }),
      h("a", { href: "#tm-screens" }, "screens"),
      h("a", { href: "#ai-source" }, "ai-workbench"),
      h("a", { href: LINKS.repo, target: "_blank", rel: "noreferrer" }, "github"),
      clockEl
    );

    const topBar = h("header", { class: "tm-top" },
      h("h1", null, "AIBOX ", h("span", null, "· 影视 / 小说 / 漫画 / 音乐四端聚合终端控制台")),
      featured
        ? h("a", { class: "tm-top-get", href: featured.url, rel: "noreferrer" }, `[ 下载 ${ctx.platform.toUpperCase()} 主包 ]`)
        : h("span", { class: "tm-top-get" }, "[ 发布清单离线 ]")
    );

    const rainCanvas = h("canvas", { class: "tm-rain", "aria-hidden": "true" });
    const crt = h("div", { class: "tm-crt" }, topBar, h("div", { class: "tm-grid" }, termPane, sidePane), statusBar, rainCanvas);

    /* Matrix rain animation */
    let matrixOn = false;
    let rainCols = [];
    const rc = rainCanvas.getContext("2d");
    const sizeRain = () => {
      rainCanvas.width = crt.clientWidth || 900;
      rainCanvas.height = crt.clientHeight || 520;
      const count = Math.max(10, Math.floor(rainCanvas.width / 16));
      rainCols = Array.from({ length: count }, () => Math.random() * rainCanvas.height);
    };
    sizeRain();
    d.on(window, "resize", sizeRain);

    let rainAccum = 0;
    d.add(loop((dt) => {
      if (!matrixOn || reduced) return;
      rainAccum += dt;
      if (rainAccum < 0.05) return;
      rainAccum = 0;
      rc.fillStyle = "rgba(4, 10, 6, 0.16)";
      rc.fillRect(0, 0, rainCanvas.width, rainCanvas.height);
      rc.fillStyle = "#39ff88";
      rc.font = "13px ui-monospace, monospace";
      const chars = "AIBOX01DRPYNOVELCOMICMUSIC#$%*";
      rainCols.forEach((y, idx) => {
        const ch = chars[(Math.random() * chars.length) | 0];
        rc.fillText(ch, idx * 16, y);
        rainCols[idx] = y > rainCanvas.height && Math.random() > 0.96 ? 0 : y + 16;
      });
    }));

    /* Render pkgtop panel */
    const renderTable = () => {
      statusPlat.textContent = ctx.platform.toUpperCase();
      osKeys.forEach((btn) => btn.setAttribute("aria-pressed", String(btn.dataset.platform === ctx.platform)));
      const pkgs = [
        ...ctx.installersFor(ctx.platform),
        ...ctx.runtimesFor(ctx.platform).map((r) => ({ ...r, title: r.title, archShort: "RUNTIME" })),
      ];
      if (!pkgs.length) {
        table.replaceChildren(h("p", { class: "tm-dim" }, "等待读取版本清单..."));
        return;
      }
      const maxSz = Math.max(1, ...pkgs.map((p) => p.size || 1));
      table.replaceChildren(
        ...pkgs.map((pkg) => {
          const blocks = Math.max(1, Math.round((pkg.size / maxSz) * 10));
          const meter = "█".repeat(blocks) + "░".repeat(10 - blocks);
          return h("div", { class: "tm-pkg-row" },
            h("div", null,
              h("b", null, pkg.title, h("span", { class: "tm-bar" }, meter)),
              h("small", null, `${pkg.file} · ${formatSize(pkg.size)}`)
            ),
            h("div", { class: "tm-pkg-actions" },
              pkg.sha256 && h("button", {
                type: "button",
                class: "tm-mini-btn",
                onclick: () => ctx.copy(pkg.sha256, `已复制 ${pkg.file} 的 SHA-256`),
              }, "SHA"),
              h("a", { class: "tm-mini-btn", href: pkg.url, rel: "noreferrer" }, "GET")
            )
          );
        })
      );
    };
    renderTable();
    d.add(ctx.onPlatform(renderTable));

    d.on(window, "keydown", (e) => {
      if (e.key === "F1") { e.preventDefault(); ctx.setPlatform("android"); }
      if (e.key === "F2") { e.preventDefault(); ctx.setPlatform("windows"); }
      if (e.key === "F3") { e.preventDefault(); ctx.setPlatform("linux"); }
      if (e.key === "F4") { e.preventDefault(); ctx.setPlatform("ios"); }
    });

    /* Shell commands */
    const scrollDown = () => { screen.scrollTop = screen.scrollHeight; };
    const line = (...children) => {
      const node = h("div", { class: "tm-line" }, ...children);
      output.append(node);
      scrollDown();
      return node;
    };

    const COMMANDS = {
      help() {
        line(h("span", { class: "tm-hl" }, "可用命令 (支持 Tab 补全，↑↓ 翻历史):"));
        line("  ls                 列出当前选中平台的所有安装文件");
        line("  os <plat>          切换平台 (android / windows / linux / ios)");
        line("  get                打开或下载当前平台主安装包");
        line("  sha                复制当前平台主安装包 SHA-256");
        line("  ai-check           在终端流式运行 AI 写源 L1/L2/L3 验收");
        line("  neofetch           打印 AIBOX 系统概要与 ASCII 标志");
        line("  matrix             开启 / 关闭黑客数字雨背景");
        line("  clear              清空终端屏幕");
      },
      ls() {
        const list = ctx.installersFor(ctx.platform);
        if (!list.length) return line(h("span", { class: "tm-err" }, "清单暂未加载"));
        list.forEach((p) =>
          line(
            h("span", { class: "tm-ok" }, "[OK] "),
            h("a", { class: "tm-a", href: p.url, rel: "noreferrer" }, p.file),
            h("span", { class: "tm-dim" }, `  (${formatSize(p.size)})`)
          )
        );
      },
      os(arg) {
        const next = (arg || "").toLowerCase();
        if (!PLATFORMS.some((p) => p.id === next)) {
          return line(h("span", { class: "tm-err" }, "用法: os android | windows | linux | ios"));
        }
        ctx.setPlatform(next);
        line(h("span", { class: "tm-ok" }, `已切换目标系统至 ${next.toUpperCase()}，右侧 pkgtop 已同步更新。`));
      },
      get() {
        const pkg = ctx.featuredInstaller(ctx.platform);
        if (!pkg) return line(h("span", { class: "tm-err" }, "未找到安装包"));
        line(h("span", { class: "tm-ok" }, "准备下载: "), h("a", { class: "tm-a", href: pkg.url, rel: "noreferrer" }, pkg.file));
      },
      sha() {
        const pkg = ctx.featuredInstaller(ctx.platform);
        if (!pkg?.sha256) return line(h("span", { class: "tm-err" }, "未找到 SHA-256"));
        ctx.copy(pkg.sha256, `已复制 ${pkg.file} 的 SHA-256`);
        line(h("span", { class: "tm-ok" }, `SHA-256: ${pkg.sha256}`));
      },
      async "ai-check"() {
        line(h("span", { class: "tm-hl" }, "$ aibox-skill verify example-anime.js"));
        await sleep(220);
        if (!alive) return;
        line(h("span", { class: "tm-ok" }, "[PASS] L1 静态规范检查 (AST / 协议字段完整)  15ms"));
        await sleep(280);
        if (!alive) return;
        line(h("span", { class: "tm-ok" }, "[PASS] L2 单点接口实测 (首页推荐 / 搜索返回有效)  192ms"));
        await sleep(300);
        if (!alive) return;
        line(h("span", { class: "tm-ok" }, "[PASS] L3 全链路跑通 (真实 ID -> 选集 -> 播放链校验成功)  410ms"));
      },
      neofetch() {
        ASCII_LOGO.forEach((row, i) => {
          const info = [
            "guest@aibox",
            `版本: ${release ? release.tag : "v0.1.60"}`,
            `系统支持: Android / Windows / Linux / iOS`,
            `内容形态: 影视追番 · 小说 · 漫画 · 黑胶音乐`,
            `发布日期: ${release ? formatDate(release.publishedAt) : "--"}`,
            `写源方式: aibox-drpy-source AI Skill`,
          ][i] || "";
          line(h("span", { class: "tm-hl" }, row), "   ", info);
        });
      },
      matrix() {
        matrixOn = !matrixOn;
        crt.classList.toggle("is-matrix", matrixOn);
        line(h("span", { class: "tm-ok" }, matrixOn ? "Matrix rain enabled. Wake up, AIBOX..." : "Matrix rain disabled."));
      },
      clear() {
        output.replaceChildren();
      },
    };

    const history = [];
    let histPos = 0;

    async function runCommand(raw, echo = true) {
      const cmdStr = raw.trim();
      if (!cmdStr) return;
      history.push(cmdStr);
      histPos = history.length;
      if (echo) {
        line(h("span", { class: "tm-ps1" }, h("b", null, "guest@aibox"), ":", h("i", null, "~"), "$ "), cmdStr);
      }
      const [name, ...args] = cmdStr.split(/\s+/);
      const handler = COMMANDS[name.toLowerCase()];
      if (!handler) {
        line(h("span", { class: "tm-err" }, `zsh: command not found: ${name} (输入 help 查看命令)`));
      } else {
        await handler(...args);
      }
      input.value = "";
    }

    d.on(input, "keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        runCommand(input.value, true);
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        if (histPos > 0) input.value = history[--histPos];
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        if (histPos < history.length - 1) input.value = history[++histPos];
        else { histPos = history.length; input.value = ""; }
      } else if (e.key === "Tab") {
        e.preventDefault();
        const match = Object.keys(COMMANDS).find((c) => c.startsWith(input.value.trim().toLowerCase()));
        if (match) input.value = match;
      }
    });

    /* Initial boot sequence */
    line(h("span", { class: "tm-dim" }, "[  0.000000] AIBOX 四端引擎核心初始化完成 [ OK ]"));
    line(h("span", { class: "tm-dim" }, `[  0.024180] 读取发布清单 ${release ? release.tag : "v0.1.60"} (${ctx.installers.length} 安装包 / ${ctx.runtimes.length} 运行时) [ OK ]`));
    line(h("span", { class: "tm-ok" }, "欢迎进入交互终端。试着输入 help、ai-check 或 matrix，也可在右侧直接点选系统包。"));
    runCommand("neofetch", true);

    const showcase = createShowcase({
      id: "tm-screens",
      layout: "stage",
      variant: "crt",
      eyebrow: "$ aibox --screens --crt",
      title: "CRT 绿光界面监视器",
      lead: "7 套功能界面在复古单色 CRT 监视器下展示，依然可点击周历与切换黑胶唱片样式。",
    });
    const aiWorkbench = createAiWorkbench();
    const [verify, ecosystem, footer] = createVerifyAndEcosystem(ctx);

    root.append(
      h("main", { class: "tm-wrap" }, crt, showcase, aiWorkbench, verify, ecosystem),
      footer
    );

    if (showcase.dispose) d.add(showcase.dispose);
    return () => d.run();
  },
};
