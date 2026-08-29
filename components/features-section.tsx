"use client";

import * as React from "react";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Container } from "./ui/container";
import {
  Target,
  BarChart3,
  RefreshCw,
  Flame,
  Check,
} from "lucide-react";

export function FeaturesSection() {
  const [activeFeature, setActiveFeature] = useState<0 | 1 | 2>(0);

  const features = [
    {
      id: 0,
      title: "Focus on one task at a time",
      tabLabel: "Focus on one task",
      subtitle: "Linear single-task execution",
      description:
        "No overwhelming multi-tasking lists. Keep only the current objective in front of you until it is 100% complete.",
      icon: Target,
      tag: "Single-Tasking",
    },
    {
      id: 1,
      title: "Track your focus stats seamlessly",
      tabLabel: "Track focus stats",
      subtitle: "Effortless analytics & streaks",
      description:
        "Understand your personal focus rhythm, track uninterrupted session minutes, and build unbreakable daily momentum.",
      icon: BarChart3,
      tag: "Deep Metrics",
    },
    {
      id: 2,
      title: "Sync with Google Tasks automatically",
      tabLabel: "Sync with Google Tasks",
      subtitle: "Instant cloud synchronization",
      description:
        "Import your existing Google Tasks without lifting a finger. What you finish in GNOME updates in Google Tasks instantly.",
      icon: RefreshCw,
      tag: "Cloud Sync",
    },
  ];

  return (
    <section id="features" className="py-24 sm:py-32 relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-white/[0.02] rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-white/[0.02] rounded-full blur-3xl pointer-events-none" />

      <Container size="lg">
        {/* Top Header */}
        <div className="max-w-3xl mb-12 lg:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white leading-tight">
            The todo app for ADHD brains
          </h2>
        </div>

        {/* Visual Cards Row (Left UI Card + Right Photo Card) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch mb-10">
          {/* Left Card: Dynamic Interactive App Preview (~60% / col-span-7) */}
          <motion.div
            layout
            className="lg:col-span-7 bg-neutral-950/90 border border-white/15 rounded-2xl sm:rounded-3xl p-6 sm:p-8 flex flex-col justify-between shadow-2xl relative overflow-hidden backdrop-blur-xl min-h-[420px]"
          >
            {/* Ambient inner glow */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/[0.03] rounded-full blur-3xl pointer-events-none" />

            <AnimatePresence mode="wait">
              {activeFeature === 0 && (
                <motion.div
                  key="feat-0"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-6"
                >
                  <div className="border-b border-white/10 pb-4">
                    <h4 className="text-xl font-bold text-white">
                      Zero Multitasking. Pure Immersion.
                    </h4>
                  </div>

                  <div className="bg-neutral-900/80 border border-white/10 rounded-2xl p-5 space-y-3">
                    <div className="flex items-center justify-end">
                      <span className="text-xs text-neutral-400 bg-black/60 px-2 py-0.5 rounded border border-white/5">
                        25:00 Block
                      </span>
                    </div>

                    <div className="space-y-2">
                      {/* Active Focused Task */}
                      <div className="p-3.5 sm:p-4 rounded-xl bg-black/80 border border-white/20 flex items-center justify-between shadow-sm">
                        <div className="flex items-center gap-3">
                          <div className="w-5 h-5 rounded-full bg-white text-black flex items-center justify-center shrink-0">
                            <Check className="w-3 h-3 stroke-[3]" />
                          </div>
                          <span className="text-sm font-semibold text-white">
                            Write Technical Proposal for v2.0
                          </span>
                        </div>
                        <span className="text-xs text-white bg-neutral-900 px-2.5 py-1 rounded-full border border-white/10 shrink-0">
                          In Progress
                        </span>
                      </div>

                      {/* Pending Queued Task 1 */}
                      <div className="p-3 rounded-xl bg-black/40 border border-white/5 flex items-center justify-between opacity-60">
                        <div className="flex items-center gap-3">
                          <div className="w-4 h-4 rounded-full border border-neutral-700 bg-neutral-900 shrink-0" />
                          <span className="text-xs text-neutral-300">
                            Review team pull requests & merge updates
                          </span>
                        </div>
                        <span className="text-[11px] text-neutral-500">
                          Pending
                        </span>
                      </div>

                      {/* Pending Queued Task 2 */}
                      <div className="p-3 rounded-xl bg-black/40 border border-white/5 flex items-center justify-between opacity-60">
                        <div className="flex items-center gap-3">
                          <div className="w-4 h-4 rounded-full border border-neutral-700 bg-neutral-900 shrink-0" />
                          <span className="text-xs text-neutral-300">
                            Plan weekly sprint milestones
                          </span>
                        </div>
                        <span className="text-[11px] text-neutral-500">
                          Pending
                        </span>
                      </div>
                    </div>

                    <div className="text-xs text-neutral-400 leading-relaxed pt-1">
                      Work on one task at a time. Everything else stays away until you finish your one focus task.
                    </div>
                  </div>
                </motion.div>
              )}

              {activeFeature === 1 && (
                <motion.div
                  key="feat-1"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-6"
                >
                  <div className="border-b border-white/10 pb-4">
                    <h4 className="text-xl font-bold text-white">
                      Track Real Attention, Not Vanishing Hours
                    </h4>
                  </div>

                  <div className="bg-neutral-900/80 border border-white/10 rounded-2xl p-5 space-y-4">
                    <div className="grid grid-cols-2 gap-3">
                      <div className="p-3 bg-black/70 rounded-xl border border-white/5">
                        <div className="text-[11px] text-neutral-400">Total Focused Time</div>
                        <div className="text-xl font-bold text-white mt-1">4.2 hrs today</div>
                      </div>
                      <div className="p-3 bg-black/70 rounded-xl border border-white/5">
                        <div className="text-[11px] text-neutral-400">Tasks Completed</div>
                        <div className="text-xl font-bold text-white mt-1">12</div>
                      </div>
                    </div>

                    <div className="p-3 bg-black/70 rounded-xl border border-white/5">
                      <div className="flex justify-between text-xs text-neutral-400 mb-2">
                        <span>Weekly Stats</span>
                        <span className="text-white">Peak: 10:00 AM - 2:00 PM</span>
                      </div>
                      <div className="grid grid-cols-7 gap-2 items-end h-16 pt-1">
                        {[
                          { day: "Mon", val: 55 },
                          { day: "Tue", val: 75 },
                          { day: "Wed", val: 95 },
                          { day: "Thu", val: 60 },
                          { day: "Fri", val: 85 },
                          { day: "Sat", val: 45 },
                          { day: "Sun", val: 70 },
                        ].map((item, i) => (
                          <div key={i} className="flex flex-col items-center gap-1.5 h-full justify-end">
                            <div
                              className="w-full bg-white/80 rounded-t hover:bg-white transition-all"
                              style={{ height: `${item.val}%` }}
                            />
                            <span className="text-[10px] text-neutral-400">
                              {item.day}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {activeFeature === 2 && (
                <motion.div
                  key="feat-2"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-6"
                >
                  <div className="border-b border-white/10 pb-4">
                    <h4 className="text-xl font-bold text-white">
                      Two-Way Instant Synchronization
                    </h4>
                  </div>

                  <div className="bg-neutral-900/80 border border-white/10 rounded-2xl p-5 space-y-3">
                    <div className="flex items-center justify-between p-3 rounded-xl bg-black/70 border border-white/5 text-xs text-neutral-300">
                      <div className="flex items-center gap-2.5">
                        <span className="w-2 h-2 rounded-full bg-white" />
                        <span>Google Tasks List: &ldquo;My Daily Goals&rdquo;</span>
                      </div>
                      <span className="text-neutral-400">14 synced</span>
                    </div>

                    <div className="p-3.5 rounded-xl bg-black/70 border border-white/5 space-y-2">
                      <div className="text-xs text-neutral-400">Sync Behavior:</div>
                      <div className="text-xs text-neutral-200 flex items-center gap-2">
                        <Check className="w-3.5 h-3.5 text-white" />
                        <span>Mark completed on GNOME → Updates in Google Tasks instantly</span>
                      </div>
                      <div className="text-xs text-neutral-200 flex items-center gap-2">
                        <Check className="w-3.5 h-3.5 text-white" />
                        <span>Add on mobile Google Tasks → Appears in your desktop queue</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

          {/* Right Card: High quality photo card with stat overlay (~40% / col-span-5) */}
          <div className="lg:col-span-5 relative rounded-2xl sm:rounded-3xl border border-white/15 overflow-hidden shadow-2xl min-h-[380px] sm:min-h-[420px] group bg-neutral-950 flex flex-col justify-end p-6 sm:p-8">
            {/* Background Stock Image with dark gradient overlay */}
            <div
              className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
              style={{
                backgroundImage: `url('https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1200&auto=format&fit=crop')`,
              }}
            />

            {/* Dark gradient & tint overlay to match reference dark aesthetic */}
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/75 to-black/40" />

            {/* Top Badge */}
            <div className="relative z-10 self-start mb-auto">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/80 backdrop-blur-md border border-white/15 text-xs text-neutral-300 font-medium">
                <Flame className="w-3.5 h-3.5 text-white" />
                ADHD Superpower
              </span>
            </div>

            {/* Bottom Large Stat & Quote (Matching Image 2) */}
            <div className="relative z-10">
              <div className="text-4xl sm:text-5xl font-bold text-white tracking-tight leading-none mb-2">
                100%
              </div>
              <p className="text-sm sm:text-base font-medium text-neutral-200 leading-snug">
                focused on what actually moves the needle, with 0 distractions.
              </p>
              <p className="text-xs text-neutral-400 mt-2 font-normal">
                Eliminate tab-hopping and dopamine scrolling permanently.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Tab Switcher Bar (Matching Image 2 bottom switcher) */}
        <div className="flex items-center justify-center pt-2">
          <div className="flex flex-wrap items-center justify-center gap-2 p-1.5 rounded-full bg-neutral-900/80 border border-white/10 backdrop-blur-md">
            {features.map((feature, idx) => {
              const Icon = feature.icon;
              const isSelected = activeFeature === idx;
              return (
                <button
                  key={idx}
                  onClick={() => setActiveFeature(idx as 0 | 1 | 2)}
                  className={`flex items-center gap-2 px-4 sm:px-5 py-2 rounded-full text-xs sm:text-sm font-medium transition-all duration-200 cursor-pointer ${
                    isSelected
                      ? "bg-white text-black shadow-[0_0_15px_rgba(255,255,255,0.3)] font-semibold"
                      : "text-neutral-400 hover:text-white hover:bg-neutral-800/60"
                  }`}
                >
                  <Icon className="w-3.5 h-3.5 shrink-0" />
                  <span>{feature.tabLabel}</span>
                </button>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
