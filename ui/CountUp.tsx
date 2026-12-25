"use client";
// A figure that counts up to its value when it appears (after Animate UI's
// Counting Number). It keeps its place while the library loads, and shows the
// value as it is if that takes long or the device asks for less motion.
import { useEffect, useLayoutEffect, useRef } from "react";

const useBefore = typeof window === "undefined" ? useEffect : useLayoutEffect;

// Staff, who open the page many times a day, get a quicker count.
export function CountUp({ value, quick }: { value: string | number; quick?: boolean }) {
  const at = useRef<HTMLDataElement>(null);
  const shown = useRef(0);
  const text = String(value);
  useBefore(() => {
    const el = at.current,
      unit = text.endsWith("%") ? "%" : "",
      to = Number(unit ? text.slice(0, -1) : text);
    if (!el || !Number.isFinite(to) || to === shown.current || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const decimals = (text.replace("%", "").split(".")[1] || "").length;
    let stop = () => {},
      over = false;
    const settle = () => {
      over = true;
      el.style.opacity = "";
      el.textContent = text;
      shown.current = to;
    };
    el.style.opacity = "0";
    const late = setTimeout(settle, 500);
    import("./count").then(({ animate }) => {
      if (over) return;
      clearTimeout(late);
      el.style.opacity = "";
      const run = animate(shown.current, to, {
        duration: quick ? 0.45 : 0.9,
        ease: [0.16, 1, 0.3, 1],
        onUpdate: (n) => (el.textContent = n.toFixed(decimals) + unit),
        onComplete: settle,
      });
      stop = () => run.stop();
    }, settle);
    return () => {
      clearTimeout(late);
      stop();
      if (!over) settle();
    };
  }, [text, quick]);
  // Not a <span>: the cards style theirs, and the figure keeps its own look.
  return (
    <data ref={at} value={text}>
      {text}
    </data>
  );
}
