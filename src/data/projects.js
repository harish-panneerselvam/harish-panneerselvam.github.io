// Source of truth: Harish_Panneer_Selvam_Resume.pdf (Oct 2026).
// Every link below was checked to resolve (Nov 2026).

export const openSource = [
    {
        name: "ALTRIOS",
        kind: "Rail optimization",
        badge: "R&D 100 Award · 2026",
        blurb: "Locomotive and rail infrastructure optimization tool. One of the lead developers on the team; 170k+ downloads puts it in the top 6% of all PyPI projects.",
        metric: "170k+ downloads",
        links: [
            { label: "GitHub", href: "https://github.com/NREL/altrios" },
            { label: "PyPI", href: "https://pypi.org/project/altrios/" },
        ],
    },
    {
        name: "T3CO",
        kind: "Techno-economics",
        blurb: "Open-source total-cost-of-ownership engine for commercial EV and ICE fleets. Led development; used in 10+ projects with industry and research users.",
        metric: "Lead developer",
        links: [
            { label: "GitHub", href: "https://github.com/NREL/T3CO" },
            { label: "PyPI", href: "https://pypi.org/project/t3co/" },
            { label: "Press", href: "https://www.nrel.gov/news/detail/program/2024/nrels-commercial-electric-vehicle-cost-of-ownership-tool-is-best-in-class-and-free" },
        ],
    },
    {
        name: "ramets",
        kind: "AI developer tooling",
        blurb: "MCP server that cuts AI coding agents’ token use by 42–68% with per-branch, delta-encoded knowledge graphs.",
        metric: "−42–68% tokens",
        links: [
            { label: "GitHub", href: "https://github.com/harish-panneerselvam/ramets" },
            { label: "PyPI", href: "https://pypi.org/project/ramets/" },
        ],
    },
    {
        name: "T3CO-Go",
        kind: "Scenario dashboard",
        blurb: "Interactive web dashboard for TCO scenario analysis and visualization at fleet scale.",
        metric: "Author",
        links: [
            { label: "PyPI", href: "https://pypi.org/project/t3co-go/" },
            { label: "DOI", href: "https://doi.org/10.11578/dc.20250422.3" },
        ],
    },
    {
        name: "EVI-InMotion",
        kind: "Charging feasibility",
        blurb: "Feasibility analysis for in-motion (dynamic wireless) charging of commercial vehicles.",
        metric: "Developer",
        links: [{ label: "PyPI", href: "https://pypi.org/project/evi-inmotion/" }],
    },
    {
        name: "DriveCAT+",
        kind: "Drive-cycle metrics",
        blurb: "Drive-cycle analysis metrics for commercial vehicle operational data.",
        metric: "Lead developer",
        links: [{ label: "PyPI", href: "https://pypi.org/project/drivecatplus/" }],
    },
];

// Case studies: problem → what I built → result
export const work = [
    {
        title: "Route energy & realistic drive-cycle prediction",
        client: "A leading transmission OEM and defense contractor",
        org: "Exergi Predictive",
        built: "An adaptive, low-latency drive-cycle generator that learns road, vehicle, and driver characteristics from minutes of live CAN data and synthesizes realistic speed profiles for any route.",
        result: "97% accuracy on fuel consumption and ETA between any two points on Google Maps routes.",
        tags: ["Generative models", "CAN", "Routing"],
    },
    {
        title: "Robotic Combat Vehicle energy management",
        client: "US Army",
        org: "Exergi Predictive",
        built: "A real-time energy-management digital twin for hybrid tactical vehicles on low-power edge devices, plus RODGR, an edge-deployable physics-aware autoregressive model that generates 100 drive cycles per second. MOSA-compliant REST APIs on AWS/Docker connect to CAN gateways.",
        result: "95% accuracy in field energy trials; part of $3M in SBIR funding.",
        tags: ["Digital twin", "Edge", "AWS"],
    },
    {
        title: "AMMETR: tactical microgrid energy prediction",
        client: "US Navy",
        org: "Exergi Predictive",
        built: "A digital-twin platform for energy tracking and response in tactical microgrids. LSTM, CNN, and random-forest models forecast appliance loads from weather and usage; Bayesian optimization (Optuna) self-tunes genset dispatch.",
        result: "Genset fuel economy improves day over day.",
        tags: ["Forecasting", "Optimization", "Microgrids"],
    },
    {
        title: "GPS-denied dead reckoning",
        client: "US Special Operations Command",
        org: "Exergi Predictive",
        built: "A dead-reckoning algorithm for off-road tactical vehicles driven by dynamic CAN data.",
        result: "97% accurate positioning without GPS.",
        tags: ["Localization", "CAN", "Edge"],
    },
    {
        title: "FleetREDI data pipeline",
        client: "DOE fleet programs",
        org: "NLR",
        built: "A suite of 6 tools that takes GPS, OBD-II, and J1939 time-series from raw CAN messages to operational, energy, and prognostic insights. Led on-site installation of 250+ CAN loggers across customer fleets.",
        result: "90% less time from raw CAN to insight.",
        tags: ["Data engineering", "J1939", "Field ops"],
    },
    {
        title: "Fleet electrification case studies",
        client: "9 commercial fleets",
        org: "NLR",
        built: "Operational analyses, xEV CAN decoding, TCO modeling, and smart-charge planning, with unsupervised models to segment and classify duty cycles.",
        result: "Electrification decisions backed by each fleet’s own data.",
        tags: ["Unsupervised ML", "TCO", "Charging"],
    },
];
