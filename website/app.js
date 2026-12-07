import {
  PLATFORMS,
  THEMES,
  detectPlatform,
  formatDate,
  getFeaturedInstaller,
  h,
  icon,
} from "./modules/kit.js";

const THEME_KEY = "aibox.theme";
const HINT_DISMISSED_KEY = "aibox.hintSeen";
const motionQuery = matchMedia("(prefers-reduced-motion: reduce)");
const app = document.getElementById("app");
const BUILD = new URL(import.meta.url).search;

const state = {
  manifest: null,
  error: "",
  platform: detectPlatform(),
  theme: null,
  cleanup: null,
  switching: false,
};

const platformListeners = new Set();
const themeCache = new Map();

const store = {
  get(key) {
    try { return localStorage.getItem(key); } catch (_) { return null; }
  },
  set(key, value) {
    try { localStorage.setItem(key, value); } catch (_) {}
  },
};

/* ---------- toast & clipboard ---------- */

let toastNode;
let toastTimer;
function toast(message) {
  if (!toastNode) {
    toastNode = h("div", { class: "core-toast", role: "status", "aria-live": "polite" });
    document.body.append(toastNode);
  }
  toastNode.textContent = message;
  toastNode.classList.add("is-visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastNode.classList.remove("is-visible"), 2000);
}

async function copy(value, successMsg = "已复制到剪贴板") {
  try {
    await navigator.clipboard.writeText(value);
    toast(successMsg);
    return true;
  } catch (_) {
    toast("无法访问剪贴板，请手动复制");
    return false;
  }
}

/* ---------- context passed to each independent theme ---------- */

const ctx = {
  get manifest() { return state.manifest; },
  get error() { return state.error; },
  get release() {
    const m = state.manifest;
    if (!m) return null;
    return {
      tag: m.releaseTag,
      name: m.releaseName,
      version: m.version,
      publishedAt: m.publishedAt,
      date: formatDate(m.publishedAt),
      releaseUrl: m.releaseUrl,
    };
  },
  get installers() { return state.manifest?.installers || []; },
  get runtimes() { return state.manifest?.runtimes || []; },
  get pythonPlugin() { return state.manifest?.pythonPlugin || null; },
  get changelog() { return state.manifest?.changelog || []; },
  get checksums() { return state.manifest?.checksums || "./data/SHA256SUMS"; },
  get platform() { return state.platform; },
  setPlatform(id) {
    if (!PLATFORMS.some((p) => p.id === id) || id === state.platform) return;
    state.platform = id;
    for (const listener of [...platformListeners]) listener(id);
  },
  onPlatform(listener) {
    platformListeners.add(listener);
    return () => platformListeners.delete(listener);
  },
  featuredInstaller(platformId = state.platform) {
    return getFeaturedInstaller(state.manifest, platformId);
  },
  installersFor(platformId = state.platform) {
    return (state.manifest?.installers || []).filter((i) => i.platform === platformId);
  },
  runtimesFor(platformId = state.platform) {
    return (state.manifest?.runtimes || []).filter((r) => r.platform === platformId || r.platform === "all");
  },
  get reducedMotion() { return motionQuery.matches; },
  themes: THEMES,
  get theme() { return state.theme; },
  setTheme(id, origin) { return switchTheme(id, origin); },
  toast,
  copy,
};

/* ---------- theme loader & ViewTransition ---------- */

function loadCss(href) {
  if (document.querySelector(`link[data-theme-css="${href}"]`)) return Promise.resolve();
  return new Promise((resolve) => {
    const link = h("link", { rel: "stylesheet", href, "data-theme-css": href });
    link.addEventListener("load", resolve, { once: true });
    link.addEventListener("error", resolve, { once: true });
    document.head.append(link);
  });
}

function loadTheme(id) {
  if (!themeCache.has(id)) {
    const base = `./themes/${id}/`;
    const pending = Promise.all([
      import(`${base}index.js${BUILD}`),
      loadCss(`${base}style.css${BUILD}`),
    ])
      .then(([mod]) => mod.default)
      .catch((err) => {
        themeCache.delete(id);
        throw err;
      });
    themeCache.set(id, pending);
  }
  return themeCache.get(id);
}

function mount(id, themeMod) {
  if (state.cleanup) {
    try { state.cleanup(); } catch (err) { console.error(err); }
  }
  state.cleanup = null;
  platformListeners.clear();

  const meta = THEMES.find((t) => t.id === id) || THEMES[0];
  const root = document.documentElement;
  root.dataset.theme = meta.id;
  root.dataset.scheme = meta.scheme;
  root.style.background = meta.swatch[0];
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", meta.swatch[0]);

  app.className = `theme-root t-${meta.id}`;
  app.removeAttribute("aria-busy");
  app.replaceChildren();
  state.theme = meta.id;

  const cleanup = themeMod.mount(app, ctx);
  state.cleanup = typeof cleanup === "function" ? cleanup : null;
  syncDock();
}

async function switchTheme(id, origin) {
  if (state.switching || id === state.theme || !THEMES.some((t) => t.id === id)) return;
  state.switching = true;
  closePanel(false);
  try {
    const themeMod = await loadTheme(id);
    store.set(THEME_KEY, id);
    const url = new URL(location.href);
    url.searchParams.set("theme", id);
    history.replaceState(null, "", url);

    let swapped = false;
    const swap = () => {
      if (swapped) return;
      swapped = true;
      mount(id, themeMod);
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    };

    if (!document.startViewTransition || ctx.reducedMotion || document.hidden) {
      swap();
      return;
    }

    const x = origin?.x ?? window.innerWidth - 44;
    const y = origin?.y ?? window.innerHeight - 44;
    const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
    const transition = document.startViewTransition(swap);
    const guard = setTimeout(() => { transition.skipTransition(); swap(); }, 1300);
    try {
      await transition.updateCallbackDone;
      await transition.ready;
      document.documentElement.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        { duration: 720, easing: "cubic-bezier(.76, 0, .18, 1)", pseudoElement: "::view-transition-new(root)" }
      );
      await transition.finished;
    } catch (_) {
      swap();
    } finally {
      clearTimeout(guard);
    }
  } catch (err) {
    console.error(err);
    toast("主题加载失败，请刷新重试");
  } finally {
    state.switching = false;
  }
}

