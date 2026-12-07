// Derived from resume.json. Edit that file, not this one.
import resume, { range } from "./resume.js";

// Group positions by organisation, keeping the résumé's order (newest first).
export const experience = resume.work.reduce((orgs, w) => {
    let org = orgs.find((o) => o.org === w.name);
    if (!org) {
        org = {
            org: w.name,
            orgNote: w["x-formerly"] ? `formerly ${w["x-formerly"]}` : w["x-note"] ?? "",
            location: w.location,
            roles: [],
        };
        orgs.push(org);
    }
    org.roles.push({ title: w.position, time: range(w.startDate, w.endDate), points: w.highlights });
    return orgs;
}, []);

export const education = resume.education.map((e) => ({
    school: e.institution,
    degree: `${e.studyType}, ${e.area}`,
    time: `${e.startDate.slice(0, 4)} – ${e.endDate.slice(0, 4)}`,
    detail: [
        e["x-minor"] && `Minor in ${e["x-minor"]}.`,
        e["x-thesis"] && `Thesis: ${e["x-thesis"]}.`,
        e["x-detail"],
    ].filter(Boolean).join(" "),
}));

export const skills = resume.skills.map((s) => ({ group: s.name, items: s.keywords }));
