import { h, icon } from "./kit.js";

const pin = (n) => h("span", { class: "ab-pin", "aria-hidden": "true" }, String(n));
const line = (w) => h("i", { class: "sk-line", style: { width: w } });

function renderAnimeScreen() {
  const days = ["一", "二", "今天", "四", "五", "六", "日"];
  let activeDay = 2;
  const weekRow = h("div", { class: "sk-week", dataset: { n: 2 } }, pin(2));
  const dayButtons = days.map((d, idx) =>
    h("button", {
      type: "button",
      class: idx === activeDay ? "is-on" : "",
      onclick: () => {
        activeDay = idx;
        dayButtons.forEach((b, k) => b.classList.toggle("is-on", k === idx));
      },
    }, d)
  );
  weekRow.append(...dayButtons);

  const posters = h("div", { class: "sk-grid-3", dataset: { n: 3 } },
    pin(3),
    [12, 8, 24, 10, 6, 16].map((ep, i) =>
      h("div", { class: "sk-poster" },
        h("div", { class: "sk-poster-img" }, h("span", { class: "sk-poster-tag" }, `第 ${ep} 集`)),
        line(`${56 + (i * 11) % 30}%`)
      )
    )
  );

  return h("div", { class: "ab-sc-body" },
    h("div", { class: "sk-row", dataset: { n: 1 } },
      pin(1),
      h("span", { class: "sk-pill is-on" }, "影视 · 番剧源"),
      h("span", { class: "sk-pill" }, "季度新番"),
      h("span", { class: "sk-pill" }, "搜索")
    ),
    weekRow,
    posters,
    h("div", { class: "sk-bottom-nav", dataset: { n: 4 } },
      pin(4),
      h("span", { class: "is-on" }, "影视"),
      h("span", null, "小说"),
      h("span", null, "漫画"),
      h("span", null, "仓库"),
      h("span", null, "工具")
    )
  );
}

function renderPlayerScreen() {
  return h("div", { class: "ab-sc-body" },
    h("div", { class: "sk-video-stage" },
      h("div", { class: "sk-row", dataset: { n: 1 }, style: { paddingRight: "14px" } },
        pin(1),
        h("span", { class: "sk-pill" }, "线路 1 · HLS 1080P"),
        h("span", { class: "sk-pill is-on" }, "Anime4K · 硬解就绪")
      ),
      h("div", { class: "sk-danmaku-lane", dataset: { n: 2 }, style: { paddingRight: "14px" } },
        pin(2),
        h("i", { class: "sk-dm-bar", style: { width: "44%", marginLeft: "14%" } }),
        h("i", { class: "sk-dm-bar", style: { width: "54%", marginLeft: "34%" } })
      ),
      h("div", { class: "sk-subtitles", dataset: { n: 3 }, style: { paddingRight: "18px" } },
        pin(3),
        "双语字幕与画面 OCR 实时框选",
        h("small", null, "原文在上 · 离线神经翻译模型在后台运行")
      ),
      h("div", { dataset: { n: 4 }, style: { paddingRight: "14px" } },
        pin(4),
        h("div", { class: "sk-row", style: { marginBottom: "5px", fontSize: "10px" } },
          h("span", null, "12:08 / 24:00"),
          h("span", null, "1.25x · 弹幕开 · 软解自动回退")
        ),
        h("div", { class: "sk-progress-track" }, h("i"))
      )
    )
  );
}

function renderNovelScreen() {
  return h("div", { class: "ab-sc-body" },
    h("div", { class: "sk-novel-page" },
      h("div", { class: "sk-row", dataset: { n: 1 } },
        pin(1),
        h("span", { style: { fontSize: "10.5px", fontWeight: "700" } }, "第 42 章 · 长夜将明"),
        h("span", { class: "sk-pill" }, "换源")
      ),
      h("div", { class: "sk-novel-text", dataset: { n: 2 } },
        pin(2),
        h("p", { style: { margin: 0 } }, "柔和的纸感底色与克制对比度，让长时间阅读不易疲劳。章节缓存、翻页方向与字体缩放均按阅读习惯持久化保存。"),
        h("p", { style: { margin: 0, opacity: 0.72 } }, "目录、繁简转换与离线章节下载就近呼出，不打断当前正文阅读流。")
      ),
      h("div", { class: "sk-novel-menu", dataset: { n: 3 } },
        pin(3),
        h("span", null, "目录"),
        h("span", null, "字号 18"),
        h("span", null, "纸感浅"),
        h("span", null, "缓存全本")
      )
    )
  );
}

