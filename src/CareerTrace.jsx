// Fig. 1: the career drawn as a vehicle drive cycle (speed vs. time).
// Stops (speed → 0) mark moves between chapters, like a vehicle idling at a light.

const W = 1200;
const H = 300;
const X0 = 2015.2;
const X1 = 2027.0;
const PLOT_TOP = 120;
const BASE = 270;

// [year, normalized speed]. The dips to ~0 are the "stops".
const KEYFRAMES = [
    [2015.2, 0], [2015.7, 0.22], [2016.6, 0.3], [2017.6, 0.36], [2018.6, 0.42],
    [2019.25, 0.02], [2019.45, 0.0], [2019.9, 0.38], [2020.8, 0.5],
    [2021.35, 0.04], [2021.5, 0.0], [2021.9, 0.58], [2022.8, 0.64],
    [2023.25, 0.06], [2023.4, 0.02], [2023.8, 0.72], [2024.6, 0.82],
    [2025.5, 0.86], [2026.4, 0.95], [2027.0, 0.97],
];

export const MILESTONES = [
    { year: 2015.6, label: "B.Tech, IIT Madras", row: 0 },
    { year: 2016.8, label: "Formula Student", row: 1 },
    { year: 2019.7, label: "M.S., Minnesota", row: 0 },
    { year: 2020.9, label: "Physics-aware AI", row: 1 },
    { year: 2021.65, label: "Ford · Exergi", row: 0 },
    { year: 2022.5, label: "Launch MN grant", row: 1 },
    { year: 2023.5, label: "Joins NREL", row: 0 },
    { year: 2024.5, label: "T3CO open-sourced", row: 1 },
    { year: 2025.6, label: "Researcher III", row: 0 },
    { year: 2026.4, label: "Patent · R&D 100", row: 1 },
];

const x = (year) => ((year - X0) / (X1 - X0)) * W;
const y = (v) => BASE - v * (BASE - PLOT_TOP);

function speedAt(t) {
    let i = 0;
    while (i < KEYFRAMES.length - 2 && KEYFRAMES[i + 1][0] < t) i++;
    const [t0, v0] = KEYFRAMES[i];
    const [t1, v1] = KEYFRAMES[i + 1];
    const u = Math.min(1, Math.max(0, (t - t0) / (t1 - t0)));
    const eased = (1 - Math.cos(Math.PI * u)) / 2; // smooth accel/decel
    const base = v0 + (v1 - v0) * eased;
    // Small "traffic" ripples, scaled down near stops so the vehicle actually idles.
    const ripple = (0.03 * Math.sin(t * 17) + 0.018 * Math.sin(t * 43 + 1)) * Math.min(1, base * 4);
    return Math.max(0, base + ripple);
}

const SAMPLES = 700;
const tracePath = Array.from({ length: SAMPLES + 1 }, (_, k) => {
    const t = X0 + ((X1 - X0) * k) / SAMPLES;
    return `${k === 0 ? "M" : "L"}${x(t).toFixed(1)} ${y(speedAt(t)).toFixed(1)}`;
}).join(" ");

const YEARS = Array.from({ length: 12 }, (_, i) => 2016 + i).filter((yr) => yr <= 2026);

export default function CareerTrace() {
    return (
        <figure className="trace">
            <div className="trace__scroll" tabIndex={0} aria-label="Career timeline chart, scrollable">
                <svg viewBox={`0 0 ${W} ${H + 24}`} role="img" aria-labelledby="trace-title trace-desc" className="trace__svg">
                    <title id="trace-title">Career timeline drawn as a drive cycle</title>
                    <desc id="trace-desc">
                        {MILESTONES.map((m) => `${Math.floor(m.year)}: ${m.label}`).join("; ")}
                    </desc>

                    {/* grid */}
                    {YEARS.map((yr) => (
                        <g key={yr}>
                            <line x1={x(yr)} x2={x(yr)} y1={PLOT_TOP - 8} y2={BASE} className="trace__grid" />
                            <line x1={x(yr)} x2={x(yr)} y1={BASE} y2={BASE + 6} className="trace__tick" />
                            <text x={x(yr)} y={BASE + 22} className="trace__year" textAnchor="middle">{yr}</text>
                        </g>
                    ))}
                    <line x1={0} x2={W} y1={BASE} y2={BASE} className="trace__axis" />

                    {/* area + line */}
                    <path d={`${tracePath} L${W} ${BASE} L0 ${BASE} Z`} className="trace__area" />
                    <path d={tracePath} className="trace__line" pathLength="1" />

                    {/* milestones */}
                    {MILESTONES.map((m, i) => {
                        const mx = x(m.year);
                        const my = y(speedAt(m.year));
                        const ly = m.row === 0 ? 34 : 76;
                        const anchor = mx > W - 140 ? "end" : "start";
                        const dx = anchor === "end" ? -6 : 6;
                        return (
                            <g key={m.label} className="trace__mark" style={{ animationDelay: `${0.9 + i * 0.12}s` }}>
                                <line x1={mx} x2={mx} y1={ly + 8} y2={my - 5} className="trace__leader" />
                                <circle cx={mx} cy={my} r={4} className="trace__dot" />
                                <text x={mx + dx} y={ly - 8} className="trace__label-year" textAnchor={anchor}>{Math.floor(m.year)}</text>
                                <text x={mx + dx} y={ly + 6} className="trace__label" textAnchor={anchor}>{m.label}</text>
                            </g>
                        );
                    })}
                </svg>
            </div>
            <figcaption className="caption">
                <span className="mono">Fig. 1</span> Career, plotted as a drive cycle: momentum over time, with a full stop wherever one
                chapter ended and the next began. (I hold a patent on generating synthetic drive cycles. This one is tuned by hand.)
            </figcaption>
        </figure>
    );
}
