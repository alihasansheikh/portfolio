"use client";

import { useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

type Item = { label: string; href: string; note?: string };

// "Services" in the top nav. It is a disclosure button, not a hover-only menu: a click,
// a tap or Enter opens it, and hovering with a mouse opens it too. Esc, a click outside
// or tabbing away closes it. The last item links to the full list on the home page.
export default function NavDropdown({
  label,
  items,
  current,
}: {
  label: string;
  items: Item[];
  /** Path of the page being shown, to mark the matching link. */
  current?: string;
}) {
  const [open, setOpen] = useState(false);
  const openedBy = useRef<"hover" | "click" | null>(null);
  const closeTimer = useRef<number | undefined>(undefined);
  const wrap = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const panelId = useId();

  const pages = items.slice(0, -1);
  const all = items[items.length - 1];
  const here = !!current && pages.some((i) => i.href === current);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: PointerEvent) => {
      if (!wrap.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      const inside = wrap.current?.contains(document.activeElement);
      setOpen(false);
      if (inside) button.current?.focus();
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  useEffect(() => () => window.clearTimeout(closeTimer.current), []);

  const onEnter = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    window.clearTimeout(closeTimer.current);
    if (!open) {
      openedBy.current = "hover";
      setOpen(true);
    }
  };
  const onLeave = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || openedBy.current !== "hover") return;
    closeTimer.current = window.setTimeout(() => setOpen(false), 160);
  };
  const onClick = () => {
    // A click on a menu the mouse has already opened keeps it open rather than closing it.
    if (open && openedBy.current === "hover") {
      openedBy.current = "click";
      return;
    }
    openedBy.current = "click";
    setOpen((o) => !o);
  };
  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key !== "ArrowDown") return;
    e.preventDefault();
    openedBy.current = "click";
    setOpen(true);
    requestAnimationFrame(() => wrap.current?.querySelector<HTMLAnchorElement>(`[id="${panelId}"] a`)?.focus());
  };

  return (
    <div
      ref={wrap}
      className="relative"
      onPointerEnter={onEnter}
      onPointerLeave={onLeave}
      onBlur={(e) => {
        if (!wrap.current?.contains(e.relatedTarget as Node | null) && e.relatedTarget) setOpen(false);
      }}
    >
      <button
        ref={button}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={onClick}
        onKeyDown={onKeyDown}
        className="group relative inline-flex min-h-11 items-center gap-1 whitespace-nowrap px-1.5 lg:px-3"
      >
        {label}
        <ChevronDown
          aria-hidden
          strokeWidth={1.8}
          className={cn("size-4 transition-transform duration-300", open && "rotate-180")}
        />
        <span
          aria-hidden
          className={cn(
            "absolute bottom-1 left-1/2 size-1.5 -translate-x-1/2 rounded-full bg-ink transition-transform duration-300 group-hover:scale-100",
            here ? "scale-100" : "scale-0",
          )}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            id={panelId}
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            // The top padding bridges the gap to the button, so the mouse can cross it.
            className="absolute left-1/2 top-full z-40 w-[21rem] -translate-x-1/2 pt-2"
          >
            <div className="rounded-2xl bg-white p-2 text-ink shadow-[0_24px_60px_-18px_rgba(28,29,32,0.45)] ring-1 ring-ink/5">
              <ul>
                {pages.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      aria-current={item.href === current ? "page" : undefined}
                      onClick={() => setOpen(false)}
                      className="block rounded-xl px-4 py-3 transition-colors hover:bg-[#f1f2f3] focus-visible:bg-[#f1f2f3] aria-[current=page]:bg-[#f1f2f3]"
                    >
                      <span className="block text-[15px] font-semibold leading-snug">{item.label}</span>
                      {item.note && <span className="mt-0.5 block text-sm font-normal leading-snug text-soft">{item.note}</span>}
                    </a>
                  </li>
                ))}
              </ul>
              <div className="mx-4 my-1 border-t border-hair" />
              <a
                href={all.href}
                onClick={() => setOpen(false)}
                className="group/all flex items-center justify-between rounded-xl px-4 py-3 text-[15px] font-semibold transition-colors hover:bg-[#f1f2f3] focus-visible:bg-[#f1f2f3]"
              >
                {all.label}
                <ArrowRight
                  aria-hidden
                  strokeWidth={1.8}
                  className="size-4 transition-transform duration-300 group-hover/all:translate-x-0.5"
                />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
