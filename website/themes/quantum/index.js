import { ORBIT_NODES, PLATFORMS, clamp, disposer, formatDate, h, icon, loop } from "../../modules/kit.js";
import { createShowcase } from "../../modules/showcase.js";
import { createAiWorkbench } from "../../modules/ai-workbench.js";
import { createDownloadsSection, createVerifyAndEcosystem } from "../../modules/shared.js";

const TAU = Math.PI * 2;
const HUE = { host: [1, 0.68, 0.34], media: [0.22, 0.74, 0.97], tool: [0.66, 0.54, 0.98] };

function sampleText(text, count) {
  const w = 1360;
  const hgt = 320;
  const cv = document.createElement("canvas");
  cv.width = w;
  cv.height = hgt;
  const c = cv.getContext("2d");
  c.fillStyle = "#fff";
  c.textAlign = "center";
  c.textBaseline = "middle";
  c.font = '800 185px "Segoe UI", "Helvetica Neue", Arial, sans-serif';
  const chars = [...text];
  const gap = 22;
  const widths = chars.map((ch) => c.measureText(ch).width);
  const totalW = widths.reduce((a, b) => a + b, 0) + gap * Math.max(0, chars.length - 1);
  let cursorX = (w - totalW) / 2;
  chars.forEach((ch, idx) => {
    const cw = widths[idx];
    c.fillText(ch, cursorX + cw / 2, hgt / 2 + 4);
    cursorX += cw + gap;
  });
  const data = c.getImageData(0, 0, w, hgt).data;
  const pts = [];
  for (let y = 0; y < hgt; y += 3) {
    for (let x = 0; x < w; x += 3) {
      if (data[(y * w + x) * 4 + 3] > 128) pts.push([(x - w / 2) / 360, -(y - hgt / 2) / 360]);
    }
  }
  const out = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const p = pts[(Math.random() * pts.length) | 0] || [0, 0];
    out[i * 3] = p[0] + (Math.random() - 0.5) * 0.008;
    out[i * 3 + 1] = p[1] + (Math.random() - 0.5) * 0.008;
    out[i * 3 + 2] = (Math.random() - 0.5) * 0.12;
  }
  return out;
}

function assemblyShape(count, owner) {
  const out = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const o = owner[i];
    let cx = 0;
    let cy = 0;
    let cz = 0;
    let r = 0.44;
    if (o >= 0) {
      const a = (o / ORBIT_NODES.length) * TAU - Math.PI / 2;
      cx = Math.cos(a) * 1.18;
      cy = Math.sin(a) * 0.72;
      cz = Math.sin(a) * 0.5;
      r = 0.17;
    }
    const u = Math.random() * 2 - 1;
    const t = Math.random() * TAU;
    const s = Math.sqrt(1 - u * u);
    const rr = r * Math.cbrt(Math.random() * 0.3 + 0.7);
    out[i * 3] = cx + s * Math.cos(t) * rr;
    out[i * 3 + 1] = cy + u * rr;
    out[i * 3 + 2] = cz + s * Math.sin(t) * rr;
  }
  return out;
}

function helixShape(count) {
  const out = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const k = Math.random();
    const strand = i % 3;
    const y = (k - 0.5) * 3.0;
    const a = k * TAU * 2.5;
    if (strand < 2) {
      const ph = a + strand * Math.PI;
      out[i * 3] = Math.cos(ph) * 0.52 + (Math.random() - 0.5) * 0.04;
      out[i * 3 + 1] = y;
      out[i * 3 + 2] = Math.sin(ph) * 0.52 + (Math.random() - 0.5) * 0.04;
    } else {
      const rung = Math.round(k * 42) / 42;
      const ra = rung * TAU * 2.5;
      const m = Math.random() * 2 - 1;
      out[i * 3] = Math.cos(ra) * 0.52 * m;
      out[i * 3 + 1] = (rung - 0.5) * 3.0;
      out[i * 3 + 2] = Math.sin(ra) * 0.52 * m;
    }
  }
  return out;
}

