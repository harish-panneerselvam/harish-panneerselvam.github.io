// Content for /work/ramets/ (rendered by ../CaseStudy.jsx).
// Source: the public ramets repo (README, docs/benchmarks.md, CHANGELOG, git log, tests) as of v0.5.0.
// Benchmark figures are from docs/benchmarks.md. On FastAPI the 42% and 68% are cost savings
// (architecture Q&A tokens also fell 42%; code-modification tokens fell ~24%), so the page says "cost".
// Fig. 2 branch delta counts are the README's illustrative example; Fig. 5 is measured.

const box = { fill: "var(--card)", stroke: "var(--rule-strong)" };
const dashed = { fill: "none", stroke: "var(--rule-strong)", strokeDasharray: "4 3" };

/* ---------- figures ---------- */

const HOOKS = ["post-commit", "post-checkout", "post-merge", "post-rewrite"];
function Hooks() {
    return (
        <svg viewBox="0 0 400 212" role="img" aria-label="Four git hooks run a local AST diff and write to a SQLite store, using no model tokens">
            <text x={2} y={14} className="fig__lab">GIT HOOKS DO THE WORK</text>
            {HOOKS.map((h, i) => (
                <g key={h}>
                    <text x={2 + (i % 2) * 200} y={44 + Math.floor(i / 2) * 22} className="fig__hex fig__hex--dim">{h}</text>
                </g>
            ))}
            <path d="M40 76 V94" className="fig__arrow" />
            <rect x={2} y={98} width={396} height={36} style={dashed} />
            <text x={12} y={121} className="fig__lab">TREE-SITTER AST DIFF, ON YOUR MACHINE</text>
            <path d="M40 138 V156" className="fig__arrow" />
            <rect x={2} y={160} width={396} height={36} style={box} />
            <text x={12} y={183} className="fig__sig">.ramets/store.db</text>
            <text x={250} y={183} className="fig__hex fig__hex--dim">0 model tokens</text>
        </svg>
    );
}

const BRANCHES = [["main", 0], ["feat/auth", 12], ["fix/typo", 2], ["feat/api", 28]];
function Genet() {
    return (
        <svg viewBox="0 0 400 220" role="img" aria-label="Example: one shared base graph, and each branch stored as only the changes from it">
            <text x={2} y={14} className="fig__lab">ONE ROOT GRAPH · ONE DELTA PER BRANCH</text>
            <rect x={2} y={26} width={396} height={34} style={box} />
            <text x={12} y={48} className="fig__sig">genet</text>
            <text x={90} y={48} className="fig__hex fig__hex--dim">base graph, compressed</text>
            <path d="M24 60 V176" className="fig__axis" />
            {BRANCHES.map(([b, n], i) => (
                <g key={b}>
                    <path d={`M24 ${86 + i * 28} H40`} className="fig__axis" />
                    <text x={46} y={90 + i * 28} className="fig__hex fig__hex--dim">{b}</text>
                    {n > 0 && <rect x={170} y={79 + i * 28} width={n * 4} height={14} className="fig__cell" />}
                    <text x={176 + n * 4} y={90 + i * 28} className="fig__lab">{n} {n === 1 ? "DELTA" : "DELTAS"}</text>
                </g>
            ))}
            <text x={2} y={210} className="fig__lab">104 KB FOR 408 NODES · 837 EDGES</text>
        </svg>
    );
}

const SESSION = [
    ["session start", "~400-token summary injected"],
    ["prompt", "nudge toward a graph query"],
    ["file read", "gated if the graph can answer"],
    ["ramets query", "keyword + BFS, token budget"],
];
function Session() {
    return (
        <svg viewBox="0 0 400 190" role="img" aria-label="Claude Code hooks inject a summary at session start, nudge prompts toward graph queries, and gate file reads">
            <text x={2} y={14} className="fig__lab">WHAT THE AGENT SEES</text>
            {SESSION.map(([k, v], i) => (
                <g key={k}>
                    <rect x={2} y={28 + i * 40} width={128} height={26} style={box} />
                    <text x={12} y={45 + i * 40} className="fig__sig">{k}</text>
                    <text x={142} y={45 + i * 40} className="fig__hex fig__hex--dim">{v}</text>
                    {i < SESSION.length - 1 && <path d={`M60 ${54 + i * 40} V${68 + i * 40}`} className="fig__arrow" />}
                </g>
            ))}
        </svg>
    );
}

