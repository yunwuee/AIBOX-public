// Shared data definitions, icon primitives, lifecycle helpers, and DOM builders.

export const LINKS = {
  repo: "https://github.com/yunwuee/AIBOX-public",
  releases: "https://github.com/yunwuee/AIBOX-public/releases",
  latest: "https://github.com/yunwuee/AIBOX-public/releases/latest",
  issues: "https://github.com/yunwuee/AIBOX-public/issues",
  skill: "https://github.com/yunwuee/aibox-drpy-source",
  pythonRepo: "https://github.com/yunwuee/AIBOX-python-runtime",
  rulesRepo: "https://github.com/yunwuee/aibox-rules",
  danmakuRepo: "https://github.com/yunwuee/AIBOX-danmaku-runtime",
  docsAiSource: "https://github.com/yunwuee/AIBOX-public/blob/main/docs/ai-source.md",
  docsPlugins: "https://github.com/yunwuee/AIBOX-public/blob/main/docs/plugins.md",
  docsFaq: "https://github.com/yunwuee/AIBOX-public/blob/main/docs/faq.md",
};

export const THEMES = [
  {
    id: "studio",
    name: "石墨工作室",
    desc: "明亮克制的默认风格 · 冰透玻璃与轨道拓扑",
    scheme: "light",
    swatch: ["#f4f6f9", "#141923", "#38bdf8"],
  },
  {
    id: "holo",
    name: "全息雷达",
    desc: "蜂巢脉冲网格、字符解码与扫频雷达探测",
    scheme: "dark",
    swatch: ["#030b10", "#00f0ff", "#ff2e63"],
  },
  {
    id: "nebula",
    name: "流体星云",
    desc: "WebGL 实时流体星云与可拖拽 3D 星轨",
    scheme: "dark",
    swatch: ["#07081a", "#7d74ff", "#38bdf8"],
  },
  {
    id: "quantum",
    name: "量子粒子",
    desc: "九千粒子随滚动重组成四种立体形态与冲击波",
    scheme: "dark",
    swatch: ["#02030a", "#38bdf8", "#a78bfa"],
  },
  {
    id: "terminal",
    name: "交互终端",
    desc: "真正可敲命令的 CLI 控制台与黑客数字雨",
    scheme: "dark",
    swatch: ["#040a06", "#39ff88", "#ffb000"],
  },
  {
    id: "cinema",
    name: "胶片影院",
    desc: "35mm 胶片噪点、放映光束与片单展架",
    scheme: "dark",
    swatch: ["#0d0b09", "#ece4d4", "#d4372c"],
  },
];

export const PLATFORMS = [
  {
    id: "android",
    label: "Android",
    icon: "smartphone",
    featuredId: "android-arm64",
    guide: "现代 64 位安卓手机首选 arm64-v8a；如无法确定处理器架构或使用模拟器，可切换至通用版或 x86_64。",
  },
  {
    id: "windows",
    label: "Windows",
    icon: "monitor",
    featuredId: "windows-setup",
    guide: "提供标准 Inno Setup 安装向导；首次启动可自定义数据目录，后续支持在设置中一键迁移到其他硬盘。",
  },
  {
    id: "linux",
    label: "Linux",
    icon: "terminal",
    featuredId: "linux-x64",
    guide: "基于 Ubuntu 24.04 x64 构建，解压后运行 bundle/aibox；需系统具备 GTK 3、ALSA、PulseAudio 与 glibc 2.38+。",
  },
  {
    id: "ios",
    label: "iOS",
    icon: "tablet",
    featuredId: "ios-unsigned",
    guide: "提供未签名 IPA 文件，需使用个人开发者证书或常用侧载工具完成签名后安装到 iPhone 或 iPad。",
  },
];

