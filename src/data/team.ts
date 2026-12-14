// The team as it should appear today. A member with "hideFrom": "YYYY-MM-DD" drops off the site
// starting that date (Eastern time). The site rebuilds itself every night (see .github/workflows/deploy.yml),
// so these changes happen on schedule without anyone touching the site.
import all from "./team.json";

const today = new Intl.DateTimeFormat("en-CA", { timeZone: "America/New_York" }).format(new Date()); // YYYY-MM-DD
const team = all.filter((m: { hideFrom?: string }) => !m.hideFrom || today < m.hideFrom);
export default team;
