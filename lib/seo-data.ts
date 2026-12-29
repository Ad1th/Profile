export const siteUrl = "https://adith.xyz";

/** The name Google shows above the URL, and the og:site_name. */
export const siteName = "Adith Manikonda";

/**
 * Kept under ~60 characters so search results show it whole, with the name
 * first: the name is what people type.
 */
export const siteTitle = "Adith Manikonda | Backend Engineer and Systems Builder";

/** Answer-first and under ~155 characters, so the snippet is not cut off. */
export const siteDescription =
  "Adith Manikonda is a backend engineer and systems builder studying CSE at VIT Vellore. Query engines, reliability tooling, patents, research and contact.";

/**
 * When the content last changed, as an ISO date. Feeds sitemap lastmod and
 * dateModified in the JSON-LD. Bump it when the content changes; a lastmod
 * that moves on every deploy is one search engines learn to ignore.
 */
export const siteUpdated = "2026-12-14";

export const siteKeywords = [
  "Adith",
  "Adith Manikonda",
  "Adith VIT",
  "Adith Vellore",
  "Adith Portfolio",
  "Backend Engineer",
  "Systems Engineer",
  "FastAPI",
  "Node.js",
  "Prisma",
  "PostgreSQL",
  "Software Engineer",
  "Research Developer",
  "Technical Lead",
  "Open Source Contributor",
  "VIT Vellore",
  "Hackathon Finalist",
  "Patent Developer",
];

/**
 * Evidence for a project — the part a reader cannot get from a tech-tag list.
 *
 * `metrics` holds only numbers that were actually measured and are
 * reproducible from the repo. Leave it out rather than estimate.
 * `limits` is deliberately part of the schema: a build that states what it
 * cannot do reads as engineering, and it is the claim the site's own
 * "behavior > buzzwords" panel is making.
 */
export type Evidence = {
  /** The constraint or failure mode the project exists to handle. */
  problem: string;
  /** The decision taken, and the tradeoff it accepts. */
  approach: string;
  /** Measured results. Real numbers only. */
  metrics?: { label: string; value: string; note?: string }[];
  /** What did not work, or what this build still cannot do. */
  limits?: string;
};

/** Filter vocabulary, in the order the filter bars list it. */
export const PROJECT_TAGS = [
  "Systems",
  "Backend",
  "Data",
  "AI / ML",
  "Security",
  "Research",
  "Tooling",
  "Hardware",
  "Realtime",
  "Web",
  "Games",
  "For fun",
] as const;

export type ProjectTag = (typeof PROJECT_TAGS)[number];

export type Project = {
  slug: string;
  title: string;
  seoTitle?: string;
  description: string;
  purpose: string;
  technologies: string[];
  year: string;
  screenshots: string[];
  github?: string;
  /** Public site for the project, when it has one. */
  website?: string;
  featured?: boolean;
  category?: "Systems / Backend" | "AI & ML" | "CLI & Tools" | "IoT / Hardware" | "Web Apps";
  /**
   * What the project is. A project usually is more than one thing, so these
   * overlap on purpose and every filter on the site reads them instead of
   * the single `category` above.
   */
  tags: ProjectTag[];
  paperColor?: "yellow" | "blue" | "orange" | "pink" | "green" | "purple" | "white";
  evidence?: Evidence;
};

