// Content for /work/fleetredi/ (rendered by ../CaseStudy.jsx).
// Facts come from resume.json (FleetREDI, field deployment, electrification case studies, FleetDNA).
// Figures are schematics of the pipeline, labeled as such; the numbers on them are the résumé's.
import resume from "../../data/resume.js";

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
        body: "Unsupervised models split each fleet’s time-series into segments and classify them by duty. I applied this to data from 9 fleets, and built Lagrangian hotspot-based segmentation and k-means clustering for FleetDNA, the largest database spanning a wide variety of commercial vehicles.",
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
    ["Related work", "Segmenting data from 9 fleets; segmentation and clustering for FleetDNA"],
    ["Result", project["x-result"]],
];

const RELATED = ["DriveCAT+", "T3CO"].map(tool).filter(Boolean);

export default {
    stamp: "FleetREDI",
    kicker: `Case study · ${project["x-org"]} (formerly NREL) · ${project.entity}`,
    title: <>FleetREDI: six tools, 90% less time from raw CAN to insight</>,
    lede: <>
        Commercial fleets weighing electrification need answers from their own trucks, and a CAN logger only gives them hex.
        I built FleetREDI, a suite of six tools that turns GPS, OBD-II and J1939 time-series from raw CAN messages into
        operational, energy and prognostic insight, and cut the time that takes by 90%.
    </>,
    spec: SPEC,
    steps: STEPS,
    results: [
        ["less time from raw CAN to insight", "90%"],
        ["CAN loggers installed on site", "250+"],
        ["fleets segmented and classified", "9"],
        ["tools in the FleetREDI suite", "6"],
    ],
    related: {
        title: "Related open-source tools",
        items: RELATED.map((p) => ({ name: p.name, href: p.url, description: p.description })),
    },
};
