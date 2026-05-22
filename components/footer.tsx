import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-ink-950 border-t border-subtle">
      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <Link href="/" className="flex items-center gap-2.5 mb-4">
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center font-display font-bold text-white text-sm"
                style={{ background: "linear-gradient(135deg, #60A5FA, #2563EB)" }}
              >
                VF
              </div>
              <span className="font-display font-semibold text-white text-lg" style={{ letterSpacing: "-0.02em" }}>
                Vision Forge
              </span>
            </Link>
            <p className="text-slate-400 text-sm max-w-md leading-relaxed">
              PhD-led computer vision and AI engineering, based in Selangor, Malaysia.
              Production-grade research for industrial and SME clients.
            </p>
          </div>

          {/* Services */}
          <div>
            <p className="text-white font-semibold text-sm mb-4">Services</p>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li><Link href="/#services" className="hover:text-white transition-colors">Standard Builds</Link></li>
              <li><Link href="/#services" className="hover:text-white transition-colors">Vision Engagements</Link></li>
              <li><Link href="/#services" className="hover:text-white transition-colors">3D Capture</Link></li>
              <li><Link href="/#services" className="hover:text-white transition-colors">System Audits</Link></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <p className="text-white font-semibold text-sm mb-4">Company</p>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li><Link href="/#work"    className="hover:text-white transition-colors">Work</Link></li>
              <li><Link href="/#process" className="hover:text-white transition-colors">Process</Link></li>
              <li><Link href="/blog"     className="hover:text-white transition-colors">Blog</Link></li>
              <li><Link href="/#faq"     className="hover:text-white transition-colors">FAQ</Link></li>
              <li><Link href="/#contact" className="hover:text-white transition-colors">Contact</Link></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-subtle flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-slate-500 text-sm">© 2026 Vision Forge · Selangor, Malaysia</p>
          <div className="flex items-center gap-6 text-sm text-slate-500">
            <a href="mailto:tgyuan.ai@gmail.com" className="hover:text-white transition-colors">
              tgyuan.ai@gmail.com
            </a>
            <a
              href="https://linkedin.com/in/tgy1221"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