function renderComicScreen() {
  return h("div", { class: "ab-sc-body" },
    h("div", { dataset: { n: 1 }, style: { padding: "10px", borderRadius: "14px", background: "rgba(74,93,122,0.12)" } },
      pin(1),
      h("div", { class: "sk-row" },
        h("div", { style: { width: "48px", height: "64px", borderRadius: "8px", background: "rgba(20,25,35,0.18)" } }),
        h("div", { style: { flex: 1, display: "grid", gap: "5px" } },
          line("72%"),
          line("48%"),
          h("div", { class: "sk-row" }, h("span", { class: "sk-pill is-on" }, "连载中"), h("span", { class: "sk-pill" }, "收藏"))
        )
      )
    ),
    h("div", { class: "sk-row", dataset: { n: 2 } },
      pin(2),
      h("span", { class: "sk-pill is-on" }, "线路一"),
      h("span", { class: "sk-pill" }, "线路二"),
      h("span", { style: { marginLeft: "auto", fontSize: "10px", opacity: 0.7 } }, "正序 · 批量下载")
    ),
    h("div", { class: "sk-grid-3", dataset: { n: 3 } },
      pin(3),
      [1, 2, 3, 4, 5, 6].map((ch) =>
        h("div", { style: { padding: "8px 6px", borderRadius: "8px", background: "rgba(20,25,35,0.06)", textAlign: "center", fontSize: "10px", fontWeight: 600 } }, `第 ${ch} 话`)
      )
    ),
    h("div", { style: { marginTop: "auto", padding: "8px 10px", borderRadius: "10px", background: "rgba(201,168,106,0.16)", fontSize: "10px" }, dataset: { n: 4 } },
      pin(4),
      "内置图片预加载、防盗链请求头代理与长条/分页阅读模式切换"
    )
  );
}

function renderMusicScreen() {
  const styles = [
    { id: "vinyl", label: "黑胶" },
    { id: "cover", label: "满版封面" },
    { id: "cd", label: "光盘" },
    { id: "square", label: "方形" },
    { id: "minimal", label: "极简" },
  ];
  let currentStyle = "vinyl";
  const disc = h("div", { class: "sk-disc-art", dataset: { style: currentStyle } });
  const tabsWrap = h("div", { class: "sk-disc-tabs", dataset: { n: 1 } }, pin(1));
  const buttons = styles.map((s) =>
    h("button", {
      type: "button",
      class: `sk-disc-tab${s.id === currentStyle ? " is-on" : ""}`,
      onclick: () => {
        currentStyle = s.id;
        disc.dataset.style = s.id;
        buttons.forEach((b, idx) => b.classList.toggle("is-on", styles[idx].id === s.id));
      },
    }, s.label)
  );
  tabsWrap.append(...buttons);

  return h("div", { class: "ab-sc-body" },
    h("div", { class: "sk-music-wrap" },
      tabsWrap,
      h("div", { class: "sk-disc-stage", dataset: { n: 2 } }, pin(2), disc),
      h("div", { class: "sk-lyric-line", dataset: { n: 3 } },
        pin(3),
        h("span", null, "01:42"),
        h("span", null, "拖动歌词中线定位并点击播放"),
        h("span", null, "▶")
      ),
      h("div", { class: "sk-music-panel", dataset: { n: 4 } },
        pin(4),
        h("div", { class: "sk-row" }, h("b", null, "封面动态取色 · 无损音质"), h("span", { style: { opacity: 0.7 } }, "通知栏同步")),
        h("div", { class: "sk-progress-track" }, h("i", { style: { width: "46%", background: "#c9a86a" } }))
      )
    )
  );
}

