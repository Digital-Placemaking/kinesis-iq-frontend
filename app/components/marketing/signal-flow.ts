// Particle formations adapted from the KinesisIQ Toronto Site, version 8.
// All coordinates are normalized so the same particles survive a resize.
const clamp = (value: number) => Math.min(1, Math.max(0, value));
const smooth = (value: number) => {
  const t = clamp(value);
  return t * t * (3 - 2 * t);
};

function particle(index: number) {
  const a = Math.random();
  const b = Math.random();
  const group = index % 5;
  const angle = group * Math.PI * 0.4;
  const theta = a * 2 * Math.PI;
  const r = Math.sqrt(Math.random());
  const dx = r * Math.cos(theta);
  const dy = r * Math.sin(theta);
  const x = 0.07 + 0.86 * a;
  const noise = Math.sin(index * 525.1);
  // Group the same events into time windows before looking for correlations.
  const bin = Math.floor(a * 14);
  const magnitude = 0.45 + 0.14 * Math.cos(bin) + 0.19 * Math.sin(bin * 0.6);
  const targets = [
    [0.08 + bin * 0.064 + (b - 0.5) * 0.045, 0.85 - magnitude * r * r],
    [
      0.5 + 0.295 * Math.cos(angle) + 0.135 * dx,
      0.5 + 0.31 * Math.sin(angle) + 0.155 * dy,
    ],
    [
      x,
      0.65 -
        0.33 * a +
        0.09 * Math.sin(a * 8) +
        (group - 2) * a * a * 0.11 +
        0.045 * noise,
    ],
    // Keep uncorroborated signals apart from the supported trajectory.
    group === 2
      ? [0.24 + 0.52 * a, 0.87 + 0.045 * noise]
      : [x, 0.63 - 0.42 * a + 0.07 * Math.sin(10 * a) + 0.13 * noise * (1 - a)],
  ];
  return { a, b, group, targets, x: 0, y: 0, last: 0 };
}

export function createFlow(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  const dots = Array.from({ length: 3200 }, (_, i) => particle(i));
  const colours = ["#a9dcff", "#ffab51", "#7ed3d2"];
  let initialized = false;

  return function draw(phase: number, time: number, still: boolean) {
    const { width, height } = canvas;
    const count = canvas.clientWidth < 500 ? 1650 : dots.length;
    ctx.clearRect(0, 0, width, height);
    const size = Math.max(width / 600, height / 440);
    const blend = still || !initialized ? 1 : 0.105;

    for (let i = 0; i < count; i++) {
      const dot = dots[i];
      const { a, b, group } = dot;
      let fade = 1;
      let colour = group === 2 ? colours[1] : colours[0];

      if (phase === 0) {
        // Merge three feeds, then align the observations along a common time grid.
        const t = (a + time * 0.095) % 1;
        const row = Math.floor(i / 3) % 21;
        const band = (row - 10) / 10;
        const channel = ((i % 3) - 1) * 0.305 * (1 - smooth((t - 0.09) / 0.41));
        const spread = smooth((t - 0.49) / 0.24);
        const input =
          0.053 * band +
          0.019 * Math.sin(23 * t + b * 3 + time * 0.58) +
          0.042 * Math.sin(12 * t + time * 0.64);
        const grid = 0.32 * band + 0.005 * Math.sin(22 * t + time + row * 0.2);
        // Snap wrapped particles to the inlet instead of drawing a return path.
        const mix = t < dot.last ? 1 : blend;
        dot.x += (0.044 + 0.912 * t - dot.x) * mix;
        dot.y +=
          (0.5 + channel + (1 - spread) * input + spread * grid - dot.y) * mix;
        dot.last = t;
        fade = Math.min(1, t * 14, (1 - t) * 14);
        colour = colours[i % 3];
      } else {
        const target = dot.targets[phase - 1];
        if (phase === 4 && group === 2) fade = 0.55;
        dot.x +=
          (target[0] + 0.007 * Math.cos(time * 0.55 + a * 7) - dot.x) * blend;
        dot.y +=
          (target[1] + 0.012 * Math.sin(time * 0.6 + b * 11) - dot.y) * blend;
      }

      const x = dot.x * width;
      const y = dot.y * height;
      ctx.fillStyle = colour;
      ctx.globalAlpha = fade * (0.28 + 0.72 * b);
      ctx.beginPath();
      ctx.arc(x, y, (0.5 + b ** 3 * 1.35) * size, 0, 2 * Math.PI);
      ctx.fill();

      if (phase > 1 && i >= 5 && i % 3 === 0) {
        const neighbour = dots[i - 5];
        if (Math.hypot(neighbour.x - dot.x, neighbour.y - dot.y) < 0.18) {
          ctx.strokeStyle = "#8dceed";
          ctx.globalAlpha = 0.19;
          ctx.beginPath();
          ctx.moveTo(x, y);
          ctx.lineTo(neighbour.x * width, neighbour.y * height);
          ctx.stroke();
        }
      }
    }
    initialized = true;
  };
}
