"use client";

import { useEffect, useState } from "react";
import type { TocItem } from "@/lib/taxonomy";
import { cx } from "@/components/ui/primitives";

/** Sticky table of contents with scroll-spy. */
export function Toc({ items, title }: { items: TocItem[]; title: string }) {
  const [active, setActive] = useState(items[0]?.id);
  useEffect(() => {
    const els = items.map((i) => document.getElementById(i.id)).filter((e): e is HTMLElement => !!e);
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-15% 0px -70% 0px" },
    );
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, [items]);
  return (
    <nav aria-label={title} className="sticky top-24">
      <p className="font-mono text-[0.7rem] uppercase tracking-[0.14em] text-ink-3">{title}</p>
      <ol className="mt-4 border-l border-line">
        {items.map((it, i) => (
          <li key={it.id}>
            <a
              href={`#${it.id}`}
              aria-current={active === it.id ? "location" : undefined}
              className={cx(
                "-ml-px flex gap-3 border-l py-1.5 pl-4 text-[0.86rem] transition-colors",
                active === it.id ? "border-accent text-ink" : "border-transparent text-ink-3 hover:text-ink",
              )}
            >
              <span className="font-mono text-[0.7rem] leading-[1.4rem]">{String(i + 1).padStart(2, "0")}</span>
              {it.title}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
