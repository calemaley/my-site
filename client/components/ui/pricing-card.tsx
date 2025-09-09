import * as React from "react";
import { cn } from "@/lib/utils";

interface PricingCardProps extends React.HTMLAttributes<HTMLDivElement> {
  highlight?: boolean;
  children: React.ReactNode;
}

export default function PricingCard({ highlight, className, children, ...rest }: PricingCardProps) {
  const ref = React.useRef<HTMLDivElement>(null);

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const rx = ((x - rect.width / 2) / rect.width) * 12; // rotate Y
    const ry = -((y - rect.height / 2) / rect.height) * 12; // rotate X

    el.style.setProperty("--rx", `${rx}deg`);
    el.style.setProperty("--ry", `${ry}deg`);
    el.style.setProperty("--mx", `${x}px`);
    el.style.setProperty("--my", `${y}px`);
  };

  const onLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty("--rx", `0deg`);
    el.style.setProperty("--ry", `0deg`);
  };

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className={cn(
        "group relative [perspective:1200px]",
        className,
      )}
      {...rest}
    >
      {/* Glow following cursor */}
      <div
        aria-hidden
        className={cn(
          "pointer-events-none absolute -inset-px rounded-xl opacity-0 transition duration-300",
          "bg-[radial-gradient(180px_180px_at_var(--mx)_var(--my),theme(colors.teal.500/.25),transparent_60%)]",
          "group-hover:opacity-100",
        )}
      />

      {/* Animated gradient border */}
      <div
        aria-hidden
        className={cn(
          "pointer-events-none absolute -inset-px rounded-xl",
          "bg-[conic-gradient(from_180deg_at_50%_50%,theme(colors.teal.400/_0.15)_0deg,transparent_90deg,theme(colors.cyan.400/_0.15)_180deg,transparent_270deg,theme(colors.sky.400/_0.15)_360deg)]",
          "blur-[2px] opacity-40 group-hover:opacity-80 transition-opacity duration-500",
        )}
      />

      {/* Card content with 3D tilt */}
      <div
        className={cn(
          "relative overflow-hidden rounded-xl border bg-card text-card-foreground shadow-lg transition-transform duration-300 [transform-style:preserve-3d]",
          "[transform:rotateX(var(--ry,0))_rotateY(var(--rx,0))]",
          highlight ? "border-teal-500/60 shadow-teal-500/20" : "",
        )}
      >
        {/* subtle shine */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{
            background:
              "linear-gradient(120deg, transparent 20%, rgba(20,184,166,.08) 50%, transparent 80%)",
          }}
        />
        {/* sparkle */}
        <div aria-hidden className="pointer-events-none absolute -right-6 -top-6 h-16 w-16 rounded-full bg-teal-400/10 blur-xl group-hover:animate-pulse" />

        <div className="relative p-6">
          {children}
        </div>
      </div>
    </div>
  );
}