export const projects: Project[] = [
  {
    slug: "morph",
    title: "MORPH",
    seoTitle: "Morph Environment Bug Reproduction Platform",
    description:
      "Reproduces the machine a bug happened on: capture a user's CPU, memory, locale and network conditions as a profile, replay them somewhere else, and keep the cause as a regression test.",
    purpose:
      "Built with a three-person team at an international hackathon to turn 'works on my machine' into something you can rerun.",
    technologies: ["Python", "FastAPI", "React", "Linux tc", "cgroups"],
    year: "2026",
    screenshots: ["/images/projects/_placeholder.svg"],
    featured: true,
    tags: ["Tooling", "Systems"],
    paperColor: "white",
  },
  {
    slug: "scotland-yard",
    title: "SCOTLAND YARD",
    seoTitle: "Scotland Yard Multiplayer Backend",
    description:
      "Real-time multiplayer backend supporting 100+ users with persistent game state and server-authoritative gameplay.",
    purpose:
      "Built for real-time multiplayer gaming with persistent game state, low latency synchronization, and server-authoritative gameplay.",
    technologies: ["Node.js", "Express", "Prisma", "PostgreSQL", "WebSockets"],
    year: "2025",
    screenshots: ["/images/projects/_placeholder.svg"],
    github: "https://github.com/Ad1th/Scotland-Yard-Gravitas-Backend-25",
    category: "Systems / Backend",
    tags: ["Backend", "Realtime", "Games"],
    paperColor: "orange",
  },
  {
    slug: "hybrid-symbol-table",
    title: "HYBRID SYMBOL TABLE",
    seoTitle: "Hybrid Symbol Table for Embedded Compilers",
    description:
      "Cache-conscious, arena-backed symbol table in C11 with adaptive per-scope storage and constant-time scope teardown.",
    purpose:
      "Compiler frontend data structure for resource-constrained toolchains, language servers and whole-program analysis.",
    technologies: ["C11", "CMake", "ASan", "UBSan", "Compilers"],
    year: "2026",
    screenshots: ["/images/projects/_placeholder.svg"],
    github: "https://github.com/Ad1th/hybrid-symbol-table",
    category: "Systems / Backend",
    tags: ["Systems", "Research"],
    paperColor: "green",
    evidence: {
      problem:
        "A symbol table is the compiler's authoritative record of every declared identifier, and the classical choices each fail somewhere that matters on constrained hardware. A linear list is O(n) per lookup, an AVL tree pays pointer-chasing and per-node allocation, and a chained hash table scatters records across the heap and pays O(n) to tear a scope down. On an embedded toolchain the allocator traffic and the cache misses cost more than the asymptotics suggest.",
      approach:
        "Records are packed into 24 bytes and bump-allocated from an arena, so a scope's symbols are contiguous and there is no per-symbol allocation to unwind. Each scope picks its own storage tier at runtime and promotes from linear to hashed once it is worth it, rather than paying hash overhead for the two-symbol scopes that dominate real code. Scope exit rewinds an arena mark instead of walking and freeing, and a 64-entry direct-mapped cache absorbs repeated resolution through deep nesting.",
      metrics: [
        {
          label: "Scope teardown",
          value: "601x faster",
          note: "Constant 85-130ns across N=2..1024, against 51,145ns for a chained free() loop",
        },
        {
          label: "Lookup at 100k symbols",
          value: "26 ns",
          note: "8.0ns at N=1 and N=16, 24.0ns at N=1024, near-flat with scope size",
        },
        {
          label: "Per-symbol footprint",
          value: "35.2 B",
          note: "Analytical, against 91.4 B chained; 59.2 B measured at N=1000 with zero allocator overhead",
        },
      ],
      limits:
        "Deleting a single symbol is unsupported: teardown works by rewinding the arena, which is what buys the constant-time scope exit, so individual reclamation would defeat it. The cache-miss objective is projected rather than measured: it needs Linux perf counters and the host is macOS, so the collection script is written but unrun. Worst case is still O(n) on a full probe cluster or a tier promotion.",
    },
  },
  {
    slug: "aetherquery",
    title: "AETHERQUERY",
    seoTitle: "AetherQuery Analytical Query Engine",
    description:
      "Cross-database analytical query engine supporting DuckDB/PostgreSQL/MySQL with adaptive execution.",
    purpose:
      "Cross-database analytical query engine with adaptive execution plans for high-throughput SQL analytics at scale.",
    technologies: ["FastAPI", "Python", "DuckDB", "PostgreSQL", "MySQL"],
    year: "2026",
    screenshots: ["/images/projects/_placeholder.svg"],
    github: "https://github.com/Ad1th/AetherQuery",
    featured: true,
    category: "Systems / Backend",
    tags: ["Data", "Backend", "Research"],
    paperColor: "blue",
    evidence: {
      problem:
        "Exploratory analytics makes you wait for exact answers you do not need yet. While shaping a query you want the shape of the result in a fraction of the time, and you want to know how wrong the fast answer is.",
      approach:
        "Approximate execution alongside exact, over DuckDB, Postgres and MySQL. Both sides of a join are sampled independently rather than after the join, so join selectivity survives; HyperLogLog sketches estimate result cardinality without materialising it, and bloom filters pre-filter the probe side. A benchmark mode runs exact and approximate together and reports the error and the speedup rather than asking you to trust the sample.",
      metrics: [
        {
          label: "TPC-H Q5, 3-way star join",
          value: "6.85x faster",
          note: "0.035s exact vs 0.005s approximate at 1% sampling",
        },
        {
          label: "Cardinality estimate error",
          value: "~1%",
          note: "HyperLogLog, 2^14 registers, 16KB per sketch",
        },
        {
          label: "Adaptive time budget",
          value: "2x / 3.5x",
          note: "Multipliers applied for 2-way and 3-way joins",
        },
      ],
      limits:
        "Only one of five TPC-H join queries came out ahead. Q3, Q10, Q12 and Q18 ran 5x to 50x slower approximate than exact, because TABLESAMPLE overhead dominates at these sizes and small samples never reach parallel execution. At 1% sampling all five returned zero rows: join selectivity collapses on small samples. The sampling strategy holds for single-table aggregates; selective multi-way joins need a higher floor on sample size before it pays.",
    },
  },
  {
    slug: "archaic",
    title: "archAIc",
    seoTitle: "archAIc Reliability Engineering Platform",
    description:
      "Distributed reliability engineering platform with observability, metrics, tracing, and anomaly detection.",
    purpose:
      "Distributed reliability engineering platform providing real-time telemetry tracing, metrics, and automated anomaly detection.",
    technologies: ["Kubernetes", "OpenTelemetry", "Prometheus", "Grafana", "Python"],
    year: "2026",
    screenshots: ["/images/projects/_placeholder.svg"],
    github: "https://github.com/Ad1th/archAIc",
    featured: true,
    category: "Systems / Backend",
    tags: ["Systems", "AI / ML"],
    paperColor: "purple",
    evidence: {
      problem:
        "Observability tooling is almost always demonstrated against a healthy system, which tells you nothing about whether it catches the failures you actually get at 3am.",
      approach:
        "Four instrumented services with a real dependency graph, where product and payment both depend on auth and db, so a single degraded dependency produces a genuine cascade rather than an isolated error. Failures are injected probabilistically, time-bound and intensity-scaled, so the same experiment can be repeated. An Isolation Forest detector proxies Prometheus metrics and webhooks an operator service that attempts recovery. A shared trace_id follows a request across every hop, which is what makes root-cause attribution possible at all.",
      metrics: [
        {
          label: "Instrumented services",
          value: "4",
          note: "auth, db, product, payment, plus detector and operator",
        },
        {
          label: "Load profiles",
          value: "4",
          note: "k6: normal, spike, endurance, stress",
        },
      ],
      limits:
        "Recovery is executed by an LLM operator rather than a deterministic runbook, so its actions are suggestions with side effects, not guarantees. The chaos layer and the detector are the parts that hold up under repetition.",
    },
  },
  {
    slug: "point-wave-energy-harvester",
    title: "POINT WAVE ENERGY HARVESTER",
    seoTitle: "Point Wave Energy Harvester IoT",
    description:
      "IoT telemetry + MPPT wave energy harvesting system for real-time energy extraction tracking.",
    purpose:
      "IoT telemetry system paired with Maximum Power Point Tracking (MPPT) circuitry for ocean wave energy harvesting.",
    technologies: ["IoT", "Circuits", "Telemetry", "MPPT", "Hardware"],
    year: "2025",
    screenshots: ["/images/projects/_placeholder.svg"],
    category: "IoT / Hardware",
    tags: ["Hardware", "Research"],
    paperColor: "yellow",
  },
  {
    slug: "reference-hallucination-detector",
    title: "Reference Hallucination Detector",
    seoTitle: "Reference Hallucination Detector AI",
    description:
      "Reference checking tool for citation-grounded text review, claim tracing, and hallucination evaluations.",
    purpose:
      "Citation grounding and reference checking tool to detect hallucinated academic and textual references in LLM outputs.",
    technologies: ["NLP", "Evals", "Python", "LLMs"],
    github: "https://github.com/Ad1th/Reference_Hallucinations",
    year: "2026",
    screenshots: ["/images/projects/_placeholder.svg"],
    category: "AI & ML",
    tags: ["AI / ML", "Research", "Tooling"],
    paperColor: "green",
    evidence: {
      problem:
        "A language model will produce a citation that looks correct in every respect, with plausible authors, a real venue and a well-formed year, for a paper that was never written. Checking a reference list by hand is the slowest possible way to catch that, and it is exactly the work nobody does before submitting.",
      approach:
        "A verification pipeline rather than a classifier, so every verdict is traceable to a source. GROBID parses the PDF and extracts structured bibliographic records, each record is then looked up against the DBLP API, and anything that fails to resolve is surfaced as suspect. The judgement is made by an authoritative index, not by a model asked whether a paper sounds real.",
      limits:
        "Verification is only as complete as DBLP, which covers computer science well and other fields poorly, so a genuine reference outside its index reads as a false positive. GROBID has to be running locally on port 8070, which makes this a tool you run rather than a service you call.",
    },
  },
  {
    slug: "blindspot",
    title: "BlindSpot",
    seoTitle: "BlindSpot Assistive Perception Prototype",
    description:
      "Assistive perception prototype for visual context detection, scene parsing, and object cues on edge devices.",
    purpose:
      "Assistive perception prototype enabling visually impaired users to perceive objects, path cues, and environmental context on edge hardware.",
    technologies: ["Machine Learning", "Raspberry Pi", "Edge Processing", "Computer Vision"],
    year: "2025",
    screenshots: ["/images/projects/_placeholder.svg"],
    github: "https://github.com/Ad1th/BlindSpot",
    category: "AI & ML",
    tags: ["AI / ML", "Hardware", "Research"],
    paperColor: "pink",
    evidence: {
      problem:
        "Assistive vision that depends on a round trip to the cloud fails exactly when connectivity does, and streaming a continuous video feed of where someone lives is a privacy problem before it is a latency problem.",
      approach:
        "Processing runs on a Raspberry Pi 5 carried by the user, so the video never has to leave the device to produce a response. A CNN-LSTM handles motion recognition over the frame sequence, and the result is narrated as audio rather than shown, because the output has to work for someone who cannot see the screen.",
      metrics: [
        {
          label: "Capture",
          value: "640x480 @ 30fps",
          note: "0.3MP USB webcam",
        },
        { label: "Edge unit", value: "Raspberry Pi 5", note: "Battery-portable, no rack" },
      ],
      limits:
        "Not fully offline yet: some scene description still calls out to cloud services, so the privacy and availability argument only holds for the detection path, not the whole pipeline.",
    },
  },
  {
    slug: "renderd",
    title: "RENDERD",
    seoTitle: "Renderd: Use a Windows PC as a Second Monitor for a Mac",
    description:
      "Free, open source app that turns a Windows PC into a second display for a Mac, peer to peer over QUIC with hardware encode and decode.",
    purpose:
      "Built because no free, open source tool streamed a macOS desktop to a Windows screen without a cloud relay or a subscription.",
    technologies: ["Rust", "QUIC", "ScreenCaptureKit", "VideoToolbox", "Direct3D 11", "Media Foundation"],
    year: "2026",
    screenshots: ["/images/projects/_placeholder.svg"],
    github: "https://github.com/Ad1th/Renderd",
    website: "https://renderd.adith.xyz",
    featured: true,
    category: "Systems / Backend",
    tags: ["Systems", "Realtime"],
    paperColor: "purple",
    evidence: {
      problem:
        "Using a spare Windows laptop as a second screen for a Mac usually means a paid app, a cloud account, or a relay server between two machines on the same desk. Open source streamers such as Sunshine and Moonlight are built for a Windows host, not a Mac host with a Windows viewer.",
      approach:
        "Two Rust daemons talk peer to peer over QUIC. The Mac captures frames zero-copy with ScreenCaptureKit and encodes HEVC or H.264 on the VideoToolbox hardware encoder. Control messages go on one QUIC stream as Protobuf, while video goes as datagrams that the viewer reassembles in order, with retransmit for lost fragments and bitrate and resolution that adapt to delay and loss. The Windows side decodes on the GPU through Media Foundation and presents with Direct3D 11 without a copy back to the CPU.",
      limits:
        "Mac, Windows and Linux work in any mix, but a Mac needs Apple Silicon and macOS 13 or later, extending a Windows PC needs the free Virtual Display Driver, and extending Linux needs a recent GNOME or KDE Plasma. Text sharpness at lower resolution steps is still being tuned, and end to end latency numbers are not yet published.",
    },
  },
  {
    slug: "switchboard",
    title: "SWITCHBOARD",
    seoTitle: "Switchboard Reverse Proxy and Load Balancer",
    description:
      "Reverse proxy and round-robin load balancer written in Go, with health-based backend eviction.",
    purpose:
      "Built to understand how reverse proxying and load balancing actually work rather than configuring NGINX blindly.",
    technologies: ["Go", "HTTP", "Load Balancing", "Reverse Proxy"],
    year: "2026",
    screenshots: ["/images/projects/_placeholder.svg"],
    github: "https://github.com/Ad1th/Switchboard",
    category: "Systems / Backend",
    tags: ["Systems", "Backend"],
    paperColor: "blue",
    evidence: {
      problem:
        "Reverse proxies are the piece of infrastructure most often configured and least often understood. You can run NGINX for years without knowing what it does when a backend stops answering.",
      approach:
        "Written from the socket up in Go rather than assembled from a framework: listen, forward, rotate backends round-robin, and drop one out of rotation when its health endpoint stops responding. Small enough to read in one sitting, which is the point.",
      limits:
        "Round-robin only, with no weighting, least-connections or consistent hashing. Health checks evict a backend but there is no re-entry policy, no TLS termination and no connection pooling. It is a working model of the core idea, not a production proxy.",
    },
  },
  {
    slug: "argus",
    title: "Argus",
    seoTitle: "Argus Database Query Visualizer",
    description:
      "Compact database query visualizer for inspecting event streams, query shells and trace maps.",
    purpose:
      "Built to help developers understand database behavior and telemetry while debugging backend systems.",
    technologies: ["Python", "Telemetry", "Databases", "Query Visualization"],
    year: "2025",
    screenshots: ["/images/projects/_placeholder.svg"],
    github: "https://github.com/Ad1th/Argus",
    category: "CLI & Tools",
    tags: ["Tooling", "Data"],
    paperColor: "white",
    evidence: {
      problem:
        "A query plan printed as text tells you the operators but not where the work actually goes. Reading EXPLAIN output is a skill; seeing the plan is not.",
      approach:
        "A CSV is registered as a DuckDB view through read_csv_auto, so there is no schema step before you can query. The plan is parsed into an operator graph and laid out with Dagre, then rendered as nodes and edges in React Flow, so the shape of the plan is the thing on screen. The backend was moved from Python to Rust on Axum; the Python implementation is kept for reference.",
      limits:
        "DuckDB runs in-memory, so every uploaded table is lost when the backend restarts. Fine for reading a plan, not a place to keep data.",
    },
  },
  {
    slug: "google-drive-clone",
    title: "Cloudify",
    seoTitle: "Google Drive Clone - Cloudify",
    description:
      "Cloudify is a Google Drive style cloud storage platform built with Next.js, PostgreSQL and storage buckets.",
    purpose:
      "Built to implement file upload, storage organization and cloud-drive user workflows in a production-style web app.",
    technologies: ["Next.js", "PostgreSQL", "Storage Buckets", "Cloud Storage"],
    year: "2025",
    screenshots: ["/images/projects/cloudify/cloudify.webp"],
    github: "https://github.com/Ad1th/file-mgmt",
    category: "Web Apps",
    tags: ["Web", "Backend"],
    paperColor: "blue",
  },
  {
    slug: "croplink",
    title: "CropLink",
    seoTitle: "CropLink Agricultural Marketplace",
    description:
      "Platform connecting farmers directly to agricultural laborers with listing boards and order workflows.",
    purpose:
      "Direct agricultural labor connection platform matching local farmers with available farm workforce.",
    technologies: ["React", "Node.js", "Express"],
    year: "2025",
    screenshots: ["/images/projects/_placeholder.svg"],
    category: "Web Apps",
    tags: ["Web"],
    paperColor: "yellow",
  },
  {
    slug: "therddit",
    title: "Threddit",
    seoTitle: "Threddit Gemini Productivity Chrome Extension",
    description:
      "Threddit is a Chrome extension that improves productivity with non-intrusive nudges powered by the Gemini API.",
    purpose:
      "Built to reduce distraction loops and keep browsing sessions aligned with user intent.",
    technologies: ["JavaScript", "Chrome Extension", "Gemini API"],
    year: "2024",
    screenshots: ["/images/projects/threddit/threddit.webp"],
    category: "AI & ML",
    tags: ["AI / ML", "Web", "Tooling"],
    paperColor: "purple",
  },
  {
    slug: "echochamber",
    title: "EchoChamber",
    seoTitle: "EchoChamber Anonymous Chat Forum",
    description:
      "Anonymous real-time chat forum for rapid open thread creation and transparent message exchange.",
    purpose:
      "Anonymous real-time chat forum for rapid open thread creation and transparent message exchange.",
    technologies: ["JavaScript", "Node.js", "WebSockets"],
    github: "https://github.com/Ad1th/EchoChamber",
    year: "2024",
    screenshots: ["/images/projects/echochamber/echochamber.webp"],
    category: "Web Apps",
    tags: ["Web", "Realtime"],
    paperColor: "orange",
  },
  {
    slug: "sevaverse",
    title: "SevaVerse",
    seoTitle: "SevaVerse Community Coordination Platform",
    description:
      "SevaVerse is a community coordination platform for local service initiatives and volunteer mobilization.",
    purpose:
      "Built to help volunteers, organizers and communities coordinate service work more effectively.",
    technologies: ["JavaScript", "SQL", "Community Platform"],
    github: "https://github.com/Ad1th/SevaVerse",
    year: "2025",
    screenshots: ["/images/projects/sevaverse/sevaverse.webp"],
    category: "Web Apps",
    tags: ["Web"],
    paperColor: "pink",
    evidence: {
      problem:
        "NGOs, orphanages, volunteers and donors have no shared surface, so outreach stays limited, donations are mobilised ad hoc, volunteer onboarding is manual, and nobody downstream can see what actually happened to a contribution.",
      approach:
        "One platform holding all four parties rather than a donation form: organisation sign-up and profiles, volunteer recruitment and management, and tracking that leaves a record each side can inspect. Built with Aditya Vardhan Kochar and Arikta Das for Women Techies'25, run by GDSC at VIT Vellore.",
      limits:
        "Built to a hackathon deadline, so the transparency and reporting mechanisms are demonstrated rather than hardened. There is no verification that a listed organisation is real, which is the first thing a platform like this would need before handling money.",
    },
  },
  {
    slug: "ecosync",
    title: "EcoSync",
    seoTitle: "EcoSync AI Sustainability Solution",
    description:
      "EcoSync is an AI-based sustainability solution for textile industries evaluating resource consumption.",
    purpose:
      "Built to help textile operations reason about sustainability signals and improve decision-making.",
    technologies: ["Machine Learning", "JavaScript", "SQL"],
    year: "2025",
    screenshots: ["/images/projects/ecosync/EcoSync.webp"],
    category: "AI & ML",
    tags: ["AI / ML", "Web"],
    paperColor: "green",
  },
  {
    slug: "hospitech",
    title: "HOSPITECH",
    seoTitle: "Hospitech Clinic Management System",
    description:
      "Comprehensive clinic management system for patient queues, medical history records, and scheduling.",
    purpose:
      "Comprehensive hospital and clinic management system for patient records, queueing, and appointment scheduling.",
    technologies: ["Python", "SQL", "Database Systems"],
    github: "https://github.com/Ad1th/Hospitech--Hospital-Management-System",
    year: "2025",
    screenshots: ["/images/projects/_placeholder.svg"],
    category: "Web Apps",
    tags: ["Data", "Backend"],
    paperColor: "white",
  },
  {
    slug: "konectus",
    title: "KonectUs",
    seoTitle: "KonectUs Social Networking Platform",
    description:
      "KonectUs is a real-time social networking platform that connects communities with purpose.",
    purpose:
      "Built to explore real-time communication, community discovery and social product architecture.",
    technologies: ["MongoDB", "Express", "React", "Node.js", "Socket.IO"],
    year: "2025",
    screenshots: ["/images/projects/konectus/konectus.webp"],
    category: "Web Apps",
    tags: ["Web", "Realtime"],
    paperColor: "orange",
  },
  {
    slug: "caughtin4k",
    title: "CaughtIn4K",
    seoTitle: "CaughtIn4K Golang Event Inspector",
    description:
      "High-resolution HTTP event capture, local SQLite log recorder, and instant review dashboard.",
    purpose:
      "High-performance HTTP event capture tool logging traffic to SQLite with an instant review dashboard.",
    technologies: ["Golang", "Fiber", "SQLite"],
    year: "2026",
    screenshots: ["/images/projects/_placeholder.svg"],
    category: "CLI & Tools",
    tags: ["Security", "Tooling"],
    paperColor: "yellow",
  },
  {
    slug: "whohitme",
    title: "WhoHitMe",
    seoTitle: "WhoHitMe CLI Traffic Tracer",
    description:
      "CLI utility for quick request tracing, source IP inspection, and request header analysis.",
    purpose:
      "Command-line diagnostic utility for quick request tracing, source IP inspection, and header analysis.",
    technologies: ["Golang", "CLI", "Networking"],
    year: "2026",
    screenshots: ["/images/projects/_placeholder.svg"],
    category: "CLI & Tools",
    tags: ["Security", "Tooling"],
    paperColor: "blue",
  },
  {
    slug: "whatdidyousend",
    title: "WhatDidYouSend",
    seoTitle: "WhatDidYouSend Token Microservice",
    description:
      "Token inspection microservice backed by PostgreSQL for payload verification and audit logging.",
    purpose:
      "Token inspection microservice backed by PostgreSQL for payload verification and audit logging.",
    technologies: ["Golang", "Fiber", "PostgreSQL"],
    year: "2026",
    screenshots: ["/images/projects/_placeholder.svg"],
    github: "https://github.com/Ad1th/WhatDidYouSend",
    category: "CLI & Tools",
    tags: ["Security", "Backend"],
    paperColor: "purple",
  },
  {
    slug: "snek",
    title: "Snek",
    seoTitle: "Snek Python Arcade Game",
    description:
      "Compact Python arcade game with classic snake mechanics, responsive controls, and high scores.",
    purpose:
      "Compact Python arcade Snake game featuring responsive input handling and persistent score tracking.",
    technologies: ["Python", "Arcade Mechanics"],
    github: "https://github.com/Ad1th/Snek---Snake_Game",
    year: "2023",
    screenshots: ["/images/projects/_placeholder.svg"],
    category: "CLI & Tools",
    tags: ["Games", "For fun"],
    paperColor: "green",
  },
  {
    slug: "bf-server",
    title: "BF-SERVER",
    description:
      "HTTP server whose request parsing, routing and response generation are written in Brainfuck, fed by a plain TCP listener.",
    purpose:
      "Built to find out whether eight instructions are enough to answer a GET request. They are.",
    technologies: ["Brainfuck", "HTTP", "socat"],
    year: "2026",
    screenshots: ["/images/projects/_placeholder.svg"],
    github: "https://github.com/Ad1th/bf-server",
    tags: ["Systems", "For fun"],
    paperColor: "yellow",
  },
  {
    slug: "lobotoml",
    title: "LOBOTOML",
    description:
      "Compiles a trained neural network into a Brainfuck program: weights are quantised to fixed point, lowered through an IR and run as inference on a Brainfuck VM.",
    purpose:
      "Research and engineering exercise in deterministic fixed-point inference on the least suitable target available.",
    technologies: ["Python", "Brainfuck", "Compilers", "Fixed-point"],
    year: "2026",
    screenshots: ["/images/projects/_placeholder.svg"],
    github: "https://github.com/Ad1th/lobotoml",
    tags: ["AI / ML", "Systems", "For fun"],
    paperColor: "pink",
  },
  {
    slug: "mkv-player",
    title: "MKV PLAYER",
    description:
      "Native MKV and WebM player for Mac, about 500 KB, using the decoders macOS already ships.",
    purpose:
      "Built after a train connection too slow to download VLC, and one evening of watching a film in a video editor.",
    technologies: ["Swift", "macOS"],
    year: "2026",
    screenshots: ["/images/projects/_placeholder.svg"],
    github: "https://github.com/Ad1th/mkv-player",
    tags: ["Tooling"],
    paperColor: "blue",
  },
  {
    slug: "reflex",
    title: "REFLEX",
    description:
      "Gives browser agents muscle memory: a step the agent has taken before is replayed from a vector lookup instead of another LLM round trip.",
    purpose:
      "Built to stop computer-use agents from thinking through the same click from scratch every time.",
    technologies: ["TypeScript", "Moss", "MiniLM", "Groq"],
    year: "2026",
    screenshots: ["/images/projects/_placeholder.svg"],
    github: "https://github.com/Ad1th/reflex",
    tags: ["AI / ML", "Tooling"],
    paperColor: "green",
  },
  {
    slug: "agentlint",
    title: "AGENTLINT",
    description:
      "Framework for evaluating check-then-act binding risks in LLM agent tool workflows, with tool contracts, a workflow IR and a pilot benchmark.",
    purpose:
      "Research prototype for finding the TOCTOU gap between what an agent verified and what it then acted on.",
    technologies: ["Python", "Static Analysis", "Benchmarks"],
    year: "2026",
    screenshots: ["/images/projects/_placeholder.svg"],
    github: "https://github.com/Ad1th/TOCTOU",
    tags: ["Security", "AI / ML", "Research"],
    paperColor: "white",
  },
  {
    slug: "chaosbox",
    title: "CHAOSBOX",
    description:
      "Lab for testing how AI agents cope when the environment fails: injected API errors, latency, expired sessions and shifting layouts, scored for recovery.",
    purpose:
      "Built because agent benchmarks only ask whether the task works when nothing goes wrong.",
    technologies: ["TypeScript", "React", "Chaos Testing"],
    year: "2026",
    screenshots: ["/images/projects/_placeholder.svg"],
    github: "https://github.com/Ad1th/chaosbox",
    tags: ["AI / ML", "Tooling"],
    paperColor: "orange",
  },
  {
    slug: "rewind",
    title: "REWIND",
    description:
      "Undo for AI agent actions across the filesystem, Git and PostgreSQL, with rollbacks computed deterministically rather than by the model.",
    purpose:
      "Built so that an agent's proposal and the code that reverses it never come from the same place.",
    technologies: ["Python", "FastAPI", "PostgreSQL", "Git", "Next.js"],
    year: "2026",
    screenshots: ["/images/projects/_placeholder.svg"],
    github: "https://github.com/Ad1th/rewind",
    tags: ["AI / ML", "Backend", "Tooling"],
    paperColor: "purple",
  },
  {
    slug: "pitwall",
    title: "PITWALL",
    description:
      "Counterfactual Formula 1 strategy engine: rebuilds the race state at any lap and reruns it with a different strategy through a Monte Carlo simulator.",
    purpose:
      "Built for a sports analytics data bowl to answer what would have happened if the car had pitted two laps earlier.",
    technologies: ["Python", "FastAPI", "DuckDB", "NumPy", "React"],
    year: "2026",
    screenshots: ["/images/projects/_placeholder.svg"],
    github: "https://github.com/Ad1th/pitwall",
    tags: ["Data", "AI / ML"],
    paperColor: "blue",
  },
  {
    slug: "echo-loop",
    title: "ECHO//LOOP",
    description:
      "Browser puzzle game where each previous attempt replays beside you as an echo you have to cooperate with.",
    purpose:
      "Web game jam entry with twelve handmade levels.",
    technologies: ["TypeScript", "Canvas"],
    year: "2026",
    screenshots: ["/images/projects/_placeholder.svg"],
    github: "https://github.com/Ad1th/echo-loop",
    tags: ["Games", "For fun"],
    paperColor: "green",
  },
  {
    slug: "chronos",
    title: "CHRONOS",
    description:
      "Service that records authenticated application activity and replays it later.",
    purpose:
      "Built to practise session capture and replay behind a real auth layer.",
    technologies: ["TypeScript", "Express", "Prisma"],
    year: "2026",
    screenshots: ["/images/projects/_placeholder.svg"],
    github: "https://github.com/Ad1th/Chronos",
    tags: ["Backend"],
    paperColor: "white",
  },
  {
    slug: "truthlens",
    title: "TRUTHLENS",
    description:
      "Chrome extension and FastAPI backend that flags claims on a page with a confidence score for the reader to check.",
    purpose:
      "Built to put a second opinion next to the text instead of in another tab.",
    technologies: ["TypeScript", "React", "FastAPI", "Chrome Extension"],
    year: "2026",
    screenshots: ["/images/projects/_placeholder.svg"],
    github: "https://github.com/Ad1th/TruthLens",
    tags: ["AI / ML", "Web"],
    paperColor: "pink",
  },
  {
    slug: "eaas",
    title: "EAAS",
    description:
      "Eventually as a Service. A CLI that accepts any input, acknowledges it and postpones all action.",
    purpose:
      "Installable with Homebrew. It has a corporate flag that answers 'On the roadmap.'",
    technologies: ["Go", "Homebrew"],
    year: "2026",
    screenshots: ["/images/projects/_placeholder.svg"],
    github: "https://github.com/Ad1th/EaaS",
    tags: ["For fun", "Tooling"],
    paperColor: "yellow",
  },
  {
    slug: "knockknockgo",
    title: "KNOCKKNOCKGO",
    description:
      "Simple TCP port scanner in Go that builds to one binary and runs anywhere.",
    purpose:
      "Built to learn how a port scan actually works at the socket level.",
    technologies: ["Go", "Networking"],
    year: "2026",
    screenshots: ["/images/projects/_placeholder.svg"],
    github: "https://github.com/Ad1th/KnockKnockGo",
    tags: ["Security", "Tooling"],
    paperColor: "orange",
  },
  {
    slug: "sortymcsortface",
    title: "SORTYMCSORTFACE",
    description:
      "Small Go utility that sorts the files in a folder by type.",
    purpose:
      "Built to clean up a downloads folder, and named accordingly.",
    technologies: ["Go", "CLI"],
    year: "2026",
    screenshots: ["/images/projects/_placeholder.svg"],
    github: "https://github.com/Ad1th/SortyMcSortFace",
    tags: ["Tooling", "For fun"],
    paperColor: "green",
  },
  {
    slug: "redlytics",
    title: "REDLYTICS",
    description:
      "FastAPI Reddit scraper and analyser that extracts posts, comments and user insights.",
    purpose:
      "Built to pull a subreddit into something that can be queried.",
    technologies: ["Python", "FastAPI"],
    year: "2025",
    screenshots: ["/images/projects/_placeholder.svg"],
    github: "https://github.com/Ad1th/Redlytics",
    tags: ["Data", "Backend"],
    paperColor: "purple",
  },
  {
    slug: "tab-counter",
    title: "TAB COUNTER",
    description:
      "Chrome extension that counts open tabs.",
    purpose:
      "Built because the ones on the web store were not worth trusting with the permission.",
    technologies: ["JavaScript", "Chrome Extension"],
    year: "2025",
    screenshots: ["/images/projects/_placeholder.svg"],
    github: "https://github.com/Ad1th/tab-counter",
    tags: ["Tooling", "Web"],
    paperColor: "blue",
  },
  {
    slug: "note-taker",
    title: "NOTE TAKER",
    description:
      "Minimal Chrome extension for taking notes without handing them to a third party.",
    purpose:
      "Built for the same reason as the tab counter.",
    technologies: ["JavaScript", "Chrome Extension"],
    year: "2025",
    screenshots: ["/images/projects/_placeholder.svg"],
    github: "https://github.com/Ad1th/Note-Taker-Extn",
    tags: ["Tooling", "Web"],
    paperColor: "yellow",
  },
];

