"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <nav
      className={`fixed top-0 inset-x-0 z-50 bg-ink-950/80 backdrop-blur-md border-b border-subtle transition-shadow ${
        scrolled ? "shadow-xl shadow-black/30" : ""
      }`}
      aria-label="Primary navigation"
    >
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-2.5"
          aria-label="Vision Forge — home"
        >
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center font-display font-bold text-white text-sm"
            style={{
              background: "linear-gradient(135deg, #60A5FA, #2563EB)",
            }}
            aria-hidden="true"
          >
            VF
          </div>
          <span
            className="font-display font-semibold text-white text-lg"
            style={{ letterSpacing: "-0.02em" }}
          >
            Vision Forge
          </span>
        </Link>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-8 text-sm text-slate-300">
          <Link href="/#work"     className="hover:text-white transition-colors">Work</Link>
          <Link href="/#services" className="hover:text-white transition-colors">Services</Link>
          <Link href="/#process"  className="hover:text-white transition-colors">Process</Link>
          <Link href="/blog"      className="hover:text-white transition-colors">Blog</Link>
          <Link href="/#faq"      className="hover:text-white transition-colors">FAQ</Link>
          <Link href="/xhs"       className="hover:text-white transition-colors text-accent-400">XHS ↗</Link>
        </div>

        {/* CTA */}
        <Link
          href="/#contact"
          className="btn-glow bg-accent-500 hover:bg-accent-600 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors"
        >
          Book a Call
        </Link>
      </div>
    </nav>
  );
}
