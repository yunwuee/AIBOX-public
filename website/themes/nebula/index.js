import { LINKS, ORBIT_NODES, PLATFORMS, clamp, disposer, formatDate, formatSize, h, icon, loop } from "../../modules/kit.js";
import { createShowcase } from "../../modules/showcase.js";
import { createAiWorkbench } from "../../modules/ai-workbench.js";
import { createCapabilitiesSection, createDownloadsSection, createVerifyAndEcosystem } from "../../modules/shared.js";

const TAU = Math.PI * 2;
const VERT = "attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}";
const FRAG = `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform vec2 r;
uniform float t;
uniform vec2 m;
uniform float sc;
float hash(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);vec2 u=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1.,0.)),u.x),mix(hash(i+vec2(0.,1.)),hash(i+vec2(1.,1.)),u.x),u.y);}
float fbm(vec2 p){float v=0.,a=.5;mat2 k=mat2(.8,.6,-.6,.8);
  for(int i=0;i<5;i++){v+=a*noise(p);p=k*p*2.02;a*=.5;}return v;}
void main(){
  vec2 uv=(gl_FragCoord.xy-.5*r)/r.y;
  vec2 mm=(m-.5*r)/r.y;
  float d=length(uv-mm);
  uv+=(uv-mm)*.08*exp(-d*3.);
  vec2 p=uv*1.55+vec2(0.,sc*.0004);
  vec2 q=vec2(fbm(p+t*.03),fbm(p+vec2(5.2,1.3)-t*.024));
  vec2 w=vec2(fbm(p+2.8*q+vec2(1.7,9.2)+t*.04),fbm(p+2.8*q+vec2(8.3,2.8)-t*.028));
  float f=fbm(p+3.1*w);
  vec3 c=mix(vec3(.027,.031,.1),vec3(.34,.26,.92),clamp(f*f*2.1,0.,1.));
  c=mix(c,vec3(.22,.74,.97),clamp(length(q)*length(w)*.9-.25,0.,1.)*.75);
  c=mix(c,vec3(1.,.64,.26),clamp(w.x*.85-.3,0.,1.)*.45);
  c*=f*1.32+.18;
  vec2 cell=floor(gl_FragCoord.xy*.75);
  float h1=hash(cell);
  float star=step(.9975,h1)*(.5+.5*sin(t*(1.4+h1*3.)+h1*70.));
  c+=vec3(.92,.95,1.)*star;
  c+=vec3(.55,.5,1.)*.06*exp(-d*3.4);
  gl_FragColor=vec4(c,1.);
}`;

