// Content for /work/sprout/ (rendered by ../CaseStudy.jsx). Figures are schematics; Figs. 3 and 5 use synthetic numbers.

const box = { fill: "var(--card)", stroke: "var(--rule-strong)" };
const dashed = { fill: "none", stroke: "var(--rule-strong)", strokeDasharray: "4 3" };

/* ---------- figures ---------- */

const SOURCES = [["Hours export", 2, 41], ["headcount", 100, 130], ["risk levels", 178, 214], ["cost multipliers", 270, 323]];
function Load() {
    return (
        <svg viewBox="0 0 400 216" role="img" aria-label="Four sources pass two guards, then load in one transaction into tables every module reads">
            <text x={2} y={14} className="fig__lab">FOUR SOURCES, ONE CHECKED LOAD</text>
            {SOURCES.map(([name, x, mid]) => (
                <g key={name}>
                    <text x={x} y={42} className="fig__hex fig__hex--dim">{name}</text>
                    <path d={`M${mid} 50 V68`} className="fig__arrow" />
                </g>
            ))}
            <rect x={2} y={72} width={396} height={50} style={dashed} />
            <text x={12} y={90} className="fig__lab">GUARDS</text>
            <text x={12} y={110} className="fig__hex fig__hex--dim">cut-off export → refuse</text>
            <text x={206} y={110} className="fig__hex fig__hex--dim">drops most plans → stop</text>
            <path d="M40 126 V144" className="fig__arrow" />
            <rect x={2} y={148} width={396} height={36} style={box} />
            <text x={12} y={171} className="fig__sig">One transaction → shared tables</text>
            <text x={286} y={171} className="fig__hex fig__hex--dim">every center</text>
            <text x={2} y={208} className="fig__lab">READ BY RISK · TRACKING · PLANNING</text>
        </svg>
    );
}

// Synthetic: one person's planned hours per month, in three funding-certainty bands, against capacity.
const MONTHS = ["O", "N", "D", "J", "F", "M", "A", "M", "J", "J", "A", "S"];
const CAPACITY = [150, 135, 128, 150, 140, 160, 150, 155, 150, 145, 160, 140];
const PLAN = [
    [110, 20, 0], [110, 20, 0], [100, 20, 0], [100, 30, 10], [90, 40, 10], [90, 40, 20],
    [80, 50, 30], [70, 50, 40], [60, 50, 50], [50, 40, 60], [40, 30, 50], [30, 20, 40],
];
const BAND = ["fig__bar", "fig__cell", "fig__bar fig__bar--before"];
const Y0 = 190, K = 0.75; // baseline, px per hour
function Risk() {
    const x = (i) => 46 + i * 29;
    const cap = CAPACITY.map((c, i) => `${i ? "L" : "M"}${x(i) - 3} ${Y0 - c * K} H${x(i) + 25}`).join(" ");
    return (
        <svg viewBox="0 0 400 220" role="img" aria-label="Synthetic example: stacked monthly planned hours by funding certainty, with a capacity line above">
            <text x={2} y={14} className="fig__lab">ONE PERSON · PLANNED HOURS PER MONTH</text>
            <path d="M2 30 H18" className="fig__trace" />
            <text x={24} y={34} className="fig__lab">CAPACITY</text>
            <text x={110} y={34} className="fig__lab">FUNDING</text>
            <text x={172} y={34} className="fig__lab">MORE</text>
            <rect x={206} y={26} width={8} height={8} className="fig__bar" />
            <rect x={218} y={26} width={8} height={8} className="fig__cell" />
            <rect x={230} y={26} width={8} height={8} className="fig__bar fig__bar--before" />
            <text x={244} y={34} className="fig__lab">LESS CERTAIN</text>
            {PLAN.map((bands, i) => {
                let top = Y0;
                return bands.map((h, b) => {
                    top -= h * K;
                    return h ? <rect key={`${i}-${b}`} x={x(i)} y={top} width={22} height={h * K} className={BAND[b]} /> : null;
                });
            })}
            <path d={cap} className="fig__trace" />
            <line x1={40} x2={400} y1={Y0} y2={Y0} className="fig__axis" />
            {MONTHS.map((m, i) => <text key={i} x={x(i) + 7} y={Y0 + 16} className="fig__lab">{m}</text>)}
        </svg>
    );
}

