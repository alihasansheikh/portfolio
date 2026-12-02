"use client";

import { useEffect } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { Check, FileText, Zap } from "lucide-react";
import { cn } from "@/lib/utils";

// Floating ornaments for the grey hero, in two depths. The back layer is soft frosted
// tiles that sit behind the photo; the front layer is small pieces of the kind of system
// I build (an enquiry coming in, a job moving through its stages), plus a few icon tiles.
// They rise in after the intro, bob gently, and drift with the mouse and the scroll, the
// back layer less than the front. All of it is decoration, hidden from screen readers, and
// it stays still for anyone who prefers reduced motion.

type Spot = {
  /** Position and visibility classes, e.g. "left-[4%] top-[15%] hidden md:block". */
  at: string;
  /** Entrance delay in seconds, after the intro. */
  d: number;
  /** Bob period in seconds; a different one for each keeps them out of step. */
  t: number;
  /** Bob tilt, from and to, in degrees. */
  r?: [number, number];
  children: React.ReactNode;
};

function Ornament({ at, d, t, r = [0, 0], children }: Spot) {
  return (
    <div className={cn("orn absolute", at)} style={{ "--d": `${d}s` } as React.CSSProperties}>
      <div
        className="orn-bob"
        style={{ "--t": `${t}s`, "--r0": `${r[0]}deg`, "--r1": `${r[1]}deg` } as React.CSSProperties}
      >
        {children}
      </div>
    </div>
  );
}

// Tailwind shadow, so it adds to a ring rather than replacing it.
const SHADOW = "shadow-[0_20px_44px_-18px_rgba(28,29,32,0.5)]";

const Glass = ({ className }: { className: string }) => <div className={cn("orn-glass", className)} />;

const Tile = ({ className, children }: { className: string; children: React.ReactNode }) => (
  <div className={cn(SHADOW, "grid place-items-center rounded-2xl", className)}>{children}</div>
);

function useLayerOffset(progress: MotionValue<number>, scroll: number, px: MotionValue<number>, py: MotionValue<number>, depth: number) {
  const fromScroll = useTransform(progress, [0, 1], [0, scroll]);
  const x = useTransform(px, (v) => v * depth * 18);
  const y = useTransform([fromScroll, py] as MotionValue<number>[], ([s, p]: number[]) => s + p * depth * 12);
  return { x, y };
}

export function HeroOrnamentsBack({ progress, pointer }: { progress: MotionValue<number>; pointer: Pointer }) {
  const reduce = useReducedMotion();
  const { x, y } = useLayerOffset(progress, reduce ? 0 : 90, pointer.x, pointer.y, 0.35);
  return (
    <motion.div aria-hidden style={{ x, y }} className="orn-layer pointer-events-none absolute inset-0 z-0">
      {/* desktop */}
      <Ornament at="left-[4%] top-[15%] hidden md:block" d={0.1} t={8} r={[-4, -1]}>
        <Glass className="h-24 w-36" />
      </Ornament>
      <Ornament at="left-[26%] top-[11%] hidden md:block" d={0.35} t={9.5} r={[3, 6]}>
        <Glass className="size-24" />
      </Ornament>
      <Ornament at="right-[22%] top-[11%] hidden md:block" d={0.5} t={7.5} r={[-2, 2]}>
        <Glass className="h-20 w-28" />
      </Ornament>
      <Ornament at="left-[17%] top-[53%] hidden lg:block" d={0.25} t={10} r={[6, 2]}>
        <Glass className="size-28" />
      </Ornament>
      <Ornament at="right-[3%] top-[66%] hidden xl:block" d={0.6} t={8.5} r={[-5, -2]}>
        <Glass className="h-24 w-36" />
      </Ornament>
      {/* phones: beside the photo, below the words */}
      <Ornament at="left-[4%] top-[70%] md:hidden" d={0.2} t={8} r={[-6, -2]}>
        <Glass className="size-14" />
      </Ornament>
      <Ornament at="right-[3%] top-[79%] md:hidden" d={0.45} t={9} r={[4, 8]}>
        <Glass className="size-12" />
      </Ornament>
    </motion.div>
  );
}

