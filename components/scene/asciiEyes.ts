const columns = 165;
const rows = 63;
const glyphs = " .:-=+*#%@";
const fps = 30;
const assemble = 2;
export const eyesDuration = assemble + 4;

const { abs, cos, exp, hypot, max, min, sin } = Math;
const clamp = (x: number) => max(0, min(1, x));
const falloff = (x: number) => exp(-x * x);
function smooth(x: number) {
  const t = clamp(x);
  return t * t * (3 - 2 * t);
}

// Model one half of the mask in character widths. The mirrored bevels catch
// cool light above the sockets and reflected red light along the lower rims.
function cell(index: number) {
  const column = index % columns;
  const row = Math.floor(index / columns);
  const center = column - (columns - 1) / 2;
  const side = Math.sign(center);
  const x = abs(center);
  const y = (row - (rows - 1) / 2) * 1.5;
  const u = (x - 41) / 28;
  const aperture = max(0, 1 - u * u);
  const tilt = 2 - 8.8 * u;
  const upper = tilt - 7.8 * aperture;
  const lower = tilt + 8.2 * aperture;
  const brow = 10 - 0.43 * x + max(0, x - 60) * 0.65;
  const d = brow - y;
  const cheek = y - (17 - 0.32 * max(0, x - 36) + 0.27 * max(0, 24 - x));
  const bridge = x - 5 - 0.24 * y;
  const edge = smooth((84 - x) / 14) * smooth((48 - abs(y)) / 20);
  const grain = 0.92 + 0.08 * sin(37 * x + 13 * y);
  let steel = 0.045;
  if (d > 0) {
    const seam = d - 2.3 * abs(x - 11);
    steel += 0.44 * falloff((d - 2) / 2.6) + 0.23 * falloff((d - 4) / 11);
    steel += 0.34 * falloff((seam - 1) / 2.4) + 0.18 * falloff((x - 41 + d * 0.6) / 11);
    steel *= 1 - 0.83 * falloff((d - 8) / 1.15);
  } else if (cheek > 0) {
    const panel = cheek - 0.62 * (x - 25);
    steel += 0.56 * falloff(cheek / 2.1) + 0.25 * falloff((cheek - 3) / 6);
    steel += 0.26 * falloff(panel / 2) + 0.16 * falloff((x - 64 + cheek * 0.5) / 8);
  }
  if (y > 1 && bridge < 3) {
    steel = (0.13 + 0.56 * falloff((bridge + 1) / 1.5) + 0.26 * falloff(x / 3)) * smooth((y - 1) / 8);
  }
  const rim = falloff((y - lower - 1.8) / 2.2) * smooth(aperture * 4);
  return {
    column,
    row,
    x,
    y,
    side,
    upper,
    lower,
    aperture,
    rim,
    metal: Math.round(9 * clamp(1.38 * steel * edge * grain)),
    startX: (Math.random() + Math.random() - 1) * 0.65,
    startY: (Math.random() + Math.random() - 1) * 0.75,
    delay: Math.random() * 0.44,
  };
}

// The irises slide under fixed brows as the lids lift. Keep a dark ring
// around the glowing center and a small specular highlight on each lens.
function lens(dx: number, dy: number, pulse: number) {
  const r = hypot(dx, dy);
  if (r > 9.4) return 0.24 + 0.35 * falloff((r - 14) / 9);
  if (hypot(dx + 3.2, dy + 3.1) < 1.8) return 1;
  if (r < 3.2) return 1 - r * 0.065 + pulse * 0.1;
  if (r < 5.3) return 0;
  const spokes = sin(Math.atan2(dy, dx) * 23 + r);
  return 0.12 + 0.8 * falloff((r - 8) / 0.9) + (0.38 + 0.23 * spokes) * falloff((r - 6) / 1.25);
}

