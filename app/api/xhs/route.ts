import type { NextRequest } from "next/server";

// ── Anonymous visitor fingerprint ────────────────────────────────────────────
// XHS sets `a1` on every new browser visit — it's a random device ID, NOT
// tied to any account. Generating a fresh one per request looks like a new
// anonymous browser, so no account is ever at risk.
function generateA1(): string {
  // XHS a1 format: ~52 chars, starts with a hex timestamp then random hex
  const ts = Math.floor(Date.now() / 1000).toString(16).padStart(8, "0");
  const rand = Array.from(crypto.getRandomValues(new Uint8Array(22)))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("")
    .slice(0, 44);
  return ts + rand;
}

// Rotate through several real browser UA strings to avoid fingerprinting
const USER_AGENTS = [
  "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36",
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/123.0.0.0 Safari/537.36",
  "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.4 Safari/605.1.15",
  "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36",
];

function randomUA(): string {
  return USER_AGENTS[Math.floor(Math.random() * USER_AGENTS.length)];
}

function buildHeaders(ua: string, a1: string): Record<string, string> {
  return {
    "User-Agent": ua,
    Accept: "text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,*/*;q=0.8",
    "Accept-Language": "zh-CN,zh;q=0.9,en;q=0.8",
    "Accept-Encoding": "gzip, deflate, br",
    Referer: "https://www.xiaohongshu.com/",
    Cookie: `a1=${a1}; webId=${a1.slice(0, 16)}`,
    "sec-ch-ua": '"Chromium";v="124", "Google Chrome";v="124"',
    "sec-ch-ua-mobile": "?0",
    "sec-ch-ua-platform": '"macOS"',
    "sec-fetch-dest": "document",
    "sec-fetch-mode": "navigate",
    "sec-fetch-site": "none",
    "Cache-Control": "no-cache",
    Pragma: "no-cache",
  };
}

// ── Simple per-process rate limiter ─────────────────────────────────────────
// Prevents accidentally hammering XHS. Allows 1 req / 2 s per server process.
let lastRequestAt = 0;
const RATE_LIMIT_MS = 2000;

// ── Proxy support ────────────────────────────────────────────────────────────
// Set XHS_PROXY_URL=http://user:pass@host:port in .env.local to route
// all XHS fetches through a proxy. This keeps your server IP off XHS logs.
// Supported proxy protocols: http / https / socks5 (needs undici installed).
async function fetchViaProxy(url: string, options: RequestInit): Promise<Response> {
  const proxyUrl = process.env.XHS_PROXY_URL;
  if (!proxyUrl) return fetch(url, options);

  // Use undici ProxyAgent when a proxy is configured
  try {
    const { fetch: undiciFetch, ProxyAgent } = await import("undici");
    const dispatcher = new ProxyAgent(proxyUrl);
    return undiciFetch(url, { ...options, dispatcher } as Parameters<typeof undiciFetch>[1]) as unknown as Response;
  } catch {
    // undici not installed — fall back to direct (warn in console, not to user)
    console.warn("[xhs] XHS_PROXY_URL set but undici is not installed; falling back to direct fetch.");
    return fetch(url, options);
  }
}

// ── URL helpers ──────────────────────────────────────────────────────────────
function extractNoteId(url: string): string | null {
  const patterns = [
    /\/explore\/([a-f0-9]{24})/i,
    /\/discovery\/item\/([a-f0-9]{24})/i,
    /source_note_id=([a-f0-9]{24})/i,
    /\/([a-f0-9]{24})(?:[?/]|$)/i,
  ];
  for (const re of patterns) {
    const m = url.match(re);
    if (m) return m[1];
  }
  return null;
}

async function resolveUrl(raw: string, headers: Record<string, string>): Promise<string> {
  const url = raw.trim();
  if (!url.includes("xhslink.com") && !url.includes("xiaohongshu.com")) return url;
  try {
    const res = await fetchViaProxy(url, {
      method: "HEAD",
      redirect: "follow",
      headers,
      signal: AbortSignal.timeout(10000),
    });
    return res.url || url;
  } catch {
    try {
      const res = await fetchViaProxy(url, {
        redirect: "follow",
        headers,
        signal: AbortSignal.timeout(10000),
      });
      return res.url || url;
    } catch {
      return url;
    }
  }
}

