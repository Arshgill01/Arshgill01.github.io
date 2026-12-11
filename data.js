// Single-source-of-truth verified portfolio data for Arshdeep Singh (Arshgill01)
// Synced with GitHub API (2026-12-11) and arshgill01.github.io/rl-environments/ (v6)
window.PORTFOLIO_DATA = {
  name: "Arshdeep Singh",
  handle: "Arshgill01",
  role: "Systems & Applied AI Engineer",
  location: "Mohali, India",
  email: "arshgill6120@gmail.com",
  github: "https://github.com/Arshgill01",
  twitter: "https://x.com/clasher11102",
  rlUrl: "https://arshgill01.github.io/rl-environments/",
  chromeStore: "https://chromewebstore.google.com/detail/amlobigbjldbogimakmfndkdaekcdbkf",
  updated: "Dec 2026",

  // RL Environments (synced 1:1 with arshgill01.github.io/rl-environments/ v6)
  rlSummary: {
    totalTasks: 55,
    scoredTasks: 52,
    qualitativeProbes: 3,
    domains: 28,
    liveRange: "24.4–30.9%",
    staticDrift: "0.000",
    staticMutants: "33/33",
    desklineMutants: "122/122",
    featured: [
      { id: "tsgate", name: "tsgate", lang: "TS 5.8", spec: "TS 5.8, 253 tsc tests, 6/6 mutants", score: 24.37, shown: "24.37%", status: "hold", lane: "high", note: "Opus 5.5 hi · n=1, 253 tsc tests, 6/6 mutants" },
      { id: "typegate3", name: "typegate3", lang: "Python 3.12", spec: "Python 3.12 + .pyi, 137 tests, 7/7 mutants, mypy 48.45%", score: 30.89, shown: "30.89%", status: "hold", lane: "high", note: "Opus 5.5 hi · n=1, 137 tests, 7/7 mutants, mypy 48.45%" },
      { id: "rustgate2", name: "rustgate2", lang: "Rust", score: 36.70, shown: "36.70%", status: "cand", lane: "med", note: "Sol 6.2 med retro · 283 rustc UI tests, 6/6 mutants" },
      { id: "gogate2", name: "gogate2", lang: "Go 1.23", score: 42.57, shown: "42.57%", status: "cand", lane: "med", note: "Sol 6.2 med retro · 171 go/types suites, 6/6 mutants" },
      { id: "tscheck2", name: "tscheck2", lang: "TS", score: 62.60, rangeMin: 40.05, shown: "62.60%", status: "med", lane: "high", note: "Opus 5.5 hi break · Astra hi 40.05%, superseded by tsgate" },
      { id: "deskline3", name: "Deskline 3", lang: "IMAP/SMTP", score: 63.1, shown: "63.1%", status: "med", lane: "high", regrade: true, note: "Archived V12 regrade · 385 checks, 122/122 mutants" }
    ],
    // Exact 46 scored retired tasks from rl-environments v6 (77.4–100%)
    retiredScores: [
      77.4, 79.0, 81.1, 81.6, 82.7, 86.0, 86.1, 87.1, 87.1, 87.7,
      88.1, 90.3, 91.0, 91.7, 92.9, 93.9, 94.4, 94.8, 95.0, 96.7,
      96.7, 97.1, 97.2, 97.9, 98.0, 98.1, 98.9, 99.2, 99.7, 99.8,
      100, 100, 100, 100, 100, 100, 100, 100, 100, 100,
      100, 100, 100, 100, 100, 100
    ]
  },

  // Live GitHub contributions calendar (GraphQL contributionsCollection, 2025-12-07 to 2026-12-11)
  contrib: {
    startDate: "2025-12-07",
    endDate: "2026-12-11",
    rangeLabel: "Dec 2025 – Dec 2026",
    total: 4759,
    counts: [
      0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,0,2,8,1,16,10,10,0,4,2,1,1,1,2,2,24,12,1,2,1,1,1,0,20,3,0,1,1,7,1,0,0,1,3,1,12,0,31,3,1,1,3,1,0,0,1,1,0,1,0,27,1,18,10,1,0,6,6,1,7,1,2,0,1,0,0,1,1,10,2,8,1,15,13,2,1,3,4,1,0,1,1,0,7,3,28,15,29,1,12,17,12,0,4,39,1,1,9,69,0,1,19,47,13,5,1,14,7,32,1,29,5,1,28,47,6,20,17,10,13,9,1,6,19,2,9,0,1,15,8,2,10,12,1,10,39,3,6,3,1,1,77,40,66,63,76,26,3,7,37,22,76,2,1,0,1,0,84,29,38,4,78,35,59,76,3,1,1,33,0,23,32,1,1,4,5,11,0,1,0,5,17,62,12,14,16,4,5,4,3,3,3,0,3,19,13,33,7,24,20,8,17,6,0,1,1,3,40,1,6,6,0,0,16,6,2,71,87,47,35,79,13,22,28,24,43,137,64,93,55,135,108,7,3,1,1,6,1,33,21,0,1,0,1,0,1,0,6,19,13,169,10,2,1,6,5,50,5,16,3,0,7,29,0,1,9,0,1,0,4,10,8,1,0,1,0,6,1,4,4,0,46,2,34,13,1,12,14,1,4,0,1,2,12,20,44,13,9,13,3,11,28,20,2,5,12,3,3,6,7,19,3,9,4,12,45,17,7,5,3,6,15,4,3,9,4,4,6,5,6,4,22,14,4,8,14,5,15,20,8,14,22,10,8,42,6,8,2,30,6,3
    ]
  },

  // Verified external merged PRs (17 + 8 + 6 + 2 + 2 + 1 + 5 = 41 exact)
  ossRepos: [
    {
      repo: "cachix/devenv",
      merged: 17,
      lang: "Rust / Nix",
      url: "https://github.com/cachix/devenv/pulls?q=is%3Apr+author%3AArshgill01+is%3Amerged",
      summary: "Process manager reuse across tasks, quiet/--no-tui lifecycle streaming, shell-env PATH assembly, and alternate-screen Ctrl-Alt input preservation.",
      highlights: [
        { num: 3166, title: "fix: keep PATH exports on their own line in shell-env.sh", url: "https://github.com/cachix/devenv/pull/3166" },
        { num: 3152, title: "fix(tasks): reuse running process manager across tasks", url: "https://github.com/cachix/devenv/pull/3152" },
        { num: 3147, title: "fix(tasks): start enable=false processes pulled in as @completed deps", url: "https://github.com/cachix/devenv/pull/3147" },
        { num: 3135, title: "shell: preserve application Ctrl-Alt input in alternate screen", url: "https://github.com/cachix/devenv/pull/3135" }
      ]
    },
    {
      repo: "omnigent-ai/omnigent",
      merged: 8,
      lang: "Rust / Python",
      url: "https://github.com/omnigent-ai/omnigent/pulls?q=is%3Apr+author%3AArshgill01+is%3Amerged",
      summary: "Native sub-agent cancellation routing, stale terminal recovery before model switches, provider model overrides, and harness benchmark integrity.",
      highlights: [
        { num: 6385, title: "fix(claude-native): pass provider model overrides to Claude", url: "https://github.com/omnigent-ai/omnigent/pull/6385" },
        { num: 5919, title: "fix(runner): route native sub-agent cancel through stop registry", url: "https://github.com/omnigent-ai/omnigent/pull/5919" },
        { num: 5917, title: "fix(harness-bench): don't mark model_override SUPPORTED when unused", url: "https://github.com/omnigent-ai/omnigent/pull/5917" }
      ]
    },
    {
      repo: "CALLE-AI (3 repos)",
      merged: 6,
      lang: "TypeScript / Docs",
      url: "https://github.com/search?q=org%3ACALLE-AI+author%3AArshgill01+is%3Apr+is%3Amerged&type=pullrequests",
      summary: "Cursor plugin nested result parsing, exact-ref identifier write-gate skill, webhook contract updates, and docs redirects.",
      highlights: [
        { num: 129, title: "fix(cursor-plugin): read get_call_run fields from result{}", url: "https://github.com/CALLE-AI/call-e-integrations/pull/129" },
        { num: 673, title: "feat(skills): add exact-ref identifier write-gate skill", url: "https://github.com/CALLE-AI/awesome-phone-call-agents/pull/673" }
      ]
    },
    {
      repo: "google-labs-code/design.md",
      merged: 2,
      lang: "TypeScript",
      url: "https://github.com/google-labs-code/design.md/pulls?q=is%3Apr+author%3AArshgill01+is%3Amerged",
      summary: "DTCG typography token emission and flat-vs-grouped token collision linting.",
      highlights: [
        { num: 177, title: "fix(dtcg): emit required typography lineHeight and letterSpacing", url: "https://github.com/google-labs-code/design.md/pull/177" },
        { num: 150, title: "feat(linter): detect token name collisions for flat vs grouped keys", url: "https://github.com/google-labs-code/design.md/pull/150" }
      ]
    },
    {
      repo: "matt1398/claude-devtools",
      merged: 2,
      lang: "TypeScript",
      url: "https://github.com/matt1398/claude-devtools/pulls?q=is%3Apr+author%3AArshgill01+is%3Amerged",
      summary: "Git worktree session discovery and sidebar recency alignment with file updates.",
      highlights: [
        { num: 193, title: "fix: align session sidebar recency with file updates", url: "https://github.com/matt1398/claude-devtools/pull/193" },
        { num: 191, title: "fix(discovery): list sessions from git worktrees", url: "https://github.com/matt1398/claude-devtools/pull/191" }
      ]
    },
    {
      repo: "acryldata/mcp-server-datahub",
      merged: 1,
      lang: "Python",
      url: "https://github.com/acryldata/mcp-server-datahub/pulls?q=is%3Apr+author%3AArshgill01+is%3Amerged",
      summary: "Distinguishing deployment-gated tools in server logs for the official DataHub MCP server.",
      highlights: [
        { num: 196, title: "fix: distinguish deployment-gated tools in logs", url: "https://github.com/acryldata/mcp-server-datahub/pull/196" }
      ]
    }
  ],
  ossOtherCount: 5,
  ossOtherNote: "3 collaborator repos (college-admission\u00a03, nebula\u00a01, SynapseBot\u00a01)",

  // Selected Systems & ML Projects (excluding RL Environments & CUIMS Clear, showcased in Flagship Proof band)
  projects: [
    {
      id: "triage",
      name: "Multimodal AI Triage Assistant",
      year: "2026",
      stack: ["Python", "PyTorch", "LightGBM", "Rust / Axum", "ClinicalBERT", "SHAP"],
      metric: "90% acc · 100% ESI-1 recall (197 MIMIC-IV-ED + 1K synth) · 12★",
      url: "https://github.com/Arshgill01/Multimodal-AI-Triage-Assistant",
      summary: "Five-class Emergency Severity Index model fusing vitals, ClinicalBERT notes, and ResNet-50 imagery via PCA-compressed late fusion (768→10 text, 2048→5 vision), ChromaDB RAG, and SHAP attribution over a Rust/Axum LightGBM FFI server."
    },
    {
      id: "whyvec",
      name: "WhyVec",
      year: "2026",
      stack: ["Rust", "LLVM", "Counterfactual Bisect"],
      metric: "Clang 21 · rustc 1.96.1 · LLVM 22 fixtures",
      url: "https://github.com/Arshgill01/whyvec",
      summary: "Causal compiler debugger executing controlled counterfactuals over recorded LLVM toolchains, targets, and flags to isolate which minimal alias or trip-count assumption flipped a vectorization decision."
    },
    {
      id: "manifest",
      name: "Manifest",
      year: "2026",
      stack: ["Python", "Ollama", "Pydantic", "OS Sandboxing"],
      metric: "3rd Place · Hacktoberfest Hack Day Chandigarh",
      url: "https://github.com/Arshgill01/manifest",
      summary: "Local coding-agent harness pairing a 4B Ollama model with teacher-authored, permission-manifested repair routines validated against separate regression gates with automatic rollback when offline context degrades."
    },
    {
      id: "gridq",
      name: "GridQ",
      year: "2026",
      stack: ["Python", "LightGBM", "HiGHS LP/MPC", "Arduino UNO Q"],
      metric: "100% offline · 22 tests · 3★",
      url: "https://github.com/Arshgill01/GridQ",
      summary: "Offline campus microgrid optimizer protecting a clinic power floor. Forecasts load with quantile LightGBM and solves a deterministic 15-minute HiGHS LP/MPC loop locally on edge hardware with zero cloud dependency."
    },
    {
      id: "clipboard",
      name: "ClipboardItem",
      year: "2026",
      stack: ["Swift", "SwiftUI", "AppKit", "Apple Vision", "CryptoKit"],
      metric: "AES-GCM Keychain · Homebrew Cask",
      url: "https://github.com/Arshgill01/ClipboardItem",
      summary: "Keyboard-first macOS clipboard manager storing text, images, and files in AES-GCM storage keyed via macOS Keychain, with off-main-thread Vision OCR indexing, deduplication, and configurable retention."
    }
  ],

  experience: [
    {
      org: "HackerRank",
      role: "Technical Contributor (Contract)",
      period: "Nov 2026 – Present",
      bullets: [
        "Onboarded to SWE RL Gym: brownfield web-app task authoring and deterministic verifiers.",
        "AI coding-session evaluation, trajectory labeling, and C++ assessment defect review (each 1 of 20 selected contractors)."
      ],
      tags: ["SWE RL Gym", "AI Eval", "C++", "Brownfield Web"]
    }
  ],

  honors: [
    { date: "Oct 2026", title: "1st Place — Hack-O-Octo 4.0", detail: "GDG on Campus, Chandigarh University (team)" },
    {
      date: "Aug–Oct 2026",
      title: "HackerRank Orchestrate — Top 1% (3×)",
      detail: "8th/3,062\u00a0(Sep\u00a0·\u00a00.26%) · 11th/4,090\u00a0(Oct\u00a0·\u00a00.27%) · 16th/1,983\u00a0(Aug\u00a0·\u00a00.81%)",
      kpiTitle: "HackerRank Orchestrate",
      kpiValue: "Top 1% ×3",
      ranks: ["8th/3,062", "11th/4,090", "16th/1,983"]
    },
    { date: "Oct 2026", title: "3rd Place — Hacktoberfest Hack Day Chandigarh", detail: "Awarded for Manifest (sandboxed local coding-agent harness)" },
    { date: "2026", title: "3× Feedback Prize Winner", detail: "Splunk Agentic Ops · Reddit Games with a Hook · Auth0 for AI Agents" },
    { date: "2025", title: "Top 50 Finalist — Octopus Hackathon S1", detail: "Shortlisted from 900+ participants worldwide" },
    { date: "2024", title: "Top 5 — Think Fusion (Engineer's Day)", detail: "40+ competing teams" }
  ],

  // CUIMS Clear Chrome Web Store + Firefox AMO telemetry (verified from Dec 2026 developer dashboards)
  cuimsTelemetry: {
    version: "v1.1.0",
    activeUsers: 304,
    activeAsOf: "Dec 8, 2026",
    avgWeekly: 287,
    avgWindow: "Nov 9–Dec 8, 2026",
    growthPct: "+69.5%",
    growthNote: "vs prior 30d",
    rating: "5.0",
    cwsRatings: 18,
    amoRatings: 3,
    bundleKb: 262,
    testsPassing: 383,
    captchaAccuracy: "530/530",
    // Real calendar dates (day offset from 2026-10-22 for true non-distorted time axis)
    weeklySeries: [
      { iso: "2026-10-22", d: "Oct 22", u: 168 }, { iso: "2026-10-23", d: "Oct 23", u: 184 },
      { iso: "2026-10-24", d: "Oct 24", u: 188 }, { iso: "2026-10-25", d: "Oct 25", u: 182 },
      { iso: "2026-10-26", d: "Oct 26", u: 191 }, { iso: "2026-10-27", d: "Oct 27", u: 207 },
      { iso: "2026-10-28", d: "Oct 28", u: 206 }, { iso: "2026-10-29", d: "Oct 29", u: 203 },
      { iso: "2026-10-30", d: "Oct 30", u: 198 }, { iso: "2026-10-31", d: "Oct 31", u: 201 },
      { iso: "2026-11-02", d: "Nov 02", u: 207 }, { iso: "2026-11-04", d: "Nov 04", u: 228 },
      { iso: "2026-11-06", d: "Nov 06", u: 236 }, { iso: "2026-11-08", d: "Nov 08", u: 238 },
      { iso: "2026-11-10", d: "Nov 10", u: 232 }, { iso: "2026-11-12", d: "Nov 12", u: 239 },
      { iso: "2026-11-14", d: "Nov 14", u: 262 }, { iso: "2026-11-16", d: "Nov 16", u: 282 },
      { iso: "2026-11-18", d: "Nov 18", u: 288 }, { iso: "2026-11-20", d: "Nov 20", u: 290 }
    ],
    osBreakdown: [
      { label: "Windows", pct: 84 },
      { label: "macOS", pct: 12 },
      { label: "Linux / Other", pct: 4 }
    ],
    regionBreakdown: [
      { label: "India", pct: 80 },
      { label: "United States", pct: 20 }
    ]
  },

  stack: [
    { group: "Languages", items: ["Python", "Rust", "C/C++", "TypeScript", "JavaScript", "Swift", "SQL"] },
    { group: "ML & Eval", items: ["PyTorch", "LightGBM", "Transformers", "Ollama", "SHAP", "ChromaDB", "MCP"] },
    { group: "Systems & Web", items: ["Axum", "FastAPI", "React", "Next.js", "SwiftUI", "AppKit", "WebExtensions"] },
    { group: "Infra & Test", items: ["PostgreSQL", "SQLite", "Docker", "Linux", "Nix", "pytest", "Playwright"] }
  ]
};
