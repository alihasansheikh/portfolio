"use client";

import { useEffect, useRef } from "react";

// Floating 3D shapes down the page, below the hero: gems, rings, cubes, diamonds and
// pyramids in tints of the site's blue, flat-shaded so each face catches the light.
// They sit in the side margins, turn slowly, bob, and drift at their own depth as the
// page scrolls. Three depth layers give a sense of focus: far shapes small and soft, middle
// shapes sharp, near shapes large and very soft. They sit above the sections but below
// the top bar, its Services dropdown and the menu.
//
// Each shape is pinned to a section marked with data-shape-anchor="name", at a fraction
// of that section's height, so they stay with their sections at any screen size. Inner
// pages mark their main content with data-shape-anchor="page" and get a repeating run of
// shapes every so many pixels, as many as the page is long.
// It is a small hand-written renderer (no 3D library). It draws only shapes on screen,
// stops when the tab is hidden, and for reduced motion the shapes hold still and simply
// scroll with the page. Phones get a few soft ones at the very edges.

type V3 = [number, number, number];
type Mesh = { verts: V3[]; faces: { idx: number[]; n: V3 }[] };
type Layer = 0 | 1 | 2; // far, mid, near
type MeshName = "ico" | "torus" | "cube" | "octa" | "tetra";

type Spec = {
  anchor: string;
  mesh: MeshName;
  side: "L" | "R";
  /** Across the side margin: 0 is the screen edge, 1 is where the content starts. */
  gx: number;
  /** Down the anchor section, from 0 (top) to 1 (bottom). */
  ay?: number;
  /** Or a fixed distance down the anchor in pixels; hidden if the anchor is shorter. */
  py?: number;
  /** Radius in CSS pixels on a wide screen. */
  size: number;
  layer: Layer;
  /** Also shown on phones, small and soft at the edge. */
  phone?: boolean;
};

const SPECS: Spec[] = [
  { anchor: "statement", mesh: "ico", side: "L", gx: 0.55, ay: 0.14, size: 40, layer: 1 },
  { anchor: "statement", mesh: "torus", side: "R", gx: 0.5, ay: 0.42, size: 30, layer: 1, phone: true },
  { anchor: "statement", mesh: "cube", side: "R", gx: 0.25, ay: 0.95, size: 70, layer: 2 },
  { anchor: "statement", mesh: "cube", side: "L", gx: 0.7, ay: 0.78, size: 10, layer: 0 },

  { anchor: "services", mesh: "cube", side: "L", gx: 0.5, ay: 0.28, size: 30, layer: 1, phone: true },
  { anchor: "services", mesh: "octa", side: "R", gx: 0.55, ay: 0.62, size: 40, layer: 1 },
  { anchor: "services", mesh: "octa", side: "L", gx: 0.1, ay: 0.9, size: 80, layer: 2 },
  { anchor: "services", mesh: "cube", side: "R", gx: 0.75, ay: 0.14, size: 11, layer: 0 },

  { anchor: "work", mesh: "ico", side: "R", gx: 0.55, ay: 0.22, size: 42, layer: 1, phone: true },
  { anchor: "work", mesh: "torus", side: "L", gx: 0.6, ay: 0.58, size: 18, layer: 0 },
  { anchor: "work", mesh: "cube", side: "R", gx: 0.15, ay: 0.86, size: 80, layer: 2 },

  { anchor: "process", mesh: "tetra", side: "L", gx: 0.55, ay: 0.3, size: 40, layer: 1, phone: true },
  { anchor: "process", mesh: "torus", side: "R", gx: 0.5, ay: 0.66, size: 30, layer: 1 },
  { anchor: "process", mesh: "ico", side: "L", gx: 0.1, ay: 0.95, size: 76, layer: 2 },
  { anchor: "process", mesh: "cube", side: "R", gx: 0.8, ay: 0.12, size: 10, layer: 0 },

  { anchor: "wwm", mesh: "ico", side: "R", gx: 0.5, ay: 0.3, size: 44, layer: 1, phone: true },
  { anchor: "wwm", mesh: "cube", side: "L", gx: 0.55, ay: 0.72, size: 28, layer: 1 },
  { anchor: "wwm", mesh: "torus", side: "R", gx: 0.1, ay: 1, size: 84, layer: 2 },

  { anchor: "about", mesh: "octa", side: "L", gx: 0.55, ay: 0.2, size: 36, layer: 1, phone: true },
  { anchor: "about", mesh: "cube", side: "R", gx: 0.6, ay: 0.5, size: 12, layer: 0 },
  { anchor: "about", mesh: "torus", side: "R", gx: 0.55, ay: 0.86, size: 28, layer: 1 },

  { anchor: "engineers", mesh: "ico", side: "L", gx: 0.5, ay: 0.42, size: 36, layer: 1 },
  { anchor: "engineers", mesh: "cube", side: "R", gx: 0.2, ay: 0.3, size: 72, layer: 2 },

  { anchor: "faq", mesh: "tetra", side: "R", gx: 0.55, ay: 0.25, size: 36, layer: 1, phone: true },
  { anchor: "faq", mesh: "torus", side: "L", gx: 0.6, ay: 0.62, size: 24, layer: 1 },
  { anchor: "faq", mesh: "cube", side: "L", gx: 0.1, ay: 1, size: 64, layer: 2 },

  { anchor: "contact", mesh: "ico", side: "L", gx: 0.55, ay: 0.62, size: 42, layer: 1, phone: true },
  { anchor: "contact", mesh: "cube", side: "R", gx: 0.55, ay: 0.3, size: 12, layer: 0 },
  { anchor: "contact", mesh: "torus", side: "R", gx: 0.1, ay: 0.16, size: 92, layer: 2 },
];

