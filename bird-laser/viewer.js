'use strict';

/*
 * 3D viewer for the laser bird deterrent. Plain WebGL2, no libraries.
 * The model (assets/models/bird-laser.bin) is the CAD assembly exported from build123d,
 * delta-encoded and gzipped. Units are millimetres; pan turns around Z, tilt around Y.
 *
 * BirdLaserViewer.create(canvas, {model, labels, onState, onReady, onFail}) → {setMode, aim}
 */
window.BirdLaserViewer = (() => {
  const RAD = Math.PI / 180;
  const PAN_MAX = 175, TILT_MIN = -20, TILT_MAX = 60;           // software limits of the real head
  const VIEWS = {
    patrol:   { az: -38, el: 15, d: 1.24, tz: 74,  lift: 0, ex: 0 },
    exploded: { az: -34, el: 14, d: 2.12, tz: 222, lift: 0, ex: 1 },
    inside:   { az: -52, el: 50, d: 1.08, tz: 8,  lift: 1, ex: 0 }
  };
  const EXPLODE = { interno: 62, pcb: 62, pi: 62, tapa: 138, cabezal: 188, pan: 262, tilt: 330 };
  const LIFTED = ['tapa', 'cabezal', 'pan', 'tilt'];            // leave the frame in the inside view
  const LIFT = 900;
  const BG = [15 / 255, 61 / 255, 58 / 255];

  /* ---------- Patrol: turn, stop, look; aim and sweep when there is a bird ---------- */
  const A = [-72, 0], B = [-18, 2], C = [18, 3], AIM = [25, 7], END = [36, 12];
  const PATROL = [                                              // [seconds, from, to, phase]
    [1.5, A, A, 'look'], [1.1, A, B, 'turn'], [1.5, B, B, 'look'], [1.0, B, C, 'turn'], [1.4, C, C, 'look'],
    [.7, C, AIM, 'aim'], [2.6, AIM, END, 'laser'], [.5, END, END, 'look'],
    [1.4, END, B, 'turn'], [1.4, B, B, 'look'], [1.1, B, A, 'turn']
  ];
  const LOOP = PATROL.reduce((s, p) => s + p[0], 0);
  const ease = x => x * x * x * (x * (x * 6 - 15) + 10);
  const patrolAt = s => {
    s %= LOOP;
    for (const [len, from, to, phase] of PATROL) {
      if (s < len) {
        const k = ease(s / len), wob = phase === 'laser' ? Math.sin(s / len * Math.PI * 6) * 1.6 : 0;
        return { pan: from[0] + (to[0] - from[0]) * k + wob, tilt: from[1] + (to[1] - from[1]) * k + (phase === 'laser' ? Math.cos(s / len * Math.PI * 6) * 1.2 : 0), phase, laser: phase === 'laser' };
      }
      s -= len;
    }
    return { pan: A[0], tilt: A[1], phase: 'look', laser: false };
  };

  /* ---------- Shaders ---------- */
  const VS = `#version 300 es
in vec3 p;in vec3 n;uniform mat4 M,L,R;out vec3 N,W;out vec4 S;
void main(){W=(R*vec4(p/80.,1)).xyz;N=mat3(R)*n;S=L*vec4(W,1);gl_Position=M*vec4(W,1);}`;
  const FS = `#version 300 es
precision highp float;precision highp sampler2DShadow;
in vec3 N,W;in vec4 S;uniform vec3 c,e;uniform float floorK;uniform int mt;uniform sampler2DShadow sm;out vec4 f;
float shad(float b){vec3 q=S.xyz/S.w*.5+.5;if(q.x<0.||q.x>1.||q.y<0.||q.y>1.)return 1.;float s=0.;
for(int i=-2;i<=2;i++)for(int j=-2;j<=2;j++)s+=texture(sm,vec3(q.xy+vec2(i,j)*1.1/2048.,q.z-b));return s/25.;}
void main(){vec3 V=normalize(e-W),Ld=normalize(vec3(.45,-.5,.95));
if(floorK>0.){float s=shad(.002),r=length(W.xy)/520.;f=vec4(0,0,0,(1.-s)*.42*floorK*smoothstep(1.,.35,r));return;}
vec3 n=normalize(N);if(dot(n,V)<0.)n=-n;float d=max(dot(n,Ld),0.),s=shad(.0016);vec3 H=normalize(Ld+V);
if(mt>0){vec3 r=reflect(-V,n);float fr=pow(1.-max(dot(n,V),0.),3.),sky=smoothstep(-.1,.9,r.z),box=smoothstep(.90,.96,dot(r,normalize(vec3(.55,-.42,.72))));
if(mt==1){vec3 rt=normalize(cross(vec3(0,0,1),V)),up=cross(V,rt);
float h1=smoothstep(.984,.997,dot(n,normalize(V+up*.34-rt*.26))),h2=smoothstep(.990,.999,dot(n,normalize(V-up*.30+rt*.28))),rim=1.-smoothstep(.80,.97,dot(n,normalize(V+up*.1)));
f=vec4(vec3(.018,.026,.055)+vec3(.10,.06,.24)*rim+vec3(.02,.10,.13)*smoothstep(.93,1.,dot(n,normalize(V-up*.12)))+vec3(.80,.88,.98)*h1*.85+vec3(.42,.28,.72)*h2*.6,1);}
else f=vec4(.80,.92,.96,.07+.16*fr+.10*sky*fr+.16*box);return;}
vec3 b=pow(c,vec3(2.2)),amb=mix(vec3(.20,.24,.25),vec3(.50,.53,.54),.5+.5*n.z);
float fill=max(dot(n,normalize(vec3(-.7,.45,.25))),0.)*.16;
vec3 col=b*(amb+d*s*vec3(1.05,1.0,.93)+fill)+vec3(.16)*pow(max(dot(n,H),0.),42.)*s+vec3(.05)*pow(1.-max(dot(n,V),0.),3.);
col*=1.12;f=vec4(pow(col/(1.+col*.22),vec3(1./2.2)),1);}`;
  const FS_DEPTH = `#version 300 es
precision highp float;in vec3 N,W;in vec4 S;void main(){}`;
  const VS_DOT = `#version 300 es
in vec4 p;uniform mat4 M;uniform float k;out float a;void main(){gl_Position=M*vec4(p.xyz,1);gl_PointSize=k/gl_Position.w;a=p.w;}`;
  const FS_DOT = `#version 300 es
precision highp float;in float a;uniform vec3 c;out vec4 f;void main(){float r=length(gl_PointCoord-.5)*2.;f=vec4(c,a*smoothstep(1.,.3,r));}`;
  const VS_BEAM = `#version 300 es
in vec2 q;uniform mat4 M;uniform vec3 a,d,e;uniform float w,len;out vec2 u;
void main(){vec3 c=a+d*q.x*len,s=normalize(cross(d,e-c));u=q;gl_Position=M*vec4(c+s*q.y*w,1);}`;
  const FS_BEAM = `#version 300 es
precision highp float;in vec2 u;uniform float k;out vec4 f;
void main(){float r=abs(u.y),core=smoothstep(.16,.05,r),glow=pow(1.-r,3.)*.55,fade=1.-smoothstep(.55,1.,u.x);
f=vec4(mix(vec3(.1,1.,.28),vec3(.86,1.,.88),core),(core+glow)*fade*k);}`;

  /* ---------- Small matrix helpers (column-major) ---------- */
  const mul = (a, b) => { const o = new Float32Array(16); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) for (let k = 0; k < 4; k++) o[j * 4 + i] += a[k * 4 + i] * b[j * 4 + k]; return o; };
  const norm = a => { const l = Math.hypot(...a); return a.map(x => x / l); };
  const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const sub = (a, b) => a.map((x, i) => x - b[i]);
  const look = (e, t, u) => { const z = norm(sub(e, t)), x = norm(cross(u, z)), y = cross(z, x); return new Float32Array([x[0], y[0], z[0], 0, x[1], y[1], z[1], 0, x[2], y[2], z[2], 0, -dot(x, e), -dot(y, e), -dot(z, e), 1]); };
  const ortho = (r, n, f) => new Float32Array([1 / r, 0, 0, 0, 0, 1 / r, 0, 0, 0, 0, -2 / (f - n), 0, 0, 0, -(f + n) / (f - n), 1]);
  const persp = (y, a, n, f) => { const t = 1 / Math.tan(y / 2); return new Float32Array([t / a, 0, 0, 0, 0, t, 0, 0, 0, 0, (f + n) / (n - f), -1, 0, 0, 2 * f * n / (n - f), 0]); };
  const clamp = (x, a, b) => Math.min(b, Math.max(a, x));

  /* ---------- Model ---------- */
  const loadModel = async url => {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`model ${res.status}`);
    const buf = await new Response(res.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
    const bytes = new Uint8Array(buf), hl = new DataView(buf).getUint32(0, true);
    const head = JSON.parse(new TextDecoder().decode(bytes.subarray(4, 4 + hl)));
    let at = 4 + hl;
    const take = (n, T) => {                                    // undo the byte shuffle
      const w = T.BYTES_PER_ELEMENT, out = new Uint8Array(n * w);
      for (let j = 0; j < w; j++) for (let i = 0; i < n; i++) out[i * w + j] = bytes[at++];
      return new T(out.buffer);
    };
    head.meshes.forEach(m => {
      const dv = take(m.v * 3, Int16Array), v = new Int16Array(m.v * 3);
      for (let a = 0; a < 3; a++) for (let i = 0, p = 0; i < m.v; i++) { p += dv[a * m.v + i]; v[i * 3 + a] = p; }
      const ix = take(m.i, m.w === 2 ? Uint16Array : Uint32Array);
      for (let i = 1; i < ix.length; i++) ix[i] += ix[i - 1];
      m.vert = v; m.idx = ix;
    });
    return head;
  };

  const create = async (cv, { model, labels = [], onState = () => {}, onReady = () => {} }) => {
    if (!('DecompressionStream' in window)) throw new Error('no DecompressionStream');
    const gl = cv.getContext('webgl2', { antialias: true, alpha: false });
    if (!gl) throw new Error('no webgl2');
    const still = matchMedia('(prefers-reduced-motion: reduce)');
    const META = await loadModel(model), ZT = META.zTilt;

    const shader = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(o)); return o; };
    const program = (a, b, attrs) => {
      const p = gl.createProgram(); gl.attachShader(p, shader(gl.VERTEX_SHADER, a)); gl.attachShader(p, shader(gl.FRAGMENT_SHADER, b));
      attrs.forEach((n, i) => gl.bindAttribLocation(p, i, n)); gl.linkProgram(p);
      const u = {}; for (let i = 0; i < gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i++) { const n = gl.getActiveUniform(p, i).name; u[n] = gl.getUniformLocation(p, n); }
      return { p, u };
    };
    const MAIN = program(VS, FS, ['p', 'n']), DEPTH = program(VS, FS_DEPTH, ['p', 'n']), DOT = program(VS_DOT, FS_DOT, ['p']), BEAM = program(VS_BEAM, FS_BEAM, ['q']);
    const vao = (...bufs) => {
      const a = gl.createVertexArray(); gl.bindVertexArray(a);
      bufs.forEach(([d, size, type], i) => { gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, d, gl.STATIC_DRAW); gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, size, type, false, 0, 0); });
      return a;
    };
    const meshes = META.meshes.map(m => {
      const v = m.vert, ix = m.idx, n = new Float32Array(v.length);
      for (let t = 0; t < ix.length; t += 3) {
        const a = ix[t] * 3, b = ix[t + 1] * 3, c = ix[t + 2] * 3;
        const ux = v[b] - v[a], uy = v[b + 1] - v[a + 1], uz = v[b + 2] - v[a + 2], wx = v[c] - v[a], wy = v[c + 1] - v[a + 1], wz = v[c + 2] - v[a + 2];
        const x = uy * wz - uz * wy, y = uz * wx - ux * wz, z = ux * wy - uy * wx;
        for (const q of [a, b, c]) { n[q] += x; n[q + 1] += y; n[q + 2] += z; }
      }
      for (let i = 0; i < n.length; i += 3) { const l = Math.hypot(n[i], n[i + 1], n[i + 2]) || 1; n[i] /= l; n[i + 1] /= l; n[i + 2] /= l; }
      const a = vao([v, 3, gl.SHORT], [n, 3, gl.FLOAT]);
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, ix, gl.STATIC_DRAW);
      m.vert = m.idx = null;
      return { g: m.g, m: m.m, c: [1, 3, 5].map(i => parseInt(m.c.substr(i, 2), 16) / 255), n: m.i, t: m.w === 2 ? gl.UNSIGNED_SHORT : gl.UNSIGNED_INT, a };
    });
    const floor = vao([new Float32Array([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, -1, 0, 1, 1, 0, -1, 1, 0].map(x => x * 48000)), 3, gl.FLOAT]);
    const beam = vao([new Float32Array([0, -1, 0, 1, 1, -1, 1, 1]), 2, gl.FLOAT]);
    const NP = 200, dots = new Float32Array(NP * 4), dotBuf = gl.createBuffer(), dotVao = gl.createVertexArray();
    gl.bindVertexArray(dotVao); gl.bindBuffer(gl.ARRAY_BUFFER, dotBuf); gl.bufferData(gl.ARRAY_BUFFER, dots.byteLength, gl.DYNAMIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 4, gl.FLOAT, false, 0, 0);
    const seed = Array.from({ length: NP }, () => [Math.random(), Math.random() * 2 - 1, Math.random() * 2 - 1]);
    const FLOW = [[12, 172, 8], [12, 152, 14], [12, 138, 29], [12, 112, 31], [12, 62, 38], [6, 0, 36], [4, -50, 34], [-26, -104, 31], [-32, -138, 29], [-32, -152, 14], [-32, -176, 6]];

    const SM = 2048, tex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.DEPTH_COMPONENT24, SM, SM, 0, gl.DEPTH_COMPONENT, gl.UNSIGNED_INT, null);
    [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_COMPARE_MODE, gl.COMPARE_REF_TO_TEXTURE], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]].forEach(([a, b]) => gl.texParameteri(gl.TEXTURE_2D, a, b));
    const fbo = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, tex, 0); gl.drawBuffers([gl.NONE]); gl.bindFramebuffer(gl.FRAMEBUFFER, null);

    /* ---------- State ---------- */
    let mode = 'patrol', cam = { ...VIEWS.patrol }, goal = null, clock = 0, manual = null, dirty = true, visible = true, eye = [0, 0, 0], fwd = [1, 0, 0], VP = null;
    const pose = { pan: A[0], tilt: A[1], beam: 0 };
    const FOV = .5;

    const matrices = () => {
      const c = Math.cos(pose.pan * RAD), s = Math.sin(pose.pan * RAD), C = Math.cos(pose.tilt * RAD), S = Math.sin(pose.tilt * RAD);
      const pan = new Float32Array([c, s, 0, 0, -s, c, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]);
      const tilt = mul(pan, new Float32Array([C, 0, S, 0, 0, 1, 0, 0, -S, 0, C, 0, ZT * S, 0, ZT - ZT * C, 1]));
      const id = new Float32Array([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]), R = {};
      meshes.forEach(({ g }) => {
        if (R[g]) return;
        const m = new Float32Array(g === 'pan' ? pan : g === 'tilt' ? tilt : id);
        m[14] += (EXPLODE[g] || 0) * cam.ex + (LIFTED.includes(g) ? cam.lift * LIFT : 0);
        R[g] = m;
      });
      return R;
    };

    const draw = now => {
      const dpr = Math.min(devicePixelRatio || 1, 2), w = Math.round(cv.clientWidth * dpr), h = Math.round(cv.clientHeight * dpr);
      if (!w || !h) return;
      if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
      const R = matrices(), asp = w / h, D = cam.d * 620 * Math.max(1, 1.18 / asp), a = cam.az * RAD, e = cam.el * RAD;
      const aside = asp < 1 ? 135 * cam.ex : 0;                 // on phones the exploded view moves left to leave room for its labels
      const T = [-Math.sin(a) * aside, Math.cos(a) * aside, cam.tz];
      eye = [T[0] + D * Math.cos(e) * Math.cos(a), T[1] + D * Math.cos(e) * Math.sin(a), T[2] + D * Math.sin(e)]; fwd = norm(sub(T, eye));
      const up = cam.el > 85 ? [-Math.cos(a), -Math.sin(a), 0] : [0, 0, 1];
      VP = mul(persp(FOV, asp, 20, 5000), look(eye, T, up));
      const c0 = [0, 0, 90 + 160 * cam.ex], L = mul(ortho(260 + 130 * cam.ex, 50, 1700), look(norm([.45, -.5, .95]).map((x, i) => x * 850 + c0[i]), c0, [0, 0, 1]));
      const list = meshes.filter(m => !(cam.lift > .98 && LIFTED.includes(m.g)) && !(cam.ex > .02 && (m.g === 'cable' || m.g === 'enchufe')));
      const pass = (P, glass) => list.forEach(m => {
        if ((m.m === 2) !== glass) return;
        gl.uniformMatrix4fv(P.u.R, false, R[m.g]);
        if (P === MAIN) { gl.uniform3fv(P.u.c, m.c); gl.uniform1i(P.u.mt, m.m); }
        gl.bindVertexArray(m.a); gl.drawElements(gl.TRIANGLES, m.n, m.t, 0);
      });
      gl.enable(gl.DEPTH_TEST);
      gl.bindFramebuffer(gl.FRAMEBUFFER, fbo); gl.viewport(0, 0, SM, SM); gl.clear(gl.DEPTH_BUFFER_BIT);
      gl.useProgram(DEPTH.p); gl.uniformMatrix4fv(DEPTH.u.M, false, L); pass(DEPTH, false);
      gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, w, h); gl.clearColor(...BG, 1); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.useProgram(MAIN.p); gl.uniformMatrix4fv(MAIN.u.M, false, VP); gl.uniformMatrix4fv(MAIN.u.L, false, L); gl.uniform3fv(MAIN.u.e, eye); gl.uniform1f(MAIN.u.floorK, 0);
      pass(MAIN, false);
      gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA); gl.depthMask(false); pass(MAIN, true);
      gl.uniform1i(MAIN.u.mt, 0); gl.uniform1f(MAIN.u.floorK, 1); gl.uniformMatrix4fv(MAIN.u.R, false, new Float32Array([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1])); gl.bindVertexArray(floor); gl.drawArrays(gl.TRIANGLES, 0, 6);
      const dotK = size => size * h / (2 * Math.tan(FOV / 2));
      const putDots = (n, color, size) => {
        gl.useProgram(DOT.p); gl.uniformMatrix4fv(DOT.u.M, false, VP); gl.uniform3fv(DOT.u.c, color); gl.uniform1f(DOT.u.k, dotK(size));
        gl.bindVertexArray(dotVao); gl.bindBuffer(gl.ARRAY_BUFFER, dotBuf); gl.bufferSubData(gl.ARRAY_BUFFER, 0, dots); gl.drawArrays(gl.POINTS, 0, n);
      };
      if (cam.lift > .6) {                                      // air path between the two fans
        for (let i = 0; i < NP; i++) {
          const u = ((seed[i][0] + (still.matches ? 0 : now / 5200)) % 1) * (FLOW.length - 1), j = Math.floor(u), r = u - j;
          const sw = j > 1 && j < 8 ? (j > 2 && j < 7 ? 20 : 13) : 14, sh = j > 2 && j < 7 ? 8 : 11;
          for (let q = 0; q < 3; q++) dots[i * 4 + q] = FLOW[j][q] + (FLOW[j + 1][q] - FLOW[j][q]) * r;
          dots[i * 4] += seed[i][1] * sw; dots[i * 4 + 2] = Math.max(3, dots[i * 4 + 2] + seed[i][2] * sh);
          dots[i * 4 + 3] = .8 * (cam.lift - .6) / .4 * Math.min(1, u * 1.2, (FLOW.length - 1 - u) * 1.2);
        }
        putDots(NP, [.80, .93, .88], 3);
      }
      if (pose.beam > .01 && cam.lift < .5) {
        const m = R.tilt, [lx, ly] = META.laser, o = [0, 1, 2].map(i => m[i] * lx + m[4 + i] * ly + m[8 + i] * ZT + m[12 + i]), d = [m[0], m[1], m[2]];
        gl.blendFunc(gl.SRC_ALPHA, gl.ONE); gl.useProgram(BEAM.p); gl.uniformMatrix4fv(BEAM.u.M, false, VP);
        gl.uniform3fv(BEAM.u.a, o); gl.uniform3fv(BEAM.u.d, d); gl.uniform3fv(BEAM.u.e, eye); gl.uniform1f(BEAM.u.k, pose.beam); gl.uniform1f(BEAM.u.w, 7); gl.uniform1f(BEAM.u.len, 1500);
        gl.bindVertexArray(beam); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
        dots.set([o[0] + d[0] * 2, o[1] + d[1] * 2, o[2] + d[2] * 2, pose.beam]); putDots(1, [.2, 1, .36], 26);
      }
      gl.depthMask(true); gl.disable(gl.BLEND);
      placeLabels();
    };

    /* Labels live in the HTML (so they are translated); here they only get a position.
       data-at="x,y,z" is a fixed point. data-side="radius,z,group" sits on the right-hand edge of a part. */
    const items = labels.map(el => ({ el, mode: el.dataset.mode, at: el.dataset.at?.split(',').map(Number), side: el.dataset.side?.split(',') }));
    const placeLabels = () => items.forEach(({ el, mode: m, at, side }) => {
      const on = m === mode && (m === 'inside' ? cam.lift > .85 : cam.ex > .85);
      el.classList.toggle('is-on', on);
      if (!on) return;
      let q = at;
      if (side) { const a = cam.az * RAD, r = +side[0]; q = [-Math.sin(a) * r, Math.cos(a) * r, +side[1] + (EXPLODE[side[2]] || 0) * cam.ex]; }
      const p = [0, 1, 3].map(r => VP[r] * q[0] + VP[4 + r] * q[1] + VP[8 + r] * q[2] + VP[12 + r]);
      const W = cv.clientWidth, half = side ? 0 : el.offsetWidth / 2, x = (p[0] / p[2] * .5 + .5) * W, y = (.5 - p[1] / p[2] * .5) * cv.clientHeight;
      el.style.transform = `translate(${clamp(x - half, 6, W - el.offsetWidth - 6).toFixed(1)}px,${(y - el.offsetHeight / 2).toFixed(1)}px)`;
    });

    /* ---------- Loop: only runs while the stage is on screen ---------- */
    let last = 0, raf = 0;
    const frame = now => {
      raf = 0;
      const dt = Math.min((now - last) / 1000, .1), calm = still.matches; last = now;
      if (goal) {
        const k = calm ? 1 : 1 - Math.exp(-dt * 5);
        Object.keys(goal).forEach(q => { cam[q] += (goal[q] - cam[q]) * k; });
        if (Object.keys(goal).every(q => Math.abs(goal[q] - cam[q]) < .003)) { Object.assign(cam, goal); goal = null; }
        dirty = true;
      }
      if (!calm && mode === 'patrol' && !manual) clock += dt;
      let want = mode === 'patrol' ? patrolAt(calm ? 9.4 : clock) : { pan: 0, tilt: 0, phase: 'idle', laser: false };
      if (manual && mode === 'patrol') {
        const near = Math.hypot(manual.pan - pose.pan, manual.tilt - pose.tilt) < 1.5;
        if (near) manual.hold -= dt;
        want = { ...manual, phase: near ? 'laser' : 'aim', laser: near };
        if (manual.hold < 0 && !calm) manual = null;
      }
      const k = calm ? 1 : 1 - Math.exp(-dt * (manual ? 6 : 14));
      pose.pan += (want.pan - pose.pan) * k; pose.tilt += (want.tilt - pose.tilt) * k;
      pose.beam += ((want.laser ? 1 : 0) - pose.beam) * (calm ? 1 : 1 - Math.exp(-dt * 26));
      if (!calm || dirty) { draw(now); onState({ pan: pose.pan, tilt: pose.tilt, laser: want.laser, phase: want.phase, manual: !!manual }); }
      dirty = calm && !!goal;
      if (visible && (!calm || dirty)) raf = requestAnimationFrame(frame);
    };
    const wake = () => { dirty = true; if (visible && !raf) { last = performance.now(); raf = requestAnimationFrame(frame); } };
    new IntersectionObserver(([en]) => { visible = en.isIntersecting; if (visible) wake(); }).observe(cv);
    new ResizeObserver(wake).observe(cv);
    still.addEventListener('change', wake);

    const setMode = m => { mode = m; manual = null; goal = { ...VIEWS[m] }; if (m === 'patrol') clock = 0; wake(); };
    const aim = (pan, tilt) => { manual = { pan: clamp(pan, -PAN_MAX, PAN_MAX), tilt: clamp(tilt, TILT_MIN, TILT_MAX), hold: 2.6 }; wake(); };

    /* ---------- Input: drag turns the view, a click sends the head there ---------- */
    let drag = null;
    cv.addEventListener('pointerdown', e => { drag = { x: e.clientX, y: e.clientY, moved: 0 }; cv.setPointerCapture(e.pointerId); });
    cv.addEventListener('pointermove', e => {
      if (!drag) return;
      const dx = e.clientX - drag.x, dy = e.clientY - drag.y; drag.moved += Math.abs(dx) + Math.abs(dy);
      if (drag.moved < 6) return;
      if (goal) { goal = { d: goal.d, tz: goal.tz, lift: goal.lift, ex: goal.ex }; }
      cam.az -= dx * .4; if (e.pointerType !== 'touch') cam.el = clamp(cam.el + dy * .3, -4, 88);
      drag.x = e.clientX; drag.y = e.clientY; wake();
    });
    cv.addEventListener('pointerup', e => {
      const d = drag; drag = null;
      if (!d || d.moved >= 6 || mode !== 'patrol' || !VP) return;
      const r = cv.getBoundingClientRect(), nx = ((e.clientX - r.left) / r.width) * 2 - 1, ny = 1 - ((e.clientY - r.top) / r.height) * 2;
      const right = norm(cross(fwd, [0, 0, 1])), up = cross(right, fwd), t = Math.tan(FOV / 2), asp = r.width / r.height;
      const ray = norm([0, 1, 2].map(i => fwd[i] + right[i] * nx * t * asp + up[i] * ny * t)), head = [0, 0, ZT];
      const plane = dot(sub(head, eye), fwd) / dot(ray, fwd), hit = eye.map((x, i) => x + ray[i] * plane), off = Math.hypot(...sub(hit, head));
      const q = sub(eye.map((x, i) => x + ray[i] * (plane - .45 * off - 60)), head);   // slightly towards the viewer, so the lens stays in sight
      aim(Math.atan2(q[1], q[0]) / RAD, Math.atan2(q[2], Math.hypot(q[0], q[1])) / RAD);
    });
    cv.addEventListener('pointercancel', () => { drag = null; });
    cv.addEventListener('keydown', e => {
      const m = { ArrowLeft: ['az', -8], ArrowRight: ['az', 8], ArrowUp: ['el', 5], ArrowDown: ['el', -5] }[e.key];
      if (!m) return;
      e.preventDefault(); goal = null; cam[m[0]] += m[1]; cam.el = clamp(cam.el, -4, 88); wake();
    });

    wake(); onReady();
    return { setMode, aim, cam, wake };
  };

  return { create };
})();
