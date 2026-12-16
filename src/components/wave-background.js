const C = {
  deep: [0.01, 0.07, 0.06],
  mid:  [0.02, 0.22, 0.17],
  hi:   [0.08, 0.55, 0.4],
};
const v3 = (a) => `vec3(${a.map((n) => n.toFixed(3)).join(",")})`;

const VS = "attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}";
const FS = `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform vec2 uRes;uniform float uT,uE,uD;uniform vec2 uM;uniform vec3 uP;
float H(vec2 p){
 float t=uT;
 vec2 pr=mat2(.88,-.48,.48,.88)*p;
 vec2 q=pr+.32*vec2(sin(pr.y*1.6+t*.28),cos(pr.x*1.3-t*.22));
 float v=sin(q.x*1.25+q.y*.85+t*.22)*.9+sin(q.x*2.05-q.y*1.65-t*.18+1.7)*.42+sin(q.y*2.8+q.x*.55+t*.27+3.1)*.24;
 vec2 d=p-uM;float r2=dot(d,d);float r=sqrt(r2);
 v+=.6*exp(-r2*2.6);
 v+=uE*.22*sin(r*13.-t*3.2)*exp(-r*2.8);
 float pt=uT-uP.z;
 if(pt>0.&&pt<7.){float f=length(p-uP.xy)-pt*1.1;v+=.3*sin(f*16.)*exp(-abs(f)*5.)*exp(-pt*.6);}
 return v;}
void main(){
 vec2 uv=gl_FragCoord.xy/uRes;
 vec2 p=(uv-.5)*vec2(uRes.x/uRes.y,1.)*2.6;
 float e=.012;
 float h0=H(p);
 float hx=H(p+vec2(e,0.))-H(p-vec2(e,0.));
 float hy=H(p+vec2(0.,e))-H(p-vec2(0.,e));
 vec3 n=normalize(vec3(-hx,-hy,2.*e*2.2));
 vec3 L=normalize(vec3(.55,.55,.62));
 float diff=clamp(dot(n,L),0.,1.);
 vec3 Hh=normalize(L+vec3(0.,0.,1.));
 float sp=max(dot(n,Hh),0.);
 float spec=pow(sp,110.),spec2=pow(sp,12.)*.08;
 vec3 deep=${v3(C.deep)},mid=${v3(C.mid)},hi=${v3(C.hi)};
 float hh=smoothstep(-1.2,1.7,h0);
 vec3 col=mix(deep,mid,hh)*.9;
 col+=hi*pow(diff,2.6)*.45;
 col+=vec3(.8,.98,.88)*(spec*.4+spec2);
 vec2 cell=fract(gl_FragCoord.xy/(5.*uD))-.5;
 float rad=.12+.4*diff;
 float dots=smoothstep(rad+.12,rad-.12,length(cell));
 float mask=smoothstep(.08,.35,diff)*(1.-smoothstep(.55,.85,diff));
 col*=mix(1.,.5+.7*dots,mask*.75);
 col+=vec3(.03,.16,.1)*exp(-dot(p-uM,p-uM)*5.)*(.4+.6*uE);
 col*=.55+.45*smoothstep(0.,.7,uv.x);
 col*=1.-.35*pow(length(uv-.5)*1.3,2.);
 col=1.-exp(-col*1.25);
 gl_FragColor=vec4(col,1.);}`;

