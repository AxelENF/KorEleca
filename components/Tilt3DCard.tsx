"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { cn } from "@/lib/utils";

export function Tilt3DCard({
  children,
  className = "",
  spotlightColor = "rgba(40, 35, 188, 0.11)",
  maxTilt = 5,
}: {
  children: React.ReactNode;
  className?: string;
  spotlightColor?: string;
  maxTilt?: number;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const spotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    if (prefersReduced || !finePointer) return;

    gsap.set(el, { transformPerspective: 1000, transformStyle: "preserve-3d" });

    const rotX = gsap.quickTo(el, "rotateX", { duration: 0.38, ease: "power2.out" });
    const rotY = gsap.quickTo(el, "rotateY", { duration: 0.38, ease: "power2.out" });

    const onMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width;
      const py = (e.clientY - rect.top) / rect.height;

      rotY((px - 0.5) * maxTilt * 2);
      rotX((0.5 - py) * maxTilt * 2);

      if (spotRef.current) {
        spotRef.current.style.opacity = "1";
        spotRef.current.style.background = `radial-gradient(360px circle at ${px * 100}% ${py * 100}%, ${spotlightColor}, transparent 70%)`;
      }
    };

    const onLeave = () => {
      rotX(0);
      rotY(0);
      if (spotRef.current) {
        spotRef.current.style.opacity = "0";
      }
    };

    el.addEventListener("mousemove", onMove);
    el.addEventListener("mouseleave", onLeave);

    return () => {
      el.removeEventListener("mousemove", onMove);
      el.removeEventListener("mouseleave", onLeave);
    };
  }, [maxTilt, spotlightColor]);

  return (
    <div
      ref={cardRef}
      className={cn(
        "relative will-change-transform transition-shadow duration-300",
        className
      )}
    >
      <div
        ref={spotRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 rounded-[inherit] opacity-0 transition-opacity duration-300"
      />
      {children}
    </div>
  );
}