function createNebulaBg(canvas) {
  const gl = canvas.getContext("webgl", { antialias: false, alpha: false, depth: false, powerPreference: "low-power" });
  if (!gl) return null;
  const compile = (type, src) => {
    const s = gl.createShader(type);
    gl.shaderSource(s, src);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error("shader failed");
    return s;
  };
  try {
    const prog = gl.createProgram();
    gl.attachShader(prog, compile(gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    gl.useProgram(prog);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const pos = gl.getAttribLocation(prog, "p");
    gl.enableVertexAttribArray(pos);
    gl.vertexAttribPointer(pos, 2, gl.FLOAT, false, 0, 0);
    const u = {
      r: gl.getUniformLocation(prog, "r"),
      t: gl.getUniformLocation(prog, "t"),
      m: gl.getUniformLocation(prog, "m"),
      sc: gl.getUniformLocation(prog, "sc"),
    };
    let scale = 1;
    const pointer = { x: window.innerWidth * 0.7, y: window.innerHeight * 0.4, tx: window.innerWidth * 0.7, ty: window.innerHeight * 0.4 };
    const resize = () => {
      scale = Math.min(window.devicePixelRatio || 1, 2) * 0.55;
      canvas.width = Math.max(1, Math.ceil(window.innerWidth * scale));
      canvas.height = Math.max(1, Math.ceil(window.innerHeight * scale));
      gl.viewport(0, 0, canvas.width, canvas.height);
    };
    resize();
    return {
      pointer,
      resize,
      draw(time) {
        pointer.x += (pointer.tx - pointer.x) * 0.05;
        pointer.y += (pointer.ty - pointer.y) * 0.05;
        gl.uniform2f(u.r, canvas.width, canvas.height);
        gl.uniform1f(u.t, time);
        gl.uniform2f(u.m, pointer.x * scale, (window.innerHeight - pointer.y) * scale);
        gl.uniform1f(u.sc, window.scrollY);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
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

    const sky = h("canvas", { class: "nb-sky", "aria-hidden": "true" });
    const bg = createNebulaBg(sky);
    if (bg) {
      d.add(() => bg.destroy());
      d.on(window, "resize", bg.resize);
      d.on(window, "pointermove", (e) => { bg.pointer.tx = e.clientX; bg.pointer.ty = e.clientY; }, { passive: true });
    }

    const nav = h("header", { class: "nb-nav" },
      h("a", { class: "nb-brand", href: "#nb-top" },
        h("img", { src: "./assets/aibox-logo.png?v=0.1.60", alt: "", width: 28, height: 28 }),
        h("span", null, "AIBOX")
      ),
      h("nav", { class: "nb-nav-links", "aria-label": "星云导航" },
        h("a", { href: "#nb-screens" }, "界面星图"),
        h("a", { href: "#ai-source" }, "AI 写源"),
        h("a", { href: "#capabilities" }, "特性"),
        h("a", { href: "#downloads" }, "下载"),
        h("a", { href: LINKS.repo, target: "_blank", rel: "noreferrer" }, "GitHub")
      ),
      h("a", { class: "ab-btn ab-btn-sm ab-btn-primary", href: "#downloads" }, "获取客户端")
    );

    const orbitStage = h("div", { class: "nb-orbit-stage" });
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("class", "nb-orbit-svg");
    const backArc = document.createElementNS("http://www.w3.org/2000/svg", "path");
    backArc.setAttribute("class", "nb-orbit-ring-back");
    const frontArc = document.createElementNS("http://www.w3.org/2000/svg", "path");
    frontArc.setAttribute("class", "nb-orbit-ring-front");
    svg.append(backArc, frontArc);

    const planetNodes = ORBIT_NODES.map((n) =>
      h("button", {
        type: "button",
        class: "nb-planet",
        onclick: () => {
          const dest = n.id === "ai" ? "#ai-source" : "#nb-screens";
          document.querySelector(dest)?.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
        },
      },
      h("span", { class: "nb-planet-ic" }, icon(n.icon)),
      h("span", { class: "nb-planet-meta" }, h("b", null, n.label), h("small", null, n.sub)))
    );

    orbitStage.append(
      svg,
      h("div", { class: "nb-orbit-core" }, h("img", { src: "./assets/aibox-logo.png?v=0.1.60", alt: "AIBOX" })),
      ...planetNodes,
      h("p", { class: "nb-orbit-hint" }, "拖动旋转星轨 · 点击节点直达对应模块")
    );

    /* 3D orbital engine */
    const orbit = { angle: -Math.PI / 2, vel: 0.18, tilt: 0.38, drag: null, w: 0, h: 0 };
    const measureOrbit = () => {
      orbit.w = orbitStage.clientWidth || 520;
      orbit.h = orbitStage.clientHeight || 420;
      svg.setAttribute("viewBox", `${-orbit.w / 2} ${-orbit.h / 2} ${orbit.w} ${orbit.h}`);
    };
    const orbitObserver = typeof ResizeObserver === "function" ? new ResizeObserver(measureOrbit) : null;
    orbitObserver?.observe(orbitStage);
    d.add(() => orbitObserver?.disconnect());
    requestAnimationFrame(measureOrbit);
    d.on(window, "resize", measureOrbit);

    d.on(orbitStage, "pointerdown", (e) => {
      if (e.target.closest("button")) return;
      orbit.drag = { x: e.clientX, angle: orbit.angle, lastX: e.clientX, lastT: performance.now() };
      orbitStage.setPointerCapture?.(e.pointerId);
    });
    d.on(orbitStage, "pointermove", (e) => {
      if (!orbit.drag) return;
      const now = performance.now();
      orbit.angle = orbit.drag.angle + (e.clientX - orbit.drag.x) * 0.008;
      const dt = Math.max(8, now - orbit.drag.lastT);
      orbit.vel = clamp(((e.clientX - orbit.drag.lastX) * 0.008) / (dt / 1000), -2.5, 2.5);
      orbit.drag.lastX = e.clientX;
      orbit.drag.lastT = now;
    });
    const endDrag = () => { orbit.drag = null; };
    d.on(orbitStage, "pointerup", endDrag);
    d.on(orbitStage, "pointercancel", endDrag);

    const project = (theta, R, f) => {
      const x = R * Math.cos(theta);
      const z = R * Math.sin(theta);
      const y = -z * Math.sin(orbit.tilt);
      const depth = z * Math.cos(orbit.tilt);
      const k = f / (f + depth);
      return { x: x * k, y: y * k, k, depth };
    };

    const drawOrbit = (dt) => {
      if (!orbit.w) return;
      if (!orbit.drag && !reduced) {
        orbit.angle += orbit.vel * dt;
        orbit.vel += (0.18 - orbit.vel) * Math.min(1, dt * 1.5);
      }
      const R = Math.min(orbit.w, orbit.h) * 0.41;
      const f = R * 4.2;
      planetNodes.forEach((node, i) => {
        const p = project(orbit.angle + (i * TAU) / planetNodes.length, R, f);
        const near = clamp((R - p.depth) / (2 * R), 0, 1);
        node.style.transform = `translate(-50%, -50%) translate3d(${p.x.toFixed(1)}px, ${p.y.toFixed(1)}px, 0) scale(${(p.k * (0.82 + near * 0.18)).toFixed(3)})`;
        node.style.zIndex = String(Math.round(350 - p.depth));
        node.style.opacity = (0.4 + near * 0.6).toFixed(3);
        node.style.filter = near < 0.3 ? `blur(${((0.3 - near) * 3.5).toFixed(2)}px)` : "";
      });
      let backD = "";
      let frontD = "";
      const segs = 64;
      for (let i = 0; i <= segs; i++) {
        const a = (i / segs) * TAU;
        const p = project(a, R, f);
        const cmd = `${p.x.toFixed(1)} ${p.y.toFixed(1)}`;
        if (p.depth >= 0) backD += (backD ? " L " : "M ") + cmd;
        else frontD += (frontD ? " L " : "M ") + cmd;
      }
      backArc.setAttribute("d", backD);
      frontArc.setAttribute("d", frontD);
    };

    d.add(loop((dt, nowSec) => {
      bg?.draw(nowSec);
      drawOrbit(dt);
    }));

    const hero = h("section", { class: "nb-hero", id: "nb-top" },
      h("div", null,
        h("p", { class: "nb-badge" }, h("i"), release ? `${release.tag} · ${formatDate(release.publishedAt)}` : "四端实时同步"),
        h("h1", null, "一个盒子，装下", h("br"), "全端影音书漫。"),
        h("p", { class: "nb-lead" }, "Android、Windows、Linux 与 iOS 四端聚合客户端。让影视、小说、漫画、黑胶音乐与 AI 写源绕着你的本地数据核心运转。"),
        h("div", { class: "nb-actions" },
          h("a", { class: "ab-btn ab-btn-lg ab-btn-primary", href: featured?.url || "#downloads" },
            icon("download"),
            h("span", null, featured ? `下载 ${platLabel} 版` : "选择安装包")
          ),
          h("a", { class: "ab-btn ab-btn-lg ab-btn-quiet", href: "#nb-screens" }, "浏览界面星图")
        ),
        h("p", { class: "nb-meta" }, featured ? `${featured.file} (${formatSize(featured.size)})` : "四端独立发行")
      ),
      orbitStage
    );

    const showcase = createShowcase({
      id: "nb-screens",
      layout: "coverflow",
      variant: "nebula",
      eyebrow: "3D INTERFACE GALAXY",
      title: "界面星图：3D 扇形透视切换",
      lead: "支持鼠标点击与左右方向键切换 7 大真实核心界面，点击设备即可将其移到星图中心检视。",
    });
    const aiWorkbench = createAiWorkbench();
    const capabilities = createCapabilitiesSection();
    const downloads = createDownloadsSection(ctx);
    const [verify, ecosystem, footer] = createVerifyAndEcosystem(ctx);

    root.append(
      sky,
      nav,
      h("main", null, hero, showcase, aiWorkbench, capabilities, downloads, verify, ecosystem),
      footer
    );

    if (showcase.dispose) d.add(showcase.dispose);
    if (downloads.dispose) d.add(downloads.dispose);
    return () => d.run();
  },
};
