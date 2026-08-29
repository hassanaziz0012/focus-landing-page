"use client";

import * as React from "react";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "./ui/button";
import { Container } from "./ui/container";
import { ArrowUpRight, Menu, X } from "lucide-react";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 border-b transition-all duration-300 ${
        scrolled
          ? "bg-black/80 backdrop-blur-xl border-white/[0.08] py-3.5 shadow-[0_4px_30px_rgba(0,0,0,0.5)]"
          : "bg-black/0 backdrop-blur-none border-white/0 py-5"
      }`}
    >
      <Container size="lg">
        <nav className="flex items-center justify-between">
          {/* Logo */}
          <a
            href="#"
            className="flex items-center gap-2.5 group cursor-pointer"
          >
            <div className="relative flex items-center justify-center w-8 h-8 rounded-lg bg-neutral-900 border border-white/10 group-hover:border-white/30 transition-colors shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]">
              <span className="w-3.5 h-3.5 rounded-sm bg-white shadow-[0_0_8px_rgba(255,255,255,0.6)]" />
            </div>
            <div className="flex flex-col">
              <span className="font-semibold text-sm tracking-tight text-white flex items-center gap-1.5">
                Focus Tasks
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center gap-8 text-xs tracking-wide font-medium text-neutral-400">
            <a
              href="#features"
              className="hover:text-white transition-colors duration-150"
            >
              Features
            </a>
            <a
              href="#why"
              className="hover:text-white transition-colors duration-150"
            >
              Why Focus Tasks
            </a>
            <a
              href="https://github.com/hassanaziz0012/focus"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors duration-150 flex items-center gap-1 group"
            >
              <span>Source</span>
              <ArrowUpRight className="w-3 h-3 text-neutral-500 group-hover:text-white transition-colors" />
            </a>
          </div>

          {/* Right Action */}
          <div className="hidden sm:flex items-center gap-3">
            <Button
              href="https://extensions.gnome.org/extension/10741/focus-tasks/"
              external
              size="sm"
              variant="primary"
              icon={<ArrowUpRight className="w-3.5 h-3.5" />}
            >
              Install now
            </Button>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="sm:hidden flex items-center">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-neutral-400 hover:text-white focus:outline-none"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </nav>
      </Container>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="sm:hidden bg-neutral-950/95 backdrop-blur-2xl border-b border-neutral-800 px-6 py-5 flex flex-col gap-4 overflow-hidden"
          >
            <a
              href="#features"
              onClick={() => setMobileMenuOpen(false)}
              className="text-sm font-medium text-neutral-300 hover:text-white"
            >
              Features
            </a>
            <a
              href="#why"
              onClick={() => setMobileMenuOpen(false)}
              className="text-sm font-medium text-neutral-300 hover:text-white"
            >
              Why Focus Tasks
            </a>
            <a
              href="https://github.com/hassanaziz0012/focus"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium text-neutral-300 hover:text-white flex items-center justify-between"
            >
              <span>Source Code</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-neutral-500" />
            </a>
            <div className="pt-2">
              <Button
                href="https://extensions.gnome.org/extension/10741/focus-tasks/"
                external
                size="md"
                variant="primary"
                className="w-full"
                icon={<ArrowUpRight className="w-4 h-4" />}
              >
                Install now
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
