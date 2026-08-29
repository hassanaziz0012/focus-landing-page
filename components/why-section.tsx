"use client";

import * as React from "react";
import { useRef } from "react";
import { motion, useScroll, useTransform, MotionValue } from "framer-motion";
import { Container } from "./ui/container";
import { Button } from "./ui/button";
import { ArrowUpRight } from "lucide-react";

interface WordProps {
  children: string;
  range: [number, number];
  progress: MotionValue<number>;
}

function Word({ children, range, progress }: WordProps) {
  const color = useTransform(
    progress,
    range,
    ["rgba(255, 255, 255, 0.28)", "rgba(255, 255, 255, 1)"]
  );

  return (
    <motion.span
      style={{ color }}
      className="inline-block mr-[0.3em]"
    >
      {children}
    </motion.span>
  );
}

interface ParagraphScrollProps {
  paragraph: string;
  startProgress: number;
  endProgress: number;
  globalProgress: MotionValue<number>;
}

function ParagraphScroll({
  paragraph,
  startProgress,
  endProgress,
  globalProgress,
}: ParagraphScrollProps) {
  const words = paragraph.split(" ");
  const step = (endProgress - startProgress) / words.length;

  return (
    <p className="mb-8 sm:mb-10 text-2xl sm:text-4xl md:text-[2.65rem] font-medium leading-[1.3] tracking-tight">
      {words.map((word, i) => {
        const start = startProgress + i * step;
        const end = start + step;
        return (
          <Word key={i} range={[start, end]} progress={globalProgress}>
            {word}
          </Word>
        );
      })}
    </p>
  );
}

export function WhySection() {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.8", "end 0.95"],
  });

  const paragraph1 =
    "99% of people work for hours without getting anything done. Why? Because they work for 5 mins, then check their phones, scroll IG, and open up 3 more browser tabs.";

  const paragraph2 =
    "They think they're working for 4 hours. In reality, it's more like 1.5 hours with 300 distractions.";

  const paragraph3 =
    "I have a better answer: focus on one task at a time. Finish it 100%. Then move to the next task. And then the next. Do this, and you'll accomplish more in 4 hours than in your entire week! And when you're ready for a dedicated tool to help you manage this, install the Focus Tasks extension.";

  return (
    <section
      id="why"
      ref={containerRef}
      className="py-28 sm:py-40 relative overflow-hidden"
    >
      {/* Background glow accent */}
      <div className="absolute top-1/2 right-1/4 w-[500px] h-[500px] bg-white/[0.02] rounded-full blur-[140px] pointer-events-none" />

      <Container size="lg">
        <div className="max-w-4xl mx-auto">
          {/* Scroll-Revealed Glowing Paragraphs */}
          <div className="select-text">
            <ParagraphScroll
              paragraph={paragraph1}
              startProgress={0.0}
              endProgress={0.33}
              globalProgress={scrollYProgress}
            />

            <ParagraphScroll
              paragraph={paragraph2}
              startProgress={0.33}
              endProgress={0.66}
              globalProgress={scrollYProgress}
            />

            <ParagraphScroll
              paragraph={paragraph3}
              startProgress={0.66}
              endProgress={0.95}
              globalProgress={scrollYProgress}
            />
          </div>

          {/* Bottom Call to Action */}
          <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div className="text-sm text-neutral-400">
              Free and open-source GNOME Shell extension.
            </div>
            <Button
              href="https://extensions.gnome.org/extension/10741/focus-tasks/"
              external
              size="md"
              variant="primary"
              icon={<ArrowUpRight className="w-4 h-4" />}
            >
              Install Focus Tasks for Free
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