// Cache both palettes so a frame needs only one tile draw per character.
export function createEyes(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext("2d");
  const atlas = document.createElement("canvas");
  const ink = atlas.getContext("2d");
  if (!ctx || !ink) return;
  const w = max(9, min(16, Math.ceil((canvas.clientWidth * devicePixelRatio) / columns)));
  const h = Math.round(w * 1.5);
  canvas.width = w * columns;
  canvas.height = h * rows;
  atlas.width = w * glyphs.length;
  atlas.height = h * 2;
  ink.font = `bold ${w * 1.58}px "Courier New", monospace`;
  ink.textAlign = "center";
  ink.textBaseline = "middle";
  for (let i = 1; i < glyphs.length; i++) {
    const maxWidth = "-=+".includes(glyphs[i]) ? w * 0.76 : w;
    ink.fillStyle = `rgba(198,212,234,${0.41 + i * 0.075})`;
    ink.fillText(glyphs[i], (i + 0.5) * w, h * 0.52, maxWidth);
    ink.fillStyle = `rgba(255,${15 + max(0, i - 7) * 61},${22 + max(0, i - 7) * 52},${min(1, 0.35 + i * 0.12)})`;
    ink.fillText(glyphs[i], (i + 0.5) * w, h * 1.52, maxWidth);
  }

  const cells = Array.from({ length: rows * columns }, (_, i) => cell(i));
  let previous = -1;
  return (time: number) => {
    const frame = Math.floor(time * fps);
    if (previous === frame) return;
    previous = frame;
    const open = smooth((time - assemble - 0.5) / 1.65);
    const focus = smooth((time - assemble - 1.75) / 0.58);
    const pulse = 0.5 + 0.5 * cos((time - 4.2) * 4);
    const power = smooth((time - assemble - 0.1) / 1.65) * (0.86 + 0.14 * pulse);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    if (power > 0) {
      ctx.save();
      ctx.translate(canvas.width / 2, canvas.height / 2);
      ctx.scale(w, h / 1.5);
      ctx.globalAlpha = power;
      for (const side of [-1, 1]) {
        const cx = side * 39 - (1 - focus) * 2.3;
        const cy = 1 + (1 - open) * 4;
        const glow = ctx.createRadialGradient(cx, cy, 0, cx, cy, 31);
        // The bright pupil only appears as the upper lid passes it.
        const visible = smooth((open - 0.3) / 0.35);
        glow.addColorStop(0, `rgba(255,52,53,${visible})`);
        glow.addColorStop(0.085, `rgba(245,0,9,${visible})`);
        glow.addColorStop(0.13, `rgba(34,0,4,${visible})`);
        glow.addColorStop(0.17, `rgba(52,0,4,${visible})`);
        glow.addColorStop(0.25, "#ff00178a");
        glow.addColorStop(0.35, "#eb001560");
        glow.addColorStop(1, "#d9051500");
        ctx.fillStyle = glow;
        ctx.fillRect(cx - 31, cy - 31, 62, 62);
      }
      ctx.restore();
    }
    for (const c of cells) {
      let tone = c.metal;
      let red = false;
      if (c.aperture > 0) {
        const lid = c.lower - (c.lower - c.upper) * open;
        if (c.y >= lid - 0.65 && c.y <= c.lower + 0.65) {
          const light = lens(c.x - 39 + c.side * (1 - focus) * 2.3, c.y - 1 - (1 - open) * 4, pulse);
          const glint = falloff((c.y - lid) / 1.25);
          tone = Math.round(9 * (0.25 + power * (light + 0.26 * glint)));
          red = true;
        } else if (c.rim > 0.18) {
          tone = Math.round(6 * c.rim * power);
          red = true;
        } else if (c.y > c.upper && c.y < lid) {
          tone = Math.round(3 * c.aperture);
        }
      }
      if (!tone) continue;
      let x = c.column * w;
      let y = c.row * h;
      if (time < assemble) {
        const scatter = 1 - smooth((time / assemble - c.delay) / 0.56);
        x += (canvas.width * (0.5 + c.startX) - x) * scatter;
        y += (canvas.height * (0.5 + c.startY) - y) * scatter;
      }
      ctx.drawImage(atlas, min(9, tone) * w, red ? h : 0, w, h, Math.round(x), Math.round(y), w, h);
    }
  };
}