function Checkout() {
    const ticks = (a, b, y) => Array.from({ length: Math.floor((b - a) / 22) }, (_, i) => (
        <line key={i} x1={a + 16 + i * 22} x2={a + 16 + i * 22} y1={y + 5} y2={y + 15} className="fig__arrow" />
    ));
    return (
        <svg viewBox="0 0 400 220" role="img" aria-label="Two editors in one manager's group take turns; an editor in another group is not blocked">
            <text x={2} y={14} className="fig__lab">CHECKOUT, ONE MANAGER'S GROUP AT A TIME</text>

            <text x={2} y={58} className="fig__hex fig__hex--dim">group A</text>
            <rect x={110} y={44} width={150} height={20} className="fig__cell" />
            {ticks(110, 260, 44)}
            <circle cx={260} cy={54} r={5} className="fig__bar" />
            <text x={270} y={58} className="fig__hex fig__hex--dim">snapshot</text>

            <text x={2} y={102} className="fig__hex fig__hex--dim">group A</text>
            <rect x={150} y={88} width={110} height={20} style={dashed} />
            <text x={160} y={102} className="fig__lab">WAITS</text>
            <rect x={262} y={88} width={90} height={20} className="fig__cell" />
            {ticks(262, 352, 88)}
            <circle cx={352} cy={98} r={5} className="fig__bar" />

            <text x={2} y={146} className="fig__hex fig__hex--dim">group B</text>
            <rect x={130} y={132} width={170} height={20} className="fig__cell" />
            {ticks(130, 300, 132)}
            <circle cx={300} cy={142} r={5} className="fig__bar" />
            <text x={310} y={146} className="fig__lab">NOT BLOCKED</text>

            <line x1={100} x2={400} y1={170} y2={170} className="fig__axis" />
            <text x={110} y={186} className="fig__lab">TIME →</text>
            <text x={2} y={212} className="fig__lab">LOCK 30 MIN</text>
            <line x1={104} x2={104} y1={202} y2={212} className="fig__arrow" />
            <text x={112} y={212} className="fig__lab">HEARTBEAT</text>
            <circle cx={200} cy={208} r={4} className="fig__bar" />
            <text x={210} y={212} className="fig__lab">CHECK-IN + SNAPSHOT</text>
        </svg>
    );
}

// Synthetic: one charge code over six months. Plan is frozen at the start of each month; actuals arrive weekly.
const T_MONTHS = ["Oct", "Nov", "Dec", "Jan", "Feb", "Mar"];
const T_PLAN = [120, 120, 110, 130, 120, 100];
const T_ACTUAL = [112, 126, 98, 131, 90, 104];
function Tracking() {
    const Y = 186, k = 0.9, x = (i) => 46 + i * 58;
    return (
        <svg viewBox="0 0 400 220" role="img" aria-label="Synthetic example: monthly actual hours, built from weekly exports, against the plan frozen at the start of each month">
            <text x={2} y={14} className="fig__lab">ONE CHARGE CODE · PLAN AGAINST ACTUAL</text>
            <path d="M2 30 H18" className="fig__trace" />
            <text x={24} y={34} className="fig__lab">PLAN, FROZEN AT MONTH START</text>
            <rect x={232} y={26} width={8} height={8} className="fig__cell" />
            <text x={246} y={34} className="fig__lab">ACTUAL, WEEKLY</text>
            {T_ACTUAL.map((h, i) => (
                <g key={i}>
                    <rect x={x(i)} y={Y - h * k} width={32} height={h * k} className="fig__cell" />
                    {[1, 2, 3].map((w) => (
                        <line key={w} x1={x(i)} x2={x(i) + 32} y1={Y - (h * k * w) / 4} y2={Y - (h * k * w) / 4} style={{ stroke: "var(--card)" }} />
                    ))}
                    <path d={`M${x(i) - 6} ${Y - T_PLAN[i] * k} H${x(i) + 38}`} className="fig__trace" />
                    <text x={x(i) + 4} y={Y + 16} className="fig__lab">{T_MONTHS[i]}</text>
                </g>
            ))}
            <line x1={40} x2={400} y1={Y} y2={Y} className="fig__axis" />
        </svg>
    );
}