/* ---------- theme switcher dock ---------- */

const toggleBtn = h("button", {
  class: "core-dock-toggle",
  type: "button",
  "aria-expanded": "false",
  "aria-controls": "core-theme-panel",
  title: "切换页面风格主题",
}, icon("palette", "core-dock-icon"), h("span", { class: "core-dock-label" }, "主题"));

const optionButtons = THEMES.map((theme) =>
  h("button", {
    class: "core-theme-option",
    type: "button",
    "data-theme-id": theme.id,
    "aria-pressed": "false",
    onclick: (event) => {
      const rect = event.currentTarget.getBoundingClientRect();
      const fromKey = event.detail === 0;
      switchTheme(theme.id, fromKey
        ? { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 }
        : { x: event.clientX, y: event.clientY });
    },
  },
  h("span", {
    class: "core-theme-swatch",
    style: { "--a": theme.swatch[0], "--b": theme.swatch[1], "--c": theme.swatch[2] },
    "aria-hidden": "true",
  }),
  h("span", { class: "core-theme-text" },
    h("b", null, theme.name),
    h("small", null, theme.desc)
  ),
  icon("check", "core-theme-check"))
);

const panel = h("div", {
  class: "core-theme-panel",
  id: "core-theme-panel",
  role: "dialog",
  "aria-label": "选择页面主题",
  hidden: true,
},
h("div", { class: "core-theme-head" },
  h("p", null, "选择主题"),
  h("span", null, `${THEMES.length} 套独立设计`)
),
h("div", { class: "core-theme-list" }, optionButtons),
h("p", { class: "core-theme-hint" }, "每套主题都有截然不同的交互与动效，但安装包与校验完全一致。网址后加 ?theme=id 可直达指定主题。"));

const dock = h("aside", { class: "core-dock", "aria-label": "页面外观切换" }, panel, toggleBtn);

function syncDock() {
  optionButtons.forEach((btn) => {
    const active = btn.dataset.themeId === state.theme;
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-pressed", String(active));
  });
}

function closePanel(restoreFocus = true) {
  if (panel.hidden) return;
  panel.hidden = true;
  dock.classList.remove("is-open");
  toggleBtn.setAttribute("aria-expanded", "false");
  if (restoreFocus) toggleBtn.focus();
}

toggleBtn.addEventListener("click", () => {
  closeHint({ fly: false });
  const open = panel.hidden;
  panel.hidden = !open;
  dock.classList.toggle("is-open", open);
  dock.classList.remove("is-hinting");
  toggleBtn.setAttribute("aria-expanded", String(open));
});

document.addEventListener("pointerdown", (e) => {
  if (!panel.hidden && !dock.contains(e.target)) closePanel(false);
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    if (!panel.hidden) closePanel();
    else closeHint();
  }
});

/* ---------- first-visit interactive theme hint modal ---------- */

const HINT_MS = 9500;
const hintName = h("b", { class: "core-hint-name" });
const hintDesc = h("span", { class: "core-hint-desc" });

const hintTiles = THEMES.map((theme, i) =>
  h("button", {
    class: "core-hint-tile",
    type: "button",
    "data-theme-id": theme.id,
    style: { "--hc-a": theme.swatch[0], "--hc-b": theme.swatch[1], "--hc-c": theme.swatch[2], "--i": i },
    onclick: (event) => {
      const rect = event.currentTarget.getBoundingClientRect();
      closeHint({ fly: false });
      switchTheme(theme.id, { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 });
    },
    onpointerenter: () => showHintTheme(i, true),
    onfocus: () => showHintTheme(i, true),
  },
  h("span", { class: "core-hint-swatch", "aria-hidden": "true" }, h("i"), h("i"), h("i")),
  h("span", { class: "core-hint-tile-name" }, theme.name),
  h("span", { class: "core-hint-tag" }, "当前"))
);

