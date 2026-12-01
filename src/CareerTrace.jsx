// Fig. 1: the career as a data-logger capture, plotted from resume.json.
// CH1 counts the patents and papers marked as on the résumé, so it can only rise.
// CH2 has one lane per organisation at its real dates. Exergi runs part-time alongside Ford and NLR.
// CH3–8 show when each capability came online. An evidence card shows the numbers for the period under the playhead.
// Where scroll-driven animations are supported, the figure pins and scrolling drives the playhead.
import resume, { decimalYear } from "./data/resume.js";

const W = 860;
const X0 = 2015.6; // Aug 2015, start of the B.Tech
const X1 = 2027.0;

const P1_TOP = 50; // CH1 plot
const P1_BASE = 170;
const ORG_TOP = 210; // CH2 organisation lanes
const ORG_GAP = 24;
const ORG_H = 16;
const LANE_TOP = ORG_TOP + 5 * ORG_GAP + 34; // CH3–8 capability lanes
const LANE_GAP = 20;
const LANE_H = 10;
const AXIS = LANE_TOP + 6 * LANE_GAP + 2;
const H = AXIS + 30;

const x = (year) => ((year - X0) / (X1 - X0)) * W;

// Patents and papers that appear on the résumé.
const RECORD = resume.publications
    .filter((p) => p["x-onResume"])
    .map((p) => [Number(p.releaseDate), p["x-type"] === "patent" ? "patent" : "paper"]);
const EVENTS = (() => {
    const byYear = {};
    for (const [yr, kind] of RECORD) (byYear[yr] ||= []).push(kind);
    return Object.keys(byYear).sort().flatMap((yr) =>
        byYear[yr].map((kind, i, all) => ({ t: Number(yr) + ((i + 1) / (all.length + 1)) * 0.85, patent: kind === "patent" }))
    );
})();
const MAX = Math.ceil(EVENTS.length / 5) * 5;
const y1 = (n) => P1_BASE - (n / MAX) * (P1_BASE - P1_TOP);
const ch1Path = EVENTS.reduce((d, e, i) => `${d} H${x(e.t).toFixed(1)} V${y1(i + 1).toFixed(1)}`, `M0 ${y1(0)}`) + ` H${W}`;

// Organisations, with dates from resume.json. `to: null` means ongoing.
const dates = (list, name) => {
    const rows = list.filter((r) => (r.name ?? r.institution) === name);
    const ends = rows.map((r) => r.endDate);
    return {
        from: Math.min(...rows.map((r) => decimalYear(r.startDate))),
        to: ends.some((e) => !e) ? null : Math.max(...ends.map(decimalYear)),
    };
};
const NLR = resume.work.filter((w) => w.name === "National Laboratory of the Rockies");
const ORGS = [
    { label: "IIT Madras · B.Tech", ...dates(resume.education, "Indian Institute of Technology Madras") },
    { label: "Minnesota · M.S.", from: dates(resume.education, "University of Minnesota Twin Cities").from, to: dates(resume.work, "University of Minnesota Twin Cities").to },
    { label: "Ford · AI Engineer", ...dates(resume.work, "Ford Motor Company") },
    { label: "Exergi Predictive · Sr. Software Engineer, part-time", ...dates(resume.work, "Exergi Predictive") },
    { label: "NLR (ex-NREL) · Researcher II", ...dates(resume.work, "National Laboratory of the Rockies"), promoted: [decimalYear(NLR[0].startDate), "III"] },
];

// Capabilities, tied to where each one started on the résumé. All still on.
const CHANNELS = [
    { from: 2015.6, label: "Vehicle dynamics & powertrain" },
    { from: 2019.7, label: "Physics-aware ML" },
    { from: 2019.9, label: "Vehicle time-series: OBD, CAN, GPS" },
    { from: 2021.6, label: "Edge digital twins for defense" },
    { from: 2023.4, label: "Open-source tools on PyPI" },
    { from: 2025.0, label: "AI agents & MCP tooling" },
];