function Entity({ x, y, w, name, n }) {
    return (
        <g>
            <rect x={x} y={y} width={w} height={40} style={box} />
            <text x={x + 8} y={y + 16} className="fig__hex fig__hex--dim">{name}</text>
            <text x={x + 8} y={y + 33} className="fig__sig">{n}</text>
        </g>
    );
}
function Schema() {
    return (
        <svg viewBox="0 0 400 222" role="img" aria-label="People and charge codes feed staffing plans and their monthly values; five materialized views, refreshed in order, feed every module">
            <text x={2} y={14} className="fig__lab">ONE SCHEMA · ~74 MODELS IN 6 APPS</text>
            <Entity x={2} y={28} w={120} name="people" n="headcount" />
            <Entity x={2} y={76} w={120} name="charge codes" n="~29,000" />
            <path d="M122 48 H138 V70 H150 M122 96 H138 V74" className="fig__arrow" style={{ fill: "none" }} />
            <Entity x={152} y={52} w={112} name="plans" n="~70,000" />
            <path d="M264 72 H280" className="fig__arrow" />
            <Entity x={282} y={52} w={116} name="monthly values" n="~1.6 million" />
            <path d="M340 92 V128" className="fig__arrow" />
            <rect x={2} y={132} width={396} height={36} style={dashed} />
            <text x={12} y={155} className="fig__lab">5 MATERIALIZED VIEWS</text>
            {[0, 1, 2, 3, 4].map((i) => (
                <g key={i}>
                    <rect x={214 + i * 36} y={142} width={18} height={16} className="fig__cell" />
                    {i < 4 && <path d={`M${232 + i * 36} 150 H${250 + i * 36}`} className="fig__arrow" />}
                </g>
            ))}
            <text x={2} y={190} className="fig__lab">READ BY RISK · TRACKING · PLANNING</text>
            <text x={2} y={214} className="fig__lab">~80 CONSTRAINTS · ~41 INDEXES · 48 MIGRATIONS</text>
        </svg>
    );
}

function Usability() {
    // Scripted tasks answer 8 common questions in 13 steps in all, 1.3–4.1 s per answer.
    const sx = (s) => 40 + s * 68;
    return (
        <svg viewBox="0 0 400 220" role="img" aria-label="Scripted tasks answer 8 common questions in 13 steps in all, each answer in 1.3 to 4.1 seconds">
            <text x={2} y={14} className="fig__lab">8 COMMON QUESTIONS · SCRIPTED AND TIMED</text>
            <text x={2} y={42} className="fig__hex fig__hex--dim">scripted task</text>
            <path d="M104 38 H120" className="fig__arrow" />
            <text x={126} y={42} className="fig__hex fig__hex--dim">count steps</text>
            <path d="M222 38 H238" className="fig__arrow" />
            <text x={244} y={42} className="fig__hex fig__hex--dim">time answer</text>
            <text x={2} y={76} className="fig__lab">STEPS, ALL 8 QUESTIONS</text>
            {Array.from({ length: 13 }, (_, i) => (
                <rect key={i} x={2 + i * 24} y={86} width={18} height={18} className="fig__cell" />
            ))}
            <text x={318} y={100} className="fig__sig">13</text>
            <text x={2} y={138} className="fig__lab">SECONDS TO EACH ANSWER</text>
            <rect x={sx(1.3)} y={148} width={sx(4.1) - sx(1.3)} height={14} className="fig__bar" />
            <line x1={sx(0)} x2={sx(5)} y1={166} y2={166} className="fig__axis" />
            {[0, 1, 2, 3, 4, 5].map((t) => (
                <g key={t}>
                    <line x1={sx(t)} x2={sx(t)} y1={166} y2={171} className="fig__axis" />
                    <text x={sx(t) - 3} y={184} className="fig__lab">{t}</text>
                </g>
            ))}
            <text x={2} y={212} className="fig__lab">STEP BUDGET LOGGED AS A DESIGN DECISION</text>
        </svg>
    );
}

function Agents() {
    // Columns of pull-request sessions per wave; a gate (my review) between waves. First column: the parallel spec reviews.
    const cols = [[7, "REVIEWS"], [3, "W1"], [4, "W2"], [2, "W3"], [null, "…"], [3, "~14"]];
    const x = (i) => 30 + i * 62;
    return (
        <svg viewBox="0 0 400 236" role="img" aria-label="A coordinating session and a build spec drive seven parallel spec reviews, then about 14 waves of pull-request sessions, each wave ending at my review">
            <text x={2} y={14} className="fig__lab">147 CLAUDE CODE SESSIONS · 49 PLANNED PRS</text>
            <text x={2} y={30} className="fig__hex fig__hex--dim">coordinating session + 25,000-word spec</text>
            <line x1={30} x2={372} y1={42} y2={42} className="fig__axis" />
            {cols.map(([n, label], i) => (
                <g key={label}>
                    {n && <line x1={x(i) + 10} x2={x(i) + 10} y1={42} y2={56} className="fig__axis" />}
                    {n === 7
                        ? Array.from({ length: 7 }, (_, k) => <rect key={k} x={x(i) + 3} y={60 + k * 15} width={14} height={10} className="fig__bar fig__bar--before" />)
                        : n ? Array.from({ length: n }, (_, k) => (
                            <rect key={k} x={x(i)} y={60 + k * 22} width={20} height={16} className="fig__cell" />
                        )) : <text x={x(i)} y={102} className="fig__hex fig__hex--dim">…</text>}
                    {n && i < cols.length - 1 && <rect x={x(i) + 35} y={56} width={3} height={108} className="fig__bar" />}
                    <text x={x(i) - (i === 0 ? 14 : 0)} y={184} className="fig__lab">{label}</text>
                </g>
            ))}
            <rect x={2} y={201} width={12} height={10} className="fig__cell" />
            <text x={22} y={210} className="fig__lab">ONE SESSION PER PR, IN ITS OWN WORKTREE</text>
            <rect x={6} y={218} width={3} height={14} className="fig__bar" />
            <text x={22} y={230} className="fig__lab">GATE: GREEN CI, THEN I TEST THE WAVE</text>
        </svg>
    );
}

