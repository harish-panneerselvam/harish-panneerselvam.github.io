// Shared layout for every case-study page under /work/<slug>/.
// Each page passes a content object from ./content/<slug>.jsx; this file owns the markup.
import React from "react";
import ReactDOM from "react-dom/client";
import { ArrowLeft, Sun, Moon } from "lucide-react";
import { useTheme } from "../App.jsx";
import resume from "../data/resume.js";
import "../index.css";

const BASE = import.meta.env.BASE_URL;
const HOME = `${BASE}../../`;

function CaseNav({ stamp }) {
    const [theme, toggleTheme] = useTheme();
    return (
        <nav className="nav" aria-label="Primary">
            <div className="nav__inner">
                <a href={HOME} className="nav__brand">
                    <span className="stamp mono">HPS</span>
                    <span className="nav__name">Harish Panneer Selvam</span>
                </a>
                <span className="sheetstamp mono" aria-hidden="true">
                    <span className="sheetstamp__n">Case study</span>
                    <span className="sheetstamp__t">{stamp}</span>
                </span>
                <ul className="nav__links">
                    <li><a href={`${HOME}#work`}>All work</a></li>
                </ul>
                <div className="nav__actions">
                    <button className="icon-btn" onClick={toggleTheme} aria-label={`Switch to ${theme === "dark" ? "drafting paper" : "blueprint"} theme`}>
                        {theme === "dark" ? <Sun aria-hidden="true" /> : <Moon aria-hidden="true" />}
                    </button>
                    <a className="btn btn--small" href={`${HOME}${resume.meta["x-site"].resumePdf}`} target="_blank" rel="noopener noreferrer">Résumé</a>
                </div>
            </div>
        </nav>
    );
}

/**
 * c: { stamp, kicker, title, lede, spec: [[k, v]], steps: [{ n, title, body, fig, cap }],
 *      results: [[label, value]], related?: { title, items: [{ name, href?, description }] } }
 */
export function CaseStudy({ c }) {
    const { steps } = c;
    const related = c.related?.items?.length ? c.related : null;
    return (
        <>
            <CaseNav stamp={c.stamp} />
            <main className="casepage">
                <header className="case-hero wrap">
                    <p className="kicker mono">{c.kicker}</p>
                    <h1 className="case-hero__title">{c.title}</h1>
                    <p className="case-hero__lede">{c.lede}</p>
                    <dl className="spec-block">
                        {c.spec.map(([k, v]) => (
                            <div key={k}><dt className="mono">{k}</dt><dd>{v}</dd></div>
                        ))}
                    </dl>
                </header>

                <section className="wrap case-section">
                    <h2 className="case-section__title"><span className="mono">§1</span> How it works</h2>
                    <div className="story" style={{ "--steps": steps.length }}>
                        {steps.map((s, i) => (
                            <div className={`story__step ${i === 0 ? "is-first" : i === steps.length - 1 ? "is-last" : ""}`} key={s.n}
                                style={{ "--a": `${(i * 100) / steps.length}%`, "--b": `${((i + 1) * 100) / steps.length}%` }}>
                                <article className="story__text">
                                    <span className="story__n mono">Step {s.n}</span>
                                    <h3>{s.title}</h3>
                                    <p>{s.body}</p>
                                </article>
                                <figure className="story__fig">
                                    {s.fig}
                                    <figcaption className="caption"><span className="mono">Fig. {i + 1}</span> {s.cap}</figcaption>
                                </figure>
                            </div>
                        ))}
                    </div>
                </section>

                <section className="wrap case-section">
                    <h2 className="case-section__title"><span className="mono">§2</span> Result</h2>
                    <dl className="specs case-results">
                        {c.results.map(([label, value]) => (
                            <div className="specs__cell" key={label}><dt className="specs__label mono">{label}</dt><dd className="specs__value">{value}</dd></div>
                        ))}
                    </dl>
                </section>

                {related && (
                    <section className="wrap case-section">
                        <h2 className="case-section__title"><span className="mono">§3</span> {related.title}</h2>
                        <ul className="case-related">
                            {related.items.map((p) => (
                                <li key={p.name}>
                                    {p.href
                                        ? <a href={p.href} target="_blank" rel="noopener noreferrer" className="mono">{p.name} ↗</a>
                                        : <span className="mono case-related__name">{p.name}</span>}
                                    <span>{p.description}</span>
                                </li>
                            ))}
                        </ul>
                    </section>
                )}

                <footer className="wrap case-foot">
                    <a href={`${HOME}#work`} className="btn btn--ghost"><ArrowLeft aria-hidden="true" /> All work</a>
                </footer>
            </main>
        </>
    );
}

export function mount(c) {
    ReactDOM.createRoot(document.getElementById("root")).render(
        <React.StrictMode>
            <CaseStudy c={c} />
        </React.StrictMode>,
    );
}