// Inner pages: one run of shapes, repeated down the page with the shapes swapped about.
const PAGE_RUN = 1500;
const PAGE_SLOTS: Omit<Spec, "anchor">[] = [
  { mesh: "ico", side: "L", gx: 0.55, py: 140, size: 40, layer: 1, phone: true },
  { mesh: "torus", side: "R", gx: 0.5, py: 470, size: 30, layer: 1 },
  { mesh: "cube", side: "L", gx: 0.7, py: 720, size: 10, layer: 0 },
  { mesh: "cube", side: "R", gx: 0.2, py: 900, size: 72, layer: 2 },
  { mesh: "octa", side: "L", gx: 0.5, py: 1120, size: 36, layer: 1 },
  { mesh: "tetra", side: "R", gx: 0.55, py: 1330, size: 34, layer: 1 },
];
const SWAP: MeshName[] = ["ico", "octa", "torus", "tetra", "cube"];
const PAGE_SPECS: Spec[] = Array.from({ length: 7 }, (_, run) =>
  PAGE_SLOTS.map((slot) => ({
    ...slot,
    anchor: "page",
    // keep the tiny far cubes as cubes; turn the others to a different solid each run
    mesh: slot.size <= 12 ? slot.mesh : SWAP[(SWAP.indexOf(slot.mesh) + run * 2) % SWAP.length],
    // the near ones and the phone one change side every other run, so the page doesn't
    // feel tiled; phones get one shape a run, as inner pages run long on a phone
    side: (slot.layer === 2 || slot.phone) && run % 2 ? (slot.side === "L" ? "R" : "L") : slot.side,
    py: slot.py! + run * PAGE_RUN,
  })),
).flat();

// ——— meshes ———

const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const cross = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const norm = (a: V3): V3 => {
  const l = Math.hypot(a[0], a[1], a[2]) || 1;
  return [a[0] / l, a[1] / l, a[2] / l];
};

/** A convex solid: normals point away from its centre. */
function convex(verts: V3[], faces: number[][]): Mesh {
  return {
    verts,
    faces: faces.map((idx) => {
      const [a, b, c] = idx.map((i) => verts[i]);
      let n = norm(cross(sub(b, a), sub(c, a)));
      const centre = idx.reduce<V3>((s, i) => [s[0] + verts[i][0], s[1] + verts[i][1], s[2] + verts[i][2]], [0, 0, 0]);
      if (dot(n, centre) < 0) n = [-n[0], -n[1], -n[2]];
      return { idx, n };
    }),
  };
}

