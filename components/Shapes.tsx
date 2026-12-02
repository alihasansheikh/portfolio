import { cn } from "@/lib/utils";

// Simple floating shapes behind the sections below the hero: rings, soft tiles, outlined
// squircles, a pill, plus signs and the odd blue dot. They echo the hero's tiles in a
// quieter form. Each one bobs gently, and where the browser supports scroll-driven
// animations it fades in and drifts at its own depth as the page scrolls (CSS only, no
// script). They sit behind the content, are hidden from screen readers, and stay still for
// reduced motion. Most are desktop only; phones keep one or two at the edges.
//
// Place <Shapes set="..." /> as the first child of an element with `relative isolate`.

type Kind = "ring" | "squircle" | "pill" | "tile" | "dot" | "plus";
type Tone = "light" | "grey" | "dark";
type Shape = {
  kind: Kind;
  /** Position, size and visibility classes. */
  at: string;
  /** How far it drifts with the scroll: 0.5 is far away, 1.5 is close. */
  depth?: number;
  /** Bob period in seconds. */
  t?: number;
  /** Tilt while bobbing, from and to, in degrees. */
  r?: [number, number];
};

const SETS = {
  statement: {
    tone: "light",
    shapes: [
      { kind: "ring", at: "right-[3%] top-[8%] size-28 hidden md:block", depth: 0.7, t: 9, r: [0, 0] },
      { kind: "tile", at: "left-[1.5%] top-[56%] size-16 hidden md:block", depth: 1.2, t: 7.5, r: [-8, -3] },
      { kind: "dot", at: "right-2 top-[44%] size-2.5 md:right-[9%] md:top-[30%] md:size-3", depth: 1.4, t: 6 },
      { kind: "squircle", at: "-right-6 top-[46%] size-16 md:hidden", depth: 0.9, t: 8, r: [10, 16] },
    ],
  },
  services: {
    tone: "light",
    shapes: [
      { kind: "plus", at: "left-[2.5%] top-[10%] size-6 hidden md:block", depth: 1.1, t: 8, r: [0, 45] },
      { kind: "pill", at: "right-[2%] top-[38%] h-10 w-24 hidden md:block", depth: 0.8, t: 9.5, r: [-12, -6] },
      { kind: "tile", at: "-left-5 top-[76%] size-20", depth: 1.3, t: 8.5, r: [6, 12] },
    ],
  },
  work: {
    tone: "light",
    shapes: [
      { kind: "ring", at: "-right-20 top-[4%] size-44 md:-right-16", depth: 0.6, t: 11 },
      { kind: "dot", at: "left-2 top-[22%] size-2.5 md:left-[3.5%] md:top-[28%]", depth: 1.3, t: 6.5 },
      { kind: "squircle", at: "left-[1.5%] top-[68%] size-16 hidden md:block", depth: 1, t: 8, r: [-10, -4] },
    ],
  },
  process: {
    tone: "light",
    shapes: [
      { kind: "tile", at: "right-[1.5%] top-[16%] size-24 hidden md:block", depth: 0.8, t: 9, r: [4, 9] },
      { kind: "ring", at: "left-[2.5%] top-[48%] size-16 hidden md:block", depth: 1.2, t: 7 },
      { kind: "plus", at: "right-[5%] top-[82%] size-5 hidden md:block", depth: 1.4, t: 7.5, r: [0, 45] },
    ],
  },
  wwm: {
    tone: "grey",
    shapes: [
      { kind: "tile", at: "left-[2.5%] top-[14%] size-20 hidden md:block", depth: 1.1, t: 8, r: [-6, -1] },
      { kind: "ring", at: "-right-14 top-[58%] size-36", depth: 0.7, t: 10 },
      { kind: "dot", at: "right-[8%] top-[16%] size-3 hidden md:block", depth: 1.4, t: 6 },
    ],
  },
  about: {
    tone: "light",
    shapes: [
      { kind: "plus", at: "left-[2%] top-[18%] size-6 hidden md:block", depth: 1.2, t: 8.5, r: [0, 45] },
      { kind: "tile", at: "right-[2.5%] top-[10%] size-14 hidden md:block", depth: 1, t: 7, r: [8, 14] },
      { kind: "ring", at: "-left-10 top-[74%] size-24", depth: 0.8, t: 9.5 },
    ],
  },
  engineers: {
    tone: "light",
    shapes: [
      { kind: "pill", at: "right-[2%] top-[22%] h-9 w-20 hidden md:block", depth: 1, t: 9, r: [8, 14] },
      { kind: "dot", at: "left-[3.5%] top-[62%] size-2.5 hidden md:block", depth: 1.3, t: 6.5 },
    ],
  },
  faq: {
    tone: "light",
    shapes: [
      { kind: "ring", at: "left-[2.5%] top-[14%] size-20 hidden lg:block", depth: 0.8, t: 9 },
      { kind: "tile", at: "right-[3%] top-[52%] size-16 hidden md:block", depth: 1.2, t: 7.5, r: [-6, 0] },
      { kind: "squircle", at: "-right-6 top-[8%] size-14 md:hidden", depth: 1, t: 8, r: [12, 18] },
    ],
  },
  contact: {
    tone: "dark",
    shapes: [
      { kind: "ring", at: "-right-24 top-[10%] size-56 md:-right-20", depth: 0.6, t: 12 },
      { kind: "tile", at: "left-[3%] top-[62%] size-20 hidden md:block", depth: 1.1, t: 8.5, r: [6, 11] },
      { kind: "dot", at: "right-4 top-[30%] size-2.5 md:left-[10%] md:right-auto md:top-[24%] md:size-3", depth: 1.4, t: 6 },
      { kind: "plus", at: "right-[9%] top-[74%] size-6 hidden md:block", depth: 1.2, t: 8, r: [0, 45] },
    ],
  },
} satisfies Record<string, { tone: Tone; shapes: Shape[] }>;

