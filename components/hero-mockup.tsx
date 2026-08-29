"use client";

import * as React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Flame } from "lucide-react";

export function HeroMockup() {
  return (
    <div className="relative mx-auto w-full max-w-4xl">
      {/* Outer Glow & Ambient Backdrop */}
      <div className="absolute -inset-1 bg-gradient-to-b from-white/10 via-white/[0.02] to-transparent rounded-[2.5rem] blur-2xl opacity-40 pointer-events-none" />

      {/* Main Tablet / Window Container */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        className="relative rounded-2xl sm:rounded-[2rem] border border-white/15 bg-neutral-950/90 shadow-[0_20px_80px_rgba(0,0,0,0.8),inset_0_1px_0_rgba(255,255,255,0.15)] overflow-hidden backdrop-blur-xl"
      >
        {/* GNOME / OS Top Bar */}
        <div className="flex items-center justify-between border-b border-white/[0.08] bg-neutral-900/60 px-4 sm:px-6 py-2.5 text-xs text-neutral-400 select-none">
          <div className="flex items-center gap-2">
            <div className="flex gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-neutral-700/80" />
              <span className="w-2.5 h-2.5 rounded-full bg-neutral-700/80" />
              <span className="w-2.5 h-2.5 rounded-full bg-neutral-700/80" />
            </div>
            <span className="ml-3 hidden sm:inline-block text-[11px] text-neutral-500">
              focus-tasks@gnome-shell
            </span>
          </div>

          {/* Center GNOME Panel Indicator */}
          <div className="flex items-center gap-2 bg-neutral-950/80 border border-white/10 px-3 py-1 rounded-full text-white font-medium text-[11px] shadow-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
            <span className="truncate max-w-[180px] sm:max-w-none">
              🎯 1 Task Active: Build landing page
            </span>
            <span className="text-neutral-400 font-mono text-[10px] bg-neutral-900 px-1.5 py-0.5 rounded">
              60m
            </span>
          </div>

          {/* Right Status */}
          <div className="flex items-center gap-3 text-[11px] text-neutral-400">
            <span className="flex items-center gap-1 text-neutral-300">
              <Flame className="w-3 h-3 text-white" />
              <span>4d Streak</span>
            </span>
            <span className="hidden sm:inline-block font-mono">10:42 AM</span>
          </div>
        </div>

        {/* Inner Display Area showcasing main-page.png */}
        <div className="relative p-6 sm:p-10 md:p-12 flex items-center justify-center bg-gradient-to-b from-neutral-900/30 via-neutral-950/70 to-black overflow-hidden">
          {/* Ambient center glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] bg-white/[0.03] rounded-full blur-3xl pointer-events-none" />

          {/* Popup Card Mockup */}
          <div className="relative z-10 max-w-[420px] sm:max-w-[460px] w-full rounded-2xl overflow-hidden border border-white/15 shadow-[0_20px_50px_rgba(0,0,0,0.8),0_0_30px_rgba(255,255,255,0.03)] bg-neutral-900/90 transition-transform duration-300 hover:scale-[1.01]">
            <Image
              src="/main-page.png"
              alt="Focus Tasks GNOME Extension interface"
              width={495}
              height={562}
              priority
              className="w-full h-auto object-contain block select-none"
            />
          </div>
        </div>
      </motion.div>
    </div>
  );
}
