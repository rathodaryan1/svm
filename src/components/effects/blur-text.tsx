"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

interface BlurTextProps {
  text: string;
  className?: string;
  delayStep?: number;
  highlightLastWords?: number;
  highlightClassName?: string;
  as?: "h1" | "h2" | "h3" | "p";
}

export function BlurText({
  text,
  className,
  delayStep = 0.045,
  highlightLastWords = 0,
  highlightClassName = "text-[#C69B5B]",
  as = "h1",
}: BlurTextProps) {
  const prefersReduced = useReducedMotion();
  const words = text.split(/\s+/).filter(Boolean);
  const Tag = motion[as];

  if (prefersReduced) {
    return (
      <Tag className={className}>
        {words.map((word, idx) => {
          const isHighlighted =
            highlightLastWords > 0 && idx >= words.length - highlightLastWords;
          return (
            <span
              key={`${word}-${idx}`}
              className={cn(isHighlighted && highlightClassName)}
            >
              {word}
              {idx < words.length - 1 ? " " : ""}
            </span>
          );
        })}
      </Tag>
    );
  }

  return (
    <Tag
      className={cn("flex flex-wrap gap-x-[0.28em] gap-y-1", className)}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
    >
      {words.map((word, idx) => {
        const isHighlighted =
          highlightLastWords > 0 && idx >= words.length - highlightLastWords;
        return (
          <motion.span
            key={`${word}-${idx}`}
            variants={{
              hidden: { opacity: 0, filter: "blur(6px)", y: 10 },
              visible: {
                opacity: 1,
                filter: "blur(0px)",
                y: 0,
                transition: {
                  duration: 0.42,
                  delay: idx * delayStep,
                  ease: [0.22, 1, 0.36, 1],
                },
              },
            }}
            className={cn("inline-block", isHighlighted && highlightClassName)}
          >
            {word}
          </motion.span>
        );
      })}
    </Tag>
  );
}
