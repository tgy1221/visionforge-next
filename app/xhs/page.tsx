"use client";

import { useState } from "react";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";

interface VideoStream { quality: string; url: string }

interface ExtractResult {
  resolvedUrl?: string;
  noteId?: string;
  type?: string;
  title?: string | null;
  desc?: string | null;
  author?: string | null;
  avatar?: string | null;
  images?: string[];
  videoStreams?: VideoStream[];
  tags?: string[];
  rawStateFound?: boolean;
  blocked?: boolean;
  proxyUsed?: boolean;
  error?: string;
}

export default function XhsExtractor() {
  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<ExtractResult | null>(null);
  const [err, setErr] = useState<string | null>(null);

  async function handleExtract() {
    if (!url.trim()) return;
    setLoading(true);
    setResult(null);
    setErr(null);
    try {
      const res = await fetch("/api/xhs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: url.trim() }),
      });
      const data: ExtractResult = await res.json();
      if (!res.ok || data.error) {
        setErr(data.error ?? "Unknown error");
      } else {
        setResult(data);
      }
    } catch (e) {
      setErr((e as Error).message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <Nav />
      <main className="min-h-screen pt-24 pb-32 px-6">
        <div className="max-w-3xl mx-auto">

          {/* Header */}
          <div className="mb-12">
            <p className="text-accent-400 text-sm font-medium uppercase tracking-wider mb-4">Tool</p>
            <h1 className="font-display font-bold text-4xl sm:text-5xl text-white mb-4" style={{ letterSpacing: "-0.02em" }}>
              小红书 Extractor
            </h1>
            <p className="text-slate-400 text-lg">
              Paste a Xiaohongshu note or short link — extract text, images, and video streams.
            </p>
          </div>

          {/* Input */}
          <div className="bg-ink-900 border border-subtle rounded-2xl p-6 mb-8">
            <label className="block text-sm font-medium text-slate-300 mb-3">
              Note URL or short link
            </label>
            <div className="flex gap-3">
              <input
                type="text"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleExtract()}
                placeholder="https://xhslink.com/... or https://www.xiaohongshu.com/explore/..."
                className="flex-1 bg-ink-800 border border-subtle rounded-lg px-4 py-3 text-white placeholder-slate-600 text-sm focus:outline-none focus:border-accent-500 transition-colors font-mono"
              />
              <button
                onClick={handleExtract}
                disabled={loading || !url.trim()}
                className="btn-glow bg-accent-500 hover:bg-accent-600 disabled:opacity-40 disabled:cursor-not-allowed text-white font-semibold px-6 py-3 rounded-lg transition-colors whitespace-nowrap"
              >
                {loading ? "Extracting…" : "Extract →"}
              </button>
            </div>
            <p className="text-xs text-slate-600 mt-3">
              Supports xhslink.com short URLs, /explore/, and /discovery/item/ paths.
            </p>
          </div>

          {/* Loading */}
          {loading && (
            <div className="bg-ink-900 border border-subtle rounded-2xl p-8 text-center">
              <div className="inline-flex items-center gap-3 text-slate-400">
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-accent-500" />
                </span>
                Resolving URL and fetching note data…
              </div>
            </div>
          )}

          {/* Error */}
          {err && (
            <div className="bg-red-950/40 border border-red-500/30 rounded-2xl p-6">
              <p className="text-red-400 font-semibold mb-1">Extraction failed</p>
              <p className="text-red-300/70 text-sm font-mono">{err}</p>
              <p className="text-slate-500 text-xs mt-3">
                XHS may have blocked the request. Set <code className="text-slate-400">XHS_PROXY_URL</code> in <code className="text-slate-400">.env.local</code> to route through a proxy.
              </p>
            </div>
          )}

          {/* Soft block warning */}
          {result?.blocked && (
            <div className="bg-amber-950/40 border border-amber-500/30 rounded-2xl p-5 flex gap-3">
              <span className="text-amber-400 text-lg shrink-0">⚠</span>
              <div>
                <p className="text-amber-300 font-semibold text-sm mb-1">XHS returned a gated page</p>
                <p className="text-amber-200/60 text-xs leading-relaxed">
                  The note content could not be fully extracted — XHS may be rate-limiting this server IP.
                  Set <code className="text-amber-300/70">XHS_PROXY_URL=http://user:pass@host:port</code> in <code className="text-amber-300/70">.env.local</code> to route requests through a proxy and bypass IP-level blocks.
                  Your account is never used.
                </p>
              </div>
            </div>
          )}

          {/* Result */}
          {result && !result.error && (
            <div className="space-y-5">

              {/* Meta */}
              <div className="bg-ink-900 border border-subtle rounded-2xl p-6">
                <div className="flex items-center gap-3 mb-5">
                  <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
                    result.type === "video"
                      ? "bg-accent-500/20 text-accent-400"
                      : "bg-emerald-500/20 text-emerald-400"
                  }`}>
                    {result.type === "video" ? "▶ Video" : "📝 Note"}
                  </span>
                  <span className="text-xs text-slate-500 font-mono">{result.noteId}</span>
                </div>

                {result.author && (
                  <p className="text-slate-400 text-sm mb-2">
                    <span className="text-slate-500">Author · </span>
                    <span className="text-white font-medium">{result.author}</span>
                  </p>
                )}

                {result.title && (
                  <h2 className="font-display font-bold text-2xl text-white mb-3">{result.title}</h2>
                )}

                {result.desc && (
                  <p className="text-slate-300 text-sm leading-relaxed whitespace-pre-wrap">{result.desc}</p>
                )}

                {result.tags && result.tags.length > 0 && (
                  <div className="flex flex-wrap gap-2 mt-4">
                    {result.tags.map((t) => (
                      <span key={t} className="text-xs text-slate-400 bg-ink-800 border border-subtle px-2.5 py-1 rounded">
                        #{t}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {/* Video streams */}
              {result.videoStreams && result.videoStreams.length > 0 && (
                <div className="bg-ink-900 border border-accent-500/20 rounded-2xl p-6">
                  <p className="text-accent-400 text-xs font-semibold uppercase tracking-wider mb-4">Video Streams</p>
                  <div className="space-y-3">
                    {result.videoStreams.map((s) => (
                      <div key={s.quality} className="flex items-center gap-3 bg-ink-800 rounded-xl p-4">
                        <span className="text-xs font-mono font-bold text-accent-400 uppercase w-12 shrink-0">
                          {s.quality}
                        </span>
                        <p className="text-slate-300 text-xs font-mono truncate flex-1">{s.url}</p>
                        <a
                          href={s.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs text-accent-400 hover:text-accent-300 shrink-0 font-semibold"
                        >
                          Open ↗
                        </a>
                        <a
                          href={s.url}
                          download
                          className="text-xs bg-accent-500/20 hover:bg-accent-500/30 text-accent-400 px-3 py-1.5 rounded-lg shrink-0 font-semibold transition-colors"
                        >
                          Download
                        </a>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Images */}
              {result.images && result.images.length > 0 && (
                <div className="bg-ink-900 border border-subtle rounded-2xl p-6">
                  <p className="text-slate-400 text-xs font-semibold uppercase tracking-wider mb-4">
                    Images · {result.images.length}
                  </p>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {result.images.map((src, i) => (
                      <a key={i} href={src} target="_blank" rel="noopener noreferrer" className="group relative">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={src}
                          alt={`Image ${i + 1}`}
                          className="w-full aspect-square object-cover rounded-xl border border-subtle group-hover:border-accent-500/40 transition-colors"
                        />
                        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/50 rounded-xl">
                          <span className="text-xs text-white font-semibold">Open ↗</span>
                        </div>
                      </a>
                    ))}
                  </div>
                </div>
              )}

              {/* Resolved URL */}
              <div className="bg-ink-900 border border-subtle rounded-xl p-4 space-y-2">
                {result.resolvedUrl && (
                  <div>
                    <p className="text-slate-500 text-xs mb-1">Resolved URL</p>
                    <a
                      href={result.resolvedUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-slate-400 text-xs font-mono hover:text-accent-400 transition-colors break-all"
                    >
                      {result.resolvedUrl}
                    </a>
                  </div>
                )}
                <div className="flex items-center gap-2 pt-1">
                  <span className={`w-2 h-2 rounded-full ${result.proxyUsed ? "bg-emerald-400" : "bg-slate-600"}`} />
                  <p className="text-xs text-slate-500">
                    {result.proxyUsed ? "Routed via proxy (XHS_PROXY_URL)" : "Direct fetch — no account used · set XHS_PROXY_URL for IP rotation"}
                  </p>
                </div>
              </div>

            </div>
          )}

          {/* Hint */}
          {!loading && !result && !err && (
            <div className="border border-dashed border-subtle rounded-2xl p-10 text-center">
              <p className="text-4xl mb-4">🔗</p>
              <p className="text-slate-500 text-sm">
                Paste a 小红书 link above and press <kbd className="text-slate-400 bg-ink-800 px-1.5 py-0.5 rounded text-xs font-mono">Enter</kbd> to extract.
              </p>
            </div>
          )}

        </div>
      </main>
      <Footer />
    </>
  );
}
