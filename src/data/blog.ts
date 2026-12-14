// Every blog post: the nightly Instagram feed (src/data/instagram.json) plus the full
// history imported from Instagram's data export (src/data/instagram-archive.json), newest first.
import feed from "./instagram.json";
import archive from "./instagram-archive.json";
import site from "./site.json";

export type Post = { id: string; date: string; type: string; caption: string; image: string; link: string; archived?: boolean };

const profile = site.social.instagram;

// Instagram clutter that doesn't belong on a web page: hashtag walls, "." spacer lines,
// non-breaking-space padding and runs of blank lines. The words themselves are untouched.
export function clean(text: string): string {
  let t = (text || "").replace(/\u00a0/g, " ").replace(/\r/g, "");
  const lines = t.split("\n").map((l) => l.replace(/\s+$/, ""));
  const kept = lines.filter((l) => {
    const x = l.trim();
    if (/^[.\u2022·•_\-~]+$/.test(x)) return false; // spacer lines
    const words = x.split(/\s+/).filter(Boolean);
    if (words.length && words.filter((w) => w.startsWith("#")).length / words.length >= 0.6) return false; // hashtag lines
    return true;
  });
  t = kept.join("\n");
  t = t.replace(/(\s#[\p{L}\p{N}_]+)+\s*$/u, ""); // hashtags trailing the last sentence
  t = t.replace(/[ \t]{2,}/g, " ").replace(/\n[ \t]+\n/g, "\n\n").replace(/\n{3,}/g, "\n\n");
  return t.trim();
}
const all: Post[] = [
  ...feed.map((p) => ({ ...p, caption: clean(p.caption) })),
  ...archive.map((p) => ({ ...p, caption: clean(p.caption), archived: true, link: p.type === "video" ? `${profile}reels/` : profile })),
].sort((a, b) => (a.date < b.date ? 1 : -1));

const yearOf = (d: string) => new Intl.DateTimeFormat("en-US", { year: "numeric", timeZone: "America/New_York" }).format(new Date(d));
export const years = [...new Set(all.map((p) => yearOf(p.date)))];
export const postsFor = (y: string) => all.filter((p) => yearOf(p.date) === y);
export default all;
