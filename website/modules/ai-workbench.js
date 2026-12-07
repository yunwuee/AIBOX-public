import { LINKS, h, icon } from "./kit.js";

const TEMPLATES = [
  {
    id: "video",
    label: "影视番剧站",
    code: `var rule = {
  title: '示例影视源',
  host: 'https://example.invalid',
  url: '/list/fyclass-fypage.html',
  searchUrl: '/search?wd=**&pg=fypage',
  searchable: 1,
  filterable: 1,
  class_name: '番剧&电影&剧集',
  class_url: 'anime&movie&series',
  play_parse: true,
  lazy: async function (flag, id) {
    // 提取真实播放地址与必要请求头
    return { parse: 0, url: id };
  }
};`,
    checks: [
      { level: "L1", title: "静态规范检查", detail: "JS AST 语法、协议字段与模板继承合规", time: "18 ms" },
      { level: "L2", title: "单点接口实测", detail: "验证首页推荐、番剧分类列表与搜索返回", time: "210 ms" },
      { level: "L3", title: "全链路播放验收", detail: "真实分类 ID -> 作品详情 -> 拿到可播流地址", time: "440 ms" },
    ],
  },
  {
    id: "novel",
    label: "小说书源站",
    code: `var rule = {
  title: '示例小说源 [书]',
  host: 'https://example.invalid',
  url: '/sort/fyclass/fypage.html',
  searchUrl: '/search?q=**',
  searchable: 1,
  detailUrl: '/book/fyid',
  二级: {
    title: 'h1&&Text',
    tabs: '.catalog-tab&&Text',
    lists: '#chapters a'
  },
  lazy: async function (flag, id) {
    // 返回标准 novel:// 文本协议结果
    var data = { title: '正文', content: '...' };
    return { url: 'novel://' + JSON.stringify(data) };
  }
};`,
    checks: [
      { level: "L1", title: "静态规范检查", detail: "[书] 标记与 novel:// 正文返回协议检查", time: "16 ms" },
      { level: "L2", title: "书名与目录实测", detail: "抓取真实章节目录结构并校验分页完整", time: "185 ms" },
      { level: "L3", title: "首末章正文验收", detail: "实测首章与最新章正文字符编码与去噪", time: "390 ms" },
    ],
  },
  {
    id: "comic",
    label: "漫画连载站",
    code: `var rule = {
  title: '示例漫画源 [漫]',
  host: 'https://example.invalid',
  url: '/comic/fyclass-fypage',
  searchUrl: '/search?key=**',
  searchable: 1,
  lazy: async function (flag, id) {
    // 自动附加 Referer 防盗链头并输出 pics:// 图集
    var pics = ['img1.webp', 'img2.webp'].join('&&');
    return {
      url: 'pics://' + pics,
      headers: { Referer: 'https://example.invalid/' }
    };
  }
};`,
    checks: [
      { level: "L1", title: "静态规范检查", detail: "[漫] 标记、pics:// 协议与请求头字段检查", time: "15 ms" },
      { level: "L2", title: "目录与章节实测", detail: "读取真实话次列表并排查图片路径混淆", time: "225 ms" },
      { level: "L3", title: "首尾图片文件头验收", detail: "校验真实图片响应与 Referer 防盗链代理", time: "510 ms" },
    ],
  },
];

