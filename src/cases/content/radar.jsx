// Content for /work/radar/ (rendered by ../CaseStudy.jsx). Figures are schematics; Fig. 4 is illustrative.

const box = { fill: "var(--card)", stroke: "var(--rule-strong)" };
const dashed = { fill: "none", stroke: "var(--rule-strong)", strokeDasharray: "4 3" };

/* ---------- figures ---------- */

const SOURCES = [["federal notices", 10], ["memberships, channels", 10], ["conferences, CFPs", 8], ["SBIR / STTR topics", 7], ["commercial", 4], ["grants", 2]];
function Sources() {
    return (
        <svg viewBox="0 0 400 220" role="img" aria-label="41 open leads on the main board, by kind of source: 10 federal notices, 10 memberships and channels, 8 conferences, 7 SBIR and STTR topics, 4 commercial, 2 grants">
            <text x={2} y={14} className="fig__lab">OPEN LEADS BY KIND OF SOURCE</text>
            {SOURCES.map(([name, n], i) => (
                <g key={name}>
                    <text x={2} y={44 + i * 22} className="fig__hex fig__hex--dim">{name}</text>
                    <rect x={190} y={33 + i * 22} width={n * 16} height={14} className="fig__cell" />
                    <text x={196 + n * 16} y={44 + i * 22} className="fig__lab">{n}</text>
                </g>
            ))}
            <rect x={2} y={174} width={396} height={36} style={box} />
            <text x={12} y={197} className="fig__sig">One board · 41 open leads</text>
            <text x={270} y={197} className="fig__hex fig__hex--dim">6 kinds</text>
        </svg>
    );
}

const FIT = [["fit 5", 4, "fig__bar"], ["fit 4", 13, "fig__bar"], ["fit 3", 24, "fig__bar"], ["passed", 55, "fig__bar fig__bar--before"]];
function Fit() {
    return (
        <svg viewBox="0 0 400 200" role="img" aria-label="41 open leads scored for fit: 4 at 5, 13 at 4, 24 at 3; 55 passed, each with a reason">
            <text x={2} y={14} className="fig__lab">EVERY LEAD SCORED · EVERY PASS EXPLAINED</text>
            {FIT.map(([name, n, cls], i) => (
                <g key={name}>
                    <text x={2} y={50 + i * 32} className="fig__hex fig__hex--dim">{name}</text>
                    <rect x={70} y={38 + i * 32} width={n * 5} height={16} className={cls} />
                    <text x={76 + n * 5} y={50 + i * 32} className="fig__lab">{n}</text>
                </g>
            ))}
            <text x={2} y={186} className="fig__lab">EACH ROW: FIT · WHY · DEADLINE · SOURCE</text>
        </svg>
    );
}

function Quota() {
    const Y = 186, step = 14, x = (d) => 44 + d * 48;
    const lim = Y - 10 * step;
    return (
        <svg viewBox="0 0 400 228" role="img" aria-label="Each day, 5 sweep calls and 3 re-check calls stay under the measured SAM.gov limit of 10; the code rotation covers everything in a week">
            <text x={2} y={14} className="fig__lab">SAM.GOV CALLS PER DAY · BUDGET 8 OF 10</text>
            <rect x={2} y={24} width={8} height={8} className="fig__cell" />
            <text x={16} y={32} className="fig__lab">SWEEP</text>
            <rect x={76} y={24} width={8} height={8} className="fig__bar fig__bar--before" />
            <text x={90} y={32} className="fig__lab">RE-CHECK</text>
            <path d="M176 28 H192" className="fig__trace" />
            <text x={198} y={32} className="fig__lab">429 AFTER 10</text>
            <path d={`M30 ${lim - 2} H392`} className="fig__trace" />
            {Array.from({ length: 7 }, (_, d) => (
                <g key={d}>
                    {Array.from({ length: 8 }, (_, k) => (
                        <rect key={k} x={x(d)} y={Y - (k + 1) * step + 2} width={30} height={step - 3}
                            className={k < 5 ? "fig__cell" : "fig__bar fig__bar--before"} />
                    ))}
                    <text x={x(d) + 11} y={Y + 16} className="fig__lab">{d + 1}</text>
                </g>
            ))}
            <line x1={30} x2={392} y1={Y} y2={Y} className="fig__axis" />
            <text x={2} y={224} className="fig__lab">DAY · CODE ROTATION COVERS ALL IN A WEEK</text>
        </svg>
    );
}