function galaxyShape(count) {
  const out = new Float32Array(count * 3);
  const arms = 4;
  for (let i = 0; i < count; i++) {
    const r = Math.pow(Math.random(), 0.7) * 1.7;
    const arm = i % arms;
    const a = (arm / arms) * TAU + r * 2.4 + (Math.random() - 0.5) * (0.5 / (r + 0.2));
    const spread = 0.08 + r * 0.06;
    out[i * 3] = Math.cos(a) * r + (Math.random() - 0.5) * spread;
    out[i * 3 + 1] = (Math.random() - 0.5) * 0.08 * (1.7 - r);
    out[i * 3 + 2] = Math.sin(a) * r + (Math.random() - 0.5) * spread;
  }
  return out;
}

const VERT = `
attribute vec3 aA;
attribute vec3 aB;
attribute vec4 aSeed;
attribute vec3 aCol;
uniform float uMix;
uniform float uTime;
uniform vec2 uRes;
uniform vec2 uRot;
uniform vec2 uMouse;
uniform float uScale;
uniform vec3 uShock;
uniform vec2 uOffset;
varying vec3 vCol;
varying float vAlpha;
mat3 rotY(float a){float c=cos(a),s=sin(a);return mat3(c,0.,-s,0.,1.,0.,s,0.,c);}
mat3 rotX(float a){float c=cos(a),s=sin(a);return mat3(1.,0.,0.,0.,c,s,0.,-s,c);}
void main(){
  float m=smoothstep(0.,1.,clamp((uMix-aSeed.x*.35)/.65,0.,1.));
  vec3 p=mix(aA,aB,m);
  float transit=sin(m*3.14159);
  p+=transit*vec3(sin(aSeed.y*40.+uTime),cos(aSeed.z*40.+uTime*1.3),sin(aSeed.w*40.))*.22;
  p+=vec3(sin(uTime*.9+aSeed.y*30.),cos(uTime*.8+aSeed.z*30.),sin(uTime*.7+aSeed.w*30.))*.006;
  p=rotY(uRot.x)*rotX(uRot.y)*p;
  float depth=p.z+3.4;
  vec2 proj=p.xy/depth*3.4;
  float aspect=uRes.x/uRes.y;
  proj*=uScale;
  proj+=uOffset;
  vec2 toM=proj-uMouse*vec2(aspect,1.);
  float dm=length(toM);
  proj+=normalize(toM+1e-5)*.12*exp(-dm*dm*18.);
  vec2 toS=proj-uShock.xy*vec2(aspect,1.);
  float ds=length(toS);
  float ring=exp(-pow((ds-uShock.z*2.2)*9.,2.))*(1.-uShock.z);
  proj+=normalize(toS+1e-5)*ring*.09;
  gl_Position=vec4(proj.x/aspect,proj.y,0.,1.);
  float size=(3.2+aSeed.w*3.2)*(3.4/depth);
  gl_PointSize=size*uRes.y/900.*(1.+ring*2.);
  vCol=aCol*(.7+.3*(1.-transit))+ring*.6;
  vAlpha=(.55+.45*aSeed.w)*clamp(1.6-depth*.25,.25,1.);
}`;

const FRAG = `
precision mediump float;
varying vec3 vCol;
varying float vAlpha;
void main(){
  vec2 d=gl_PointCoord-.5;
  float r=dot(d,d);
  if(r>.25) discard;
  float core=exp(-r*18.);
  gl_FragColor=vec4(vCol*(core*2.2+.35),(core*1.3+.2)*vAlpha);
}`;