export type Patent = {
  slug: string;
  title: string;
  abstract: string;
  summary: string;
  technologies: string[];
  application: string;
  filed: string;
  published: string;
};

export const patents: Patent[] = [
  {
    slug: "visual-assistance-system",
    title:
      "A System for Real Time Environmental Perception and Assistance for a Visually Impaired User",
    abstract:
      "A real-time environmental perception and assistance system for visually impaired users, focused on obstacle, path and context awareness.",
    summary:
      "The system combines perception, signal processing and assistive feedback to help visually impaired users interpret nearby environmental conditions.",
    technologies: [
      "Computer Vision",
      "Edge Processing",
      "Assistive Technology",
      "Environmental Perception",
    ],
    application: "202641010249",
    filed: "31 Jan 2026",
    published: "13 Feb 2026",
  },
  {
    slug: "wave-energy-generator",
    title:
      "Wave Energy Generator Electrical Circuit with Maximum Power Point Tracking and IoT Telemetry System",
    abstract:
      "A wave energy generator electrical circuit with maximum power point tracking and IoT telemetry for monitoring energy harvesting performance.",
    summary:
      "The system focuses on extracting and observing energy from wave motion through MPPT circuitry and connected telemetry.",
    technologies: ["IoT", "Telemetry", "MPPT", "Wave Energy", "Circuits"],
    application: "202641032830",
    filed: "18 Mar 2026",
    published: "18 Mar 2026",
  },
];

