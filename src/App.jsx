import { useEffect, useState } from "react";
import { ArrowUpRight, ArrowRight, ArrowDown, Mail, Github, Linkedin, FileText, Sun, Moon, Menu, X } from "lucide-react";
import CareerTrace from "./CareerTrace.jsx";
import { profile, stats, awards } from "./data/profile.js";
import { experience, education, skills } from "./data/experience.js";
import { openSource, work } from "./data/projects.js";
import { publications, press } from "./data/publications.js";

const BASE = import.meta.env.BASE_URL;
const RESUME_URL = `${BASE}${profile.resume}`;

const NAV = [
    { id: "experience", label: "Experience" },
    { id: "work", label: "Work" },
    { id: "software", label: "Software" },
    { id: "papers", label: "Papers" },
    { id: "contact", label: "Contact" },
];
// Every section is a sheet of the drawing. The corner stamp shows the one in view.
const SHEETS = [
    { id: "top", label: "Cover" },
    { id: "experience", label: "Fig. 1 · Experience" },
    { id: "work", label: "Selected work" },
    { id: "software", label: "Open source" },
    { id: "papers", label: "Papers" },
    { id: "toolbox", label: "Toolbox" },
    { id: "contact", label: "Contact" },
];
// Sections without a nav link are observed too, so the highlight clears over them.
const SECTION_IDS = SHEETS.map((s) => s.id);

/* ---------- hooks ---------- */

export function useTheme() {
    const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || null);
    const systemDark = () => window.matchMedia?.("(prefers-color-scheme: dark)").matches;
    const effective = theme || (systemDark() ? "dark" : "light");
    const toggle = () => {
        const next = effective === "dark" ? "light" : "dark";
        document.documentElement.dataset.theme = next;
        try { localStorage.setItem("theme", next); } catch { /* storage unavailable */ }
        setTheme(next);
    };
    return [effective, toggle];
}

function useActiveSection(ids) {
    const [active, setActive] = useState(null);
    useEffect(() => {
        const obs = new IntersectionObserver(
            (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
            { rootMargin: "-45% 0px -50% 0px" }
        );
        ids.forEach((id) => { const el = document.getElementById(id); if (el) obs.observe(el); });
        return () => obs.disconnect();
    }, [ids]);
    return active;
}

function useReveal() {
    useEffect(() => {
        const els = document.querySelectorAll(".reveal");
        const obs = new IntersectionObserver(
            (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("is-in"); obs.unobserve(e.target); } }),
            { rootMargin: "0px 0px -8% 0px" }
        );
        els.forEach((el) => obs.observe(el));
        return () => obs.disconnect();
    }, []);
}

/* ---------- small pieces ---------- */

function ExtLink({ href, children, className = "" }) {
    return (
        <a href={href} target="_blank" rel="noopener noreferrer" className={`extlink ${className}`}>
            {children}<ArrowUpRight aria-hidden="true" className="extlink__icon" />
        </a>
    );
}

function SectionHead({ num, title, note }) {
    return (
        <header className="section-head reveal">
            <span className="section-head__num mono">§{num}</span>
            <h2 className="section-head__title">{title}</h2>
            {note && <span className="section-head__note mono">{note}</span>}
        </header>
    );
}

/** Highlight the owner's name inside an author list. */
function Authors({ text }) {
    const me = "H. Panneer Selvam";
    if (!text.includes(me)) return <>{text}</>;
    const [before, after] = text.split(me);
    return <>{before}<strong>{me}</strong>{after}</>;
}

/** Scroll mode: item i of n is shown for its share of the section's scroll timeline. */
const range = (i, n) => ({ "--a": `${(i * 100) / n}%`, "--b": `${((i + 1) * 100) / n}%`, "--i": i });
const step = (i, n) => (i === 0 ? "is-first" : i === n - 1 ? "is-last" : undefined);

/* ---------- sections ---------- */

function SheetStamp({ active }) {
    const i = Math.max(0, SHEETS.findIndex((s) => s.id === active));
    const pad = (n) => String(n).padStart(2, "0");
    return (
        <span className="sheetstamp mono" aria-hidden="true">
            <span className="sheetstamp__n">Sheet {pad(i + 1)}/{pad(SHEETS.length)}</span>
            <span className="sheetstamp__t">{SHEETS[i].label}</span>
        </span>
    );
}

