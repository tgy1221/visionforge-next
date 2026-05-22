import type { Metadata } from "next";
import Link from "next/link";
import { getAllPosts } from "@/lib/mdx";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";

export const metadata: Metadata = {
  title: "Blog",
  description: "Notes on computer vision, AI engineering, and building production systems — by Vision Forge.",
};

const categoryColors: Record<string, string> = {
  Opinion:     "bg-accent-500/15 text-accent-400",
  Methodology: "bg-emerald-500/15 text-emerald-400",
  Industry:    "bg-amber-500/15 text-amber-400",
};

export default function BlogIndex() {
  const posts = getAllPosts();

  return (
    <>
      <Nav />
      <main className="pt-16">
        <section className="py-32 px-6 border-b border-subtle">
          <div className="max-w-4xl mx-auto">
            <p className="text-accent-400 text-sm font-medium uppercase tracking-wider mb-4">Blog</p>
            <h1 className="font-display font-bold text-5xl sm:text-6xl text-white mb-6" style={{ letterSpacing: "-0.02em" }}>
              Notes on building<br />real AI systems.
            </h1>
            <p className="text-xl text-slate-400 leading-relaxed max-w-2xl">
              Technical methodology, opinionated takes, and lessons from production engineering
              work in computer vision and AI.
            </p>
          </div>
        </section>

        <section className="py-24 px-6">
          <div className="max-w-4xl mx-auto space-y-6">
            {posts.length === 0 ? (
              <p className="text-slate-400">No posts yet.</p>
            ) : (
              posts.map((post) => (
                <Link
                  key={post.slug}
                  href={`/blog/${post.slug}`}
                  className="card-lift block bg-ink-900 border border-subtle rounded-2xl p-8 hover:border-accent-500/30"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <span className={`text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wider ${categoryColors[post.category] ?? "bg-slate-700/40 text-slate-300"}`}>
                      {post.category}
                    </span>
                    <span className="text-slate-500 text-xs font-mono">
                      {post.date} · {post.readTime}
                    </span>
                  </div>
                  <h2 className="font-display font-bold text-2xl md:text-3xl text-white mb-3 leading-tight">
                    {post.title}
                  </h2>
                  <p className="text-slate-400 leading-relaxed mb-4">{post.description}</p>
                  <p className="text-accent-400 text-sm font-medium">Read article →</p>
                </Link>
              ))
            )}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