// Evidence for each period, quoted from the résumé.
const PERIODS = [
    {
        from: 2015.6, short: "IIT Madras", when: "Aug 2015 – Jul 2019",
        stat: "3", statLabel: "racecars, as captain of Raftar Formula SAE",
        orgs: [{ org: "IIT Madras", role: "B.Tech, Chemical Engineering", facts: ["Led a 45-member team", "Design and fuel-efficiency awards in Italy, Germany, and India"] }],
    },
    {
        from: 2019.7, short: "Minnesota", when: "Sep 2019 – Aug 2021",
        stat: "+60%", statLabel: "vehicle emissions prediction accuracy",
        orgs: [{ org: "University of Minnesota", role: "M.S., Mechanical Engineering · Research Specialist", facts: ["Physics-aware, interpretable ensemble ML", "LSTM, DNN, and RL for battery SOC and SOH from OBD data"] }],
    },
    {
        from: 2021.6, short: "Ford + Exergi", when: "Aug 2021 – Jun 2023",
        stat: "$3M", statLabel: "SBIR funding secured at Exergi",
        orgs: [
            { org: "Ford Motor Company (via HTC Global)", role: "AI Engineer", facts: ["Manufacturing software for 10k+ users; planning cycles 30% shorter"] },
            { org: "Exergi Predictive", role: "Senior Software Engineer, part-time", facts: ["Digital twins on live CAN data: 95% accuracy in field energy trials", "Production systems for the US Army, Navy, and SOCOM"] },
        ],
    },
    {
        from: 2023.4, short: "NLR + Exergi", when: "Jun 2023 – Aug 2025",
        stat: "9", statLabel: "DOE Software Records at NLR",
        orgs: [
            { org: "NLR (formerly NREL)", role: "Researcher II, Data Science", facts: ["Led T3CO, an open-source TCO tool used in 10+ projects", "ML on FleetDNA, the largest commercial-vehicle operations database"] },
            { org: "Exergi Predictive", role: "Continues part-time", facts: ["97%-accurate dead reckoning without GPS for SOCOM"] },
        ],
    },
    {
        from: 2025.6, short: "NLR + Exergi", when: "Aug 2025 – now",
        stat: "R&D 100", statLabel: "Award, 2026 (ALTRIOS team)",
        orgs: [
            { org: "NLR (formerly NREL)", role: "Researcher III, Data Science", facts: ["2026 NLR President’s Award", "12 production tools for DOE projects"] },
            { org: "Exergi Predictive", role: "Continues part-time", facts: ["Lead inventor: US Patent 12,607,468, granted 2026"] },
        ],
    },
];

// Scroll playback: the playhead sweeps x = 0 → W between 4% and 92% of the pinned range.
const HEAD_FROM = 4;
const HEAD_TO = 92;
const at = (year) => HEAD_FROM + ((HEAD_TO - HEAD_FROM) * (year - X0)) / (X1 - X0);
const pct = (v) => `${v.toFixed(2)}%`;
const span = (list, start, i) => [i === 0 ? 0 : at(start(list[i])), i === list.length - 1 ? 100 : at(start(list[i + 1]))];

const yearCells = Array.from({ length: 12 }, (_, i) => 2015 + i).map((yr, i, all) => [String(yr), ...span(all, (v) => Math.max(v, X0), i)]);
const periodCells = PERIODS.map((p, i) => [p.short, ...span(PERIODS, (v) => v.from, i)]);
const countCells = [{ t: X0 }, ...EVENTS].map((e, i, all) => [i === 1 ? "1 paper" : `${i} papers & patents`, ...span(all, (v) => v.t, i)]);

function Stack({ cells, className = "" }) {
    return (
        <span className={`pb__stack ${className}`}>
            {cells.map(([text, a, b], i) => (
                <span
                    key={i}
                    className={i === 0 ? "is-first" : i === cells.length - 1 ? "is-last" : undefined}
                    style={{ "--a": pct(a), "--b": pct(b) }}
                >
                    {text}
                </span>
            ))}
        </span>
    );
}

const YEARS = Array.from({ length: 11 }, (_, i) => 2016 + i);
const mark = (year, d) => ({ "--d": `${d}s`, "--at": pct(at(year)) });

