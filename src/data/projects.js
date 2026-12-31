// Derived from resume.json. Edit that file, not this one.
import resume from "./resume.js";

export const openSource = resume.projects
    .filter((p) => p["x-kind"] === "open-source")
    .map((p) => ({
        name: p.name,
        kind: p.keywords[0],
        badge: p["x-badge"] || undefined,
        blurb: p.description,
        metric: p["x-metric"],
        links: p["x-links"],
        slug: p["x-slug"] || undefined,
    }));

// Case studies: problem → what I built → result. `slug` means it has its own page under /work/<slug>/.
export const work = resume.projects
    .filter((p) => p["x-kind"] === "case-study")
    .map((p) => ({
        title: p.name,
        client: p.entity,
        org: p["x-org"],
        built: p.description,
        result: p["x-result"],
        tags: p.keywords,
        slug: p["x-slug"] || undefined,
    }));
