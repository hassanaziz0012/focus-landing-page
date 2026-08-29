"use client";

import * as React from "react";
import { motion } from "framer-motion";
import clsx from "clsx";
import { twMerge } from "tailwind-merge";

interface BadgeProps {
  children: React.ReactNode;
  dot?: boolean;
  dotColor?: string;
  variant?: "default" | "subtle" | "glow";
  className?: string;
}

export function Badge({
  children,
  dot = false,
  dotColor = "bg-white",
  variant = "default",
  className,
}: BadgeProps) {
  const baseStyles =
    "inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-medium tracking-wide select-none transition-colors";

  const variants = {
    default:
      "bg-neutral-900/90 text-neutral-300 border border-neutral-800/80 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-md",
    subtle: "bg-neutral-950 text-neutral-400 border border-neutral-800/60",
    glow: "bg-neutral-900/90 text-neutral-200 border border-white/10 shadow-[0_0_15px_rgba(255,255,255,0.06)] backdrop-blur-md",
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className={twMerge(clsx(baseStyles, variants[variant], className))}
    >
      {dot && (
        <span className="relative flex h-2 w-2">
          <span
            className={clsx(
              "absolute inline-flex h-full w-full rounded-full opacity-75 animate-ping",
              dotColor
            )}
          />
          <span
            className={clsx(
              "relative inline-flex h-2 w-2 rounded-full",
              dotColor
            )}
          />
        </span>
      )}
      {children}
    </motion.div>
  );
}