export default function CareerTrace() {
    return (
        <div className="playback">
            <div className="playback__stick">
                <p className="playback__readout mono" aria-hidden="true">
                    <span className="pb__rec">● Playback</span>
                    <Stack cells={yearCells} />
                    <Stack cells={periodCells} />
                    <Stack cells={countCells} />
                    <span className="pb__hint">scroll to advance ↓</span>
                </p>
                <div className="playback__body">
                    <figure className="trace">
                        <div className="trace__scroll" tabIndex={0} aria-label="Career timeline chart, scrollable">
                            <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-labelledby="trace-title trace-desc" className="trace__svg">
                                <title id="trace-title">Career drawn as a data-logger capture from the résumé</title>
                                <desc id="trace-desc">
                                    {EVENTS.length} patents and papers from {Math.min(...RECORD.map((r) => r[0]))} to {Math.max(...RECORD.map((r) => r[0]))}.{" "}
                                    Organisations: {ORGS.map((o) => `${o.label}, ${Math.floor(o.from)} to ${o.to ? Math.floor(o.to) : "now"}`).join("; ")}.{" "}
                                    Capabilities: {CHANNELS.map((c) => `${c.label} since ${Math.floor(c.from)}`).join("; ")}.
                                </desc>

                                {/* grid and axes */}
                                {YEARS.map((yr) => (
                                    <g key={yr}>
                                        <line x1={x(yr)} x2={x(yr)} y1={P1_TOP - 14} y2={AXIS} className="trace__grid" />
                                        <line x1={x(yr)} x2={x(yr)} y1={AXIS} y2={AXIS + 6} className="trace__tick" />
                                        <text x={x(yr)} y={AXIS + 22} className="trace__year" textAnchor="middle">{yr}</text>
                                    </g>
                                ))}
                                <line x1={0} x2={W} y1={P1_BASE} y2={P1_BASE} className="trace__axis" />
                                <line x1={0} x2={W} y1={AXIS} y2={AXIS} className="trace__axis" />

                                {/* CH1: patents and papers, cumulative */}
                                <path d={`${ch1Path} V${P1_BASE} H0 Z`} className="trace__area" />
                                <path d={ch1Path} className="trace__line" pathLength="1" />
                                {EVENTS.map((e, i) => (
                                    <circle key={i} cx={x(e.t)} cy={y1(i + 1)} r={e.patent ? 4.5 : 3}
                                        className={`trace__mark ${e.patent ? "trace__dot trace__dot--patent" : "trace__dot"}`}
                                        style={mark(e.t, 0.4 + 2 * ((e.t - X0) / (X1 - X0)))} />
                                ))}

                                {/* CH2: organisations (bars; labels go above the ghost) */}
                                {ORGS.map((o, i) => {
                                    const oy = ORG_TOP + i * ORG_GAP;
                                    const x2 = o.to ? x(o.to) : W;
                                    return (
                                        <g key={o.label} className="trace__mark" style={mark(o.from, 0.5 + i * 0.12)}>
                                            <rect x={x(o.from)} y={oy} width={x2 - x(o.from)} height={ORG_H} className={`trace__org ${o.to ? "" : "trace__org--now"}`} />
                                        </g>
                                    );
                                })}

                                {/* CH3–8: capabilities */}
                                {CHANNELS.map((c, i) => {
                                    const ly = LANE_TOP + i * LANE_GAP;
                                    const cx = x(c.from);
                                    return (
                                        <g key={c.label} className="trace__mark" style={mark(c.from, 1.2 + i * 0.12)}>
                                            <line x1={0} x2={cx} y1={ly + LANE_H} y2={ly + LANE_H} className="trace__lane-off" />
                                            <path d={`M${cx} ${ly + LANE_H} V${ly} H${W}`} className="trace__lane-on" />
                                            <rect x={cx} y={ly} width={W - cx} height={LANE_H} className="trace__lane-fill" />
                                        </g>
                                    );
                                })}

                                {/* playback: ghost the future */}
                                <rect x={0} y={P1_TOP - 14} width={W + 20} height={AXIS - P1_TOP + 14} className="trace__future" style={{ "--w": `${W}px` }} />

                                {/* channel names, scale, and labels sit above the ghost */}
                                <text x={0} y={P1_TOP - 20} className="trace__ch">CH1 · patents & papers on the résumé, cumulative</text>
                                {[0, MAX / 2, MAX].map((n) => (
                                    <text key={n} x={W - 4} y={y1(n) - 4} className="trace__unit" textAnchor="end">{n}</text>
                                ))}
                                <text x={0} y={ORG_TOP - 12} className="trace__ch">CH2 · organisations</text>
                                <text x={0} y={LANE_TOP - 10} className="trace__ch">CH3–8 · capabilities online</text>

                                {ORGS.map((o, i) => {
                                    const oy = ORG_TOP + i * ORG_GAP;
                                    return (
                                        <g key={o.label} className="trace__mark" style={mark(o.from, 0.5 + i * 0.12)}>
                                            <text x={x(o.from) + 6} y={oy + ORG_H - 4} className="trace__org-label">{o.label}</text>
                                        </g>
                                    );
                                })}
                                {ORGS.filter((o) => o.promoted).map((o) => {
                                    const oy = ORG_TOP + ORGS.indexOf(o) * ORG_GAP;
                                    const [yr, role] = o.promoted;
                                    return (
                                        <g key={role} className="trace__mark" style={mark(yr, 1.2)}>
                                            <line x1={x(yr)} x2={x(yr)} y1={oy - 3} y2={oy + ORG_H + 3} className="trace__promo" />
                                            <text x={x(yr) + 5} y={oy + ORG_H - 4} className="trace__org-label">→ {role}</text>
                                        </g>
                                    );
                                })}

                                {CHANNELS.map((c, i) => {
                                    const cx = x(c.from);
                                    const end = cx > W - 240;
                                    return (
                                        <text
                                            key={c.label}
                                            x={end ? cx - 8 : cx + 8}
                                            y={LANE_TOP + i * LANE_GAP + LANE_H - 1}
                                            className="trace__lane-label trace__mark"
                                            textAnchor={end ? "end" : "start"}
                                            style={mark(c.from, 1.2 + i * 0.12)}
                                        >
                                            {c.label}
                                        </text>
                                    );
                                })}

                                <g className="trace__head" aria-hidden="true" style={{ "--w": `${W}px` }}>
                                    <line x1={0} x2={0} y1={P1_TOP - 14} y2={AXIS} />
                                    <path d={`M-6 ${P1_TOP - 20} H6 L0 ${P1_TOP - 12} Z`} />
                                </g>
                            </svg>
                        </div>
                        <figcaption className="caption">
                            <span className="mono">Fig. 1</span> Career, as a data-logger capture of my résumé. CH1 counts its patents (●) and
                            papers (○), so it can only rise. CH2 shows each organisation at its real dates: Exergi has run part-time alongside Ford
                            and then NLR since 2021. Signals like these are what I work with every day.
                        </figcaption>
                    </figure>

                    <ol className="evidence">
                        {PERIODS.map((p, i) => {
                            const [a, b] = span(PERIODS, (v) => v.from, i);
                            return (
                                <li
                                    key={p.when}
                                    className={`evidence__card ${i === 0 ? "is-first" : i === PERIODS.length - 1 ? "is-last" : ""}`}
                                    style={{ "--a": pct(a), "--b": pct(b) }}
                                >
                                    <p className="evidence__when mono">{p.when}</p>
                                    <p className="evidence__stat"><span>{p.stat}</span> {p.statLabel}</p>
                                    {p.orgs.map((o) => (
                                        <div className="evidence__org-block" key={o.org}>
                                            <h3 className="evidence__title">{o.org}</h3>
                                            <p className="evidence__org">{o.role}</p>
                                            <ul className="evidence__facts">{o.facts.map((f) => <li key={f}>{f}</li>)}</ul>
                                        </div>
                                    ))}
                                </li>
                            );
                        })}
                    </ol>
                </div>
            </div>
        </div>
    );
}