function torus(R = 1, r = 0.42, su = 22, sv = 10): Mesh {
  const verts: V3[] = [];
  for (let i = 0; i < su; i++) {
    const u = (i / su) * Math.PI * 2;
    for (let j = 0; j < sv; j++) {
      const v = (j / sv) * Math.PI * 2;
      verts.push([(R + r * Math.cos(v)) * Math.cos(u), (R + r * Math.cos(v)) * Math.sin(u), r * Math.sin(v)]);
    }
  }
  const faces: { idx: number[]; n: V3 }[] = [];
  for (let i = 0; i < su; i++) {
    for (let j = 0; j < sv; j++) {
      const a = i * sv + j;
      const b = ((i + 1) % su) * sv + j;
      const c = ((i + 1) % su) * sv + ((j + 1) % sv);
      const d = i * sv + ((j + 1) % sv);
      const u = ((i + 0.5) / su) * Math.PI * 2;
      const v = ((j + 0.5) / sv) * Math.PI * 2;
      faces.push({ idx: [a, b, c, d], n: [Math.cos(v) * Math.cos(u), Math.cos(v) * Math.sin(u), Math.sin(v)] });
    }
  }
  return { verts, faces };
}

function buildMeshes(): Record<MeshName, Mesh> {
  const s = 0.72;
  const cube = convex(
    [
      [-s, -s, -s], [s, -s, -s], [s, s, -s], [-s, s, -s],
      [-s, -s, s], [s, -s, s], [s, s, s], [-s, s, s],
    ],
    [[0, 1, 2, 3], [4, 5, 6, 7], [0, 1, 5, 4], [2, 3, 7, 6], [1, 2, 6, 5], [0, 3, 7, 4]],
  );
  const octa = convex(
    [[1, 0, 0], [-1, 0, 0], [0, 1.25, 0], [0, -1.25, 0], [0, 0, 1], [0, 0, -1]],
    [[0, 2, 4], [4, 2, 1], [1, 2, 5], [5, 2, 0], [0, 3, 4], [4, 3, 1], [1, 3, 5], [5, 3, 0]],
  );
  const t = 0.95;
  const tetra = convex(
    [[t, t, t], [t, -t, -t], [-t, t, -t], [-t, -t, t]],
    [[0, 1, 2], [0, 1, 3], [0, 2, 3], [1, 2, 3]],
  );
  const p = (1 + Math.sqrt(5)) / 2;
  const k = 1 / Math.hypot(1, p);
  const icoV: V3[] = [
    [-1, p, 0], [1, p, 0], [-1, -p, 0], [1, -p, 0],
    [0, -1, p], [0, 1, p], [0, -1, -p], [0, 1, -p],
    [p, 0, -1], [p, 0, 1], [-p, 0, -1], [-p, 0, 1],
  ].map((v) => [v[0] * k, v[1] * k, v[2] * k] as V3);
  const ico = convex(icoV, [
    [0, 11, 5], [0, 5, 1], [0, 1, 7], [0, 7, 10], [0, 10, 11],
    [1, 5, 9], [5, 11, 4], [11, 10, 2], [10, 7, 6], [7, 1, 8],
    [3, 9, 4], [3, 4, 2], [3, 2, 6], [3, 6, 8], [3, 8, 9],
    [4, 9, 5], [2, 4, 11], [6, 2, 10], [8, 6, 7], [9, 8, 1],
  ]);
  return { ico, cube, octa, tetra, torus: torus() };
}

// ——— colour: tints of the site blue ———

const LIGHT: V3 = [226, 230, 255];
const DEEP: V3 = [52, 72, 214];
const LIGHT_DIR = norm([-0.45, 0.6, 0.66]);
const shadeColour = (d: number) => {
  const s = 0.18 + 0.82 * d;
  const c = [0, 1, 2].map((i) => Math.round(DEEP[i] + (LIGHT[i] - DEEP[i]) * s));
  return `rgb(${c[0]},${c[1]},${c[2]})`;
};

// ——— the component ———

type Live = Spec & {
  rx: number; ry: number; rz: number; sx: number; sy: number; sz: number; bob: number; phase: number;
  el: HTMLCanvasElement; ctx: CanvasRenderingContext2D; half: number; shown: boolean; drawn: boolean; sized: boolean;
};