export const ORBIT_NODES = [
  { id: "video", label: "影视追番", sub: "多源与弹幕", icon: "film", x: "50%", y: "13%" },
  { id: "novel", label: "小说阅读", sub: "纸感与书架", icon: "book", x: "83%", y: "29%" },
  { id: "comic", label: "漫画连载", sub: "图集与缓存", icon: "image", x: "86%", y: "67%" },
  { id: "music", label: "黑胶音乐", sub: "唱片与歌词", icon: "disc", x: "66%", y: "88%" },
  { id: "ai", label: "AI 写源", sub: "三级实测", icon: "sparkles", x: "33%", y: "88%", warm: true },
  { id: "sniffer", label: "网页嗅探", sub: "直链提取", icon: "compass", x: "14%", y: "67%" },
  { id: "plugins", label: "原生插件", sub: "native-js", icon: "puzzle", x: "17%", y: "29%" },
];

export const FACTS = [
  {
    title: "四端一致体验",
    text: "覆盖 Android、Windows、Linux 与 iOS。数据全部存于本地，并支持通过 WebDAV 在多台设备之间备份配置、历史与书架。",
  },
  {
    title: "AI 写源与多引擎",
    text: "内置本地 drpy-node 引擎并支持按需 Python 扩展。配合公开写源 Skill，可根据真实网页证据自动写源并跑通 L1/L2/L3 验收。",
  },
  {
    title: "数据与缓存分明",
    text: "书架、收藏、播放进度与已完成下载受到独立保护。常规清理只清除临时缓存，Windows 版支持一键迁移整个数据目录。",
  },
];

export const CAPABILITIES = [
  {
    span: "span-7",
    style: "is-anchor",
    icon: "film",
    tag: "4 大内容模块",
    title: "影视追番、小说阅读、漫画连载与黑胶音乐",
    desc: "不再在多个 App 之间来回切换。统一管理你的内容源分组与播放阅读进度，仓库页集中接管全部继续观看与离线内容。",
    pills: ["番剧周表与季度新番", "media_kit 硬解自动回退", "Anime4K 着色器", "5 种音乐唱片皮肤"],
  },
  {
    span: "span-5",
    style: "is-tinted",
    icon: "sparkles",
    tag: "AI 工作流",
    title: "让 AI 从真实网页开始写源",
    desc: "接入 aibox-drpy-source Skill，自动抓取页面并生成单文件规则，经三级验收后再导入。",
    pills: ["JS / PY / CAT / XBPQ", "L1 语法 · L2 单点 · L3 链路"],
  },
  {
    span: "span-4",
    style: "",
    icon: "subtitles",
    tag: "字幕与弹幕",
    title: "多源并发弹幕与画面 OCR",
    desc: "内置 DanDanPlay 与自建 danmu_api 接入；支持硬字幕本地画面识别、双语显示与离线神经翻译模型。",
    pills: ["并发检索互不拖累", "连续帧去重"],
  },
  {
    span: "span-4",
    style: "",
    icon: "layout",
    tag: "首页 DIY",
    title: "主题库与图层级自定义首页",
    desc: "内置流光精选、奶油画廊、墨韵书斋等主题，支持随封面取色与按横竖屏/时段自动切换。",
    pills: ["多主题自动切换", "拖拽编排组件"],
  },
  {
    span: "span-4",
    style: "",
    icon: "wrench",
    tag: "工具箱 IDE",
    title: "内置写源 IDE 与网页视频嗅探",
    desc: "集成源码高亮编辑器、CSS/XPath 选择器测试、内置浏览器媒体流嗅探与常用编解码小工具。",
    pills: ["HLS / Range 下载", "原生插件沙盒"],
  },
];

export const STEPS = [
  {
    title: "获取对应系统安装包",
    text: "选择 Android、Windows、Linux 或 iOS 下载正式发行版。需要核对文件时可一键复制 SHA-256。",
  },
  {
    title: "确认本地数据目录",
    text: "首次启动后可在设置中查看数据、缓存与下载目录。Windows 用户可将整个数据目录放到空间充足的硬盘。",
  },
  {
    title: "导入你的内容源或订阅",
    text: "在源管理器中导入个人 JS / Python 规则或订阅链接，按影视、小说、漫画分类整理并开启调试。",
  },
  {
    title: "按需扩展工具与插件",
    text: "搭配 AI 写源 Skill 生成新源，或启用 native-js 插件与 WebDAV 云端备份，打造顺手的内容盒子。",
  },
];

