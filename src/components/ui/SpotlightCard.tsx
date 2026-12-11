"use client";

import {
  useEffect,
  useRef,
  useState,
  type PointerEvent,
  type ReactNode,
} from "react";

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  as?: "div" | "article";
}

export function SpotlightCard({
  children,
  className = "",
  as = "div",
}: SpotlightCardProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [isPointerFine, setIsPointerFine] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(hover: hover) and (pointer: fine)");
    const updateMatch = () => setIsPointerFine(mediaQuery.matches);

    updateMatch();
    mediaQuery.addEventListener("change", updateMatch);
    return () => mediaQuery.removeEventListener("change", updateMatch);
  }, []);

  const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
    if (!isPointerFine || event.pointerType !== "mouse") return;
    const node = cardRef.current;
    if (!node) return;

    const rect = node.getBoundingClientRect();
    node.style.setProperty("--mouse-x", `${event.clientX - rect.left}px`);
    node.style.setProperty("--mouse-y", `${event.clientY - rect.top}px`);
  };

  const handlePointerEnter = (event: PointerEvent<HTMLElement>) => {
    if (!isPointerFine || event.pointerType !== "mouse") return;
    handlePointerMove(event);
    setIsHovered(true);
  };

  const handlePointerLeave = () => {
    setIsHovered(false);
  };

  const Tag = as;

  return (
    <Tag
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
      className={`relative overflow-hidden rounded-xl border border-[#1E1E22] bg-[#0A0A0C] transition-colors duration-200 ${className}`}
    >
      {isPointerFine ? (
        <>
          <div
            aria-hidden="true"
            className={`spotlight-surface pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300 ${
              isHovered ? "opacity-100" : "opacity-0"
            }`}
          />
          <div
            aria-hidden="true"
            className={`spotlight-border pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300 ${
              isHovered ? "opacity-100" : "opacity-0"
            }`}
          />
        </>
      ) : null}

      <div className="relative z-10 h-full">{children}</div>
    </Tag>
  );
}
