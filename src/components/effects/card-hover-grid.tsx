"use client";

import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

interface CardHoverItemProps {
  id: string;
  hoveredId: string | null;
  onHover: (id: string | null) => void;
  layoutGroup: string;
  className?: string;
  children: React.ReactNode;
}

export function CardHoverItem({
  id,
  hoveredId,
  onHover,
  layoutGroup,
  className,
  children,
}: CardHoverItemProps) {
  const prefersReduced = useReducedMotion();
  const isHovered = hoveredId === id;

  return (
    <div
      className="relative group block h-full"
      onMouseEnter={() => onHover(id)}
      onMouseLeave={() => onHover(null)}
    >
      {isHovered && !prefersReduced && (
        <motion.span
          layoutId={layoutGroup}
          className="absolute -inset-1.5 rounded-xl bg-[#E7EDE7] block -z-0 pointer-events-none"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, transition: { duration: 0.18 } }}
          exit={{ opacity: 0, transition: { duration: 0.15 } }}
        />
      )}
      <div
        className={cn(
          "relative z-10 h-full rounded-lg border border-[#DFE4DD] bg-white transition-colors duration-200 group-hover:border-[#12372A]/35",
          className
        )}
      >
        {children}
      </div>
    </div>
  );
}

export function useCardHoverState() {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  return { hoveredId, setHoveredId };
}
