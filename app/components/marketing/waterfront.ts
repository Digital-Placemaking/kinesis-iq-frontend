// KinesisIQ Toronto v8. Keep both shaders and the 12-byte record layout
// in sync with the original waterfront image and toronto.bin.
type Draw = (bounds: DOMRect, progress: number) => void;
const vertex = `
attribute vec3 coord;
attribute vec4 tint;
attribute float phase;
uniform vec2 size,mouse,orbit;
uniform float time,scale,assembly,scroll,hero,pulseScale;
uniform vec2 fronts[7];
varying vec4 rgb;
float hash(vec2 p){return fract(sin(dot(p,vec2(41.37,24.76)))*4213.13);}
void main(){
 float d=coord.z/8.;
 // Unproject the packed screen coordinates to the Toronto reference camera.
 float k=2520./(2750.+d);
 vec2 centre=vec2(1100.,676.);
 vec2 pos=(coord.xy/32.-centre)/k;
 pos+=orbit*(d*.009);
 vec2 point=centre+pos*k;
 float seed=hash(floor(coord.xy));
 float p=phase/65535.;
 float flow=step(.5,tint.w);
 float t=time*.09+seed*6.28;
 float crest=pow(.5+.5*cos(6.283*(p*3.-time*.28)),15.);
 float wave=0.;
 if(hero>.5){
  if(tint.w>1.5){
   vec2 pulse=fronts[int(tint.w)-2];
   // A luminous centre with a softer shoulder keeps the direction of travel visible.
   float envelope=.5+.5*cos(6.2831853*(p-pulse.x)/pulse.y);
   float shoulder=envelope*envelope*envelope;
   wave=.22*shoulder+.78*pow(shoulder,4.);
  }
  crest=0.;
 }
 point.y+=flow*3.*sin(12.*p+time*.44);
 point+=vec2(sin(t*2.),cos(t))*(1.-smoothstep(0.,145.,distance(mouse,point)))*5.;
 point+=vec2(210.*sin(t*7.),420.*cos(t*5.))*pow(1.-assembly,2.)*seed;
 if(seed>.78&&(hero<.5||tint.w<1.5))point.y-=scroll*scroll*(point.y-420.-110.*sin(point.x*.009+seed*2.+time*.3));
 vec2 ndc=point/vec2(900.,500.)-1.;
 gl_Position=vec4(ndc.x,-ndc.y,0.,1.);
 float bright=.25+.65*pow(.5+.5*sin(seed*62.+time*1.4),3.)+flow*crest*1.65;
 gl_PointSize=max(1.,(tint.z/45.+flow*crest*2.+wave*3.15*pulseScale+4.*pow(seed,42.))*scale);
 vec3 col=tint.x>2.5?vec3(1.,.65,.27):mix(vec3(.18,.62,1.),vec3(.81,.93,1.),tint.x*.42);
 float light=tint.y/165.;
 float pulseLight=wave*min(.60,.34+.65*light);
 rgb=vec4(col,min(.98,bright*light+pulseLight)*smoothstep(140.,520.,point.x));
}`;
const fragment = `precision mediump float;
varying vec4 rgb;
void main(){vec2 q=gl_PointCoord-.5;gl_FragColor=vec4(rgb.rgb,rgb.a*exp(-dot(q,q)*17.));}`;
// Each ribbon uses its own speed, offset and distance between pulses.
// The same phase table drives both renderers so the light follows the curves.
const rhythms = [
  [0.087, 0.24, 0.72],
  [0.098, 0.52, 0.81],
  [0.079, 0.08, 0.83],
  [0.093, 0.37, 0.69],
  [0.071, 0.58, 0.89],
  [0.076, 0.19, 0.78],
  [0.096, 0.45, 0.76],
];