/* ---------- content ---------- */

const STEPS = [
    {
        n: "01", title: "One load for every center",
        body: "Staffing data sat in systems that don’t share it, and project controllers reconciled them by hand. SPROUT takes four inputs: the lab’s Hours export, headcount, a funding-risk level for each charge code, and the cost multiplier for each project type. Each upload runs in one database transaction, so either every table changes or none does, and afterwards every center reads the same numbers. Once, the reporting tool cut an export off partway through. The upload treated it as complete and removed about 73% of plans. I traced the cause within a day using read-only queries, then wrote two guards that roll the upload back. One rejects a truncated export; the other stops any upload that would delete most of the existing plans. Both are in review.",
        fig: <Load />, cap: "Schematic: the four inputs pass two guards before anything is written.",
    },
    {
        n: "02", title: "Design the database",
        body: "The data model has about 74 models across 6 Django apps, held together by about 80 constraints and 41 indexes. A staffing plan is one person on one charge code, and its monthly values are stored as one row per fiscal year: about 1.6 million values across two years, more than an Excel sheet’s 1,048,576-row limit. Each charge code carries a funding-risk level, about 29,000 of them. Five materialized views, refreshed in dependency order after each upload, feed the charts. I wrote a 778-line write-up on the normalisation trade-offs, and a schema review found 79,767 of 119,926 derived rows stale. Schema changes go through 48 migrations so far, with CI gates that fail on migration problems or schema drift; the switch to per-year rows shipped only after a parity check passed.",
        fig: <Schema />, cap: "Schematic: the core tables with their row counts, and the views every module reads.",
    },
    {
        n: "03", title: "Show risk against capacity",
        body: "Risk Analysis produces the weekly answer that used to take a hand-built spreadsheet. For each person it stacks planned hours by how certain the funding is, and sets them against the hours that person can work: productive hours times FTE, prorated for start and end dates. It runs on demand for a center, a manager or one person, under five funding scenarios from pessimistic to optimistic, and it updates with every upload.",
        fig: <Risk />, cap: "Schematic with synthetic numbers: one person’s fiscal year, October to September.",
    },
    {
        n: "04", title: "Let managers edit at the same time",
        body: "In Staff Planning a manager checks out their own group’s plans, and managers of other groups keep working. The lock lasts 30 minutes, and a heartbeat keeps it alive while someone is editing. Check-in writes each month back to its fiscal period and saves a snapshot to the version history.",
        fig: <Checkout />, cap: "Schematic: editors in the same group take turns while other groups carry on.",
    },
    {
        n: "05", title: "Track the plan against what was charged",
        body: "Project Tracking compares the plan with actual hours by person, center, manager or charge code. I worked out its rules with finance. The fiscal year runs October to September. The plan freezes when each month starts, and actuals come from the weekly Hours export. Cost is the standard rate times hours times a multiplier for the project type, which ranges from 0.95 to 1.40 across 13 types. A person belongs to the center where they last charged hours.",
        fig: <Tracking />, cap: "Schematic with synthetic numbers: each month’s actual hours, built up week by week, against the frozen plan.",
    },
    {
        n: "06", title: "Measure how fast people get answers",
        body: "I wanted evidence that the screens work, so I scripted it. Scripted tasks act out a user answering 8 common questions and count the steps and seconds each answer takes. In Project Tracking all 8 take 13 steps in total, and each answer appears in 1.3 to 4.1 seconds. After measuring, I agreed a step budget and logged it as a design decision. The same thinking shaped the layout. Views follow the lab’s org chart, with no separate dashboard per role. Each page has one search box that filters it in place, and the chart comes first so there is less scrolling.",
        fig: <Usability />, cap: "Schematic: steps and answer times from the scripted tasks.",
    },
    {
        n: "07", title: "Build it with a team of AI agents",
        body: "Since May 2026 I’ve run development as a team of Claude Code agents, across 147 sessions so far. A 25,000-word build spec plans 49 pull requests, each with its own acceptance check. Seven agents reviewed the spec in parallel and raised 24 blocking issues, which were fixed the next day. A coordinating session then hands each pull request to its own session, working in its own git worktree, in about 14 waves ordered by dependency. A pull request merges on green CI, and I test each wave locally before the next one starts. Standing rules keep me in charge: every pull request is assigned to me, and nothing deploys without my OK. A log of 78 decisions and 87 implementation write-ups record why the code is the way it is, and my conventions are written down as reusable skills the agents load. I overrule them when they drift, as when I rejected role-based dashboards and a Material restyle. Before Claude Code, I worked with GitHub Copilot: about 1,077 prompts over 25 sessions.",
        fig: <Agents />, cap: "Schematic: seven parallel spec reviews, then waves of pull-request sessions with my review between waves.",
    },
];

