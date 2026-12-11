/* logo3d.js — logo 3D girando (sin cables ni antena), sin dependencias (WebGL puro).
   Uso: <canvas data-logo3d width="480" height="480"></canvas>
        <script src="logo3d.js" defer></script>
   El tamaño del canvas (width/height) es fijo: es el que se muestra en la página. */
(function () {
  'use strict';

  // ---------- Ajustes ----------
  var CONFIG = {
    secondsPerTurn: 24,            // velocidad del giro (segundos por vuelta)
    depth: 16,                     // grosor del logo (mm del SVG)
    logo: '#141414'                // color del logo
  };

  // ---------- Vectores ----------
  function sub(a, b) { return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]; }
  function add(a, b) { return [a[0] + b[0], a[1] + b[1], a[2] + b[2]]; }
  function mul(a, s) { return [a[0] * s, a[1] * s, a[2] * s]; }
  function dot(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
  function cross(a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
  function norm(a) { var l = Math.sqrt(dot(a, a)) || 1; return [a[0] / l, a[1] / l, a[2] / l]; }
  function rgb(hex, spec) {
    var n = parseInt(hex.slice(1), 16);
    return [(n >> 16 & 255) / 255, (n >> 8 & 255) / 255, (n & 255) / 255, spec];
  }

  // ---------- Malla (triángulos sueltos: posición, normal, color) ----------
  var P = [], N = [], C = [];
  function vert(p, n, c) { P.push(p[0], p[1], p[2]); N.push(n[0], n[1], n[2]); C.push(c[0], c[1], c[2], c[3]); }
  function tri(a, b, c, na, nb, nc, col) { vert(a, na, col); vert(b, nb, col); vert(c, nc, col); }
  function quad(a, b, c, d, na, nb, nc, nd, col) { tri(a, b, c, na, nb, nc, col); tri(a, c, d, na, nc, nd, col); }

  // ---------- Contorno del logo (del SVG) ----------
  var H = 79.492;
  var SHAPES = [
    [[50, 0], [50, 27.246], [33.392, 27.246, 0, 1, [16.608, 0]]],
    [[0, 27.246], [49.823, 27.246], [66.785, 53.96, 0, 1, [0, 79.436]]],
    [[100, 52.246], [50.177, 52.246], [66.785, 53.96, 0, 1, [100, 0.055]]],
    [[50, 79.492], [50, 52.246], [33.392, 27.246, 0, 1, [83.392, 79.492]]]
  ];
  function arc(p1, p2, rx, ry, fa, fs, n) {
    var xp = (p1[0] - p2[0]) / 2, yp = (p1[1] - p2[1]) / 2;
    var num = rx * rx * ry * ry - rx * rx * yp * yp - ry * ry * xp * xp, den = rx * rx * yp * yp + ry * ry * xp * xp;
    var k = Math.sqrt(Math.max(0, num / den)) * (fa !== fs ? 1 : -1);
    var cxp = k * rx * yp / ry, cyp = -k * ry * xp / rx;
    var cx = cxp + (p1[0] + p2[0]) / 2, cy = cyp + (p1[1] + p2[1]) / 2;
    var t1 = Math.atan2((yp - cyp) / ry, (xp - cxp) / rx), t2 = Math.atan2((-yp - cyp) / ry, (-xp - cxp) / rx), dt = t2 - t1;
    if (fs && dt < 0) dt += 2 * Math.PI;
    if (!fs && dt > 0) dt -= 2 * Math.PI;
    var out = [];
    for (var i = 1; i <= n; i++) out.push([cx + rx * Math.cos(t1 + dt * i / n), cy + ry * Math.sin(t1 + dt * i / n)]);
    return out;
  }
  function area(poly) { var s = 0; for (var i = 0; i < poly.length; i++) { var a = poly[i], b = poly[(i + 1) % poly.length]; s += a[0] * b[1] - b[0] * a[1]; } return s / 2; }
  function earclip(poly) {
    var idx = poly.map(function (_, i) { return i; }), out = [], guard = 0;
    function cr(a, b, c) { return (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]); }
    while (idx.length > 3 && guard++ < 100000) {
      for (var k = 0; k < idx.length; k++) {
        var i0 = idx[(k - 1 + idx.length) % idx.length], i1 = idx[k], i2 = idx[(k + 1) % idx.length];
        var a = poly[i0], b = poly[i1], c = poly[i2];
        if (cr(a, b, c) <= 1e-9) continue;
        var inside = false;
        for (var m = 0; m < idx.length && !inside; m++) {
          var j = idx[m]; if (j === i0 || j === i1 || j === i2) continue;
          inside = cr(a, b, poly[j]) >= 0 && cr(b, c, poly[j]) >= 0 && cr(c, a, poly[j]) >= 0;
        }
        if (inside) continue;
        out.push([i0, i1, i2]); idx.splice(k, 1); break;
      }
    }
    out.push(idx.slice(0, 3));
    return out;
  }
  function extrude(poly, d, col) {
    var zf = d / 2, zb = -d / 2, fn = [0, 0, 1], bn = [0, 0, -1];
    earclip(poly).forEach(function (t) {
      var a = poly[t[0]], b = poly[t[1]], c = poly[t[2]];
      tri([a[0], a[1], zf], [b[0], b[1], zf], [c[0], c[1], zf], fn, fn, fn, col);
      tri([a[0], a[1], zb], [c[0], c[1], zb], [b[0], b[1], zb], bn, bn, bn, col);
    });
    var n = poly.length, en = [];
    for (var i = 0; i < n; i++) { var p = poly[i], q = poly[(i + 1) % n]; en.push(norm([q[1] - p[1], -(q[0] - p[0]), 0])); }
    var smooth = Math.cos(25 * Math.PI / 180);
    for (i = 0; i < n; i++) {
      var p0 = poly[i], q0 = poly[(i + 1) % n], e = en[i], ep = en[(i - 1 + n) % n], enx = en[(i + 1) % n];
      var np = dot(e, ep) > smooth ? norm(add(e, ep)) : e;      // aristas vivas, curvas suaves
      var nq = dot(e, enx) > smooth ? norm(add(e, enx)) : e;
      quad([p0[0], p0[1], zb], [q0[0], q0[1], zb], [q0[0], q0[1], zf], [p0[0], p0[1], zf], np, nq, nq, np, col);
    }
  }

  // ---------- Escena ----------
  var cLogo = rgb(CONFIG.logo, 0.55);
  SHAPES.forEach(function (s) {
    var pts = [s[0], s[1]].concat(arc(s[1], s[2][4], s[2][0], s[2][1], s[2][2], s[2][3], 96));
    var f = pts[pts.length - 1]; if (Math.abs(f[0] - pts[0][0]) + Math.abs(f[1] - pts[0][1]) < 1e-6) pts.pop();
    var poly = pts.map(function (p) { return [p[0] - 50, H / 2 - p[1]]; });
    if (area(poly) < 0) poly.reverse();
    extrude(poly, CONFIG.depth, cLogo);
  });


  // ---------- WebGL ----------
  var VS = 'attribute vec3 p;attribute vec3 n;attribute vec4 c;uniform mat4 vp;uniform mat4 m;' +
    'varying vec3 wn;varying vec3 wp;varying vec4 vc;' +
    'void main(){vec4 w=m*vec4(p,1.);wp=w.xyz;wn=(m*vec4(n,0.)).xyz;vc=c;gl_Position=vp*w;}';
  var FS = 'precision mediump float;varying vec3 wn;varying vec3 wp;varying vec4 vc;uniform vec3 cam;' +
    'vec3 lin(vec3 c){return c*c;}' +
    'void main(){vec3 N=normalize(wn);vec3 V=normalize(cam-wp);if(dot(N,V)<0.)N=-N;' +
    'vec3 base=lin(vc.rgb);float s=vc.a;' +
    'vec3 L1=normalize(vec3(-.55,.75,.6)),L2=normalize(vec3(.8,.15,.45)),L3=normalize(vec3(.1,.35,-1.));' +
    'float d=max(dot(N,L1),0.)*1.15+max(dot(N,L2),0.)*.35+.18+.12*N.y;' +
    'float sp=pow(max(dot(N,normalize(L1+V)),0.),60.)*1.4+pow(max(dot(N,normalize(L2+V)),0.),40.)*.4;' +
    'float rim=pow(1.-max(dot(N,V),0.),3.)*.55*max(dot(N,L3)+.4,0.);' +
    'vec3 R=reflect(-V,N);float env=mix(.02,.5,smoothstep(-.3,.8,R.y));float fr=.04+.96*pow(1.-max(dot(N,V),0.),5.);' +
    'vec3 col=base*d+vec3(sp*s+rim*s+env*fr*s*.6);' +
    'gl_FragColor=vec4(sqrt(col),1.);}';

  function mat4Mul(a, b) {
    var o = new Float32Array(16);
    for (var c = 0; c < 4; c++) for (var r = 0; r < 4; r++) {
      o[c * 4 + r] = a[r] * b[c * 4] + a[4 + r] * b[c * 4 + 1] + a[8 + r] * b[c * 4 + 2] + a[12 + r] * b[c * 4 + 3];
    }
    return o;
  }
  function perspective(fov, asp, near, far) {
    var f = 1 / Math.tan(fov / 2), nf = 1 / (near - far);
    return new Float32Array([f / asp, 0, 0, 0, 0, f, 0, 0, 0, 0, (far + near) * nf, -1, 0, 0, 2 * far * near * nf, 0]);
  }
  function lookAt(e, t, up) {
    var z = norm(sub(e, t)), x = norm(cross(up, z)), y = cross(z, x);
    return new Float32Array([x[0], y[0], z[0], 0, x[1], y[1], z[1], 0, x[2], y[2], z[2], 0, -dot(x, e), -dot(y, e), -dot(z, e), 1]);
  }
  function rotY(a) { var c = Math.cos(a), s = Math.sin(a); return new Float32Array([c, 0, -s, 0, 0, 1, 0, 0, s, 0, c, 0, 0, 0, 0, 1]); }

  var pos = new Float32Array(P), nor = new Float32Array(N), col = new Float32Array(C), count = P.length / 3;

  function start(cv) {
    var W = +cv.getAttribute('width') || 480, Hh = +cv.getAttribute('height') || 480;
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    cv.style.width = W + 'px'; cv.style.height = Hh + 'px';
    cv.width = Math.round(W * dpr); cv.height = Math.round(Hh * dpr);
    var gl = cv.getContext('webgl', { antialias: true, alpha: true, premultipliedAlpha: true });
    if (!gl) return;
    function sh(type, src) { var s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return s; }
    var pr = gl.createProgram();
    gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pr); gl.useProgram(pr);
    [['p', pos, 3], ['n', nor, 3], ['c', col, 4]].forEach(function (a) {
      var b = gl.createBuffer(), loc = gl.getAttribLocation(pr, a[0]);
      gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, a[1], gl.STATIC_DRAW);
      gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, a[2], gl.FLOAT, false, 0, 0);
    });
    var uVP = gl.getUniformLocation(pr, 'vp'), uM = gl.getUniformLocation(pr, 'm'), uCam = gl.getUniformLocation(pr, 'cam');
    var eye = [0, 22, 250], target = [0, 0, 0];
    gl.uniformMatrix4fv(uVP, false, mat4Mul(perspective(30 * Math.PI / 180, W / Hh, 50, 1000), lookAt(eye, target, [0, 1, 0])));
    gl.uniform3fv(uCam, eye);
    gl.enable(gl.DEPTH_TEST);
    gl.viewport(0, 0, cv.width, cv.height);
    gl.clearColor(0, 0, 0, 0);

    var still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    var visible = true, angle = -0.5, last = 0, raf = 0;
    function draw() {
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.uniformMatrix4fv(uM, false, rotY(angle));
      gl.drawArrays(gl.TRIANGLES, 0, count);
    }
    function frame(t) {
      raf = 0;
      if (last) angle += (t - last) / 1000 * Math.PI * 2 / CONFIG.secondsPerTurn;
      last = t; draw();
      if (visible && !document.hidden) raf = requestAnimationFrame(frame);
    }
    function go() { if (!still && !raf && visible && !document.hidden) { last = 0; raf = requestAnimationFrame(frame); } }
    draw();
    if ('IntersectionObserver' in window) new IntersectionObserver(function (e) { visible = e[0].isIntersecting; go(); }).observe(cv);
    document.addEventListener('visibilitychange', go);
    go();
  }
  function init() { Array.prototype.forEach.call(document.querySelectorAll('canvas[data-logo3d]'), start); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