export function createAiWorkbench() {
  let activeId = "video";
  let runTimer = [];

  const codeEl = h("pre", { class: "ab-ai-code" });
  const stagesEl = h("div", { class: "ab-ai-stages" });
  const runBtn = h("button", { type: "button", class: "ab-ai-run-btn" },
    icon("sparkles"),
    h("span", null, "运行三级验收模拟")
  );

  const tabButtons = TEMPLATES.map((tpl) =>
    h("button", {
      type: "button",
      role: "tab",
      class: "ab-ai-tab",
      onclick: () => selectTemplate(tpl.id),
    }, tpl.label)
  );

  function clearTimers() {
    runTimer.forEach((t) => clearTimeout(t));
    runTimer = [];
  }

  function renderStages(tpl, phase = "idle") {
    stagesEl.replaceChildren(
      ...tpl.checks.map((c, idx) => {
        const cls =
          phase === "done" || (typeof phase === "number" && idx < phase)
            ? "ab-ai-stage is-pass"
            : typeof phase === "number" && idx === phase
              ? "ab-ai-stage is-running"
              : "ab-ai-stage";
        const status =
          phase === "done" || (typeof phase === "number" && idx < phase)
            ? `通过 · ${c.time}`
            : typeof phase === "number" && idx === phase
              ? "校验中..."
              : "待运行";
        return h("div", { class: cls },
          h("span", { class: "ab-stage-pill" }, c.level),
          h("div", { class: "ab-stage-info" },
            h("b", null, c.title),
            h("small", null, c.detail)
          ),
          h("span", { class: "ab-stage-status" }, status)
        );
      })
    );
  }

  function selectTemplate(id) {
    clearTimers();
    activeId = id;
    const tpl = TEMPLATES.find((t) => t.id === id) || TEMPLATES[0];
    tabButtons.forEach((btn, idx) => btn.setAttribute("aria-selected", String(TEMPLATES[idx].id === id)));
    codeEl.textContent = tpl.code;
    renderStages(tpl, "done");
  }

  runBtn.addEventListener("click", () => {
    clearTimers();
    const tpl = TEMPLATES.find((t) => t.id === activeId) || TEMPLATES[0];
    renderStages(tpl, 0);
    runTimer.push(setTimeout(() => renderStages(tpl, 1), 360));
    runTimer.push(setTimeout(() => renderStages(tpl, 2), 760));
    runTimer.push(setTimeout(() => renderStages(tpl, "done"), 1180));
  });

  selectTemplate("video");

  return h("section", { class: "ab-section ab-wrap", id: "ai-source", "aria-labelledby": "ai-title" },
    h("div", { class: "ab-head" },
      h("span", { class: "ab-eyebrow" }, "AI SOURCE WORKFLOW"),
      h("h2", { id: "ai-title" }, "把网页交给 AI，从取证到验收一次跑通"),
      h("p", null, "搭配公开的 aibox-drpy-source Skill，AI 不再靠猜来写规则，而是抓取真实响应并走完 L1、L2、L3 三级自动验收。")
    ),
    h("div", { class: "ab-ai-panel" },
      h("div", { class: "ab-ai-left" },
        h("div", { class: "ab-ai-tabs", role: "tablist", "aria-label": "内容站型示例" }, tabButtons),
        codeEl
      ),
      h("div", { class: "ab-ai-right" },
        h("div", { class: "ab-ai-console-head" },
          h("div", { class: "ab-ai-console-title" }, icon("shield"), h("span", null, "三级验收实测台")),
          runBtn
        ),
        stagesEl,
        h("p", { class: "ab-ai-footnote" },
          h("span", null, "演示面板仅做前端流程展示，规则模板使用 example.invalid 占位域名。"),
          h("a", { class: "ab-link", href: LINKS.skill, target: "_blank", rel: "noreferrer" }, "安装 aibox-drpy-source Skill", icon("arrowRight"))
        )
      )
    ),
    h("div", { class: "ab-engines-row" },
      h("div", { class: "ab-engine-card" },
        h("h3", null, "多引擎原生调度"),
        h("p", null, "内置本地 drpy-node 引擎，并支持 JS、Python（按需下载）、PHP、CatVod、T4 与 XBPQ 源自动识别分类。")
      ),
      h("div", { class: "ab-engine-card" },
        h("h3", null, "native-js 声明式插件"),
        h("p", null, "遵循 Manifest v2 与 Contract v5 契约。敏感权限与 allowedHosts 域名白名单隔离，只扩展界面与工作流。")
      ),
      h("div", { class: "ab-engine-card" },
        h("h3", null, "WebDAV 与数据迁移"),
        h("p", null, "书架、收藏、历史与订阅结构化同步到 WebDAV。清理缓存绝不误删已完成下载，Windows 支持整盘迁移目录。")
      )
    )
  );
}