const FIELDS = ["question", "options", "rationale", "confidence"];
function Decision() {
    return (
        <svg viewBox="0 0 400 214" role="img" aria-label="Decisions come from a command or from conventional commits, are stored with question, options, rationale and confidence, and feed search and an Obsidian vault">
            <text x={2} y={14} className="fig__lab">A DECISION IS A RECORD</text>
            <text x={2} y={42} className="fig__hex fig__hex--dim">ramets decide</text>
            <text x={200} y={42} className="fig__hex fig__hex--dim">feat: chose X over Y</text>
            <path d="M50 50 V66 M248 50 V66" className="fig__arrow" style={{ fill: "none" }} />
            <rect x={2} y={70} width={396} height={70} style={box} />
            {FIELDS.map((f, i) => (
                <g key={f}>
                    <rect x={12 + i * 96} y={84} width={86} height={18} className="fig__cell" />
                    <text x={12 + i * 96} y={124} className="fig__lab">{f.toUpperCase()}</text>
                </g>
            ))}
            <path d="M50 144 V160" className="fig__arrow" />
            <text x={2} y={178} className="fig__hex fig__hex--dim">search · survives compaction · spans worktrees</text>
            <text x={2} y={206} className="fig__lab">ALSO RENDERED AS AN OBSIDIAN VAULT</text>
        </svg>
    );
}

const BENCH = [["code modification", 68.4], ["architecture Q&A", 42], ["session continuity", 20.9], ["cross-module", -1.9], ["session start", -2]];
function Bench() {
    const z = 190, k = 2.4;
    return (
        <svg viewBox="0 0 400 210" role="img" aria-label="FastAPI benchmark, cost savings with ramets: code modification 68%, architecture questions 42%, session continuity 21%, cross-module minus 2%, session start minus 2%">
            <text x={2} y={14} className="fig__lab">FASTAPI · COST SAVED WITH RAMETS</text>
            {BENCH.map(([name, v], i) => (
                <g key={name}>
                    <text x={2} y={46 + i * 30} className="fig__hex fig__hex--dim">{name}</text>
                    <rect x={v >= 0 ? z : z + v * k} y={35 + i * 30} width={Math.abs(v) * k} height={14}
                        className={v >= 0 ? "fig__bar" : "fig__bar fig__bar--before"} />
                    <text x={v >= 0 ? z + v * k + 6 : z + 6} y={46 + i * 30} className="fig__lab">{v > 0 ? `${Math.round(v)}%` : `${v}%`}</text>
                </g>
            ))}
            <line x1={z} x2={z} y1={28} y2={180} className="fig__axis" />
            <text x={2} y={204} className="fig__lab">CLAUDE OPUS · SAME PROMPTS · WITH VS WITHOUT</text>
        </svg>
    );
}

/* ---------- content ---------- */

