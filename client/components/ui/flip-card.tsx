import * as React from "react";
import { cn } from "@/lib/utils";

export interface FlipCardProps {
  front: React.ReactNode;
  back: React.ReactNode;
  className?: string;
  direction?: "x" | "y";
}

export function FlipCard({
  front,
  back,
  className,
  direction = "y",
}: FlipCardProps) {
  const rotateClass =
    direction === "x"
      ? "group-hover:[transform:rotateX(180deg)]"
      : "group-hover:[transform:rotateY(180deg)]";
  const backRotate =
    direction === "x"
      ? "[transform:rotateX(180deg)]"
      : "[transform:rotateY(180deg)]";

  return (
    <div className={cn("group [perspective:1000px]", className)}>
      <div
        className={cn(
          "relative min-h-[180px] w-full rounded-lg border bg-card text-card-foreground shadow-sm transition-transform duration-500 [transform-style:preserve-3d] hover:shadow-xl",
          rotateClass,
        )}
      >
        <div className="absolute inset-0 [backface-visibility:hidden] p-6 flex flex-col items-center justify-center text-center">
          {front}
        </div>
        <div
          className={cn(
            "absolute inset-0 p-6 flex flex-col items-center justify-center text-center [backface-visibility:hidden]",
            backRotate,
          )}
        >
          {back}
        </div>
      </div>
    </div>
  );
}

export default FlipCard;