// Illustrative: the deterministic check stamps every day; model scans happen less often; the watchdog runs on its own.
function Clocks() {
    const x = (d) => 120 + d * 27;
    const scans = [0, 3, 8];
    return (
        <svg viewBox="0 0 400 200" role="img" aria-label="Illustration: a daily check with no model keeps deadlines current, model scans refresh scores less often, and a separate watchdog checks both clocks">
            <text x={2} y={14} className="fig__lab">TWO CLOCKS, ONE WATCHDOG</text>
            <text x={2} y={52} className="fig__hex fig__hex--dim">daily check</text>
            <text x={2} y={96} className="fig__hex fig__hex--dim">model scan</text>
            <text x={2} y={140} className="fig__hex fig__hex--dim">watchdog</text>
            {Array.from({ length: 10 }, (_, d) => (
                <g key={d}>
                    <circle cx={x(d)} cy={48} r={5} className="fig__bar" />
                    {scans.includes(d) && <rect x={x(d) - 7} y={86} width={14} height={14} className="fig__cell" />}
                    <line x1={x(d)} x2={x(d)} y1={130} y2={144} className="fig__arrow" />
                </g>
            ))}
            <line x1={110} x2={392} y1={160} y2={160} className="fig__axis" />
            <text x={120} y={176} className="fig__lab">DAYS →</text>
            <text x={2} y={196} className="fig__lab">DAILY CHECK: NO MODEL, NO API KEY</text>
        </svg>
    );
}

const PIPE = [
    ["scan", "scheduled Claude task builds the board"],
    ["validate", "fails → previous board stays live"],
    ["commit", "git history is the archive"],
    ["push", "rebase and retry; two scans, two files"],
    ["deploy", "Vercel serves it behind sign-in"],
];
function Publish() {
    return (
        <svg viewBox="0 0 400 220" role="img" aria-label="Scan, validate, commit, push, deploy; a failed validation keeps the previous board live">
            <text x={2} y={14} className="fig__lab">PUBLISH, OR FAIL LOUDLY</text>
            {PIPE.map(([step, note], i) => (
                <g key={step}>
                    <rect x={2} y={28 + i * 38} width={84} height={26} style={i === 1 ? dashed : box} />
                    <text x={12} y={45 + i * 38} className="fig__sig">{step}</text>
                    <text x={98} y={45 + i * 38} className="fig__hex fig__hex--dim">{note}</text>
                    {i < PIPE.length - 1 && <path d={`M44 ${54 + i * 38} V${66 + i * 38}`} className="fig__arrow" />}
                </g>
            ))}
        </svg>
    );
}

/* ---------- content ---------- */