export type Hackathon = {
  slug: string;
  title: string;
  date: string;
  location: string;
  summary: string;
};

export const hackathons: Hackathon[] = [
  {
    slug: "women-techies",
    title: "Women Techies",
    date: "Mar 2026",
    location: "VIT Vellore",
    summary:
      "Finalist, placing in the top 10 teams.",
  },
  {
    slug: "code-2-create",
    title: "Code 2 Create",
    date: "Sep 2025",
    location: "VIT Vellore",
    summary:
      "Winner of the AI track.",
  },
  {
    slug: "yantra-central-hack",
    title: "Yantra Central Hack",
    date: "Jan 2025",
    location: "VIT Vellore",
    summary:
      "Built and shipped a prototype over the hackathon weekend.",
  },
  {
    slug: "devjams",
    title: "DevJams",
    date: "Sep 2024",
    location: "VIT Vellore",
    summary:
      "Built and demoed a project over the hackathon weekend.",
  },
  {
    slug: "codewars",
    title: "CodeWars",
    date: "Feb 2024",
    location: "NPS KRM, Bangalore",
    summary:
      "First place in a school-level competitive programming contest.",
  },
];

/**
 * The full hackathon record as the homepage shows it. `hackathons` above is
 * the subset that has its own page.
 */
export const hackathonRecord = [
  {
    date: "Mar 2026",
    title: "Women Techies'26 - Finalist, Top 10 Teams",
    location: "VIT Vellore",
  },
  {
    date: "Mar 2026",
    title: "TechSolstice",
    location: "MIT Bangalore",
  },
  {
    date: "Sep 2025",
    title: "Code 2 Create (C2C) - AI Track Winner",
    location: "VIT Vellore",
  },
  {
    date: "Apr 2025",
    title: "Women Techies'25",
    location: "VIT Vellore",
  },
  {
    date: "Jan 2025",
    title: "Yantra Central Hack",
    location: "VIT Vellore",
  },
  {
    date: "Sep 2024",
    title: "DevJams",
    location: "VIT Vellore",
  },
  {
    date: "Feb 2024",
    title: "CodeWars - 1st Place",
    location: "NPS KRM, Bangalore",
  },
];

export const achievements: { year: string; title: string; detail?: string }[] = [
  { year: "2026", title: "Best Writeup Award - z0d1ak CTF", detail: "z0d1ak" },
  { year: "2026", title: "Top 15 Finalist - z0d1ak CTF", detail: "z0d1ak" },
  { year: "2025", title: "AI Track Winner - Code 2 Create (C2C)" },
  {
    year: "2024-25",
    title: "100% Attendance Award",
    detail: "Vellore Institute of Technology",
  },
  { year: "2025", title: "OCI Foundations Certification" },
  { year: "2025", title: "SQL Basic Certification" },
  { year: "2025", title: "SQL Intermediate Certification" },
  { year: "2023", title: "PC Building Competition - Second Place" },
];