export function HeroOrnamentsFront({ progress, pointer }: { progress: MotionValue<number>; pointer: Pointer }) {
  const reduce = useReducedMotion();
  const { x, y } = useLayerOffset(progress, reduce ? 0 : -140, pointer.x, pointer.y, 1);
  return (
    <motion.div aria-hidden style={{ x, y }} className="orn-layer pointer-events-none absolute inset-0 z-[5]">
      {/* an enquiry arriving */}
      <Ornament at="left-[7%] top-[21%] hidden lg:block" d={0.45} t={7} r={[-2, 0]}>
        <div className={cn(SHADOW, "w-52 rounded-2xl bg-ink p-4 text-white ring-1 ring-white/10")}>
          <p className="flex items-center gap-2 text-[12px] font-semibold">
            <span className="size-2 rounded-full bg-[#8f9cff] shadow-[0_0_0_4px_rgba(69,92,233,0.35)]" />
            New enquiry
          </p>
          <div className="mt-3 h-1.5 w-[85%] rounded-full bg-white/25" />
          <div className="mt-2 h-1.5 w-[58%] rounded-full bg-white/15" />
          <div className="mt-3 flex gap-1.5">
            <span className="h-5 w-14 rounded-full bg-blue" />
            <span className="h-5 w-10 rounded-full bg-white/10" />
          </div>
        </div>
      </Ornament>

      {/* a job moving through its stages */}
      <Ornament at="left-[4%] top-[50%] hidden lg:block" d={0.7} t={8} r={[1, 3]}>
        <div className={cn(SHADOW, "w-56 rounded-2xl bg-white p-4 text-ink")}>
          <p className="flex items-center justify-between text-[11px] font-semibold">
            <span>Job stages</span>
            <span className="text-blue">3 of 4</span>
          </p>
          <ol className="mt-3 flex items-center">
            {[0, 1, 2, 3].map((i) => (
              <li key={i} className={cn("flex items-center", i < 3 && "flex-1")}>
                <span
                  className={cn(
                    "grid size-5 shrink-0 place-items-center rounded-full",
                    i < 2 && "bg-blue text-white",
                    i === 2 && "bg-white ring-2 ring-inset ring-blue",
                    i === 3 && "bg-hair",
                  )}
                >
                  {i < 2 && <Check className="size-3" strokeWidth={3} />}
                </span>
                {i < 3 && <span className={cn("h-0.5 flex-1", i < 2 ? "bg-blue" : "bg-hair")} />}
              </li>
            ))}
          </ol>
          <p className="mt-2 flex justify-between text-[10px] text-soft">
            <span>Lead</span>
            <span>Quote</span>
            <span>Job</span>
            <span>Invoice</span>
          </p>
        </div>
      </Ornament>

      {/* icon tiles */}
      <Ornament at="left-[35%] top-[15%] hidden md:block" d={0.55} t={6.5} r={[-8, -3]}>
        <Tile className="size-14 bg-blue text-white">
          <Zap className="size-6" strokeWidth={1.8} />
        </Tile>
      </Ornament>
      <Ornament at="right-[8%] top-[13%] hidden md:block" d={0.8} t={7.5} r={[5, 9]}>
        <Tile className="size-12 bg-white text-blue">
          <Check className="size-6" strokeWidth={2.4} />
        </Tile>
      </Ornament>
      <Ornament at="left-[25%] top-[37%] hidden lg:block" d={0.95} t={9} r={[-4, 1]}>
        <Tile className="size-11 rounded-xl bg-ink text-white">
          <FileText className="size-5" strokeWidth={1.7} />
        </Tile>
      </Ornament>
      {/* phones */}
      <Ornament at="right-[5%] top-[68%] md:hidden" d={0.6} t={7} r={[-8, -3]}>
        <Tile className="size-10 rounded-xl bg-blue text-white">
          <Zap className="size-5" strokeWidth={1.8} />
        </Tile>
      </Ornament>
    </motion.div>
  );
}

export type Pointer = { x: MotionValue<number>; y: MotionValue<number> };

/** Mouse position over the window, from -1 to 1 on each axis, smoothed. Stays at 0 on
    touch screens and for reduced motion. */
export function usePointer(): Pointer {
  const reduce = useReducedMotion();
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 50, damping: 18, mass: 0.8 });
  const y = useSpring(rawY, { stiffness: 50, damping: 18, mass: 0.8 });

  useEffect(() => {
    if (reduce || !matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      rawX.set((e.clientX / window.innerWidth) * 2 - 1);
      rawY.set((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, [reduce, rawX, rawY]);

  return { x, y };
}