// ── Parser ───────────────────────────────────────────────────────────────────
function parseInitialState(html: string, noteId: string) {
  const stateMatch = html.match(
    /window\.__INITIAL_STATE__\s*=\s*(\{[\s\S]*?\});?\s*(?:window\.|<\/script>)/
  );

  if (!stateMatch) {
    const ogTitle  = html.match(/<meta[^>]+property="og:title"[^>]+content="([^"]+)"/i)?.[1] ?? null;
    const ogDesc   = html.match(/<meta[^>]+property="og:description"[^>]+content="([^"]+)"/i)?.[1] ?? null;
    const ogImage  = html.match(/<meta[^>]+property="og:image"[^>]+content="([^"]+)"/i)?.[1] ?? null;
    const blocked  = html.includes("captcha") || html.includes("登录") || html.length < 5000;
    return {
      noteId,
      type: "unknown",
      title: ogTitle,
      desc: ogDesc,
      author: null,
      avatar: null,
      images: ogImage ? [ogImage] : [],
      videoStreams: [],
      tags: [],
      rawStateFound: false,
      blocked,
    };
  }

  let state: Record<string, unknown>;
  try {
    const jsonStr = stateMatch[1].replace(/\bundefined\b/g, "null");
    state = JSON.parse(jsonStr);
  } catch {
    return { noteId, error: "Failed to parse __INITIAL_STATE__", rawStateFound: true };
  }

  const noteMap   = (state?.note as Record<string, unknown>)?.noteDetailMap as Record<string, unknown> | undefined;
  const noteData  = (noteMap?.[noteId] as Record<string, unknown>)?.note as Record<string, unknown> | undefined;

  if (!noteData) {
    return { noteId, error: "Note data not found in __INITIAL_STATE__", rawStateFound: true };
  }

  const type   = (noteData.type  as string) ?? "normal";
  const title  = (noteData.title as string) ?? null;
  const desc   = (noteData.desc  as string) ?? null;

  const user   = noteData.user as Record<string, unknown> | undefined;
  const author = (user?.nickname as string) ?? null;
  const avatar = (user?.avatar   as string) ?? null;

  const imageList = (noteData.imageList as Array<Record<string, unknown>>) ?? [];
  const images = imageList.map((img) => {
    const info = (img.infoList as Array<Record<string, unknown>>)?.[0];
    return (img.urlDefault as string) ?? (info?.url as string) ?? null;
  }).filter(Boolean) as string[];

  const videoStreams: Array<{ quality: string; url: string }> = [];
  if (type === "video") {
    const media  = ((noteData.video as Record<string, unknown>)?.media as Record<string, unknown>);
    const stream = media?.stream as Record<string, unknown> | undefined;
    for (const quality of ["h265", "h264", "av1"]) {
      const tracks = stream?.[quality] as Array<Record<string, unknown>> | undefined;
      if (tracks?.length) {
        const backupUrls = tracks[0].backupUrls as string[] | undefined;
        const masterUrl  = (tracks[0].masterUrl ?? backupUrls?.[0]) as string | undefined;
        if (masterUrl) videoStreams.push({ quality, url: masterUrl });
      }
    }
    const videoCover = (noteData.video as Record<string, unknown>)?.image as Record<string, unknown> | undefined;
    const coverUrl   = (videoCover?.firstFrameFileid ?? videoCover?.thumbnailFileid) as string | undefined;
    if (coverUrl && !images.length) images.push(coverUrl as string);
  }

  const tagList = (noteData.tagList as Array<Record<string, unknown>>) ?? [];
  const tags    = tagList.map((t) => (t.name as string)).filter(Boolean);

  return { noteId, type, title, desc, author, avatar, images, videoStreams, tags, rawStateFound: true, blocked: false };
}

// ── Route handler ─────────────────────────────────────────────────────────────
export async function POST(request: NextRequest) {
  // Rate limit
  const now = Date.now();
  if (now - lastRequestAt < RATE_LIMIT_MS) {
    return Response.json(
      { error: `Rate limited — wait ${Math.ceil((RATE_LIMIT_MS - (now - lastRequestAt)) / 1000)}s` },
      { status: 429 }
    );
  }
  lastRequestAt = now;

  let url: string;
  try {
    const body = await request.json();
    url = body?.url;
    if (!url || typeof url !== "string") throw new Error("missing url");
  } catch {
    return Response.json({ error: "Provide { url: string } in request body" }, { status: 400 });
  }

  const a1      = generateA1();
  const ua      = randomUA();
  const headers = buildHeaders(ua, a1);

  // 1. Resolve redirects
  const resolvedUrl = await resolveUrl(url, headers);

  // 2. Extract note ID
  const noteId = extractNoteId(resolvedUrl);
  if (!noteId) {
    return Response.json({ error: "Could not extract note ID from URL", resolvedUrl }, { status: 422 });
  }

  // 3. Fetch page
  let html: string;
  try {
    const pageUrl = `https://www.xiaohongshu.com/explore/${noteId}`;
    const res = await fetchViaProxy(pageUrl, { headers, signal: AbortSignal.timeout(15000) });
    html = await res.text();
  } catch (e) {
    return Response.json({ error: `Fetch failed: ${(e as Error).message}` }, { status: 502 });
  }

  // 4. Parse and return
  const data = parseInitialState(html, noteId);
  return Response.json({ resolvedUrl, proxyUsed: !!process.env.XHS_PROXY_URL, ...data });
}