const hintCard = h("div", {
  class: "core-hint-card",
  role: "dialog",
  "aria-modal": "true",
  "aria-labelledby": "core-hint-title",
},
h("button", { class: "core-hint-close", type: "button", "aria-label": "关闭提示", onclick: () => closeHint() }, icon("close")),
h("p", { class: "core-hint-kicker" }, icon("palette"), h("span", null, `${THEMES.length} 套独立交互主题`)),
h("h2", { class: "core-hint-title", id: "core-hint-title" }, "这个网站可以换六种截然不同的玩法"),
h("p", { class: "core-hint-line", "aria-live": "polite" }, hintName, hintDesc),
h("div", { class: "core-hint-grid" }, hintTiles),
h("div", { class: "core-hint-actions" },
  h("button", { class: "core-hint-primary", type: "button", onclick: () => closeHint() }, "先看当前主题"),
  h("span", { class: "core-hint-foot" }, "之后随时点击右下角炫彩「主题」按钮切换")),
h("div", { class: "core-hint-timer", "aria-hidden": "true" }, h("i")));

const hintLayer = h("div", { class: "core-hint-layer", hidden: true, style: { "--hint-ms": `${HINT_MS}ms` } },
  h("div", { class: "core-hint-backdrop", onclick: () => closeHint() }),
  hintCard);

let hintIndex = 0;
let hintTimer = 0;
let hintAutoHide = 0;
let hintLeft = HINT_MS;
let hintSince = 0;
let hintRunning = false;

function showHintTheme(i, hold = false) {
  hintIndex = i;
  const theme = THEMES[i];
  hintTiles.forEach((tile, k) => tile.classList.toggle("is-on", k === i));
  hintName.textContent = theme.name;
  hintDesc.textContent = theme.desc;
  hintCard.style.setProperty("--hint-accent", theme.swatch[2]);
  if (hold) clearInterval(hintTimer);
}

function hintResume() {
  if (hintRunning || hintLayer.hidden) return;
  hintRunning = true;
  hintSince = performance.now();
  hintAutoHide = setTimeout(() => closeHint(), hintLeft);
  hintLayer.classList.remove("is-paused");
}

function hintPause() {
  if (!hintRunning) return;
  hintRunning = false;
  clearTimeout(hintAutoHide);
  hintLeft -= performance.now() - hintSince;
  hintLayer.classList.add("is-paused");
}

hintCard.addEventListener("pointerenter", hintPause);
hintCard.addEventListener("pointerleave", hintResume);

function startHint() {
  if (state.theme == null || !panel.hidden) return;
  hintTiles.forEach((tile) => tile.classList.toggle("is-current", tile.dataset.themeId === state.theme));
  showHintTheme((THEMES.findIndex((t) => t.id === state.theme) + 1) % THEMES.length);
  hintLayer.hidden = false;
  dock.classList.add("is-hinting");
  if (!ctx.reducedMotion) {
    hintTimer = setInterval(() => showHintTheme((hintIndex + 1) % THEMES.length), 1700);
  }
  hintResume();
}

function closeHint({ fly = true } = {}) {
  if (hintLayer.hidden || hintLayer.classList.contains("is-leaving")) return;
  clearInterval(hintTimer);
  hintPause();
  store.set(HINT_DISMISSED_KEY, "1");
  hintLayer.classList.add("is-leaving");
  setTimeout(() => {
    hintLayer.hidden = true;
    hintLayer.classList.remove("is-leaving");
    if (fly) {
      toggleBtn.classList.add("is-landed");
      setTimeout(() => toggleBtn.classList.remove("is-landed"), 620);
    }
  }, fly ? 420 : 120);
}

/* ---------- boot ---------- */

async function boot() {
  const paramTheme = new URLSearchParams(location.search).get("theme");
  const savedTheme = store.get(THEME_KEY);
  const initialTheme = THEMES.some((t) => t.id === paramTheme)
    ? paramTheme
    : THEMES.some((t) => t.id === savedTheme)
      ? savedTheme
      : "studio";

  const manifestReady = fetch("./data/latest.json", { cache: "no-store" })
    .then((res) => {
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return res.json();
    })
    .then((data) => {
      state.manifest = data;
      if (data.version) {
        document.title = `AIBOX ${data.version} | 四端本地内容聚合客户端`;
      }
    })
    .catch((err) => {
      state.error = `读取版本清单失败 (${err.message})`;
    });

  const [themeMod] = await Promise.all([loadTheme(initialTheme), manifestReady]);
  document.body.append(dock, hintLayer);
  mount(initialTheme, themeMod);

  // Show multi-theme hint automatically on first visit or when ?hint is present, while keeping the rainbow glow ring active for discovery
  const forceHint = new URLSearchParams(location.search).has("hint");
  if (!paramTheme && (forceHint || !store.get(HINT_DISMISSED_KEY))) {
    setTimeout(startHint, 450);
  } else {
    dock.classList.add("is-hinting");
  }
}

boot();