function renderDiyScreen() {
  const presets = [
    { name: "流光精选", note: "封面动态取色", bg: "#eef2f8", ink: "#182235" },
    { name: "奶油画廊", note: "温暖图鉴卡片", bg: "#f7f3ea", ink: "#2d251b" },
    { name: "暮色影院", note: "暗夜追番优先", bg: "#1b212d", ink: "#eef2f9" },
    { name: "墨韵书斋", note: "专注小说阅读", bg: "#e8eee9", ink: "#1b2b25" },
  ];
  return h("div", { class: "ab-sc-body" },
    h("div", { class: "sk-row", dataset: { n: 1 } },
      pin(1),
      h("span", { class: "sk-pill is-on" }, "首页主题库"),
      h("span", { class: "sk-pill" }, "优先级排序")
    ),
    h("div", { class: "sk-diy-grid", dataset: { n: 2 } },
      pin(2),
      presets.map((p) =>
        h("div", { class: "sk-diy-tile", style: { background: p.bg, color: p.ink } },
          h("b", null, p.name),
          h("small", null, p.note)
        )
      )
    ),
    h("div", { style: { padding: "10px", borderRadius: "12px", background: "rgba(74,93,122,0.1)", fontSize: "10px" }, dataset: { n: 3 } },
      pin(3),
      h("b", { style: { display: "block", marginBottom: "3px" } }, "按场景自动切换"),
      "支持按横竖屏、平板桌面、深浅色与时段自动启用对应首页布局"
    ),
    h("div", { class: "sk-bottom-nav" },
      h("span", { class: "is-on" }, "首页"),
      h("span", null, "影视"),
      h("span", null, "小说"),
      h("span", null, "漫画"),
      h("span", null, "插件")
    )
  );
}

function renderIdeScreen() {
  return h("div", { class: "ab-sc-body" },
    h("div", { class: "sk-row", dataset: { n: 1 } },
      pin(1),
      h("span", { class: "sk-pill is-on" }, "源码 IDE"),
      h("span", { class: "sk-pill" }, "选择器测试"),
      h("span", { class: "sk-pill" }, "嗅探 [3]")
    ),
    h("pre", { class: "sk-code-box", dataset: { n: 2 } },
      pin(2),
      `var rule = {\n  title: '示例站点',\n  host: 'https://example.invalid',\n  searchable: 1,\n  play_parse: true,\n};`
    ),
    h("div", { style: { padding: "8px 10px", borderRadius: "10px", background: "rgba(34, 197, 94, 0.14)", fontSize: "10px", color: "#166534" }, dataset: { n: 3 } },
      pin(3),
      "CSS 选择器命中 24 条节点 · 已提取真实播放地址"
    ),
    h("div", { style: { padding: "8px 10px", borderRadius: "10px", background: "rgba(74,93,122,0.1)", fontSize: "10px" }, dataset: { n: 4 } },
      pin(4),
      "native-js 插件实时预览 · Surface / 设备尺寸 / 深浅色切换"
    )
  );
}

