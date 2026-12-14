// Nightly Instagram sync (run by .github/workflows/deploy.yml).
// Reads the latest posts from the Behold JSON feed for @inbloommedspa, saves each new post's
// photo into public/img/instagram/, and adds it to src/data/instagram.json. Posts already saved
// are never removed, so the blog keeps every post even though the feed only lists the newest few.
import { readFile, writeFile, mkdir, access } from "node:fs/promises";

const FEED = "https://feeds.behold.so/BKJgGNjZPubVMe9firO7";
const DATA = "src/data/instagram.json";
const IMG_DIR = "public/img/instagram";

const exists = (p) => access(p).then(() => true, () => false);
const archive = JSON.parse(await readFile(DATA, "utf8"));
const known = new Map(archive.map((p) => [p.id, p]));

const res = await fetch(FEED, { headers: { "cache-control": "no-cache" } });
if (!res.ok) throw new Error(`Behold feed returned ${res.status}`);
const feed = await res.json();
await mkdir(IMG_DIR, { recursive: true });

let added = 0;
for (const p of feed.posts ?? []) {
  if (p.visibility && p.visibility !== "visible") continue;
  const file = `${IMG_DIR}/${p.id}.jpg`;
  if (!(await exists(file))) {
    const src = p.sizes?.large?.mediaUrl || p.sizes?.medium?.mediaUrl || p.thumbnailUrl || p.mediaUrl;
    if (!src) continue;
    const img = await fetch(src);
    if (!img.ok) { console.warn(`image ${p.id}: ${img.status}`); continue; }
    await writeFile(file, Buffer.from(await img.arrayBuffer()));
  }
  const entry = {
    id: p.id,
    date: p.timestamp,
    type: p.mediaType === "VIDEO" ? "video" : p.mediaType === "CAROUSEL_ALBUM" ? "album" : "photo",
    caption: (p.caption ?? "").trim(),
    link: p.permalink,
    image: `/img/instagram/${p.id}.jpg`,
  };
  if (!known.has(p.id)) added++;
  known.set(p.id, { ...known.get(p.id), ...entry });
}

const posts = [...known.values()].sort((a, b) => new Date(b.date) - new Date(a.date));
await writeFile(DATA, JSON.stringify(posts, null, 1) + "\n");
console.log(`Instagram sync: ${added} new, ${posts.length} total`);