export default {
    stamp: "SPROUT",
    kicker: "Case study · Sole developer · Research centers at a national lab",
    title: <>SPROUT: 1.6 million plan values, checked against funding risk</>,
    lede: <>
        When research funding became uncertain, every center needed to know each week whose time was still funded. The
        answer was an analysis someone pieced together by hand from spreadsheet exports. On my own initiative
        I built SPROUT (Staffing, Planning, and Risk Optimization Unified Toolkit) to do that work. It is a Django and
        PostgreSQL app that loads the exports the lab already produces and keeps a single current staffing plan, which
        individual contributors, PIs, center heads, project controllers and finance all work from. I’m its only developer.
        I gathered the requirements, designed the data model and the screens, and I run the deploys and support users.
    </>,
    spec: [
        ["Role", "Sole developer and owner"],
        ["Built for", "Seven roles, from individual contributors to finance, with five access levels"],
        ["Stack", "Django, PostgreSQL, Django Ninja API (~88 endpoints), Chart.js, ECharts, Playwright; built with Claude Code"],
        ["Scale", "About 70,000 staffing plans and 1.6 million monthly values in one shared plan"],
        ["Result", "One shared plan where each role used to keep its own spreadsheet, at no new license cost"],
    ],
    steps: STEPS,
    results: [
        ["FY27 plan coverage of productive hours across active staff", "79%"],
        ["monthly plan values in one shared plan, more than an Excel sheet can hold", "~1.6M"],
        ["hours a year of DOE milestone tracking with Program Review, modelled", "178 → 30"],
        ["roles working in one tool, from individual contributors to finance", "7"],
    ],
    related: {
        title: "More from the build",
        items: [
            {
                name: "Checking the data",
                description: "When a rebuilt upload ran faster than expected, I compared its output side by side with the existing one. The check found about 130 people assigned to the wrong center and 66,394 hours lost to duplicate rows, and both were fixed before merge. Background jobs run on a database-backed worker with a heartbeat, so the app needs no Redis. I also wrote 44 Django management commands for it.",
            },
            {
                name: "Upload speed",
                description: "An FY26 upload stalled at batch 1 of 14 because a lookup scanned the whole table for each of about 68,000 rows. Indexed lookups brought the estimated run time down from 18 to 36 hours to 1 or 2.",
            },
            {
                name: "Releases",
                description: "Pushing a tag deploys a release. The deploy records the commit, runs migrations, health-checks with retries and rolls back if the check fails. A 539-line CI pipeline runs about 2,400 unit tests and 335 Playwright end-to-end tests, sharded by changed path and run at four screen widths.",
            },
            {
                name: "Program Review",
                description: "A proposed module for tracking DOE milestones, prototyped on real FY26 data. Its time model keeps reported, counted and assumed numbers apart. Checked against ground truth, name matching found 3 of 12, well under the first estimate of 14 of 16, and the proposal reports the lower figure.",
            },
            {
                name: "Access and accessibility",
                description: "People sign in with Microsoft single sign-on, and their groups decide what they can see; an account is created on first sign-in. One central module scopes every query to the user’s slice of the data. It has three modes, off, report and enforce, so I can watch what it would hide before switching it on. The interface is built from about 417 generated design tokens with light, dark and high-contrast themes, and an audit checks every page at every screen width in every theme for contrast and 44-pixel touch targets.",
            },
            {
                name: "No silent fallbacks",
                description: "Removing a hard-coded productive-hours default showed that every FY24 value had come from the fallback. A custom lint rule now rejects fallbacks, swallowed exceptions and hard-coded fiscal years.",
            },
        ],
    },
};
