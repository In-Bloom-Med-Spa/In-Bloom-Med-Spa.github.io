// Every blog post: the nightly Instagram feed (src/data/instagram.json) plus the full
// history imported from Instagram's data export (src/data/instagram-archive.json), newest first.
import feed from "./instagram.json";
import archive from "./instagram-archive.json";
import site from "./site.json";

export type Post = { id: string; date: string; type: string; caption: string; image: string; link: string; archived?: boolean };

const profile = site.social.instagram;
const all: Post[] = [
  ...feed.map((p) => ({ ...p })),
  ...archive.map((p) => ({ ...p, archived: true, link: p.type === "video" ? `${profile}reels/` : profile })),
].sort((a, b) => (a.date < b.date ? 1 : -1));

const yearOf = (d: string) => new Intl.DateTimeFormat("en-US", { year: "numeric", timeZone: "America/New_York" }).format(new Date(d));
export const years = [...new Set(all.map((p) => yearOf(p.date)))];
export const postsFor = (y: string) => all.filter((p) => yearOf(p.date) === y);
export default all;