// Each layer's softness, applied to each shape's own small canvas.
const LAYER_STYLE = ["opacity:.55;filter:blur(2.5px)", "", "opacity:.8;filter:blur(10px)"];

export default function FloatingShapes({ layout = "home" }: { layout?: "home" | "page" }) {
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = box.current;
    if (!root) return;
    const meshes = buildMeshes();
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");

    // Fixed per-shape randomness, so it looks the same on every visit.
    let seed = 7;
    const rand = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
    const shapes: Live[] = (layout === "page" ? PAGE_SPECS : SPECS).map((s) => {
      const el = document.createElement("canvas");
      el.width = el.height = 0;
      el.style.cssText = "position:absolute;left:0;top:0;visibility:hidden";
      root.appendChild(el);
      return {
        ...s,
        rx: rand() * 6.28, ry: rand() * 6.28, rz: rand() * 6.28,
        sx: (rand() - 0.5) * 0.5, sy: 0.12 + rand() * 0.25, sz: (rand() - 0.5) * 0.3,
        bob: 0.5 + rand() * 0.5, phase: rand() * 6.28,
        el, ctx: el.getContext("2d")!, half: 0, shown: false, drawn: false, sized: false,
      };
    });

    // Where each section sits in the page, measured only when something changes size,
    // so scrolling never has to ask the browser for layout.
    const anchors = [...document.querySelectorAll<HTMLElement>("[data-shape-anchor]")];
    const spots = new Map<string, { top: number; height: number }>();
    const measure = () => {
      const sy = window.scrollY;
      for (const el of anchors) {
        const r = el.getBoundingClientRect();
        spots.set(el.dataset.shapeAnchor!, { top: r.top + sy, height: r.height });
      }
    };

    let w = 0;
    let h = 0;
    let phone = false;
    const sizeOf = (s: Spec) => (phone ? Math.max(18, s.size * 0.62) : w < 1100 ? s.size * 0.8 : s.size);
    const layerOf = (s: Spec): Layer => (phone ? 0 : s.layer);
    let dpr = 1;
    const resize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      phone = w < 768;
      dpr = Math.min(window.devicePixelRatio || 1, phone ? 1.5 : 1.75);
      for (const s of shapes) {
        // big enough for the shape at any angle, with its perspective
        s.half = Math.ceil(sizeOf(s) * 1.62 + 4);
        s.sized = false;
      }
      measure();
    };
    // A shape's canvas is only given its pixels the first time it comes on screen.
    const fit = (s: Live) => {
      s.sized = true;
      s.el.width = Math.round(s.half * 2 * dpr);
      s.el.height = Math.round(s.half * 2 * dpr);
      const px = `${s.half * 2}px`;
      s.el.style.cssText = `position:absolute;left:0;top:0;width:${px};height:${px};will-change:transform;visibility:${s.shown ? "visible" : "hidden"};${LAYER_STYLE[layerOf(s)]}`;
      s.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      s.ctx.lineJoin = "round";
    };
    resize();

    const show = (s: Live, on: boolean) => {
      if (s.shown === on) return;
      s.shown = on;
      s.el.style.visibility = on ? "visible" : "hidden";
    };

    const drawShape = (s: Live, t: number, size: number) => {
      const { ctx, half } = s;
      ctx.clearRect(0, 0, half * 2, half * 2);
      // Rings stay mostly face-on, rocking gently, so they read as rings; the solids tumble.
      const ring = s.mesh === "torus";
      const ax = ring ? 0.35 + 0.45 * Math.sin(t * 0.3 + s.phase) : s.rx + t * s.sx;
      const ay = ring ? 0.35 * Math.sin(t * 0.22 + s.phase * 1.7) : s.ry + t * s.sy;
      const az = s.rz + t * (ring ? 0.12 : s.sz);
      const [cx, sx] = [Math.cos(ax), Math.sin(ax)];
      const [cy, sy] = [Math.cos(ay), Math.sin(ay)];
      const [cz, sz] = [Math.cos(az), Math.sin(az)];
      // rotate Z then Y then X
      const rot = (v: V3): V3 => {
        let [a, b, c] = v;
        [a, b] = [a * cz - b * sz, a * sz + b * cz];
        [a, c] = [a * cy + c * sy, -a * sy + c * cy];
        [b, c] = [b * cx - c * sx, b * sx + c * cx];
        return [a, b, c];
      };
      const mesh = meshes[s.mesh];
      const pts = mesh.verts.map((v) => {
        const p = rot(v);
        const k = 900 / (900 - p[2] * size);
        return [half + p[0] * size * k, half - p[1] * size * k, p[2]] as V3;
      });
      const faces = mesh.faces
        .map((f) => ({ f, n: rot(f.n), z: f.idx.reduce((sum, i) => sum + pts[i][2], 0) / f.idx.length }))
        .filter((f) => f.n[2] > -0.05)
        .sort((a, b) => a.z - b.z);
      ctx.lineWidth = 0.6;
      for (const { f, n } of faces) {
        const col = shadeColour(Math.max(0, dot(n, LIGHT_DIR)));
        ctx.beginPath();
        f.idx.forEach((i, j) => (j ? ctx.lineTo(pts[i][0], pts[i][1]) : ctx.moveTo(pts[i][0], pts[i][1])));
        ctx.closePath();
        ctx.fillStyle = col;
        ctx.strokeStyle = col;
        ctx.fill();
        ctx.stroke();
      }
    };

    const frame = (time: number, redraw: boolean) => {
      const still = reduce.matches;
      const t = still ? 0 : time / 1000;
      const scroll = window.scrollY;
      // the side margin: from the screen edge to where the content text starts
      const gutter = (w - Math.min(w, 1240)) / 2 + (w >= 640 ? 56 : 20);

      for (const s of shapes) {
        const spot = spots.get(s.anchor);
        if (!spot || (phone && !s.phone) || (s.py !== undefined && s.py > spot.height - 60)) {
          show(s, false);
          continue;
        }
        const size = sizeOf(s);
        // in the margin, pinned to the section, drifting by depth
        let x: number;
        if (phone) x = s.side === "L" ? size * 0.2 : w - size * 0.2;
        else x = s.side === "L" ? gutter * s.gx : w - gutter * s.gx;
        let y = spot.top - scroll + (s.py ?? spot.height * (s.ay ?? 0));
        if (!still) {
          const depth = [0.7, 0.88, 1.3][layerOf(s)];
          y += (h / 2 - y) * (1 - depth);
          y += Math.sin(t * s.bob + s.phase) * 8;
        }
        const onScreen = y > -s.half - 20 && y < h + s.half + 20;
        if (onScreen && !s.sized) {
          fit(s);
          s.drawn = false;
        }
        show(s, onScreen);
        if (!onScreen) continue;
        s.el.style.transform = `translate3d(${(x - s.half).toFixed(1)}px,${(y - s.half).toFixed(1)}px,0)`;
        if (redraw || !s.drawn) {
          drawShape(s, t, size);
          s.drawn = true;
        }
      }
    };

    let raf = 0;
    let queued = false;
    const loop = (time: number) => {
      frame(time, true);
      raf = requestAnimationFrame(loop);
    };
    // For reduced motion, the shapes are drawn once and only moved when the page scrolls.
    const once = () => {
      if (queued) return;
      queued = true;
      requestAnimationFrame((time) => {
        queued = false;
        frame(time, false);
      });
    };
    const start = () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", once);
      for (const s of shapes) s.drawn = false;
      if (reduce.matches) {
        window.addEventListener("scroll", once, { passive: true });
        once();
      } else {
        raf = requestAnimationFrame(loop);
      }
    };
    const onResize = () => {
      resize();
      for (const s of shapes) s.drawn = false;
      if (reduce.matches) once();
    };
    // Sections change height as fonts load and FAQ answers open.
    const ro = new ResizeObserver(() => {
      measure();
      if (reduce.matches) once();
    });
    ro.observe(document.body);
    start();
    window.addEventListener("resize", onResize);
    reduce.addEventListener("change", start);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("scroll", once);
      window.removeEventListener("resize", onResize);
      reduce.removeEventListener("change", start);
      for (const s of shapes) s.el.remove();
    };
  }, [layout]);

  return <div ref={box} aria-hidden className="pointer-events-none fixed inset-0 z-[25] overflow-hidden" />;
}