const STEPS = [
    {
        n: "01", title: "Build the graph once, on your machine",
        body: "AI coding assistants re-read the codebase at the start of every session, and they lose earlier decisions when the conversation is compacted. ramets keeps that knowledge outside the conversation. ramets init builds a knowledge graph of the code from tree-sitter syntax trees, using graphify’s extractor, in about five seconds. From then on, git hooks on commit, checkout, merge and rebase update it with a local diff. None of that work goes through a model, so keeping the graph current costs no tokens.",
        fig: <Hooks />, cap: "Schematic: the git hooks that keep the graph current.",
    },
    {
        n: "02", title: "Store each branch as a change",
        body: "The name comes from Pando, an aspen grove that is one organism: many trunks, called ramets, on a single root system, the genet. ramets stores the codebase the same way. The genet is one compressed base graph, and each branch keeps only how it differs from that base. The store is a single SQLite file in WAL mode, so several git worktrees can read and write it at once. On ramets’ own code the whole store is 104 KB for 408 nodes and 837 edges. An early bug appended a full diff on every commit, and one 278-node graph grew to 1,565 deltas; each update now replaces the branch’s delta, and 20 tests were added with the fix.",
        fig: <Genet />, cap: "Schematic with the README’s example delta counts.",
    },
    {
        n: "03", title: "Give the agent a summary before it starts reading",
        body: "Three Claude Code hooks put the graph in front of the agent. At session start it gets a summary of about 400 tokens: the structure of the code and the recent decisions. When the user sends a prompt, a hook suggests a graph query before exploring files. When the agent goes to read a file, a hook can stop the read if the graph already answers the question. ramets query walks the graph from matching nodes and stops at a token budget, typically about 300 tokens. The same tools are available to Claude Desktop and other clients through a 15-tool MCP server.",
        fig: <Session />, cap: "Schematic: the three Claude Code hooks and the query tool.",
    },
    {
        n: "04", title: "Keep decisions past compaction",
        body: "A decision is stored as a record with the question, the options considered, the rationale and a confidence. You can record one with ramets decide, and ramets also picks them up from conventional commit messages such as “feat: chose Bayesian optimization over grid search”. Decisions are searchable, they survive context compaction, and every worktree sees them. ramets obsidian writes the graph, each branch’s changes and the decisions out as an Obsidian vault for browsing.",
        fig: <Decision />, cap: "Schematic: where decision records come from and where they go.",
    },
    {
        n: "05", title: "Benchmark it, including where it doesn’t help",
        body: "I ran the same prompts with Claude Opus twice: once on a clean copy of the repository with no ramets files or hooks, and once with ramets fully set up. On FastAPI, a graph of 5,376 nodes, architecture questions dropped from 10 turns to 2 and from 16,036 new tokens to 9,308, a 42% saving. Planning a code change cost 68% less, and picking up a previous session 21% less. Simple cross-module questions and session start on a codebase that large showed no gain, and on ramets’ own code the prompt hook added 29% more tokens. The docs publish all of it, losses included, with expected savings by kind of task.",
        fig: <Bench />, cap: "From the published benchmark on FastAPI.",
    },
];

export default {
    stamp: "RAMETS",
    kicker: "Case study · Open source · Python package on PyPI",
    title: <>ramets: per-branch memory that cut agent costs by 42–68%</>,
    lede: <>
        Every new session, an AI coding agent spends tokens rediscovering a codebase it has already read, and the
        reasons behind earlier choices disappear when the conversation is compacted. I built ramets to keep that
        knowledge outside the conversation: a knowledge graph per git branch, updated by git hooks at no token cost,
        a short summary injected when a session starts, and decisions stored as records. It is an open-source Python
        package with a CLI, Claude Code hooks and an MCP server, and I use it in my own Claude Code setup.
    </>,
    spec: [
        ["Role", "Author and maintainer"],
        ["Built for", "Developers working with Claude Code, Claude Desktop or any MCP client"],
        ["Stack", "Python, tree-sitter via graphify, NetworkX, SQLite, MCP, GitHub Actions, semantic-release"],
        ["Released", "MIT license; v0.5.0 on PyPI, with 148 tests and a documentation site"],
        ["Result", "42% lower cost on architecture questions and 68% on change planning, in A/B runs on FastAPI"],
    ],
    steps: STEPS,
    results: [
        ["lower cost on architecture questions in FastAPI, with 10 turns down to 2", "42%"],
        ["lower cost planning a code change", "68%"],
        ["tokens of summary at the start of a session", "~400"],
        ["MCP tools for Claude Code, Claude Desktop and other clients", "15"],
    ],
    related: {
        title: "Links",
        items: [
            { name: "Source", href: "https://github.com/harish-panneerselvam/ramets", description: "The repository, MIT licensed, with CI and automated releases." },
            { name: "Package", href: "https://pypi.org/project/ramets/", description: "Install with pip install ramets, or ramets[mcp] for the MCP server." },
            { name: "Docs", href: "https://harish-panneerselvam.github.io/ramets/", description: "Concepts, CLI reference, integrations and the full benchmark tables." },
            { name: "Built on graphify", href: "https://pypi.org/project/graphifyy/", description: "ramets uses graphify’s tree-sitter extraction and adds branch deltas, decisions and hooks on top." },
        ],
    },
};
