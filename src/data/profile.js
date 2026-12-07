// Derived from resume.json. Edit that file, not this one.
import resume from "./resume.js";

const { basics, awards: rawAwards, meta } = resume;
const link = (network) => basics.profiles.find((p) => p.network === network)?.url;

export const profile = {
    name: basics.name,
    shortName: basics["x-shortName"],
    location: `${basics.location.city}, ${basics.location.region}`,
    email: basics.email,
    resume: meta["x-site"].resumePdf,
    summary: basics.summary,
    links: Object.fromEntries(basics.profiles.map((p) => [p.network, link(p.network)])),
    now: meta["x-site"].now,
};

// "Spec sheet" figures shown under the hero
export const stats = meta["x-site"].stats;

export const awards = rawAwards.map((a) => ({ year: a["x-dateLabel"] ?? a.date, title: a.title, note: a.summary }));