const LOOK: Record<Tone, Record<Kind, string>> = {
  light: {
    ring: "rounded-full border-[1.5px] border-[#8d9192]/50",
    squircle: "rounded-[30%] border-[1.5px] border-[#8d9192]/50",
    pill: "rounded-full border-[1.5px] border-[#8d9192]/50",
    tile: "rounded-[28%] border border-hair bg-[linear-gradient(145deg,#eceeef,#f8f9f9)] shadow-[0_18px_40px_-22px_rgba(28,29,32,0.28)]",
    dot: "rounded-full bg-blue",
    plus: "text-[#8d9192]/75",
  },
  grey: {
    ring: "rounded-full border-[1.5px] border-[#8d9192]/55",
    squircle: "rounded-[30%] border-[1.5px] border-[#8d9192]/55",
    pill: "rounded-full border-[1.5px] border-[#8d9192]/55",
    tile: "rounded-[28%] border border-white bg-[linear-gradient(145deg,#ffffff,rgba(255,255,255,0.5))] shadow-[0_18px_40px_-22px_rgba(28,29,32,0.25)]",
    dot: "rounded-full bg-blue",
    plus: "text-[#8d9192]/75",
  },
  dark: {
    ring: "rounded-full border-[1.5px] border-white/[0.16]",
    squircle: "rounded-[30%] border-[1.5px] border-white/[0.16]",
    pill: "rounded-full border-[1.5px] border-white/[0.16]",
    tile: "rounded-[28%] border border-white/10 bg-[linear-gradient(145deg,rgba(255,255,255,0.09),rgba(255,255,255,0.02))]",
    dot: "rounded-full bg-blue",
    plus: "text-white/25",
  },
};

export default function Shapes({ set }: { set: keyof typeof SETS }) {
  const { tone, shapes } = SETS[set];
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-clip">
      {(shapes as Shape[]).map((s, i) => {
        const [r0, r1] = s.r ?? [0, 0];
        return (
          <div
            key={i}
            className={cn("shp absolute", s.at)}
            style={{ "--depth": s.depth ?? 1 } as React.CSSProperties}
          >
            <div
              className={cn("shp-bob relative size-full", LOOK[tone][s.kind])}
              style={{ "--t": `${s.t ?? 8}s`, "--r0": `${r0}deg`, "--r1": `${r1}deg` } as React.CSSProperties}
            >
              {s.kind === "plus" && (
                <>
                  <span className="absolute inset-x-0 top-1/2 h-[1.5px] -translate-y-1/2 bg-current" />
                  <span className="absolute inset-y-0 left-1/2 w-[1.5px] -translate-x-1/2 bg-current" />
                </>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
