"use client";

import { useEffect } from "react";
import Link from "next/link";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";

function useReveal() {
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) { e.target.classList.add("visible"); obs.unobserve(e.target); }
        }),
      { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
    );
    document.querySelectorAll(".reveal").forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);
}

export default function Home() {
  useReveal();

  return (
    <>
      <a href="#main" className="skip-link">Skip to main content</a>
      <Nav />

      <main id="main" className="pt-16">

        {/* ── HERO ── */}
        <section className="relative bg-hero-gradient overflow-hidden">
          <div className="absolute inset-0 bg-grid opacity-40" />
          <div className="relative max-w-6xl mx-auto px-6 pt-24 pb-32">
            <div className="inline-flex items-center gap-2 bg-accent-500/10 border border-accent-500/20 text-accent-400 text-xs font-medium px-3 py-1.5 rounded-full mb-8 reveal">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-accent-500" />
              </span>
              Now accepting Q3 2026 engagements · Based in Malaysia
            </div>
            <h1 className="font-display font-bold text-5xl sm:text-6xl lg:text-7xl text-white leading-[1.05] mb-8 max-w-4xl reveal" style={{ letterSpacing: "-0.02em" }}>
              Computer vision and AI engineering,{" "}
              <span className="text-gradient">built by researchers.</span>
            </h1>
            <p className="text-xl text-slate-300 max-w-2xl leading-relaxed mb-4 reveal">
              Production computer vision for industrial clients — semiconductor inspection, 3D capture, motion analysis —
              and modern AI-enabled web applications for businesses that need to ship fast.
            </p>
            <p className="text-base text-slate-400 max-w-2xl mb-12 reveal">
              Led by a PhD researcher published at AAAI 2026 with production experience at{" "}
              <span className="text-slate-200">Intel</span> and Malaysian semiconductor industry.
              Selangor, Malaysia.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 mb-20 reveal">
              <Link href="#contact" className="btn-glow bg-accent-500 hover:bg-accent-600 text-white font-semibold px-7 py-3.5 rounded-lg transition-colors text-center">
                Book a Discovery Call →
              </Link>
              <Link href="#work" className="border border-default hover:border-white/30 hover:bg-white/5 text-white font-medium px-7 py-3.5 rounded-lg transition-all text-center">
                View Selected Work
              </Link>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-12 border-t border-subtle reveal">
              {[
                ["+15%", "AOI accuracy gain\non production line"],
                ["AAAI", "2026 publication\npeer-reviewed"],
                ["4D",   "scene reconstruction\nresearch lineage"],
                ["< 14d","typical SME build\ndelivery time"],
              ].map(([v, l]) => (
                <div key={v}>
                  <p className="font-display font-bold text-3xl text-white mb-1">{v}</p>
                  <p className="text-sm text-slate-400 whitespace-pre-line">{l}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── TRUST BAR ── */}
        <section className="border-y border-subtle bg-ink-900">
          <div className="max-w-6xl mx-auto px-6 py-12">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-slate-500 text-center mb-8">Research · Industry · Education</p>
            <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-6 text-slate-400">
              {["AAAI 2026","Monash University Malaysia","Intel Corporation","Penang Semiconductor Ecosystem"].map((item) => (
                <div key={item} className="flex items-center gap-2 text-base font-display font-semibold">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent-500" />{item}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── WHAT WE SOLVE ── */}
        <section className="py-32 px-6">
          <div className="max-w-6xl mx-auto">
            <div className="max-w-3xl mb-20 reveal">
              <p className="text-accent-400 text-sm font-medium uppercase tracking-wider mb-4">What We Solve</p>
              <h2 className="font-display font-bold text-4xl sm:text-5xl text-white mb-6" style={{ letterSpacing: "-0.02em" }}>
                Three classes of problems<br />most agencies cannot touch.
              </h2>
              <p className="text-lg text-slate-400 leading-relaxed">
                Generalist shops do landing pages and basic AI integrations. Vision Forge handles the
                hard problems — the ones requiring research-grade methodology to deliver correctly in production.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { icon:"⚙️", title:"Industrial Vision Systems", desc:"Defect classification, AOI optimization, false-escape reduction. We bring deep-learning methodology to inspection problems where rule-based approaches plateau.", tags:["EfficientNet","PyTorch","Custom CV"] },
                { icon:"🌐", title:"3D & 4D Scene Capture", desc:"Gaussian Splatting walkthroughs, dynamic scene reconstruction, single-camera motion analysis. Our AAAI 2026 research powers applications property, sports, and medical clients pay for.", tags:["Gaussian Splatting","NeRF","WebGL"] },
                { icon:"🤖", title:"Production AI Systems", desc:"Custom agents, RAG systems, document intelligence, WhatsApp AI assistants. AI infrastructure that actually works — not a wrapper around someone else's API.", tags:["Anthropic","FastAPI","RAG / Agents"] },
              ].map(({ icon, title, desc, tags }) => (
                <div key={title} className="card-lift bg-ink-900 border border-subtle rounded-2xl p-8 reveal">
                  <div className="w-12 h-12 rounded-xl bg-accent-500/10 border border-accent-500/20 flex items-center justify-center mb-6 text-2xl">{icon}</div>
                  <h3 className="font-display font-semibold text-xl text-white mb-3">{title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed mb-6">{desc}</p>
                  <div className="flex flex-wrap gap-2">
                    {tags.map((t) => <span key={t} className="text-xs text-slate-300 bg-ink-800 px-2.5 py-1 rounded">{t}</span>)}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── SELECTED WORK ── */}
        <section id="work" className="py-32 px-6 bg-ink-900 border-y border-subtle">
          <div className="max-w-6xl mx-auto">
            <div className="max-w-3xl mb-20 reveal">
              <p className="text-accent-400 text-sm font-medium uppercase tracking-wider mb-4">Selected Work</p>
              <h2 className="font-display font-bold text-4xl sm:text-5xl text-white mb-6" style={{ letterSpacing: "-0.02em" }}>Research and industry projects.</h2>
              <p className="text-lg text-slate-400 leading-relaxed">Two representative engagements — one peer-reviewed, one confidential production deployment.</p>
            </div>

            {/* FLAG-4D card */}
            <div className="relative bg-ink-800 border border-accent-500/20 rounded-3xl p-8 md:p-12 mb-8 overflow-hidden reveal">
              <div className="absolute top-0 right-0 w-96 h-96 bg-accent-500/10 rounded-full blur-3xl -mr-32 -mt-32" />
              <div className="relative">
                <div className="flex flex-wrap items-center gap-2 mb-6">
                  {["AAAI 2026","Peer Reviewed","4D Reconstruction","Monash University"].map((tag, i) => (
                    <span key={tag} className={`text-xs font-semibold px-3 py-1 rounded-full ${i === 0 ? "bg-accent-500/20 text-accent-400 uppercase tracking-wider" : "bg-ink-700 text-slate-300"}`}>{tag}</span>
                  ))}
                </div>
                <h3 className="font-display font-bold text-3xl md:text-4xl text-white mb-4">FLAG-4D: Spatially-Varying Motion for 4D Reconstruction</h3>
                <p className="text-slate-400 text-sm mb-8 font-mono">Published · Association for the Advancement of Artificial Intelligence · 2026</p>
                {/* 3D Demo */}
                <div className="mb-10 rounded-2xl overflow-hidden border border-accent-500/20 bg-ink-900/60" style={{ height: 420 }}>
                  <iframe src="/flag4d-demo.html" title="Interactive FLAG-4D 3D demo" loading="lazy" className="w-full h-full block border-0" allow="accelerometer; gyroscope" />
                </div>
                <p className="text-xs text-slate-500 font-mono mb-10 -mt-6 ml-1">▸ Live WebGL render · 38k points · GPU-accelerated · drag to orbit</p>
                <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
                  <div className="lg:col-span-3">
                    <h4 className="text-slate-300 font-semibold mb-3 text-sm uppercase tracking-wider">The Contribution</h4>
                    <p className="text-slate-300 leading-relaxed mb-5">FLAG-4D introduces a spatially-varying motion basis for reconstructing dynamic 4D scenes from monocular video — recovering geometry, appearance, and motion simultaneously without per-frame supervision.</p>
                    <p className="text-slate-300 leading-relaxed">The method addresses a core limitation in current Gaussian Splatting: globally-uniform motion assumptions break down for scenes with independently moving objects. FLAG-4D learns a scene-adaptive motion decomposition.</p>
                  </div>
                  <div className="lg:col-span-2">
                    <h4 className="text-slate-300 font-semibold mb-3 text-sm uppercase tracking-wider">Production Applications</h4>
                    <ul className="space-y-3 text-slate-300 text-sm">
                      {[["Property capture","interactive 3D walkthroughs"],["Sports analytics","single-camera 3D athlete tracking"],["Industrial inspection","spatial scene reconstruction"],["Medical motion","clinical capture without specialised hardware"]].map(([s,r])=>(
                        <li key={s} className="flex items-start gap-3"><span className="text-accent-400 mt-0.5">▸</span><span><strong className="text-white">{s}</strong> — {r}</span></li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            {/* Semiconductor card */}
            <div className="relative bg-ink-800 border border-subtle rounded-3xl p-8 md:p-12 overflow-hidden reveal">
              <div className="absolute top-0 left-0 w-96 h-96 rounded-full blur-3xl -ml-32 -mt-32" style={{background:"rgba(16,185,129,0.06)"}} />
              <div className="relative">
                <div className="flex flex-wrap items-center gap-2 mb-6">
                  <span className="bg-emerald-500/20 text-emerald-400 text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wider">Production Deployed</span>
                  {["Defect Classification","Confidential Client"].map(t=><span key={t} className="bg-ink-700 text-slate-300 text-xs px-3 py-1 rounded-full">{t}</span>)}
                </div>
                <h3 className="font-display font-bold text-3xl md:text-4xl text-white mb-4">AOI Defect Classification — +15% Production Accuracy</h3>
                <p className="text-slate-400 text-sm mb-10 font-mono">Engagement · Penang semiconductor company · Anonymised</p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
                  {[["+15%","Accuracy vs. production baseline"],["↓ FP","Lower false-positive rate"],["Live","Validated on production data"]].map(([v,l])=>(
                    <div key={v} className="bg-ink-900 border border-subtle rounded-xl p-5">
                      <p className="font-display font-bold text-3xl text-white mb-1">{v}</p>
                      <p className="text-sm text-slate-400">{l}</p>
                    </div>
                  ))}
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                  <div>
                    <h4 className="text-slate-300 font-semibold mb-2 text-sm uppercase tracking-wider">The Problem</h4>
                    <p className="text-slate-300 text-sm leading-relaxed mb-6">High false-positive rates forcing costly manual re-inspection. Legacy classifier couldn&apos;t generalise across new product lines or handle rare defect classes.</p>
                    <h4 className="text-slate-300 font-semibold mb-2 text-sm uppercase tracking-wider">The Approach</h4>
                    <p className="text-slate-300 text-sm leading-relaxed">Custom EfficientNet with domain-specific augmentation — orientation invariance, synthetic defect injection, class-balanced training. Validated on unseen product lines.</p>
                  </div>
                  <div>
                    <h4 className="text-slate-300 font-semibold mb-2 text-sm uppercase tracking-wider">Why It&apos;s Hard</h4>
                    <p className="text-slate-300 text-sm leading-relaxed mb-6">Semiconductor inspection datasets are small, class-imbalanced, and process-specific. Generic CV solutions fail because they&apos;re not trained on the right defect taxonomy.</p>
                    <div className="pt-6 border-t border-subtle">
                      <p className="text-slate-300 text-sm italic">&ldquo;If you have an accuracy, false-escape, or generalisation problem on any inspection process — this is the work we take on.&rdquo;</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-12 text-center">
              <Link href="#contact" className="btn-glow inline-flex items-center gap-2 bg-accent-500 hover:bg-accent-600 text-white font-semibold px-7 py-3.5 rounded-lg transition-colors">
                Discuss your project →
              </Link>
            </div>
          </div>
        </section>

        {/* ── SERVICES ── */}
        <section id="services" className="py-32 px-6">
          <div className="max-w-6xl mx-auto">
            <div className="max-w-3xl mb-20 reveal">
              <p className="text-accent-400 text-sm font-medium uppercase tracking-wider mb-4">Services & Pricing</p>
              <h2 className="font-display font-bold text-4xl sm:text-5xl text-white mb-6" style={{ letterSpacing: "-0.02em" }}>Two service lines.<br />Honest pricing.</h2>
              <p className="text-lg text-slate-400 leading-relaxed">Standard digital builds for SMEs. Specialist computer vision for B2B clients. No &ldquo;starting from&rdquo; prices.</p>
            </div>

            {/* Tier 1 */}
            <div className="flex items-end justify-between mb-8 flex-wrap gap-4 reveal">
              <div>
                <div className="flex items-center gap-3 mb-2"><div className="w-2 h-2 rounded-full bg-accent-500" /><p className="font-mono text-xs text-accent-400 uppercase tracking-wider">Standard Builds · Tier 1</p></div>
                <h3 className="font-display font-bold text-2xl text-white">Web, apps &amp; AI tools for SMEs</h3>
              </div>
              <p className="text-sm text-slate-500 text-right">Introductory pricing<br />First 3 clients only</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-20">
              {[
                { icon:"🪧", name:"Corporate Landing Page", price:"RM 1,500", desc:"Single-page modern site. Mobile-first.", features:["Custom design + brand","5–7 sections, contact form","SEO meta + analytics","Hosting + SSL"], time:"5–7 days" },
                { icon:"🌐", name:"Business Website",        price:"RM 3,000", desc:"Multi-page with CMS.",                  features:["5–8 custom pages","CMS included","Blog optional","30-day support"],         time:"7–10 days" },
                { icon:"💬", name:"AI Chatbot Widget",       price:"RM 2,500", desc:"Trained on your docs.",                 features:["RAG over FAQ + docs","Claude or Gemini","Chat logs + analytics","Lead capture"], time:"5–7 days" },
                { icon:"📱", name:"WhatsApp AI Assistant",   price:"RM 4,000", desc:"Always-on AI for WhatsApp Business.",  features:["24/7 auto-responses","Smart handoff","Order taking","History tracking"],          time:"7–10 days" },
                { icon:"🛒", name:"E-commerce Site",         price:"RM 5,500", desc:"Storefront, cart, checkout. 100 SKUs.",features:["Product catalog","Stripe/iPay88/Billplz","Order management","Inventory alerts"],time:"10–14 days" },
                { icon:"📲", name:"Mobile App MVP",          price:"RM 7,000", desc:"iOS + Android from one codebase.",     features:["React Native + Expo","Auth + push","Firebase/custom backend","App store submit"],time:"14–21 days" },
              ].map(({ icon, name, price, desc, features, time }) => (
                <div key={name} className="card-lift bg-ink-900 border border-subtle rounded-2xl p-6 reveal">
                  <div className="flex items-start justify-between mb-4"><span className="text-2xl">{icon}</span><span className="font-display font-bold text-accent-400">{price}</span></div>
                  <h4 className="font-display font-semibold text-white text-lg mb-2">{name}</h4>
                  <p className="text-sm text-slate-400 mb-4">{desc}</p>
                  <ul className="space-y-2 text-xs text-slate-300 mb-5">{features.map(f=><li key={f} className="flex gap-2"><span className="text-accent-400">✓</span>{f}</li>)}</ul>
                  <p className="text-xs font-mono text-slate-500 pt-4 border-t border-subtle">⏱ {time} delivery</p>
                </div>
              ))}
            </div>

            {/* Tier 2 */}
            <div className="flex items-end justify-between mb-8 flex-wrap gap-4 reveal">
              <div>
                <div className="flex items-center gap-3 mb-2"><div className="w-2 h-2 rounded-full bg-amber-500" /><p className="font-mono text-xs text-amber-400 uppercase tracking-wider">Specialist Engagements · Tier 2</p></div>
                <h3 className="font-display font-bold text-2xl text-white">Computer vision &amp; AI for industry</h3>
              </div>
              <p className="text-sm text-slate-500 text-right">Ranges shown<br />Quote after discovery</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {[
                { icon:"🔬", name:"Defect Classification Improvement", price:"RM 40k–120k",      for_:"OSAT, EMS",        time:"4–8 wks",  desc:"Improve classifier accuracy to an agreed threshold. Outcome-based pricing.", deliverables:["Data audit + baseline","Custom model + pipeline","Production deployment","Performance docs"] },
                { icon:"🧠", name:"Custom Vision Pipeline",            price:"RM 60k–150k",      for_:"Manufacturing",    time:"6–10 wks", desc:"End-to-end vision system for a new inspection task or QC process.",          deliverables:["Problem scoping","Hardware recommendations","Model + pipeline","System integration"] },
                { icon:"🏛️", name:"3D Property Capture",               price:"From RM 3k/unit", for_:"Developers",       time:"3–5d/unit",desc:"Gaussian Splatting walkthroughs. Visually superior to Matterport.",           deliverables:["On-site capture","Interactive viewer","12mo hosting","Volume discounts"] },
                { icon:"📋", name:"Vision System Audit",               price:"RM 8k–18k",        for_:"Inherited systems",time:"1–2 wks",  desc:"Audit your existing CV/AI pipeline. Written report + improvement roadmap.",   deliverables:["Code + arch review","Performance benchmarking","Improvement roadmap","Independent report"] },
                { icon:"🧪", name:"Research Prototype",                price:"RM 25k–80k",       for_:"R&D teams",        time:"4–6 wks",  desc:"Test a novel CV/AI approach before committing to productionisation.",         deliverables:["Literature review","Working prototype","Benchmark report","Go/no-go rec."] },
                { icon:"🏃", name:"Sports Motion Analytics",           price:"RM 5k–15k+/mo",   for_:"Sports academies", time:"2–4 wks",  desc:"Single-camera 3D athlete tracking built on our AAAI 2026 4D research.",       deliverables:["Camera setup","3D motion dashboard","Athlete library","Monthly updates"] },
              ].map(({ icon, name, price, for_, time, desc, deliverables }) => (
                <div key={name} className="card-lift border border-amber-500/20 rounded-2xl p-7 reveal" style={{ background:"linear-gradient(135deg,#0F1729,#1A2238)" }}>
                  <div className="flex items-start justify-between mb-4"><span className="text-2xl">{icon}</span><span className="font-display font-bold text-amber-400">{price}</span></div>
                  <h4 className="font-display font-semibold text-white text-xl mb-2">{name}</h4>
                  <p className="text-sm text-slate-400 mb-5">{desc}</p>
                  <div className="grid grid-cols-2 gap-3 mb-5">
                    <div className="text-xs"><p className="text-slate-500 mb-1">Ideal for</p><p className="text-slate-300">{for_}</p></div>
                    <div className="text-xs"><p className="text-slate-500 mb-1">Timeline</p><p className="text-slate-300">{time}</p></div>
                  </div>
                  <ul className="space-y-1.5 text-xs text-slate-300 pt-4 border-t border-subtle">{deliverables.map(d=><li key={d}>• {d}</li>)}</ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── PROCESS ── */}
        <section id="process" className="py-32 px-6 bg-ink-900 border-y border-subtle">
          <div className="max-w-6xl mx-auto">
            <div className="max-w-3xl mb-20 reveal">
              <p className="text-accent-400 text-sm font-medium uppercase tracking-wider mb-4">How We Work</p>
              <h2 className="font-display font-bold text-4xl sm:text-5xl text-white mb-6" style={{ letterSpacing:"-0.02em" }}>A process designed for outcomes,<br />not billable hours.</h2>
              <p className="text-lg text-slate-400 leading-relaxed">Fixed scope, fixed price, fixed timeline. No mystery time-and-materials invoices.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { n:"01", t:"Discovery", d:"30-minute call. Understand your problem. Tell you honestly whether we're a fit.", sub:"Free · Same week" },
                { n:"02", t:"Scope",     d:"Written proposal: fixed scope, price, delivery date. Tier 2 includes data audit.", sub:"Free · 2–5 days" },
                { n:"03", t:"Build",     d:"Weekly progress updates. You see working results at each checkpoint.", sub:"Tier 1: 5–21d · Tier 2: 4–10wk" },
                { n:"04", t:"Deliver",   d:"Production handoff with docs and support window. You own the code.", sub:"Tier 1: 30-day support" },
              ].map(({ n, t, d, sub }) => (
                <div key={n} className="reveal">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-lg bg-accent-500/10 border border-accent-500/20 flex items-center justify-center font-display font-bold text-accent-400">{n}</div>
                    <h3 className="font-display font-semibold text-white text-lg">{t}</h3>
                  </div>
                  <p className="text-sm text-slate-400 leading-relaxed mb-3">{d}</p>
                  <p className="text-xs font-mono text-slate-500">{sub}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── WHY US ── */}
        <section className="py-32 px-6">
          <div className="max-w-6xl mx-auto">
            <div className="max-w-3xl mb-20 reveal">
              <p className="text-accent-400 text-sm font-medium uppercase tracking-wider mb-4">Why Vision Forge</p>
              <h2 className="font-display font-bold text-4xl sm:text-5xl text-white mb-6" style={{ letterSpacing:"-0.02em" }}>What you get that other agencies cannot offer.</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                ["01","Research-grade methodology","When your problem needs more than an API call, we draw on peer-reviewed research — including AAAI 2026 — to build solutions that actually work on your data."],
                ["02","Production experience","Internship at Intel and hands-on production engineering with Malaysian semiconductor industry. We've shipped to live inspection lines. Research isn't theoretical for us."],
                ["03","No platform lock-in","Open-source stack — Python, FastAPI, PyTorch, Next.js. You own everything. No proprietary platforms or vendor traps."],
                ["04","Honest scope, honest timelines","Every Tier 1 product has a fixed public price. Every Tier 2 engagement has written acceptance criteria. If we miss, we own it."],
                ["05","Local + global perspective","Based in Selangor — your timezone, language, context. Connected to international research community — your problem gets the same rigour as a paper."],
                ["06","We say no, often","Small number of engagements per year. If your problem isn't a fit, we'll say so on the first call and often refer you elsewhere. Quality over volume."],
              ].map(([n, t, d]) => (
                <div key={n} className="reveal">
                  <div className="text-accent-400 mb-4 font-display font-bold text-2xl">{n}</div>
                  <h3 className="font-display font-semibold text-white text-lg mb-3">{t}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">{d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── FAQ ── */}
        <section id="faq" className="py-32 px-6 bg-ink-900 border-y border-subtle">
          <div className="max-w-4xl mx-auto">
            <div className="mb-16 reveal">
              <p className="text-accent-400 text-sm font-medium uppercase tracking-wider mb-4">Frequently Asked</p>
              <h2 className="font-display font-bold text-4xl sm:text-5xl text-white" style={{ letterSpacing:"-0.02em" }}>Questions clients usually ask.</h2>
            </div>
            <div className="space-y-3">
              {[
                ["Why is this priced lower than other agencies?","Tier 1 prices are introductory for the first three clients. After we have public case studies, prices align with the market.\n\nOur delivery is AI-assisted — modern tooling compresses build time 3–5× vs traditional agencies. We pass that to you."],
                ["Are you a registered Sdn Bhd?","Currently a sole proprietorship, with Sdn Bhd incorporation planned after the first Tier 1 cohort lands. For Tier 2 deals requiring a registered entity, this can be arranged before signing."],
                ["Who owns the code we build?","You do. On final payment, full IP and source code transfers to you. Open-source stacks only. You can take everything to another developer at any point."],
                ["Can you sign an NDA before a discovery call?","Yes — especially for Tier 2 semiconductor and IP-sensitive engagements. Send your NDA and we'll review and sign before any technical discussion."],
                ["What if you can't deliver on the promised metric?","For outcome-based Tier 2 engagements, the acceptance metric is written into the contract. If we don't hit it, the final invoice is reduced or waived per the agreed terms."],
                ["Do you work with clients outside Malaysia?","Yes for Tier 2 — remote engagements with Singapore, SEA, and international clients. Tier 1 currently focuses on Malaysia for fast delivery."],
                ["How small is too small for Tier 2 work?","The Vision System Audit (RM 8k–18k) is the entry point — 1–2 weeks, clear improvement roadmap, no full build commitment. Many clients start there."],
              ].map(([q, a]) => (
                <details key={q} className="faq-item group bg-ink-800/50 border border-subtle rounded-xl p-6 reveal">
                  <summary className="flex items-center justify-between gap-4">
                    <span className="font-display font-semibold text-white text-lg">{q}</span>
                    <span className="faq-icon flex-shrink-0 w-7 h-7 rounded-full border border-default flex items-center justify-center text-accent-400 text-xl leading-none">+</span>
                  </summary>
                  <div className="mt-5 text-slate-400 text-sm leading-relaxed whitespace-pre-line">{a}</div>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* ── BIG CTA ── */}
        <section className="py-24 px-6">
          <div className="max-w-5xl mx-auto reveal">
            <div className="relative border border-accent-500/30 rounded-3xl p-12 md:p-16 overflow-hidden" style={{ background:"linear-gradient(135deg,rgba(37,99,235,0.2),#0F1729,rgba(245,158,11,0.1))" }}>
              <div className="absolute inset-0 bg-grid opacity-30" />
              <div className="relative">
                <h2 className="font-display font-bold text-4xl sm:text-5xl text-white mb-6 max-w-2xl" style={{ letterSpacing:"-0.02em" }}>Have a problem that needs solving?</h2>
                <p className="text-lg text-slate-300 max-w-2xl mb-10">30-minute discovery call. No deck, no pitch. We discuss your problem and you leave knowing whether we can help.</p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Link href="#contact" className="btn-glow bg-accent-500 hover:bg-accent-600 text-white font-semibold px-7 py-3.5 rounded-lg transition-colors text-center">Book a Discovery Call →</Link>
                  <a href="mailto:tgyuan.ai@gmail.com" className="border border-default hover:border-white/30 hover:bg-white/5 text-white font-medium px-7 py-3.5 rounded-lg transition-all text-center">Email instead</a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── CONTACT ── */}
        <section id="contact" className="py-32 px-6 bg-ink-900 border-t border-subtle">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
              <div className="reveal">
                <p className="text-accent-400 text-sm font-medium uppercase tracking-wider mb-4">Get In Touch</p>
                <h2 className="font-display font-bold text-4xl sm:text-5xl text-white mb-6" style={{ letterSpacing:"-0.02em" }}>Let&apos;s talk about your project.</h2>
                <p className="text-lg text-slate-400 leading-relaxed mb-10">Book a 30-minute discovery call via the calendar — or reach out by email or LinkedIn to share context first.</p>
                <div className="space-y-5">
                  {[
                    { icon:"📧", label:"Email",    val:"tgyuan.ai@gmail.com",      href:"mailto:tgyuan.ai@gmail.com" },
                    { icon:"💼", label:"LinkedIn",  val:"linkedin.com/in/tgy1221 →", href:"https://linkedin.com/in/tgy1221" },
                    { icon:"📍", label:"Location",  val:"Selangor, Malaysia",        href:null },
                  ].map(({ icon, label, val, href }) => (
                    <div key={label} className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-lg bg-ink-800 border border-subtle flex items-center justify-center flex-shrink-0">{icon}</div>
                      <div>
                        <p className="text-slate-500 text-xs uppercase tracking-wider mb-1">{label}</p>
                        {href ? (
                          <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className="text-white font-medium hover:text-accent-400 transition-colors break-all">{val}</a>
                        ) : (
                          <><p className="text-white font-medium">{val}</p><p className="text-slate-400 text-sm">Remote engagements globally</p></>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-10 pt-8 border-t border-subtle">
                  <p className="text-slate-500 text-sm"><span className="text-amber-400">⚡</span> Currently accepting Q3 2026 engagements. Limited slots per quarter.</p>
                </div>
              </div>
              {/* Cal.com */}
              <div className="bg-ink-800 border border-subtle rounded-2xl overflow-hidden reveal" style={{ minHeight:560 }}>
                <div id="my-cal-inline" style={{ width:"100%", height:"100%", minHeight:560, overflow:"scroll" }} />
                <script dangerouslySetInnerHTML={{ __html:`(function(C,A,L){let p=function(a,ar){a.q.push(ar)};let d=C.document;C.Cal=C.Cal||function(){let cal=C.Cal;let ar=arguments;if(!cal.loaded){cal.ns={};cal.q=cal.q||[];d.head.appendChild(d.createElement("script")).src=A;cal.loaded=true}if(ar[0]===L){const api=function(){p(api,arguments)};const namespace=ar[1];api.q=api.q||[];typeof namespace==="string"?(cal.ns[namespace]=api)&&p(api,ar):p(cal,ar);return}p(cal,ar)};})(window,"https://app.cal.com/embed/embed.js","init");Cal("init",{origin:"https://app.cal.com"});Cal("inline",{elementOrSelector:"#my-cal-inline",config:{layout:"month_view"},calLink:"tgy1221/discovery"});Cal("ui",{hideEventTypeDetails:false,layout:"month_view"});` }} />
              </div>
            </div>
          </div>
        </section>

      </main>
      <Footer />
    </>
  );
}
