// Case study page: /work/fleetredi/
// Facts come from resume.json (FleetREDI, field deployment, electrification case studies, FleetDNA).
// Figures are schematics of the pipeline, labeled as such; the numbers on them are the résumé's.
import React from "react";
import ReactDOM from "react-dom/client";
import { ArrowLeft, Sun, Moon } from "lucide-react";
import { useTheme } from "../App.jsx";
import resume from "../data/resume.js";
import "../index.css";

const BASE = import.meta.env.BASE_URL;
const HOME = `${BASE}../../`;
const project = resume.projects.find((p) => p["x-slug"] === "fleetredi");
const tool = (name) => resume.projects.find((p) => p.name === name);

/* ---------- figures (schematics) ---------- */

function LoggerGrid() {
    // 250 loggers, one square each.
    const cols = 25;
    return (
        <svg viewBox="0 0 400 200" role="img" aria-label="250 squares, one per CAN logger installed">
            {Array.from({ length: 250 }, (_, i) => (
                <rect key={i} x={(i % cols) * 16 + 2} y={Math.floor(i / cols) * 16 + 24} width={11} height={11} className="fig__cell" />
            ))}
            <text x={2} y={14} className="fig__lab">250+ LOGGERS · ONE SQUARE EACH</text>
        </svg>
    );
}

const FRAMES = [
    ["18FEF100", "00 1F 40 22 00 00 FF FF", "65265 · wheel speed"],
    ["0CF00400", "F0 7D 7D 40 2B FF FF FF", "61444 · engine speed"],
    ["18FEF200", "D8 0A 00 00 C0 01 FF FF", "65266 · fuel rate"],
    ["18FEE900", "FF FF FF FF 9A 52 0E 00", "65257 · total fuel used"],
];
function Decode() {
    return (
        <svg viewBox="0 0 400 200" role="img" aria-label="Raw J1939 frames on the left, decoded signal names on the right">
            <text x={2} y={14} className="fig__lab">RAW FRAME</text>
            <text x={206} y={14} className="fig__lab">J1939 PGN · SIGNAL</text>
            {FRAMES.map(([id, data, name], i) => {
                const y = 40 + i * 40;
                return (
                    <g key={id}>
                        <text x={2} y={y} className="fig__hex">{id}</text>
                        <text x={2} y={y + 14} className="fig__hex fig__hex--dim">{data}</text>
                        <path d={`M178 ${y + 4} H198`} className="fig__arrow" />
                        <text x={206} y={y + 6} className="fig__sig">{name}</text>
                    </g>
                );
            })}
        </svg>
    );
}

// A schematic day of driving, split into segments of different duty.
const SEGMENTS = [
    [0, 60, "idle"], [60, 150, "urban"], [150, 230, "highway"], [230, 280, "urban"], [280, 320, "idle"], [320, 400, "highway"],
];
const speed = (x) => {
    const seg = SEGMENTS.find(([a, b]) => x >= a && x < b) ?? SEGMENTS[SEGMENTS.length - 1];
    const k = seg[2];
    const base = k === "idle" ? 0.02 : k === "urban" ? 0.42 + 0.16 * Math.sin(x / 6) : 0.82 + 0.05 * Math.sin(x / 5);
    return 150 - base * 110;
};
const speedPath = Array.from({ length: 401 }, (_, x) => `${x ? "L" : "M"}${x} ${speed(x).toFixed(1)}`).join(" ");
function Segments() {
    return (
        <svg viewBox="0 0 400 200" role="img" aria-label="A speed trace split into idle, urban and highway segments">
            <text x={2} y={14} className="fig__lab">SPEED, ONE DAY · SEGMENTED</text>
            {SEGMENTS.map(([a, b, k]) => (
                <g key={a}>
                    <rect x={a} y={28} width={b - a} height={124} className={`fig__seg fig__seg--${k}`} />
                    <text x={a + 4} y={172} className="fig__lab">{k}</text>
                </g>
            ))}
            <path d={speedPath} className="fig__trace" />
            <line x1={0} x2={400} y1={152} y2={152} className="fig__axis" />
        </svg>
    );
}

function TimeToInsight() {
    return (
        <svg viewBox="0 0 400 200" role="img" aria-label="Time from raw CAN to insight: before 100 percent, with FleetREDI 10 percent">
            <text x={2} y={14} className="fig__lab">TIME FROM RAW CAN TO INSIGHT (RELATIVE)</text>
            <text x={2} y={58} className="fig__sig">Before</text>
            <rect x={80} y={40} width={300} height={26} className="fig__bar fig__bar--before" />
            <text x={2} y={118} className="fig__sig">FleetREDI</text>
            <rect x={80} y={100} width={30} height={26} className="fig__bar" />
            <text x={118} y={118} className="fig__big">−90%</text>
            <line x1={80} x2={80} y1={30} y2={140} className="fig__axis" />
        </svg>
    );
}