export function mountWaveBackground(hero, canvas) {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fail = () => { canvas.style.display = "none"; return () => {}; };
  const gl = canvas.getContext("webgl", { antialias: false, alpha: false });
  if (!gl) return fail();

  const sh = (type, src) => {
    const o = gl.createShader(type);
    gl.shaderSource(o, src);
    gl.compileShader(o);
    return gl.getShaderParameter(o, gl.COMPILE_STATUS) ? o : null;
  };
  const vs = sh(gl.VERTEX_SHADER, VS), fs = sh(gl.FRAGMENT_SHADER, FS);
  if (!vs || !fs) return fail();
  const pr = gl.createProgram();
  gl.attachShader(pr, vs); gl.attachShader(pr, fs); gl.linkProgram(pr);
  if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return fail();
  gl.useProgram(pr);

  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(pr, "a");
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  const U = {};
  ["uRes", "uT", "uE", "uD", "uM", "uP"].forEach((n) => (U[n] = gl.getUniformLocation(pr, n)));

  let W = 1, H = 1, dpr = 1, raf = 0, visible = true, destroyed = false;
  const t0 = performance.now();
  let mx = 0.72, my = 0.5, tx = 0.72, ty = 0.5, E = 0, lastMove = -9, lx = null, ly = null;
  let pulse = [0, 0, -99];

  const size = () => {
    dpr = Math.min(devicePixelRatio || 1, innerWidth < 768 ? 1 : 1.5);
    const b = hero.getBoundingClientRect();
    W = Math.max(1, b.width); H = Math.max(1, b.height);
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    gl.viewport(0, 0, canvas.width, canvas.height);
  };
  const toP = (ux, uy) => [(ux - 0.5) * (W / H) * 2.6, (uy - 0.5) * 2.6];

  const draw = (t) => {
    const m = toP(mx, my);
    gl.uniform2f(U.uRes, canvas.width, canvas.height);
    gl.uniform1f(U.uT, t); gl.uniform1f(U.uE, E); gl.uniform1f(U.uD, dpr);
    gl.uniform2f(U.uM, m[0], m[1]);
    gl.uniform3f(U.uP, pulse[0], pulse[1], pulse[2]);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };
  const loop = (now) => {
    raf = 0;
    const t = (now - t0) / 1000;
    if (t - lastMove > 2.5) { tx = 0.72 + 0.13 * Math.sin(t * 0.4); ty = 0.5 + 0.16 * Math.cos(t * 0.33); }
    mx += (tx - mx) * 0.07; my += (ty - my) * 0.07; E *= 0.94;
    draw(t);
    schedule();
  };
  const schedule = () => {
    if (!raf && visible && !document.hidden && !reduce && !destroyed) raf = requestAnimationFrame(loop);
  };

  size();
  const ro = new ResizeObserver(() => { size(); if (reduce) draw(8); });
  ro.observe(hero);
  const io = new IntersectionObserver((es) => { visible = es[0].isIntersecting; schedule(); });
  io.observe(hero);
  const onVis = () => schedule();
  document.addEventListener("visibilitychange", onVis);

  const rel = (ev) => {
    const b = hero.getBoundingClientRect();
    return [(ev.clientX - b.left) / b.width, 1 - (ev.clientY - b.top) / b.height];
  };
  const onMove = (ev) => {
    const [x, y] = rel(ev);
    if (lx !== null) E = Math.min(1, E + Math.hypot(x - lx, y - ly) * 14);
    lx = x; ly = y; tx = x; ty = y; lastMove = (performance.now() - t0) / 1000;
  };
  const onDown = (ev) => {
    const [x, y] = rel(ev), q = toP(x, y);
    pulse = [q[0], q[1], (performance.now() - t0) / 1000];
  };
  const onLeave = () => { lastMove = -9; lx = null; };

  if (reduce) {
    draw(8);
  } else {
    hero.addEventListener("pointermove", onMove);
    hero.addEventListener("pointerdown", onDown);
    hero.addEventListener("pointerleave", onLeave);
    schedule();
  }
  canvas.style.opacity = "0";
  canvas.style.transition = reduce ? "none" : "opacity 2s ease";
  requestAnimationFrame(() => (canvas.style.opacity = "1"));

  return function destroy() {
    destroyed = true;
    cancelAnimationFrame(raf);
    ro.disconnect(); io.disconnect();
    document.removeEventListener("visibilitychange", onVis);
    hero.removeEventListener("pointermove", onMove);
    hero.removeEventListener("pointerdown", onDown);
    hero.removeEventListener("pointerleave", onLeave);
  };
}