export const ECOSYSTEM = [
  {
    name: "aibox-drpy-source",
    title: "AI 写源 Skill",
    desc: "教 AI 读取真实页面与接口证据，自动生成、修复并完成 L1/L2/L3 验收。",
    url: LINKS.skill,
  },
  {
    name: "AIBOX-python-runtime",
    title: "按需 Python 插件",
    desc: "独立构建并自动发布的四端原生 Python 运行时插件，无需电脑预装 Python。",
    url: LINKS.pythonRepo,
  },
  {
    name: "AIBOX-danmaku-runtime",
    title: "可审计弹幕运行时",
    desc: "内置 Node 使用的透明弹幕适配与匹配模块，支持多源并发搜索与缓存。",
    url: LINKS.danmakuRepo,
  },
  {
    name: "aibox-rules",
    title: "在线源订阅仓库",
    desc: "面向订阅机制的公开结构与规则示例参考，配合应用内订阅与分组管理使用。",
    url: LINKS.rulesRepo,
  },
];

export const DISCLAIMER =
  "AIBOX 仅提供本地内容聚合客户端与源调试工具，不托管、不上传、不维护任何第三方影视、小说、漫画或音乐内容。请仅接入你有权访问的来源，并遵守当地法律法规与目标站点条款。";

const ICONS = {
  download: '<path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M5 19h14"/>',
  smartphone: '<rect x="6" y="2" width="12" height="20" rx="2.5"/><path d="M10.5 18h3"/>',
  monitor: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8"/><path d="M12 16v4"/>',
  terminal: '<rect x="3" y="4" width="18" height="16" rx="2.5"/><path d="m7 9 3 3-3 3"/><path d="M13 15h4"/>',
  tablet: '<rect x="4" y="2" width="16" height="20" rx="2.5"/><path d="M11 18h2"/>',
  film: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 4v16"/><path d="M17 4v16"/><path d="M3 12h18"/><path d="M3 8h4"/><path d="M3 16h4"/><path d="M17 8h4"/><path d="M17 16h4"/>',
  book: '<path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19v16H6.5a2.5 2.5 0 0 0 0 5H19"/>',
  image: '<rect x="3" y="4" width="18" height="16" rx="2.5"/><circle cx="8.5" cy="9.5" r="1.5"/><path d="m21 15-4.5-4.5a1.5 1.5 0 0 0-2.1 0L7 18"/>',
  disc: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="2.5"/><path d="M12 3v2"/><path d="M18.4 5.6l-1.4 1.4"/>',
  sparkles: '<path d="m12 3 1.8 4.6L18.5 9l-4.7 1.4L12 15l-1.8-4.6L5.5 9l4.7-1.4Z"/><path d="M18.5 15.5 19.3 18l2.2.7-2.2.7-.8 2.1-.8-2.1-2.2-.7 2.2-.7Z"/>',
  compass: '<circle cx="12" cy="12" r="9"/><polygon points="15.5 8.5 13.8 13.8 8.5 15.5 10.2 10.2 15.5 8.5"/>',
  puzzle: '<path d="M4 7a2 2 0 0 1 2-2h3.5a2 2 0 1 1 3 0H16a2 2 0 0 1 2 2v3.5a2 2 0 1 1 0 3V17a2 2 0 0 1-2 2h-3.5a2 2 0 1 1-3 0H6a2 2 0 0 1-2-2v-3.5a2 2 0 1 1 0-3Z"/>',
  subtitles: '<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M7 12h4"/><path d="M14 12h3"/><path d="M7 15h6"/><path d="M16 15h1"/>',
  layout: '<rect x="3" y="4" width="18" height="16" rx="2.5"/><path d="M3 10h18"/><path d="M9 10v10"/>',
  wrench: '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.1-3.1a5 5 0 0 1-6.9 6.9l-6.6 6.6a1.8 1.8 0 0 1-2.6-2.6l6.6-6.6a5 5 0 0 1 6.9-6.9Z"/>',
  palette: '<circle cx="12" cy="12" r="9"/><circle cx="9.5" cy="9.5" r="1"/><circle cx="14.5" cy="9.5" r="1"/><circle cx="8.5" cy="13.5" r="1"/><path d="M16 14.5a2.5 2.5 0 0 1-5 0v-1"/>',
  check: '<path d="m5 12.5 4.2 4.2L19 7"/>',
  copy: '<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
  arrowRight: '<path d="M5 12h14"/><path d="m13 6 6 6-6 6"/>',
  chevronLeft: '<path d="m15 18-6-6 6-6"/>',
  chevronRight: '<path d="m9 18 6-6-6-6"/>',
  shield: '<path d="M12 3 4 6.5v5.2c0 4.6 3.4 8.4 8 9.3 4.6-.9 8-4.7 8-9.3V6.5Z"/><path d="m9.5 12 2 2 3.5-3.8"/>',
  close: '<path d="M6 6l12 12"/><path d="M18 6L6 18"/>',
  play: '<polygon points="7 5 19 12 7 19 7 5" fill="currentColor" stroke="none"/>',
};