const SCREENS = [
  {
    id: "anime",
    group: "观看与阅读",
    label: "影视追番与周表",
    note: "番剧速报周历、多源切换与季度新番",
    desc: "主影视页聚焦多源搜索、分类筛选与番剧放送周表。界面结构以克制卡片和自适应栅格构成，不预置或展示任何第三方影视资源。",
    fresh: true,
    tint: "rgba(74, 93, 122, 0.22)",
    render: renderAnimeScreen,
    notes: [
      "顶部源切换胶囊，一键更换影视或番剧来源",
      "可点击的放送周历条，按星期查看本周新番排期",
      "自适应三列与宽屏海报布局，离线保留上次缓存",
      "支持自定义的底部/侧边导航入口，桌面手机语义统一",
    ],
  },
  {
    id: "player",
    group: "观看与阅读",
    label: "影院播放器与 OCR",
    note: "Anime4K 超分、并发弹幕与硬字幕 OCR",
    desc: "基于 media_kit 的跨平台播放器。支持多源弹幕并发搜索、双语字幕与本地画面 OCR 框选，并在硬解失败时自动切回软解。",
    landscape: true,
    dark: true,
    tint: "rgba(125, 160, 214, 0.24)",
    render: renderPlayerScreen,
    notes: [
      "线路、画质与渲染器状态胶囊，可快速切换硬解策略",
      "独立弹幕渲染层，多源搜索结果互不混排拖累",
      "本地画面 OCR 与离线神经翻译，双语层位于手势之下",
      "拖动进度条不重建播放器，硬解异常自动回退软件解码",
    ],
  },
  {
    id: "novel",
    group: "观看与阅读",
    label: "沉浸小说阅读器",
    note: "柔和纸感底色、章节缓存与进度记忆",
    desc: "专为长时间停留与单手操作打磨的小说阅读界面。默认采用柔和纸感护眼底色，正文永远保持视觉主角地位。",
    paper: true,
    tint: "rgba(201, 168, 106, 0.22)",
    render: renderNovelScreen,
    notes: [
      "顶部轻量章节指示与快速换源入口",
      "耐读字号、行距与边距控制，支持繁简转换",
      "就近呼出的目录、主题与整本缓存面板",
    ],
  },
  {
    id: "comic",
    group: "观看与阅读",
    label: "漫画连载与详情",
    note: "多线路切换、预加载与图集批量下载",
    desc: "三端重构的新版详情页采用封面取色头图与圆角内容面板，支持多线路标签、排序靠右对齐及离线章节批量下载。",
    tint: "rgba(74, 93, 122, 0.18)",
    render: renderComicScreen,
    notes: [
      "沉浸式详情头图与收藏、换源核心操作区",
      "线路切换胶囊与正倒序排序对齐",
      "章节矩阵支持单话阅读与批量离线加入下载",
      "引擎层处理防盗链请求头与图片预加载缓冲",
    ],
  },
  {
    id: "music",
    group: "音乐与个性",
    label: "黑胶音乐播放器",
    note: "5 种唱片皮肤切换与歌词拖动定位",
    desc: "支持在黑胶、满版封面、光盘、方形专辑与极简圆盘 5 种唱片样式间切换（点击上方标签即可预览），配合封面取色与通知栏控制。",
    fresh: true,
    dark: true,
    tint: "rgba(201, 168, 106, 0.24)",
    render: renderMusicScreen,
    notes: [
      "5 种唱片样式一键切换，设置页同样同步可选",
      "立体唱片旋转视觉，背景随封面动态取色",
      "拖动歌词时出现中线时间标尺，点击即刻跳转该句",
      "进度条与主控收进统一半透明面板，锁屏同步封面",
    ],
  },
  {
    id: "diy",
    group: "音乐与个性",
    label: "首页 DIY 主题库",
    note: "流光精选、奶油画廊与场景自动切换",
    desc: "内置流光精选、奶油画廊、暮色影院、墨韵书斋等多套首页主题，并可打开图层编辑器自行拖拽组件或设定按设备时段自动切换。",
    fresh: true,
    tint: "rgba(61, 107, 100, 0.2)",
    render: renderDiyScreen,
    notes: [
      "主题库管理与优先级排布，可设为默认或复制微调",
      "多套不同视觉取向的内置主题，支持随封面或壁纸取色",
      "支持按横竖屏、手机/桌面、深浅色与时段自动切换",
    ],
  },
  {
    id: "ide",
    group: "开发与扩展",
    label: "源 IDE 与视频嗅探",
    note: "源码调试、选择器验证与浏览器媒体捕获",
    desc: "专为写源与扩展玩家准备的随身工具箱。不用在文件管理器与浏览器间切来切去，改完选择器立即在客户端内验收结果。",
    tint: "rgba(74, 93, 122, 0.22)",
    render: renderIdeScreen,
    notes: [
      "源码编辑、选择器测试与 WebView 嗅探角标联动",
      "内置语法高亮编辑框，改完规则立刻保存预览",
      "实时显示 CSS/XPath 命中结果与提取链状态",
      "兼容 native-js 插件实时预览，支持深浅色与屏幕尺寸切换",
    ],
  },
];

function buildDevice(item) {
  const device = h("div", { class: `ab-device${item.landscape ? " is-land" : ""}` },
    h("span", { class: "ab-device-camera", "aria-hidden": "true" })
  );
  const screenEl = h("div", {
    class: `ab-device-screen${item.dark ? " is-dark" : ""}${item.paper ? " is-paper" : ""}`,
  });
  const statusBar = h("div", { class: "ab-status-bar", "aria-hidden": "true" },
    h("span", null, "21:41"),
    h("span", null, "AIBOX")
  );
  const mount = h("div", { style: { flex: "1", display: "flex", minHeight: "0" } }, item.render());
  screenEl.append(statusBar, mount);
  device.append(screenEl);
  return { device, screenEl, mount };
}

