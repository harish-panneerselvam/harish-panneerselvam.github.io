// Derived from resume.json. Edit that file, not this one.
// Authors, venues, and DOIs were verified against Crossref / arXiv (Nov 2026).
// type: patent | journal | report | preprint | thesis | press
import resume from "./resume.js";

export const publications = resume.publications.map((p) => ({
    type: p["x-type"],
    year: p.releaseDate,
    title: p.name,
    authors: p["x-authors"],
    venue: p.publisher,
    links: p["x-links"],
    onResume: p["x-onResume"],
}));

// Press coverage, in the same shape so the section can list and filter it with the rest.
export const press = resume.meta["x-site"].press.map((p) => ({
    type: p["x-type"],
    year: p.year,
    title: p.title,
    venue: p.source,
    links: [{ label: "Read article", href: p.href }],
}));
