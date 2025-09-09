import { useEffect, useRef } from "react";

interface Point { x: number; y: number; }

const TRAIL_LENGTH = 14;
const EASE = 0.25;

export default function MouseTrail() {
  const target = useRef<Point>({ x: 0, y: 0 });
  const points = useRef<Point[]>(Array.from({ length: TRAIL_LENGTH }, () => ({ x: 0, y: 0 })));
  const raf = useRef<number | null>(null);
  const mounted = useRef(false);

  useEffect(() => {
    mounted.current = true;
    const onMove = (e: MouseEvent) => {
      target.current.x = e.clientX;
      target.current.y = e.clientY;
    };

    window.addEventListener("mousemove", onMove);

    const animate = () => {
      // First point follows the cursor
      const pts = points.current;
      pts[0].x += (target.current.x - pts[0].x) * EASE;
      pts[0].y += (target.current.y - pts[0].y) * EASE;
      // Each subsequent point follows the previous
      for (let i = 1; i < pts.length; i++) {
        pts[i].x += (pts[i - 1].x - pts[i].x) * EASE;
        pts[i].y += (pts[i - 1].y - pts[i].y) * EASE;
      }
      if (mounted.current) raf.current = requestAnimationFrame(animate);
    };

    raf.current = requestAnimationFrame(animate);
    return () => {
      mounted.current = false;
      if (raf.current) cancelAnimationFrame(raf.current);
      window.removeEventListener("mousemove", onMove);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-[60]">
      {points.current.map((p, i) => {
        const t = i / (TRAIL_LENGTH - 1);
        const size = 10 + (1 - t) * 10; // 10px -> 20px
        const opacity = 0.1 + (1 - t) * 0.35; // 0.45 -> 0.1
        const color = `rgba(13, 148, 136, ${opacity.toFixed(3)})`; // teal-600-ish
        return (
          <span
            key={i}
            style={{
              position: "fixed",
              left: p.x - size / 2,
              top: p.y - size / 2,
              width: size,
              height: size,
              borderRadius: "9999px",
              background: color,
              boxShadow: `0 0 ${12 * (1 - t)}px rgba(13, 148, 136, ${opacity})`,
              transform: "translateZ(0)",
            }}
          />
        );
      })}
    </div>
  );
}
