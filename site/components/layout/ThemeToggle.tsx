"use client";

import { useSyncExternalStore } from "react";

const subscribe = (cb: () => void) => {
  const obs = new MutationObserver(cb);
  obs.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
  return () => obs.disconnect();
};
const isDark = () => document.documentElement.classList.contains("dark");

export function ThemeToggle({ label, light, dark }: { label: string; light: string; dark: string }) {
  const dk = useSyncExternalStore(subscribe, isDark, () => false);
  const toggle = () => {
    const next = !isDark();
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem("theme", next ? "dark" : "light");
    } catch {}
  };
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={`${label}: ${dk ? dark : light}`}
      title={`${label}: ${dk ? dark : light}`}
      className="grid size-9 place-items-center rounded-full text-ink-2 transition-colors hover:bg-sunk hover:text-ink"
    >
      <svg viewBox="0 0 20 20" className="size-[18px]" aria-hidden>
        <circle cx="10" cy="10" r="7" fill="none" stroke="currentColor" strokeWidth="1.4" />
        <path d="M10 3a7 7 0 0 1 0 14Z" fill="currentColor" className="origin-center transition-transform duration-500" style={{ transform: dk ? "rotate(180deg)" : "none" }} />
      </svg>
    </button>
  );
}
