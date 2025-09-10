import * as React from "react";
import { cn } from "@/lib/utils";

interface TiltCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

export default function TiltCard({
  className,
  children,
  ...rest
}: TiltCardProps) {
  const ref = React.useRef<HTMLDivElement>(null);

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const rx = ((x - rect.width / 2) / rect.width) * 10;
    const ry = -((y - rect.height / 2) / rect.height) * 10;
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
      className={cn("group relative [perspective:1000px]", className)}
      {...rest}
    >
      <div
        className={cn(
          "relative rounded-xl border bg-card text-card-foreground shadow-md transition-transform duration-300 [transform-style:preserve-3d] [transform:rotateX(var(--ry,0))_rotateY(var(--rx,0))]",
        )}
      >
        <div
          aria-hidden
          className="pointer-events-none absolute -inset-px rounded-xl opacity-0 transition group-hover:opacity-100 bg-[radial-gradient(160px_160px_at_var(--mx)_var(--my),theme(colors.teal.500/.15),transparent_60%)]"
        />
        <div className="relative p-6">{children}</div>
      </div>
    </div>
  );
}
