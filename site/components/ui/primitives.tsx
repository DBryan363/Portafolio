import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

export function cx(...parts: (string | false | null | undefined)[]) {
  return parts.filter(Boolean).join(" ");
}

export function Container({ className, ...props }: ComponentProps<"div">) {
  return <div className={cx("mx-auto w-full max-w-[1200px] px-5 sm:px-8", className)} {...props} />;
}

/** Monospace section label: "§ 02 — Disciplines". */
export function Kicker({ index, children, className }: { index?: string; children: ReactNode; className?: string }) {
  return (
    <p className={cx("font-mono text-[0.72rem] uppercase tracking-[0.14em] text-ink-3", className)}>
      {index && <span className="text-accent">§&nbsp;{index}</span>}
      {index && <span aria-hidden> — </span>}
      {children}
    </p>
  );
}

export function Tag({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span className={cx("inline-flex items-center rounded-[5px] border border-line px-2 py-0.5 font-mono text-[0.7rem] text-ink-2", className)}>
      {children}
    </span>
  );
}

/** Visible marker for provisional content. */
export function PlaceholderTag({ label, className }: { label: string; className?: string }) {
  return (
    <span
      className={cx(
        "inline-flex items-center gap-1.5 rounded-[5px] border border-dashed border-accent/60 bg-accent-soft px-2 py-0.5 font-mono text-[0.68rem] uppercase tracking-[0.08em] text-accent",
        className,
      )}
    >
      <span aria-hidden className="size-1 rounded-full bg-accent" />
      {label}
    </span>
  );
}

const statusStyle = {
  live: "bg-pos",
  "in-progress": "bg-accent animate-blink",
  planned: "bg-ink-3/50",
} as const;

export function StatusDot({ status, label }: { status: keyof typeof statusStyle; label: string }) {
  return (
    <span className="inline-flex items-center gap-2 font-mono text-[0.7rem] uppercase tracking-[0.1em] text-ink-2">
      <span aria-hidden className={cx("size-1.5 rounded-full", statusStyle[status])} />
      {label}
    </span>
  );
}

type ButtonProps = { href: string; variant?: "solid" | "ghost"; children: ReactNode; className?: string; external?: boolean };

export function ButtonLink({ href, variant = "solid", children, className, external }: ButtonProps) {
  const cls = cx(
    "group inline-flex h-11 items-center gap-2 rounded-full px-5 text-[0.92rem] font-medium transition-[background,color,border-color,transform] duration-300 active:scale-[0.98]",
    variant === "solid"
      ? "bg-ink text-bg hover:bg-accent hover:text-accent-ink"
      : "border border-line-strong text-ink hover:border-ink",
    className,
  );
  const arrow = (
    <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-0.5">
      {external ? "↗" : "→"}
    </span>
  );
  if (external)
    return (
      <a href={href} className={cls} target="_blank" rel="noreferrer">
        {children}
        {arrow}
      </a>
    );
  return (
    <Link href={href} className={cls}>
      {children}
      {arrow}
    </Link>
  );
}

export function SectionHeader({
  index,
  kicker,
  title,
  lead,
  className,
}: {
  index?: string;
  kicker: string;
  title: ReactNode;
  lead?: ReactNode;
  className?: string;
}) {
  return (
    <header className={cx("max-w-2xl", className)} data-reveal>
      <Kicker index={index}>{kicker}</Kicker>
      <h2 className="mt-4 font-display text-[clamp(2rem,4.2vw,3rem)] leading-[1.05] tracking-[-0.02em] text-ink">{title}</h2>
      {lead && <p className="mt-4 text-[1.05rem] leading-relaxed text-ink-2">{lead}</p>}
    </header>
  );
}
