// Derived from resume.json. Edit that file, not this one.
// Authors, venues, and DOIs were verified against Crossref / arXiv (Nov 2026).
// type: patent | journal | report | preprint | thesis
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

export const press = resume.meta["x-site"].press;