export function icon(name, cls = "") {
  const span = document.createElement("span");
  span.className = `ab-ic ${cls}`.trim();
  span.setAttribute("aria-hidden", "true");
  span.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">${ICONS[name] || ICONS.sparkles}</svg>`;
  return span;
}

export function formatSize(bytes) {
  if (!Number.isFinite(bytes)) return "";
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function formatDate(iso) {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "";
  return `${date.getFullYear()} 年 ${date.getMonth() + 1} 月 ${date.getDate()} 日`;
}

export function clamp(val, min, max) {
  return Math.max(min, Math.min(max, val));
}

export function disposer() {
  const cleanups = [];
  return {
    add(fn) {
      if (typeof fn === "function") cleanups.push(fn);
      return fn;
    },
    on(target, event, handler, opts) {
      target.addEventListener(event, handler, opts);
      cleanups.push(() => target.removeEventListener(event, handler, opts));
    },
    run() {
      while (cleanups.length) {
        try {
          cleanups.pop()();
        } catch (err) {
          console.error(err);
        }
      }
    },
  };
}

export function loop(callback) {
  let id = 0;
  let last = performance.now();
  let stopped = false;
  const tick = (now) => {
    if (stopped) return;
    const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000));
    last = now;
    callback(dt, now / 1000);
    if (!stopped) id = requestAnimationFrame(tick);
  };
  id = requestAnimationFrame(tick);
  return () => {
    stopped = true;
    cancelAnimationFrame(id);
  };
}

export function h(tag, props, ...children) {
  const el = document.createElement(tag);
  if (props) {
    for (const [key, val] of Object.entries(props)) {
      if (val == null || val === false) continue;
      if (key === "class") el.className = val;
      else if (key === "dataset") Object.assign(el.dataset, val);
      else if (key === "style" && typeof val === "object") {
        for (const [prop, v] of Object.entries(val)) {
          el.style.setProperty(prop, v);
        }
      } else if (key.startsWith("on") && typeof val === "function") {
        el.addEventListener(key.slice(2).toLowerCase(), val);
      } else {
        el.setAttribute(key, val === true ? "" : String(val));
      }
    }
  }
  const append = (item) => {
    if (item == null || item === false) return;
    if (Array.isArray(item)) item.forEach(append);
    else if (item instanceof Node) el.appendChild(item);
    else el.appendChild(document.createTextNode(String(item)));
  };
  children.forEach(append);
  return el;
}

export function detectPlatform() {
  const ua = navigator.userAgent || "";
  if (/Android/i.test(ua)) return "android";
  if (/iPhone|iPad|iPod/i.test(ua)) return "ios";
  if (/Linux/i.test(ua) && !/Android/i.test(ua)) return "linux";
  return "windows";
}

export function getFeaturedInstaller(manifest, platformId) {
  const installers = manifest?.installers || [];
  const meta = PLATFORMS.find((p) => p.id === platformId);
  if (!meta) return installers[0] || null;
  return installers.find((i) => i.id === meta.featuredId) || installers.find((i) => i.platform === platformId) || null;
}
