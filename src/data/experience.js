// Source of truth: Harish_Panneer_Selvam_Resume.pdf (Oct 2026)

export const experience = [
    {
        org: "National Laboratory of the Rockies",
        orgNote: "formerly NREL",
        location: "Golden, CO (Remote)",
        start: 2023.4,
        roles: [
            {
                title: "Researcher III, Data Science",
                time: "Aug 2025 – Present",
                points: [
                    "Promoted after contributing to 30+ projects at the Center for Integrated Mobility Sciences; won the 2026 NLR President’s Award for Exceptional Performance.",
                    "Delivered 12 production tools for multi-million-dollar DOE projects, pairing physics-based vehicle models with ML.",
                    "Revamped the Commercial Vehicle Technologies tool suite and led a center-wide campaign for higher-quality scientific software; championed AI in research and product development.",
                    "Entrepreneurial Lead for one of 18 teams in DOE’s Energy I-Corps (Cohort 22): ran 75 customer discovery interviews, turned operator pain points into product requirements, and presented to DOE leadership and members of Congress.",
                ],
            },
            {
                title: "Researcher II, Data Science",
                time: "Jun 2023 – Aug 2025",
                points: [
                    "Led development of T3CO, an open-source TCO tool used in 10+ projects with industry and research users.",
                    "Built ML models for segmentation, classification, and energy & operations insights in FleetDNA, the world’s largest commercial vehicle operations database.",
                    "Earned 9 DOE-recognized Software Records across data fusion, energy insights, simulation, and TCO.",
                ],
            },
        ],
    },
    {
        org: "Exergi Predictive",
        orgNote: "part-time",
        location: "Saint Paul, MN (Remote)",
        start: 2021.6,
        roles: [
            {
                title: "Senior Software Engineer",
                time: "Aug 2021 – Present",
                points: [
                    "Secured $3M in SBIR funding (incl. $1M from the Army Applications Laboratory) for robotic combat vehicles.",
                    "Shipped production systems to the US Army, US Navy, US Special Operations Command, and a leading transmission OEM and defense contractor.",
                    "Lead inventor on 2 patent filings for physics-aware ML in vehicle energy management, including RODGR, a synthetic drive-cycle generator.",
                    "Built AWS-hosted REST APIs for vehicle digital twins on live CAN data, with 95% accuracy in field energy trials.",
                    "Delivered 97%-accurate dead reckoning in GPS-denied environments to US Special Operations Command.",
                    "Won the 2022 Launch Minnesota Innovation Grant for Most Promising Clean Technology in Minnesota.",
                ],
            },
        ],
    },
    {
        org: "Ford Motor Company",
        orgNote: "via HTC Global",
        location: "Dearborn, MI",
        start: 2021.6,
        roles: [
            {
                title: "Artificial Intelligence Engineer",
                time: "Aug 2021 – Jun 2023",
                points: [
                    "Modernized Ford’s digital manufacturing software (10k+ users), cutting production planning cycle times by 30%.",
                    "Upgraded an NLP rules engine with a 15k-node domain taxonomy, increasing extraction accuracy by 40%.",
                    "Optimized Oracle PL/SQL queries and fixed data quality issues, cutting query response time by 50%.",
                ],
            },
        ],
    },
    {
        org: "University of Minnesota",
        orgNote: "Twin Cities",
        location: "Minneapolis, MN",
        start: 2019.9,
        roles: [
            {
                title: "Research Specialist, Graduate Research & Teaching Assistant",
                time: "Dec 2019 – Aug 2021",
                points: [
                    "Developed physics-aware, interpretable ensemble ML models, improving vehicle emissions prediction accuracy by 60%.",
                    "Applied LSTM, DNN, and RL models to battery SOC and SOH forecasting from OBD data.",
                    "Authored graduate-level tutorials on ML for engineering, synthesized from a review of 110+ publications.",
                ],
            },
        ],
    },
];

export const education = [
    {
        school: "University of Minnesota Twin Cities",
        degree: "M.S., Mechanical Engineering",
        time: "2019 – 2021",
        detail: "Minor in Electrical & Computer Engineering. Thesis: Physics-Based Artificial Intelligence Models for Vehicle Emissions Prediction.",
    },
    {
        school: "Indian Institute of Technology Madras",
        degree: "B.Tech., Chemical Engineering",
        time: "2015 – 2019",
        detail: "Captain of Raftar Formula Racing: 45 members, 3 racecars.",
    },
];

export const skills = [
    { group: "ML & data science", items: ["Physics-aware interpretable AI", "Reinforcement learning", "Time-series forecasting", "Ensembles", "Multi-objective optimization", "PyTorch", "TensorFlow", "ONNX", "scikit-learn", "SciPy", "pymoo"] },
    { group: "AI & LLM engineering", items: ["Agentic workflows", "MCP / tool use", "RAG pipelines", "Prompt engineering", "Anthropic, OpenAI & Gemini APIs", "Claude Code", "Cursor"] },
    { group: "Software", items: ["Python (NumPy, pandas, Polars, Dask)", "Rust", "C++", "FastAPI", "Django", "React", "TypeScript", "pytest", "PyPI packaging", "Linux"] },
    { group: "Data & cloud", items: ["PostgreSQL", "ETL", "Docker", "GitHub CI/CD", "AWS (S3, EC2, Lambda, Redshift)", "GCP Cloud Run", "GeoPandas", "OSMnx", "Shapely"] },
    { group: "Vehicles & hardware", items: ["OBD-II & J1939 CAN", "CANedge", "Vector CANalyzer", "MATLAB / Simulink", "Jetson Nano", "Raspberry Pi", "Arduino"] },
    { group: "Mechanical engineering", items: ["Powertrain simulation", "BEV / HEV energy management", "Thermal systems", "Microgrid modeling", "Rail transportation", "Fleet electrification"] },
];