function createField(canvas, count) {
  const gl = canvas.getContext("webgl", { antialias: false, alpha: true, premultipliedAlpha: false, depth: false, powerPreference: "high-performance" });
  if (!gl) return null;
  const shader = (type, src) => {
    const s = gl.createShader(type);
    gl.shaderSource(s, src);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error("shader");
    return s;
  };
  try {
    const prog = gl.createProgram();
    gl.attachShader(prog, shader(gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, shader(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    gl.useProgram(prog);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE);

    const buffer = (name, size, data, usage = gl.STATIC_DRAW) => {
      const buf = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      gl.bufferData(gl.ARRAY_BUFFER, data, usage);
      const loc = gl.getAttribLocation(prog, name);
      gl.enableVertexAttribArray(loc);
      gl.vertexAttribPointer(loc, size, gl.FLOAT, false, 0, 0);
      return buf;
    };
    const seeds = new Float32Array(count * 4);
    for (let i = 0; i < seeds.length; i++) seeds[i] = Math.random();
    const bufA = buffer("aA", 3, new Float32Array(count * 3), gl.DYNAMIC_DRAW);
    const bufB = buffer("aB", 3, new Float32Array(count * 3), gl.DYNAMIC_DRAW);
    buffer("aSeed", 4, seeds);
    const bufCol = buffer("aCol", 3, new Float32Array(count * 3), gl.DYNAMIC_DRAW);

    const U = {};
    for (const name of ["uMix", "uTime", "uRes", "uRot", "uMouse", "uScale", "uShock", "uOffset"]) {
      U[name] = gl.getUniformLocation(prog, name);
    }

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(window.innerWidth * dpr);
      canvas.height = Math.round(window.innerHeight * dpr);
      gl.viewport(0, 0, canvas.width, canvas.height);
    };
    resize();

    const upload = (buf, data) => {
      gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      gl.bufferSubData(gl.ARRAY_BUFFER, 0, data);
    };

    return {
      resize,
      setShapes(a, b) { upload(bufA, a); upload(bufB, b); },
      setColors(col) { upload(bufCol, col); },
      draw(u) {
        gl.clearColor(0, 0, 0, 0);
        gl.clear(gl.COLOR_BUFFER_BIT);
        gl.uniform1f(U.uMix, u.mix);
        gl.uniform1f(U.uTime, u.time);
        gl.uniform2f(U.uRes, canvas.width, canvas.height);
        gl.uniform2f(U.uRot, u.rotX, u.rotY);
        gl.uniform2f(U.uMouse, u.mx, u.my);
        gl.uniform1f(U.uScale, u.scale);
        gl.uniform3f(U.uShock, u.sx, u.sy, u.st);
        gl.uniform2f(U.uOffset, u.ox, u.oy);
        gl.drawArrays(gl.POINTS, 0, count);
      },
      destroy() { gl.getExtension("WEBGL_lose_context")?.loseContext(); },
    };
  } catch (_) {
    return null;
  }
}

export default {
  mount(root, ctx) {
    const d = disposer();
    const reduced = ctx.reducedMotion;
    const release = ctx.release;
    const featured = ctx.featuredInstaller();
    const platLabel = PLATFORMS.find((p) => p.id === ctx.platform)?.label || "客户端";
    const mobile = matchMedia("(max-width: 760px)").matches;
    const COUNT = mobile ? 4200 : 9000;

    const owner = new Int16Array(COUNT);
    const hostShare = Math.round(COUNT * 0.34);
    let cursor = 0;
    for (let i = 0; i < hostShare; i++) owner[cursor++] = -1;
    ORBIT_NODES.forEach((_, k) => {
      const n = k === ORBIT_NODES.length - 1 ? COUNT - cursor : Math.round((COUNT - hostShare) / ORBIT_NODES.length);
      for (let i = 0; i < n && cursor < COUNT; i++) owner[cursor++] = k;
    });
    while (cursor < COUNT) owner[cursor++] = -1;

    const shapes = [
      sampleText("AIBOX", COUNT),
      assemblyShape(COUNT, owner),
      helixShape(COUNT),
      galaxyShape(COUNT),
    ];

    const canvas = h("canvas", { class: "qt-field", "aria-hidden": "true" });
    const field = createField(canvas, COUNT);
    if (field) {
      d.add(() => field.destroy());
      d.on(window, "resize", field.resize);
      field.setShapes(shapes[0], shapes[1]);
    }

    const baseColors = new Float32Array(COUNT * 3);
    const paint = (hot = null) => {
      for (let i = 0; i < COUNT; i++) {
        const o = owner[i];
        const base = o < 0 ? HUE.host : o < 4 ? HUE.media : HUE.tool;
        let c = base;
        if (hot !== null) {
          c = o === hot ? [1, 0.96, 0.85] : [base[0] * 0.22, base[1] * 0.22, base[2] * 0.22];
        }
        baseColors[i * 3] = c[0];
        baseColors[i * 3 + 1] = c[1];
        baseColors[i * 3 + 2] = c[2];
      }
      field?.setColors(baseColors);
    };
    paint();

    const nav = h("header", { class: "qt-nav" },
      h("a", { class: "qt-brand", href: "#qt-s0" },
        h("img", { src: "./assets/aibox-logo.png?v=0.1.60", alt: "", width: 28, height: 28 }),
        h("span", null, "AIBOX")
      ),
      h("p", { class: "qt-nav-ver" }, release ? release.tag : "offline"),
      h("a", { class: "ab-btn ab-btn-sm ab-btn-primary", href: "#downloads" }, "获取客户端")
    );

    const railMeta = [
      { ch: "形", tip: "第一幕 · 粒子形态" },
      { ch: "构", tip: "第二幕 · 七大星团" },
      { ch: "变", tip: "第三幕 · 双螺旋引擎" },
      { ch: "域", tip: "第四幕 · 全域星系" },
    ];
    const railDots = railMeta.map((item, idx) =>
      h("button", {
        type: "button",
        class: `qt-rail-dot${idx === 0 ? " is-on" : ""}`,
        title: item.tip,
        "aria-label": item.tip,
        dataset: { tip: item.tip },
        onclick: () => document.getElementById(`qt-s${idx}`)?.scrollIntoView({ behavior: reduced ? "auto" : "smooth" }),
      }, item.ch)
    );
    const rail = h("nav", { class: "qt-rail", "aria-label": "量子幕章" }, railDots);

    const clusterKeys = ORBIT_NODES.map((n, idx) =>
      h("button", {
        type: "button",
        class: "qt-key",
        style: { "--kc": idx < 4 ? "#38bdf8" : "#a78bfa" },
        onpointerenter: () => paint(idx),
        onpointerleave: () => paint(null),
        onclick: () => paint(idx),
      }, h("i"), h("b", null, n.label), h("small", null, n.sub))
    );

    const scene = (i, ...children) =>
      h("section", { class: `qt-scene qt-s${i}`, id: `qt-s${i}` },
        h("div", { class: "qt-scene-inner" }, ...children)
      );

    const acts = [
      scene(0,
        h("p", { class: "qt-kicker" }, h("span", { class: "qt-pulse" }), release ? `${release.tag} · ${release.date}` : "版本同步"),
        h("h1", { class: "qt-h1" }, "四端聚合的", h("br"), "内容量子盒"),
        h("p", { class: "qt-lead" }, "Android、Windows、Linux 与 iOS。9000 颗粒子随你的滚动重组成四幕形态，体验全链路聚合与 AI 写源。"),
        h("div", { class: "qt-actions" },
          h("a", { class: "ab-btn ab-btn-lg ab-btn-primary", href: featured?.url || "#downloads" }, icon("download"), h("span", null, `下载 ${platLabel} 版`)),
          h("a", { class: "ab-btn ab-btn-lg ab-btn-quiet", href: "#downloads" }, "全部平台")
        ),
        h("p", { class: "qt-scroll-hint" }, "向下滚动见证粒子重组 · 点击背景触发量子冲击波")
      ),
      scene(1,
        h("p", { class: "qt-kicker" }, "第二幕 · 结构"),
        h("h2", { class: "qt-h2" }, "一个中心核心，七大能力星团"),
        h("p", { class: "qt-body" }, "影视追番、小说阅读、漫画连载、黑胶音乐、AI 写源、网页嗅探与原生插件。悬停下方标签即可点亮对应的背景粒子星团。"),
        h("div", { class: "qt-keys" }, clusterKeys)
      ),
      scene(2,
        h("p", { class: "qt-kicker" }, "第三幕 · 双螺旋引擎"),
        h("h2", { class: "qt-h2" }, "多引擎调度与声明式插件交织"),
        h("p", { class: "qt-body" }, "内置本地 drpy-node 引擎并支持按需 Python 扩展；native-js 插件通过域名白名单与沙盒隔离守护每一次调用。"),
        h("dl", { class: "qt-stats" },
          h("div", null, h("dt", null, "支持系统"), h("dd", null, "4 端")),
          h("div", null, h("dt", null, "插件契约"), h("dd", null, "V5")),
          h("div", null, h("dt", null, "验收层级"), h("dd", null, "L1-L3"))
        )
      ),
      scene(3,
        h("p", { class: "qt-kicker" }, "第四幕 · 全域星系"),
        h("h2", { class: "qt-h2" }, "数据与缓存分明，随处同步"),
        h("p", { class: "qt-body" }, "清理缓存绝不误删书架、收藏与已下载视频。配合 WebDAV 备份，把你的专属配置与阅读足迹带到每一台设备。")
      ),
    ];

    const hud = h("div", { class: "qt-hud" }, `粒子 ${COUNT.toLocaleString()} · 幕 1/4`);

    let curPair = 0;
    let spin = 0;
    let rotX = 0;
    let rotY = 0;
    let mx = 99;
    let my = 99;
    let sx = 0;
    let sy = 0;
    let st = 1;

    d.on(window, "pointermove", (e) => {
      mx = (e.clientX / window.innerWidth) * 2 - 1;
      my = -((e.clientY / window.innerHeight) * 2 - 1);
    }, { passive: true });

    d.on(window, "pointerdown", (e) => {
      if (e.target.closest("a, button, input")) return;
      sx = (e.clientX / window.innerWidth) * 2 - 1;
      sy = -((e.clientY / window.innerHeight) * 2 - 1);
      st = 0;
    });

    let fpsFrames = 0;
    let fpsLast = performance.now();
    let fpsVal = 60;

    d.add(loop((dt, nowSec) => {
      if (st < 1) st = Math.min(1, st + dt * 1.4);

      const actEls = acts;
      let progress = 0;
      if (window.scrollY > 12) {
        const vh = window.innerHeight;
        for (let i = 0; i < actEls.length; i++) {
          const rect = actEls[i].getBoundingClientRect();
          const center = rect.top + rect.height / 2;
          if (center <= vh * 0.48) {
            progress = i + clamp((vh * 0.48 - center) / Math.max(1, rect.height * 0.85), 0, 1);
          }
        }
      }
      progress = clamp(progress, 0, 2.999);
      if (!reduced) {
        spin += dt * 0.28;
        const sway = Math.sin(nowSec * 0.65) * 0.22;
        const blendSpin = clamp(progress * 2.2, 0, 1);
        rotX = sway * (1 - blendSpin) + spin * blendSpin;
        rotY = Math.sin(nowSec * 0.45) * 0.14;
      }
      const pair = Math.floor(progress);
      const mix = progress - pair;
      if (field && pair !== curPair) {
        curPair = pair;
        field.setShapes(shapes[pair], shapes[Math.min(3, pair + 1)]);
      }

      const activeAct = Math.min(3, Math.round(progress));
      railDots.forEach((dot, i) => dot.classList.toggle("is-on", i === activeAct));

      fpsFrames += 1;
      const now = performance.now();
      if (now - fpsLast >= 500) {
        fpsVal = Math.round((fpsFrames * 1000) / (now - fpsLast));
        fpsFrames = 0;
        fpsLast = now;
      }
      hud.textContent = `粒子 ${COUNT.toLocaleString()} · ${fpsVal} FPS · 幕 ${activeAct + 1}/4`;

      const vw = window.innerWidth;
      const isNarrow = vw <= 900;
      const isMedium = vw > 900 && vw <= 1280;
      field?.draw({
        mix,
        time: nowSec,
        rotX,
        rotY,
        mx,
        my,
        scale: isNarrow ? 0.56 : isMedium ? 0.54 : 0.66,
        sx,
        sy,
        st,
        ox: isNarrow ? 0 : isMedium ? 0.72 : 0.65,
        oy: 0.02,
      });
    }));

    const showcase = createShowcase({
      id: "qt-screens",
      layout: "coverflow",
      variant: "quantum",
      eyebrow: "QUANTUM PROJECTION",
      title: "七屏全息投影轮播",
      lead: "覆盖追番周表、OCR 剧场、纸感小说、漫画详情、黑胶唱片、DIY 首页与写源 IDE。",
    });
    const aiWorkbench = createAiWorkbench();
    const downloads = createDownloadsSection(ctx);
    const [verify, ecosystem, footer] = createVerifyAndEcosystem(ctx);

    root.append(
      canvas,
      nav,
      rail,
      h("main", null, ...acts, showcase, aiWorkbench, downloads, verify, ecosystem),
      footer,
      hud
    );

    if (showcase.dispose) d.add(showcase.dispose);
    if (downloads.dispose) d.add(downloads.dispose);
    return () => d.run();
  },
};