function buildCoverflow(body) {
  let current = 0;
  const ring = h("div", { class: "ab-flow-ring" });
  const stage = h("div", { class: "ab-flow", tabindex: "0", "aria-label": "3D 界面星图轮播，左右键或点击切换" }, ring);
  const caption = h("div", { class: "ab-flow-caption", "aria-live": "polite" });
  const dots = h("div", { class: "ab-flow-dots" });
  const devices = SCREENS.map((item, idx) => {
    const { device } = buildDevice(item);
    device.addEventListener("click", () => {
      if (idx !== current) go(idx);
    });
    ring.append(device);
    return device;
  });

  const dotButtons = SCREENS.map((item, idx) =>
    h("button", { type: "button", "aria-label": item.label, onclick: () => go(idx) })
  );
  dots.append(...dotButtons);

  function layout() {
    const w = stage.clientWidth || 900;
    const isNarrow = w < 640;
    devices.forEach((dev, i) => {
      const d = i - current;
      const ad = Math.abs(d);
      const stepX = isNarrow ? 190 : 250;
      const tx = d * stepX;
      const tz = -ad * 160;
      const ry = -Math.sign(d) * Math.min(ad, 1) * 28;
      dev.style.setProperty("--tx", `${tx}px`);
      dev.style.setProperty("--tz", `${tz}px`);
      dev.style.setProperty("--ry", `${ry}deg`);
      dev.style.opacity = ad > 2 ? "0" : String(1 - ad * 0.25);
      dev.style.zIndex = String(50 - ad);
      dev.style.pointerEvents = ad > 2 ? "none" : "";
      dev.classList.toggle("is-on", d === 0);
    });
    dotButtons.forEach((b, i) => b.classList.toggle("is-on", i === current));
  }

  function go(i) {
    current = (i + SCREENS.length) % SCREENS.length;
    const item = SCREENS[current];
    layout();
    caption.replaceChildren(
      h("p", { class: "ab-sc-kicker", style: { justifyContent: "center" } },
        `${item.group} · ${String(current + 1).padStart(2, "0")} / ${String(SCREENS.length).padStart(2, "0")}`
      ),
      h("h3", null, item.label),
      h("p", null, item.desc)
    );
  }

  stage.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") { e.preventDefault(); go(current - 1); }
    if (e.key === "ArrowRight") { e.preventDefault(); go(current + 1); }
  });

  const ro = new ResizeObserver(layout);
  ro.observe(stage);
  go(0);

  body.append(
    stage,
    h("div", { class: "ab-flow-foot" },
      h("button", { type: "button", class: "ab-pager-btn", "aria-label": "上一个", onclick: () => go(current - 1) }, icon("chevronLeft")),
      caption,
      h("button", { type: "button", class: "ab-pager-btn", "aria-label": "下一个", onclick: () => go(current + 1) }, icon("chevronRight"))
    ),
    dots
  );
  return () => ro.disconnect();
}

function buildStrip(body) {
  const track = h("div", { class: "ab-strip-track" },
    SCREENS.map((item, idx) => {
      const { device } = buildDevice(item);
      return h("figure", { class: "ab-strip-frame" },
        device,
        h("figcaption", null,
          h("b", null, `${String(idx + 1).padStart(2, "0")} · ${item.label}`),
          h("small", null, item.note)
        )
      );
    })
  );
  body.append(h("div", { class: "ab-strip", tabindex: "0", "aria-label": "胶片界面长廊，支持横向滑动" }, track));
}