/* ---------- content ---------- */

const STEPS = [
    {
        n: "01", title: "Install the loggers",
        body: "I led on-site installation of 250+ CAN loggers across customer fleets, each one tracked in FleetLORE so every file can be traced back to its truck.",
        fig: <LoggerGrid />, cap: "Schematic: one square per logger.",
    },
    {
        n: "02", title: "Decode the signals",
        body: "Loggers record raw CAN frames. FleetREDI decodes GPS, OBD-II and J1939 traffic into named engineering signals, including the CAN messages of electric vehicles.",
        fig: <Decode />, cap: "Example frames using standard J1939 parameter groups.",
    },
    {
        n: "03", title: "Segment and classify",
        body: "Unsupervised models split each fleet’s time-series into segments and classify them by duty. I applied this to data from 9 fleets, and built the segmentation and classification models in FleetDNA, the world’s largest commercial-vehicle operations database.",
        fig: <Segments />, cap: "Schematic: a day of driving split into duty segments.",
    },
    {
        n: "04", title: "Turn it into decisions",
        body: "The output is operational, energy and prognostic insight, plus TCO models and smart-charge plans that a fleet can act on. The six tools together cut the time from raw CAN to insight by 90%.",
        fig: <TimeToInsight />, cap: "Relative time per dataset, from the résumé figure of 90%.",
    },
];

const SPEC = [
    ["Role", "Researcher, Data Science · NLR (formerly NREL)"],
    ["Data", "GPS, OBD-II and J1939 time-series from CAN loggers"],
    ["Field work", "250+ CAN loggers installed on site, tracked in FleetLORE"],
    ["Scale", "Data from 9 commercial fleets; FleetDNA"],
    ["Result", project["x-result"]],
];

const RELATED = ["DriveCAT+", "T3CO"].map(tool).filter(Boolean);

/* ---------- page ---------- */

function CaseNav() {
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
                    <span className="sheetstamp__t">FleetREDI</span>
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

function CaseStudy() {
    return (
        <>
            <CaseNav />
            <main className="casepage">
                <header className="case-hero wrap">
                    <p className="kicker mono">Case study · {project["x-org"]} (formerly NREL) · {project.entity}</p>
                    <h1 className="case-hero__title">From raw CAN to <em>fleet insight</em></h1>
                    <p className="case-hero__lede">
                        Commercial fleets weighing electrification need answers from their own trucks, and a CAN logger only gives them hex.
                        I built FleetREDI, a suite of six tools that turns GPS, OBD-II and J1939 time-series from raw CAN messages into
                        operational, energy and prognostic insight, and cut the time that takes by 90%.
                    </p>
                    <dl className="spec-block">
                        {SPEC.map(([k, v]) => (
                            <div key={k}><dt className="mono">{k}</dt><dd>{v}</dd></div>
                        ))}
                    </dl>
                </header>

                <section className="wrap case-section">
                    <h2 className="case-section__title"><span className="mono">§1</span> How it works</h2>
                    <div className="story">
                        {STEPS.map((s, i) => (
                            <div className={`story__step ${i === 0 ? "is-first" : i === STEPS.length - 1 ? "is-last" : ""}`} key={s.n}
                                style={{ "--a": `${(i * 100) / STEPS.length}%`, "--b": `${((i + 1) * 100) / STEPS.length}%` }}>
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
                        <div className="specs__cell"><dt className="specs__label mono">less time from raw CAN to insight</dt><dd className="specs__value">90%</dd></div>
                        <div className="specs__cell"><dt className="specs__label mono">CAN loggers installed on site</dt><dd className="specs__value">250+</dd></div>
                        <div className="specs__cell"><dt className="specs__label mono">fleets segmented and classified</dt><dd className="specs__value">9</dd></div>
                        <div className="specs__cell"><dt className="specs__label mono">tools in the FleetREDI suite</dt><dd className="specs__value">6</dd></div>
                    </dl>
                </section>

                {RELATED.length > 0 && (
                    <section className="wrap case-section">
                        <h2 className="case-section__title"><span className="mono">§3</span> Related open-source tools</h2>
                        <ul className="case-related">
                            {RELATED.map((p) => (
                                <li key={p.name}>
                                    <a href={p.url} target="_blank" rel="noopener noreferrer" className="mono">{p.name} ↗</a>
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

ReactDOM.createRoot(document.getElementById("root")).render(
    <React.StrictMode>
        <CaseStudy />
    </React.StrictMode>,
);
