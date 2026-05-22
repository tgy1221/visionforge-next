import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { MDXRemote } from "next-mdx-remote/rsc";
import { getAllPosts, getPostBySlug } from "@/lib/mdx";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return { title: "Post not found" };
  return {
    title: post.title,
    description: post.description,
    openGraph: { title: post.title, description: post.description, type: "article" },
  };
}

const categoryColors: Record<string, string> = {
  Opinion:     "bg-accent-500/15 text-accent-400",
  Methodology: "bg-emerald-500/15 text-emerald-400",
  Industry:    "bg-amber-500/15 text-amber-400",
};

export default async function BlogPost({ params }: Props) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  return (
    <>
      <Nav />
      <main className="pt-16">
        <article className="py-20 px-6">
          <div className="max-w-3xl mx-auto">
            <header className="mb-16">
              <Link href="/blog" className="text-accent-400 text-sm font-medium hover:text-accent-300 mb-8 inline-block">
                ← Back to blog
              </Link>
              <div className="flex items-center gap-3 mb-6">
                <span className={`text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wider ${categoryColors[post.category] ?? "bg-slate-700/40 text-slate-300"}`}>
                  {post.category}
                </span>
                <span className="text-slate-500 text-xs font-mono">{post.date} · {post.readTime}</span>
              </div>
              <h1 className="font-display font-bold text-4xl sm:text-5xl text-white leading-[1.1] mb-6" style={{ letterSpacing: "-0.02em" }}>
                {post.title}
              </h1>
              <p className="text-xl text-slate-300 leading-relaxed italic">{post.description}</p>
            </header>

            <div className="prose-vf">
              <MDXRemote source={post.content} />
            </div>

            {/* CTA */}
            <div className="mt-16 pt-12 border-t border-subtle">
              <div className="border border-accent-500/20 rounded-2xl p-8" style={{ background: "linear-gradient(135deg, rgba(37,99,235,0.15), #0F1729)" }}>
                <h3 className="font-display font-bold text-2xl text-white mb-3">Have a project to discuss?</h3>
                <p className="text-slate-400 mb-6">30-minute discovery call. No pitch. Just an honest conversation about your problem.</p>
                <Link href="/#contact" className="inline-block bg-accent-500 hover:bg-accent-600 text-white font-semibold px-6 py-3 rounded-lg transition-colors">
                  Book a Discovery Call →
                </Link>
              </div>
            </div>

            {/* Author */}
            <div className="mt-12 pt-8 border-t border-subtle flex items-center gap-4">
              <div className="w-12 h-12 rounded-full flex items-center justify-center font-display font-bold text-white" style={{ background: "linear-gradient(135deg, #60A5FA, #2563EB)" }}>
                TG
              </div>
              <div>
                <p className="text-white font-semibold">Tan Guan Yuan</p>
                <p className="text-slate-500 text-sm">PhD researcher · Founder, Vision Forge</p>
              </div>
            </div>
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