export function createShowcase(opts = {}) {
  const layoutMode = opts.layout || "stage";
  const variant = opts.variant || "studio";
  const sectionId = opts.id || "screens";
  const bodyWrap = h("div");

  let disposeFn = null;

  if (layoutMode === "coverflow") {
    disposeFn = buildCoverflow(bodyWrap);
  } else if (layoutMode === "strip") {
    buildStrip(bodyWrap);
  } else {
    let activeIndex = 0;
    const groups = [...new Set(SCREENS.map((s) => s.group))];

    const viewportWrap = h("div", { class: "ab-sc-viewport-wrap" });
    const device = h("div", { class: "ab-device" },
      h("span", { class: "ab-device-camera", "aria-hidden": "true" })
    );
    const screenEl = h("div", { class: "ab-device-screen" });
    const statusBar = h("div", { class: "ab-status-bar", "aria-hidden": "true" },
      h("span", null, "21:41"),
      h("span", null, "AIBOX")
    );
    const screenMount = h("div", { style: { flex: "1", display: "flex", minHeight: "0" } });
    screenEl.append(statusBar, screenMount);
    device.append(screenEl);
    viewportWrap.append(device);

    const captionBox = h("div", { class: "ab-sc-caption", "aria-live": "polite" });
    const mainBox = h("div", { class: "ab-sc-main" }, viewportWrap, captionBox);

    const tabButtons = [];
    const list = h("div", { class: "ab-sc-list", role: "tablist", "aria-label": "客户端界面预览" },
      groups.map((groupName) => {
        const items = SCREENS.filter((s) => s.group === groupName);
        return h("div", { class: "ab-sc-group" },
          h("p", { class: "ab-sc-group-title" },
            h("span", null, groupName),
            h("span", null, String(items.length))
          ),
          h("div", { class: "ab-sc-group-items" },
            items.map((item) => {
              const idx = SCREENS.indexOf(item);
              const btn = h("button", {
                type: "button",
                role: "tab",
                class: "ab-sc-tab",
                onclick: () => select(idx),
              },
              h("span", { class: "ab-sc-tab-title" },
                opts.itemPrefix ? `${opts.itemPrefix(idx)}${item.label}` : item.label,
                item.fresh && h("span", { class: "ab-new-pill" }, "新")
              ),
              h("span", { class: "ab-sc-tab-note" }, item.note)
              );
              tabButtons[idx] = btn;
              return btn;
            })
          )
        );
      })
    );

    function highlightPin(n) {
      screenMount.querySelectorAll("[data-n]").forEach((node) => {
        node.classList.toggle("is-hot", node.dataset.n === String(n));
      });
    }

    function select(idx) {
      activeIndex = (idx + SCREENS.length) % SCREENS.length;
      const item = SCREENS[activeIndex];
      tabButtons.forEach((b, k) => b.setAttribute("aria-selected", String(k === activeIndex)));

      device.classList.toggle("is-land", Boolean(item.landscape));
      screenEl.classList.toggle("is-dark", Boolean(item.dark));
      screenEl.classList.toggle("is-paper", Boolean(item.paper));
      viewportWrap.style.setProperty("--sc-tint", item.tint || "var(--glow-a)");

      screenMount.replaceChildren(item.render());
      mainBox.classList.toggle("is-land", Boolean(item.landscape));

      const legend = h("ol", { class: "ab-sc-legend" },
        item.notes.map((txt, i) =>
          h("li", {
            onpointerenter: () => highlightPin(i + 1),
            onpointerleave: () => highlightPin(0),
          },
          h("b", null, String(i + 1)),
          h("span", null, txt)
          )
        )
      );

      const pager = h("div", { class: "ab-sc-pager" },
        h("span", { class: "ab-sc-kicker" }, "悬停下方编号条目，可高亮对应区域"),
        h("div", { class: "ab-pager-btns" },
          h("button", {
            type: "button",
            class: "ab-pager-btn",
            "aria-label": "上一个界面",
            onclick: () => select(activeIndex - 1),
          }, icon("chevronLeft")),
          h("button", {
            type: "button",
            class: "ab-pager-btn",
            "aria-label": "下一个界面",
            onclick: () => select(activeIndex + 1),
          }, icon("chevronRight"))
        )
      );

      captionBox.replaceChildren(
        h("p", { class: "ab-sc-kicker" },
          `${item.group} · ${String(activeIndex + 1).padStart(2, "0")} / ${String(SCREENS.length).padStart(2, "0")}`,
          h("span", { class: "ab-sc-kind" }, item.landscape ? "横屏布局示意" : "界面结构示意")
        ),
        h("h3", null, item.label),
        h("p", { class: "ab-sc-desc" }, item.desc),
        pager,
        legend
      );
    }

    select(0);
    bodyWrap.append(h("div", { class: "ab-sc-stage" }, list, mainBox));
  }

  const section = h("section", {
    class: `ab-section ab-wrap ab-sc-${variant}`,
    id: sectionId,
    "aria-labelledby": `${sectionId}-title`,
  },
  h("div", { class: "ab-sc-header" },
    h("div", { class: "ab-head" },
      opts.eyebrow !== false && h("span", { class: "ab-eyebrow" }, opts.eyebrow || "INTERFACE PREVIEW"),
      h("h2", { id: `${sectionId}-title` }, opts.title || "七种核心界面，一眼看懂全链路体验"),
      h("p", null, opts.lead || "交互展示均采用客户端真实布局结构绘制，不嵌入或展示任何第三方影视作品海报、站源或版权画面。")
    ),
    h("ul", { class: "ab-sc-metrics" },
      h("li", null, h("b", null, "4 端"), h("span", null, "同步覆盖")),
      h("li", null, h("b", null, String(SCREENS.length)), h("span", null, "核心界面")),
      h("li", { class: "is-accent" }, h("b", null, "5 款"), h("span", null, "黑胶唱片皮肤"))
    )
  ),
  bodyWrap);

  if (disposeFn) section.dispose = disposeFn;
  return section;
}