const STEPS = [
    {
        n: "01", title: "Look past the federal portals",
        body: "SAM.gov and Grants.gov list federal notices and grants, and each one has to be searched on its own. A lot of Exergi’s leads come from elsewhere: SBIR and STTR topic lists, consortium memberships and partner channels, conference calls for papers, and commercial pilot programs. The Radar reads all of them. On the latest scan of the main board, its 41 open leads came from six kinds of source, and only 12 of them were federal notices or grants. USAspending adds award history and the incumbent for a contract, and eCFR is used to check regulatory claims.",
        fig: <Sources />, cap: "Counts from the main board’s scan of 18 August 2026.",
    },
    {
        n: "02", title: "Score every lead and say why",
        body: "A portal search returns notices and leaves the judgment to the reader. Every row on the Radar has a fit score from 1 to 5, a written reason, the deadline and a link to the source. Everything the scan rejects goes on a passed list with the reason it was rejected, 55 entries on the main board, so a notice that was ruled out doesn’t come back as new. A second board for one product line adds the route in for each lead (compete, team, join a consortium, sole source and others), the product and industry codes, the set-aside, the incumbent and the effort, plus 15 dated items to watch before they open. The page opens on the decisions that are due, because the people reading it are deciding what to pursue.",
        fig: <Fit />, cap: "Fit scores on the main board, 18 August 2026.",
    },
    {
        n: "03", title: "Only call it confirmed when an API returned it",
        body: "A language model does the reading and scoring, so the rules are strict. It may never invent a notice ID, date, code or URL. A row counts as confirmed only when the named API returned it, and the record says which API that was. When a lookup returns nothing, the row records the exact query and date window and its fit is lowered, so it never looks verified by accident. SAM.gov’s limit for a non-federal key isn’t documented, so I measured it: the eleventh request in a day returns HTTP 429. Each scan budgets 8 calls, about 5 to sweep a rotating set of product codes for notices posted in the last 7 days and 2 or 3 to re-check pending rows, nearest deadline first. Full coverage takes a week by design, so a scan never runs out of calls halfway and leaves the board half updated.",
        fig: <Quota />, cap: "Schematic: the daily call budget against the measured limit.",
    },
    {
        n: "04", title: "Stay correct on days the model doesn’t run",
        body: "Judging relevance and writing the reasons needs a model. Keeping the board correct mostly doesn’t. A separate daily job with no model and no API key checks for deadlines that have passed, reports what changed and stamps the board as checked. Deadlines are stored as dates, and the browser works out the days remaining, so a board four days old still counts down correctly; the validator rejects any build that bakes the countdown in. A watchdog on its own schedule compares two dates on each board, when it was last checked and when it was last scanned, so it still fires on the day no scan runs at all.",
        fig: <Clocks />, cap: "Illustration: daily checks, less frequent model scans and an independent watchdog.",
    },
    {
        n: "05", title: "Publish through git, and fail loudly",
        body: "There is no database and no backend service. Each scan clones the repository, reads the previous board out of it and diffs against it, so the board can say what was added and what closed since the last run. Before anything is committed, a validator checks that the data parses (a stray trailing comma would otherwise give a blank page with no error), that required fields are present, that IDs are unique, that dates and URLs are well formed, that fit scores are between 1 and 5 and that the board isn’t suspiciously empty. If a check fails, nothing is pushed and the previous board stays up. Two scans write two different files on staggered schedules, and the publish script rebases and retries if they collide.",
        fig: <Publish />, cap: "Schematic: the publish path for each scan.",
    },
];

export default {
    stamp: "RADAR",
    kicker: "Case study · AI tool · Volunteer project · Exergi Predictive",
    title: <>Opportunity Radar: an AI tool that scored 41 funding leads</>,
    lede: <>
        Exergi Predictive competes for federal research funding, and keeping track of what was open meant searching
        SAM.gov, Grants.gov and several other sources one at a time. The company needed a better way, so I volunteered to
        build the Opportunity Radar, an AI tool that does the searching and the first read. On a schedule, Claude gathers
        leads from federal portals, SBIR topic lists, consortia, conferences and commercial programs, scores each one for
        fit and writes down why. The result is published as a board that only people at the company can open.
    </>,
    spec: [
        ["Role", "Volunteered; designed and built it"],
        ["Built for", "Leadership deciding which opportunities to pursue"],
        ["Stack", "Scheduled Claude tasks, Next.js and Auth.js on Vercel, Python checks, GitHub Actions"],
        ["Data", "SAM.gov, Grants.gov, USAspending and eCFR APIs, plus sources with no API"],
        ["Result", "Two AI-built boards, with a score and a reason for every open lead and a reason for every pass"],
    ],
    steps: STEPS,
    results: [
        ["open leads on the main board, each scored 1 to 5 with a reason", "41"],
        ["leads passed, each with the reason it was rejected", "55"],
        ["public APIs a row is checked against before it counts as confirmed", "4"],
        ["kinds of source, from federal notices to conferences and commercial pilots", "6"],
    ],
    related: {
        title: "More from the build",
        items: [
            {
                name: "Who can open it",
                description: "Sign-in is with a Google account on the company’s Workspace domain, checked on the server against Google’s own profile response. There is no user list to maintain: someone who leaves the Workspace loses access. The board file sits outside the static folder, so every request passes the session check, and responses are marked private and never cached.",
            },
            {
                name: "Tested, not assumed",
                description: "Before wiring the scans I tested what the cloud sandbox could reach. GitHub was reachable; Vercel and the federal APIs were not. So the cloud scan only ever talks to GitHub and Vercel pulls from there, and the scan that needs the federal APIs runs on a local machine instead.",
            },
            {
                name: "Narrow credentials",
                description: "The cloud scan holds a token that can write to this one repository and nothing else, which is why the Radar has a repository of its own. The local scan publishes with a deploy key scoped the same way.",
            },
            {
                name: "Two boards, one site",
                description: "Each board is a self-contained page produced by its own scan. A tab bar is added when the page is served, so the files stay exactly as the scan wrote them, and it takes its colours from whichever board it sits on.",
            },
        ],
    },
};