function Nav() {
    const [theme, toggleTheme] = useTheme();
    const [open, setOpen] = useState(false);
    const active = useActiveSection(SECTION_IDS);

    return (
        <nav className="nav" aria-label="Primary">
            <div className="nav__inner">
                <a href="#top" className="nav__brand" onClick={() => setOpen(false)}>
                    <span className="stamp mono">HPS</span>
                    <span className="nav__name">Harish Panneer Selvam</span>
                </a>
                <SheetStamp active={active} />
                <ul className={`nav__links ${open ? "is-open" : ""}`}>
                    {NAV.map((n) => (
                        <li key={n.id}>
                            <a href={`#${n.id}`} className={active === n.id ? "is-active" : ""} onClick={() => setOpen(false)}>{n.label}</a>
                        </li>
                    ))}
                </ul>
                <div className="nav__actions">
                    <button className="icon-btn" onClick={toggleTheme} aria-label={`Switch to ${theme === "dark" ? "drafting paper" : "blueprint"} theme`} title={theme === "dark" ? "Drafting paper" : "Blueprint"}>
                        {theme === "dark" ? <Sun aria-hidden="true" /> : <Moon aria-hidden="true" />}
                    </button>
                    <a className="btn btn--small" href={RESUME_URL} target="_blank" rel="noopener noreferrer">Résumé</a>
                    <button className="icon-btn nav__menu" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-label="Menu">
                        {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
                    </button>
                </div>
            </div>
        </nav>
    );
}

function Hero() {
    return (
        <section className="hero" id="top">
            <div className="hero__grid wrap">
                <div className="hero__text">
                    <p className="kicker mono">Sheet 01 · Portfolio · Rev 2026.11</p>
                    <h1 className="hero__name">
                        Harish<br />Panneer Selvam
                    </h1>
                    <p className="hero__lede">
                        I turn vehicle time-series data into machine learning that <em>respects physics</em>, and ship it to
                        truck fleets, rail networks, tactical vehicles, and microgrids.
                    </p>
                    <ul className="hero__now">
                        {profile.now.map((n) => (
                            <li key={n.org}><span className="mono">Now</span><span>{n.role}, <span className="hero__org">{n.org}</span></span></li>
                        ))}
                    </ul>
                    <div className="hero__ctas">
                        <a href="#work" className="btn">See the work <ArrowDown aria-hidden="true" /></a>
                        <a href={`mailto:${profile.email}`} className="btn btn--ghost">Get in touch <Mail aria-hidden="true" /></a>
                    </div>
                </div>

                <figure className="portrait">
                    <div className="portrait__frame">
                        <img
                            src={`${BASE}img/harish-portrait.jpg`}
                            srcSet={`${BASE}img/harish-portrait-560.jpg 560w, ${BASE}img/harish-portrait.jpg 960w`}
                            sizes="(max-width: 860px) 80vw, 420px"
                            width="960" height="1278"
                            alt="Harish Panneer Selvam, smiling, in a navy blazer outdoors under birch trees"
                            fetchpriority="high"
                        />
                        <span className="reg reg--tl" /><span className="reg reg--tr" /><span className="reg reg--bl" /><span className="reg reg--br" />
                    </div>
                    <div className="portrait__callout mono" aria-hidden="true">
                        <span className="portrait__leader" />
                        Chem E → Mech E by training<br />ML engineer by trade
                    </div>
                    <figcaption className="caption"><span className="mono">Fig. 0</span> The engineer. {profile.location}.</figcaption>
                </figure>
            </div>

            <div className="wrap">
                <dl className="specs reveal" aria-label="Key figures">
                    {stats.map((s) => (
                        <div className="specs__cell" key={s.label}>
                            <dt className="specs__label mono">{s.label}</dt>
                            <dd className="specs__value">{s.value}</dd>
                        </div>
                    ))}
                </dl>
            </div>
        </section>
    );
}

// Cards whose project has its own page under /work/<slug>/ end in this button.
function CaseLink({ slug, name }) {
    return (
        <a className="btn case__more" href={`${BASE}work/${slug}/`} aria-label={`Open the full case study: ${name}`}>
            Open the full case study <ArrowRight aria-hidden="true" />
        </a>
    );
}

function Work() {
    return (
        <section id="work" className="section wrap">
            <SectionHead num="01" title="Selected work" note={`${work.length} case studies`} />
            {/* In scroll mode the cards scroll on the left while the register on the right stays pinned and follows them. */}
            <div className="worklist" style={{ "--n": work.length }}>
                <div className="cases">
                    {work.map((w, i) => (
                        <article className="case reveal" key={w.title}>
                            <p className="case__meta mono">
                                <span>Case {String(i + 1).padStart(2, "0")}</span>
                                <span>{w.client}</span>
                                <span>{w.org}</span>
                            </p>
                            <h3 className="case__title">{w.slug ? <a href={`${BASE}work/${w.slug}/`}>{w.title}</a> : w.title}</h3>
                            <dl className="case__body">
                                <dt className="mono">Built</dt><dd>{w.built}</dd>
                                <dt className="mono">Result</dt><dd className="case__result">{w.result}</dd>
                            </dl>
                            <ul className="tags">{w.tags.map((t) => <li key={t}>{t}</li>)}</ul>
                            {w.slug && <CaseLink slug={w.slug} name={w.title} />}
                        </article>
                    ))}
                </div>
                <aside className="register mono" aria-hidden="true">
                    <p className="register__head"><span>Drawing register</span><span>Selected work</span></p>
                    <ol className="register__rows">
                        {work.map((w, i) => (
                            <li key={w.title} className={step(i, work.length)} style={range(i, work.length)}>
                                <span>{String(i + 1).padStart(2, "0")}</span><span>{w.title}</span>
                            </li>
                        ))}
                        <li className="register__cursor" />
                    </ol>
                    <div className="register__results">
                        {work.map((w, i) => (
                            <p key={w.title} className={step(i, work.length)} style={range(i, work.length)}>
                                <span>Result · {w.client}</span>{w.result}
                            </p>
                        ))}
                    </div>
                </aside>
            </div>
        </section>
    );
}

function Software() {
    return (
        <section id="software" className="section wrap">
            {/* In scroll mode the section pins and scrolling down slides the row of tools sideways. */}
            <div className="rack">
                <div className="rack__stage">
                    <SectionHead num="02" title="Open-source software" note="Python · PyPI" />
                    <p className="rack__hint mono" aria-hidden="true"><span>● Sheet pinned</span><span>Scroll down to move the rack →</span></p>
                    <div className="rack__window">
                        <div className="oss">
                            {openSource.map((p) => (
                                <article className="oss__item reveal" key={p.name}>
                                    <div className="oss__top">
                                        <h3 className="oss__name mono">{p.name}</h3>
                                        <span className="oss__kind mono">{p.kind}</span>
                                    </div>
                                    {p.badge && <p className="badge mono">{p.badge}</p>}
                                    <p className="oss__blurb">{p.blurb}</p>
                                    {p.slug && <CaseLink slug={p.slug} name={p.name} />}
                                    <div className="oss__foot">
                                        <span className="oss__metric mono">{p.metric}</span>
                                        <span className="oss__links">
                                            {p.links.map((l) => <ExtLink key={l.href} href={l.href}>{l.label}</ExtLink>)}
                                        </span>
                                    </div>
                                </article>
                            ))}
                        </div>
                    </div>
                    <span className="rack__scale" aria-hidden="true" />
                </div>
            </div>
        </section>
    );
}

// Fig. 1 plays the career back; the full roles, education and recognition sit in a closed panel under it, so Work comes soon after.
function Experience() {
    return (
        <section id="experience" className="wrap">
            <CareerTrace />
            <details className="experience-more">
                <summary className="experience-more__toggle mono">
                    <span>All roles, education & recognition</span>
                    <span className="experience-more__count">{experience.length} organisations · {education.length} degrees · {awards.length} awards</span>
                </summary>
                <div className="experience-detail">
                    <h3 className="subhead mono">Roles</h3>
                    <ol className="timeline">
                        {experience.map((e) => (
                            <li className="timeline__org reveal" key={e.org}>
                                <div className="timeline__side">
                                    <p className="timeline__time mono">{e.roles[e.roles.length - 1].time.split("–")[0].trim()} –<br />{e.roles[0].time.split("–")[1].trim()}</p>
                                    <p className="timeline__loc mono">{e.location}</p>
                                </div>
                                <div className="timeline__main">
                                    <h3 className="timeline__name">{e.org} <span className="timeline__note">{e.orgNote}</span></h3>
                                    {e.roles.map((r) => (
                                        <div className="role" key={r.title}>
                                            <p className="role__title"><span>{r.title}</span><span className="mono role__time">{r.time}</span></p>
                                            <ul className="role__points">{r.points.map((p) => <li key={p}>{p}</li>)}</ul>
                                        </div>
                                    ))}
                                </div>
                            </li>
                        ))}
                    </ol>

                    <div className="split">
                        <div className="reveal">
                            <h3 className="subhead mono">Education</h3>
                            <ul className="ledger">
                                {education.map((ed) => (
                                    <li key={ed.school}>
                                        <span className="ledger__year mono">{ed.time}</span>
                                        <span><strong>{ed.degree}</strong>, {ed.school}<br /><span className="muted">{ed.detail}</span></span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div className="reveal">
                            <h3 className="subhead mono">Recognition</h3>
                            <ul className="ledger">
                                {awards.map((a) => (
                                    <li key={a.title}>
                                        <span className="ledger__year mono">{a.year || "·"}</span>
                                        <span><strong>{a.title}</strong><br /><span className="muted">{a.note}</span></span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </details>
        </section>
    );
}

const PUB_FILTERS = [
    { id: "all", label: "All" },
    { id: "patent", label: "Patents" },
    { id: "publication", label: "Publications" },
    { id: "press", label: "Press" },
];

// Patents and press are their own groups; journal, report, preprint and thesis are publications.
const pubGroup = (type) => (type === "patent" || type === "press" ? type : "publication");
const records = [...publications, ...press];

function Papers() {
    const [filter, setFilter] = useState("all");
    const shown = records.filter((p) => filter === "all" || pubGroup(p.type) === filter);

    return (
        <section id="papers" className="section wrap">
            <SectionHead num="03" title="Patents & publications" note={`${records.length} entries`} />
            <div className="filters reveal" role="group" aria-label="Filter patents, publications and press">
                {PUB_FILTERS.map((f) => {
                    const n = f.id === "all" ? records.length : records.filter((p) => pubGroup(p.type) === f.id).length;
                    return (
                        <button key={f.id} className={`chip ${filter === f.id ? "is-on" : ""}`} aria-pressed={filter === f.id} onClick={() => setFilter(f.id)}>
                            {f.label} <span className="mono">{n}</span>
                        </button>
                    );
                })}
            </div>
            <ol className="refs">
                {shown.map((p) => (
                    <li className="ref" key={p.title}>
                        <span className="ref__num mono">[{records.indexOf(p) + 1}]</span>
                        <div>
                            <p className="ref__title">{p.title}</p>
                            <p className="ref__meta">
                                {p.authors && <><Authors text={p.authors} />. </>}
                                <em>{p.venue}</em>{p.year && `, ${p.year}`}.
                            </p>
                            {p.links.length > 0 && (
                                <p className="ref__links">{p.links.map((l) => <ExtLink key={l.href} href={l.href}>{l.label}</ExtLink>)}</p>
                            )}
                        </div>
                        <span className={`ref__type mono type--${p.type}`}>{p.type}</span>
                    </li>
                ))}
            </ol>
        </section>
    );
}

function Toolbox() {
    return (
        <section id="toolbox" className="section wrap">
            <SectionHead num="04" title="Toolbox" note="bill of materials" />
            <div className="bom reveal">
                {skills.map((s, i) => (
                    <div className="bom__row" key={s.group}>
                        <span className="bom__item mono">{String(i + 1).padStart(2, "0")}</span>
                        <h3 className="bom__group">{s.group}</h3>
                        <p className="bom__parts">{s.items.join(" · ")}</p>
                    </div>
                ))}
            </div>
        </section>
    );
}

function Contact() {
    const links = [
        { label: "GitHub", href: profile.links.github, icon: <Github aria-hidden="true" /> },
        { label: "LinkedIn", href: profile.links.linkedin, icon: <Linkedin aria-hidden="true" /> },
        { label: "Résumé (PDF)", href: RESUME_URL, icon: <FileText aria-hidden="true" /> },
        { label: "Google Scholar", href: profile.links.scholar },
        { label: "ORCID", href: profile.links.orcid },
        { label: "ResearchGate", href: profile.links.researchgate },
    ];
    return (
        <section id="contact" className="section contact wrap">
            <SectionHead num="05" title="Contact" />
            <div className="contact__body reveal">
                <p className="contact__line">
                    Have a hard problem with <em>physics</em> in it?
                </p>
                <a className="contact__email" href={`mailto:${profile.email}`}>{profile.email}</a>
                <ul className="contact__links">
                    {links.map((l) => (
                        <li key={l.label}><ExtLink href={l.href}>{l.icon}{l.label}</ExtLink></li>
                    ))}
                </ul>
            </div>
        </section>
    );
}

function TitleBlock() {
    const cells = [
        ["Drawn by", profile.shortName],
        ["Checked by", "Conservation of energy"],
        ["Scale", "1 : 1"],
        ["Sheets", String(SHEETS.length)],
        ["Rev", "2026.11"],
    ];
    return (
        <footer className="titleblock wrap">
            <dl className="titleblock__grid">
                {cells.map(([k, v]) => (
                    <div key={k}><dt className="mono">{k}</dt><dd>{v}</dd></div>
                ))}
            </dl>
            <p className="titleblock__fine mono">© {new Date().getFullYear()} {profile.name} · Built with React & Vite · Hosted on GitHub Pages</p>
        </footer>
    );
}

export default function App() {
    useReveal();
    return (
        <>
            <a href="#work" className="skip">Skip to content</a>
            <Nav />
            <main>
                <Hero />
                <Experience />
                <Work />
                <Software />
                <Papers />
                <Toolbox />
                <Contact />
            </main>
            <TitleBlock />
        </>
    );
}
