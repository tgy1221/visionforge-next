import type { NextRequest } from "next/server";

const BROWSER_HEADERS = {
  "User-Agent":
    "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36",
  Accept:
    "text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,*/*;q=0.8",
  "Accept-Language": "zh-CN,zh;q=0.9,en;q=0.8",
  "Accept-Encoding": "gzip, deflate, br",
  Referer: "https://www.xiaohongshu.com/",
};

function extractNoteId(url: string): string | null {
  // /explore/{id}, /discovery/item/{id}, or ?source_note_id=...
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

async function resolveUrl(raw: string): Promise<string> {
  const url = raw.trim();
  // If it's a short link, follow redirects
  if (url.includes("xhslink.com") || url.includes("xiaohongshu.com/")) {
    try {
      const res = await fetch(url, {
        method: "HEAD",
        redirect: "follow",
        headers: BROWSER_HEADERS,
        signal: AbortSignal.timeout(10000),
      });
      return res.url || url;
    } catch {
      // fallback: try GET
      try {
        const res = await fetch(url, {
          redirect: "follow",
          headers: BROWSER_HEADERS,
          signal: AbortSignal.timeout(10000),
        });
        return res.url || url;
      } catch {
        return url;
      }
    }
  }
  return url;
}

function parseInitialState(html: string, noteId: string) {
  // Extract window.__INITIAL_STATE__ = {...};
  const stateMatch = html.match(
    /window\.__INITIAL_STATE__\s*=\s*(\{[\s\S]*?\});?\s*(?:window\.|<\/script>)/
  );

  if (!stateMatch) {
    // Fallback: grab what we can from OG tags
    const ogTitle = html.match(/<meta[^>]+property="og:title"[^>]+content="([^"]+)"/i)?.[1] ?? null;
    const ogDesc = html.match(/<meta[^>]+property="og:description"[^>]+content="([^"]+)"/i)?.[1] ?? null;
    const ogImage = html.match(/<meta[^>]+property="og:image"[^>]+content="([^"]+)"/i)?.[1] ?? null;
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
    };
  }

  let state: Record<string, unknown>;
  try {
    // XHS escapes unicode: replace undefined -> null for JSON.parse
    const jsonStr = stateMatch[1].replace(/\bundefined\b/g, "null");
    state = JSON.parse(jsonStr);
  } catch {
    return { noteId, error: "Failed to parse __INITIAL_STATE__", rawStateFound: true };
  }

  // Navigate to note data — structure: state.note.noteDetailMap[noteId].note
  const noteMap =
    (state?.note as Record<string, unknown>)?.noteDetailMap as Record<string, unknown> | undefined;
  const noteData = (noteMap?.[noteId] as Record<string, unknown>)?.note as Record<string, unknown> | undefined;

  if (!noteData) {
    return { noteId, error: "Note data not found in __INITIAL_STATE__", rawStateFound: true };
  }

  const type = (noteData.type as string) ?? "normal";
  const title = (noteData.title as string) ?? null;
  const desc = (noteData.desc as string) ?? null;

  const user = noteData.user as Record<string, unknown> | undefined;
  const author = (user?.nickname as string) ?? null;
  const avatar = (user?.avatar as string) ?? null;

  // Images
  const imageList = (noteData.imageList as Array<Record<string, unknown>>) ?? [];
  const images = imageList.map((img) => {
    const info = (img.infoList as Array<Record<string, unknown>>)?.[0];
    return (img.urlDefault as string) ?? (info?.url as string) ?? null;
  }).filter(Boolean) as string[];

  // Video streams
  const videoStreams: Array<{ quality: string; url: string }> = [];
  if (type === "video") {
    const media = (
      ((noteData.video as Record<string, unknown>)?.media as Record<string, unknown>)
    );
    const stream = media?.stream as Record<string, unknown> | undefined;
    for (const quality of ["h265", "h264", "av1"]) {
      const tracks = stream?.[quality] as Array<Record<string, unknown>> | undefined;
      if (tracks?.length) {
        const backupUrls = tracks[0].backupUrls as string[] | undefined;
        const masterUrl = (tracks[0].masterUrl ?? backupUrls?.[0]) as string | undefined;
        if (masterUrl) videoStreams.push({ quality, url: masterUrl });
      }
    }
    // Also try image cover
    const videoCover = (noteData.video as Record<string, unknown>)?.image as Record<string, unknown> | undefined;
    const coverUrl = (videoCover?.firstFrameFileid ?? videoCover?.thumbnailFileid) as string | undefined;
    if (coverUrl && !images.length) images.push(coverUrl);
  }

  // Tags / topics
  const tagList = (noteData.tagList as Array<Record<string, unknown>>) ?? [];
  const tags = tagList.map((t) => (t.name as string)).filter(Boolean);

  return {
    noteId,
    type,
    title,
    desc,
    author,
    avatar,
    images,
    videoStreams,
    tags,
    rawStateFound: true,
  };
}

export async function POST(request: NextRequest) {
  let url: string;
  try {
    const body = await request.json();
    url = body?.url;
    if (!url || typeof url !== "string") throw new Error("missing url");
  } catch {
    return Response.json({ error: "Provide { url: string } in request body" }, { status: 400 });
  }

  // 1. Resolve redirects
  let resolvedUrl: string;
  try {
    resolvedUrl = await resolveUrl(url);
  } catch {
    return Response.json({ error: "Failed to resolve URL" }, { status: 502 });
  }

  // 2. Extract note ID
  const noteId = extractNoteId(resolvedUrl);
  if (!noteId) {
    return Response.json(
      { error: "Could not extract note ID from URL", resolvedUrl },
      { status: 422 }
    );
  }

  // 3. Fetch page HTML
  let html: string;
  try {
    const pageUrl = `https://www.xiaohongshu.com/explore/${noteId}`;
    const res = await fetch(pageUrl, {
      headers: {
        ...BROWSER_HEADERS,
        "sec-ch-ua": '"Chromium";v="124", "Google Chrome";v="124"',
        "sec-ch-ua-mobile": "?0",
        "sec-ch-ua-platform": '"macOS"',
        "sec-fetch-dest": "document",
        "sec-fetch-mode": "navigate",
        "sec-fetch-site": "none",
      },
      signal: AbortSignal.timeout(15000),
    });
    html = await res.text();
  } catch (e) {
    return Response.json({ error: `Failed to fetch XHS page: ${(e as Error).message}` }, { status: 502 });
  }

  // 4. Parse
  const data = parseInitialState(html, noteId);
  return Response.json({ resolvedUrl, ...data });
}