export function mountWaterfront(scene: HTMLDivElement) {
  const hero = scene.parentElement!;
  const controller = new AbortController();
  let clock = 0,
    prev = performance.now(),
    mx = 0,
    my = 0,
    px = 0,
    py = 0,
    quality = 1,
    slow = 0;
  let frame = 0,
    canvas: HTMLCanvasElement | undefined,
    draw: Draw | null = null;
  let release: (() => void) | undefined;
  const fronts = new Float32Array(rhythms.length * 2);
  function updateFronts() {
    for (let i = 0; i < rhythms.length; i++) {
      const [speed, offset, spacing] = rhythms[i];
      fronts[2 * i] = (clock * speed + offset) % spacing;
      fronts[2 * i + 1] = spacing;
    }
  }
  function renderer(canvas: HTMLCanvasElement, raw: ArrayBuffer): Draw | null {
    const gl = canvas.getContext("webgl", {
      alpha: true,
      antialias: false,
      powerPreference: "low-power",
    });
    if (!gl) return null;
    const prog = gl.createProgram();
    if (!prog) return null;
    for (const [type, src] of [
      [gl.VERTEX_SHADER, vertex],
      [gl.FRAGMENT_SHADER, fragment],
    ] as const) {
      const shader = gl.createShader(type);
      if (!shader) return null;
      gl.shaderSource(shader, src);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) return null;
      gl.attachShader(prog, shader);
      gl.deleteShader(shader);
    }
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return null;
    const buffer = gl.createBuffer();
    if (!buffer) return null;
    gl.useProgram(prog);
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    release = () => {
      gl.useProgram(null);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(prog);
    };
    // Expand unsigned x/y and signed camera depth on upload.
    const data = new DataView(raw),
      n = raw.byteLength / 12,
      vertices = new Float32Array(n * 8);
    for (let i = 0; i < n; i++) {
      const j = i * 12;
      vertices.set(
        [
          data.getUint16(j, true),
          data.getUint16(j + 2, true),
          data.getInt16(j + 4, true),
          ...new Uint8Array(raw, j + 6, 4),
          data.getUint16(j + 10, true),
        ],
        i * 8,
      );
    }
    gl.bufferData(gl.ARRAY_BUFFER, vertices, gl.STATIC_DRAW);
    for (const [key, len, offset] of [
      ["coord", 3, 0],
      ["tint", 4, 12],
      ["phase", 1, 28],
    ] as const) {
      const a = gl.getAttribLocation(prog, key);
      gl.enableVertexAttribArray(a);
      gl.vertexAttribPointer(a, len, gl.FLOAT, false, 32, offset);
    }
    gl.enable(gl.BLEND);
    gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE, gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    const loc: Record<string, WebGLUniformLocation | null> = {};
    for (const key of [
      "scale",
      "time",
      "mouse",
      "orbit",
      "assembly",
      "scroll",
      "hero",
      "pulseScale",
      "fronts[0]",
    ])
      loc[key] = gl.getUniformLocation(prog, key);
    let first: number | null = null;
    return (box, progress) => {
      if (first === null) first = clock;
      const w = Math.min(
        2800,
        Math.round(canvas.clientWidth * Math.min(devicePixelRatio, 1.65)),
      );
      if (canvas.width !== w) {
        canvas.width = w;
        canvas.height = Math.round(w / 1.8);
        gl.viewport(0, 0, w, canvas.height);
      }
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform1f(loc.hero, 1);
      const density = quality * (innerWidth < 740 ? 0.46 : 1);

      gl.uniform2fv(loc["fronts[0]"], fronts);
      // Keep the waves readable when mobile or adaptive rendering samples fewer points.
      gl.uniform1f(loc.pulseScale, Math.min(1.85, 1 / Math.sqrt(density)));
      gl.uniform1f(loc.time, clock);
      gl.uniform1f(loc.scale, w / 1800);
      gl.uniform2f(
        loc.mouse,
        (((mx + 0.5) * innerWidth - box.left) / box.width) * 1800,
        (((my + 0.5) * innerHeight - box.top) / box.height) * 1000,
      );
      gl.uniform2f(loc.orbit, px, py);
      gl.uniform1f(loc.scroll, progress);
      gl.uniform1f(loc.assembly, Math.min(1, (clock - first) * 0.68));
      gl.drawArrays(gl.POINTS, 0, Math.floor(n * density));
    };
  }
  // A subset of the same depth samples keeps the signal paths moving without WebGL.
  function lightRenderer(
    canvas: HTMLCanvasElement,
    raw: ArrayBuffer,
  ): Draw | null {
    const c = canvas.getContext("2d");
    if (!c) return null;
    const v = new DataView(raw),
      points: [number, number, number, number, number, boolean, number][] = [];
    // Cache soft particle sprites for the Canvas version of the light wave.
    const glow = ["#79d9ff", "#ffc36f"].map((col) => {
      const tile = document.createElement("canvas");
      tile.width = tile.height = 32;
      const pen = tile.getContext("2d")!,
        g = pen.createRadialGradient(16, 16, 0, 16, 16, 16);
      g.addColorStop(0, col);
      g.addColorStop(0.18, col + "ad");
      g.addColorStop(0.45, col + "29");
      g.addColorStop(1, col + "00");
      pen.fillStyle = g;
      pen.fillRect(0, 0, 32, 32);
      return tile;
    });
    for (let j = 0; j < raw.byteLength; j += 12) {
      const type = v.getUint8(j + 9);
      if (type < 2 && j % 84) continue;
      points.push([
        v.getUint16(j, true) / 32,
        v.getUint16(j + 2, true) / 32,
        v.getInt16(j + 4, true) / 8,
        type,
        v.getUint16(j + 10, true) / 65535,
        v.getUint8(j + 6) > 2,
        v.getUint8(j + 7) / 165,
      ]);
      if (points.length >= 12500) break;
    }
    let first: number | undefined;
    return (box, progress) => {
      if (first == null) first = clock;
      const k = Math.min(1.2, (canvas.clientWidth * devicePixelRatio) / 1800);
      if (canvas.width !== Math.floor(1800 * k)) {
        canvas.width = Math.floor(1800 * k);
        canvas.height = 1000 * k;
      }
      c.setTransform(k, 0, 0, k, 0, 0);
      c.clearRect(0, 0, 1800, 1000);
      const disperse = Math.max(0, 1 - (clock - first) * 0.7) ** 2,
        curX = (((mx + 0.5) * innerWidth - box.left) / box.width) * 1800,
        curY = (((my + 0.5) * innerHeight - box.top) / box.height) * 1000;
      const radius = 6.4 / Math.sqrt(quality);
      c.globalCompositeOperation = "lighter";
      for (let i = 0; i < points.length * quality; i++) {
        let [x, y] = points[i];
        const [, , d, type, t, gold, light] = points[i];
        let a;
        if (type) {
          if (type < 2) continue;
          const offset = 2 * (type - 2);
          const envelope =
            0.5 +
            0.5 *
              Math.cos(
                (2 * Math.PI * (t - fronts[offset])) / fronts[offset + 1],
              );
          const shoulder = envelope ** 3;
          const wave = 0.22 * shoulder + 0.78 * shoulder ** 4;
          a = wave * Math.min(0.54, 0.37 + 0.44 * light);
          if (a < 0.004 && !disperse) continue;
        } else {
          a = 0.42 * Math.pow(0.5 + 0.5 * Math.sin(i + clock * 1.6), 6);
          if (a < 0.055 && !disperse) continue;
        }
        const influence =
          4 * Math.max(0, 1 - Math.hypot(curX - x, curY - y) / 146);
        x +=
          px * d * 0.005 +
          Math.sin(i * 4 + clock) * (disperse * 160 + influence);
        y +=
          py * d * 0.005 +
          Math.cos(i * 8 + clock) * (disperse * 400 + influence);
        if (type) y += 3 * Math.sin(t * 12 + clock * 0.44);
        if (i % 5 === 1 && type < 2)
          y -=
            progress *
            progress *
            (y - 420 - 110 * Math.sin(x * 0.009 + i + clock * 0.3));
        c.fillStyle = gold ? "#ffca83" : "#cbecff";
        c.globalAlpha = Math.min(1, a + 0.32 * disperse);
        if (type >= 2) {
          c.drawImage(
            glow[Number(gold)],
            x - radius,
            y - radius,
            radius * 2,
            radius * 2,
          );
          continue;
        }
        const w = (i % 23 === 0 ? 3.1 : 1.3) + a;
        c.fillRect(x, y, w, w);
      }
    };
  }

  // Use a fresh canvas when a WebGL context exists but cannot link the shaders.
  function start(raw: ArrayBuffer) {
    if (controller.signal.aborted) return;
    canvas = document.createElement("canvas");
    draw = renderer(canvas, raw);
    if (!draw) {
      canvas = document.createElement("canvas");
      draw = lightRenderer(canvas, raw);
    } else {
      canvas.addEventListener(
        "webglcontextlost",
        (event) => {
          event.preventDefault();
          draw = null;
        },
        { signal: controller.signal },
      );
      canvas.addEventListener(
        "webglcontextrestored",
        () => {
          if (canvas) draw = renderer(canvas, raw);
        },
        { signal: controller.signal },
      );
    }
    scene.append(canvas);
  }

  window.addEventListener(
    "pointermove",
    (event) => {
      if (event.pointerType === "touch") return;
      mx = event.clientX / innerWidth - 0.5;
      my = event.clientY / innerHeight - 0.5;
    },
    { passive: true, signal: controller.signal },
  );

  function tick(now: number) {
    frame = requestAnimationFrame(tick);
    const dt = now - prev;
    if (dt < 30) return;
    if (dt > 60 && dt < 300 && ++slow > 18) {
      quality = Math.max(0.38, quality * 0.8);
      slow = 0;
    }
    prev = now;
    clock += Math.min(dt, 80) * 0.001;
    px += (mx - px) * 0.07;
    py += (my - py) * 0.07;
    const rect = hero.getBoundingClientRect();
    if (rect.top >= innerHeight || rect.bottom <= 0) return;
    const progress = Math.max(0, -rect.top / rect.height);
    scene.style.scale = String(1 + progress * 0.1);
    scene.style.translate = `${-px * 15}px ${-py * 9}px`;
    updateFronts();
    draw?.(scene.getBoundingClientRect(), progress);
  }

  // The unmodified waterfront stays visible while loading or if data is unavailable.
  fetch("/images/kinesisiq/toronto.bin", { signal: controller.signal })
    .then((response) => (response.ok ? response.arrayBuffer() : null))
    .then((raw) => {
      if (raw?.byteLength && raw.byteLength % 12 === 0) start(raw);
    })
    .catch(() => {});
  frame = requestAnimationFrame(tick);
  return () => {
    controller.abort();
    cancelAnimationFrame(frame);
    release?.();
    canvas?.remove();
    scene.style.removeProperty("scale");
    scene.style.removeProperty("translate");
  };
}
