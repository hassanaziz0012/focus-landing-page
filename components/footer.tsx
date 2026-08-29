"use client";

import * as React from "react";
import { Container } from "./ui/container";
import {
  Globe,
  AtSign,
  Play,
  GitBranch,
  ArrowUpRight,
} from "lucide-react";

export function Footer() {
  const currentYear = 2026;

  const otherProducts = [
    { label: "Jumprope Tracker", href: "https://jumprope.hassandev.me" },
    { label: "AI/Automation services", href: "https://www.hassandev.me" },
  ];

  const authorLinks = [
    {
      label: "Website",
      href: "https://www.hassandev.me",
      icon: Globe,
    },
    {
      label: "X/Twitter",
      href: "https://x.com/intent/user?screen_name=nothassanaziz",
      icon: AtSign,
    },
    {
      label: "YouTube",
      href: "https://www.youtube.com/@itshassanaziz?sub_confirmation=1",
      icon: Play,
    },
    {
      label: "Github",
      href: "https://github.com/hassanaziz0012",
      icon: GitBranch,
    },
  ];

  return (
    <footer className="relative border-t border-white/[0.08] bg-black pt-16 pb-12 overflow-hidden">
      {/* Background subtle watermark / reflection matching Image 3 */}
      <div className="absolute right-0 bottom-0 w-[500px] h-[350px] bg-gradient-to-tl from-white/[0.02] to-transparent pointer-events-none opacity-40" />

      <Container size="lg" className="relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 sm:gap-12 pb-14">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="flex items-center justify-center w-7 h-7 rounded-lg bg-neutral-900 border border-white/10 shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]">
                <span className="w-3 h-3 rounded-sm bg-white" />
              </div>
              <span className="font-bold text-lg tracking-tight text-white">
                Focus Tasks
              </span>
            </div>
            <p className="text-xs sm:text-sm text-neutral-400 max-w-sm leading-relaxed">
              The attention-span cure your brain needs. Single-task flow, zero distractions, built natively for GNOME.
            </p>
          </div>

          {/* Links Columns */}
          <div className="md:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-8">
            {/* Other Products Column */}
            <div>
              <h3 className="text-xs uppercase tracking-wider text-neutral-300 font-semibold mb-4">
                Other Products
              </h3>
              <ul className="space-y-3">
                {otherProducts.map((item, idx) => (
                  <li key={idx}>
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-1.5 text-sm text-neutral-400 hover:text-white transition-colors duration-150"
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-neutral-600 group-hover:text-white transition-colors" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Author's Links Column (with feather icon alongside each) */}
            <div>
              <h3 className="text-xs uppercase tracking-wider text-neutral-300 font-semibold mb-4">
                Author&apos;s Links
              </h3>
              <ul className="space-y-3">
                {authorLinks.map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <li key={idx}>
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex items-center gap-2 text-sm text-neutral-400 hover:text-white transition-colors duration-150"
                      >
                        <Icon className="w-3.5 h-3.5 text-neutral-500 group-hover:text-white transition-colors duration-150 shrink-0" />
                        <span>{item.label}</span>
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom copyright line */}
        <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-400">
          <div>© Focus Tasks {currentYear}. All rights reserved.</div>
          <div className="flex items-center gap-6">
            <a
              href="https://extensions.gnome.org/extension/10741/focus-tasks/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              GNOME Extensions
            </a>
            <a
              href="https://github.com/hassanaziz0012/focus"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              GitHub Repository
            </a>
          </div>
        </div>
      </Container>
    </footer>
  );
}
