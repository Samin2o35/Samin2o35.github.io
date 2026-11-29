/*
  PORTFOLIO DATA — the only file you need to edit to add or change projects.

  Each project is one object. Fields:
    slug      short id, also the media folder name: media/<slug>/
    title     display name
    kind      "original" (your own games) or "client" (work for Revo's clients)
    featured  true = gets a full card; false = small tile in the catalogue
    client    the game/franchise the playable was for (client work only)
    tagline   one sentence: what the player does
    credits   your role line (keep it exact and honest)
    tech      engine / language
    year      "2026" etc.
    systems   bullet list of the actual mechanisms (featured only)
    story     { problem, solution } — one hard problem and how it was solved (optional)
    play      public play link (originals). Leave "" for client work: those links
              and the password go in your application documents, not on this public page.
    repo      GitHub link, or ""
    media     { cover: "media/<slug>/cover.png", gif: "media/<slug>/play.gif" }
              Missing files are fine: a placeholder is drawn instead.
    pending   true = details still to be filled in (shows no systems/story yet)

  To add a new game: copy an existing block, change the fields, save, push to GitHub.
*/

const SITE = {
  name: "Samin Mohammed",
  role: "Gameplay Systems Programmer",
  intro:
    "I build the systems underneath games: match-3 engines and solvers, pathfinding, state machines and physics-driven mechanics. " +
    "At Revo Interactive I have shipped 40+ commercial HTML5 playables for games like Two Dots, FarmVille, Zynga Poker and Monster Legends, " +
    "and I make my own games on the side.",
  links: {
    itch: "https://samin2o35.itch.io",
    github: "https://github.com/Samin2o35",
    linkedin: "https://www.linkedin.com/in/samin-mohammed-b411ba233/",
    resume: "resume/Samin_Mohammed_Resume.pdf",
    email: "saminmohammed65@gmail.com",
  },
};

const PROJECTS = [
  /* ---------------- ORIGINAL GAMES (public, playable) ---------------- */
  {
    slug: "hands-of-fate",
    title: "Hands of Fate",
    kind: "original",
    featured: true,
    tagline:
      "A roguelite auto-battler where poker hands are your army: every row and column of your card grid is a hand that fights on its own timer.",
    credits:
      "Solo developer: game design, art and audio direction, engine integration, playtesting and release · Code AI-assisted (Claude) to my design · Art & audio: licensed packs",
    tech: "Cocos Creator 3.8 · TypeScript · Web",
    year: "2026",
    systems: [
      "Deterministic, seeded rules core with no engine code: the same seed replays the same run",
      "114 automated tests, plus a bot that plays thousands of fights to check balance and stalls",
      "Game feel: visible charge-up, projectiles on curved paths, hit-stop, screen shake and flinch",
      "UI generated as pixel art at runtime and packed into shared atlases",
      "Save/continue and a full settings menu",
    ],
    story: {
      problem:
        "The web build silently failed to start a run, and late fights dropped to 3 FPS.",
      solution:
        "The release build compiled array spreads into empty lists; a test now compiles the rules the same way so it can't return. Pooling effects cut per-frame churn by ~90%, and repacking the card art cut texture memory from ~78 MB to ~5 MB.",
    },
    play: "https://samin2o35.itch.io/hands-of-fate",
    repo: "",
    media: { cover: "media/hands-of-fate/cover.png", gif: "media/hands-of-fate/play.gif", fit: "contain" },
  },
  {
    slug: "face-drop",
    title: "FaceDrop",
    kind: "original",
    featured: true,
    tagline:
      "A color puzzle: drag each burning hole over faces of its color. Every ten levels a new troublemaker face changes the rules.",
    credits:
      "Solo developer: game and level design, engine integration, playtesting and release · Code AI-assisted (Claude) to my design · Faces: Kenney (CC0)",
    tech: "Cocos Creator 3.8 · TypeScript · Web",
    year: "2026",
    systems: [
      "Rules, solver, difficulty analysis and level generator in plain TypeScript with no engine code",
      "90 levels stored as one line of data each; every generated board is proven solvable by an exact solver, and the winning moves drive the hint hand",
      "Difficulty measured, not guessed: how many rounds of unlocking a board needs, and how often random play gets stuck",
      "Seven twists (sleepy faces, crates, arrow holes, keys, clingy pairs, shy faces, bombs) plug into one behaviour registry, so the game, solver and generator all pick them up at once",
      "Flames and vortices from one shader: scrolling noise cut against distance fields generated at runtime, with a low-effects fallback",
      "62 tests, including every level won by simulated touch; one project builds both the full game and a playable ad",
    ],
    story: {
      problem: "Hand-made levels don't scale, and random boards can be unsolvable or trivially easy.",
      solution:
        "Levels are generated tier by tier, each one played to the end by a solver; unproven boards are thrown away, and difficulty targets keep each tier on track.",
    },
    play: "https://samin2o35.itch.io/face-drop",
    repo: "",
    media: { cover: "media/face-drop/cover.png", gif: "media/face-drop/play.gif", fit: "contain" },
  },
  {
    slug: "hungry-bar",
    title: "Hungry Bar",
    kind: "original",
    featured: true,
    tagline:
      "An idle restaurant tycoon: customers take a seat, plates ride the conveyor belt, and every upgrade makes the bar busier.",
    credits:
      "Solo developer: game design, economy balancing, engine integration, playtesting and release · Code AI-assisted (Claude) to my design · Art & Spine animation: licensed asset pack",
    tech: "Cocos Creator 3.8 · TypeScript · Spine · Web",
    year: "2026",
    systems: [
      "The restaurant as a pure-logic simulation: customers walk in, sit, wait for a plate on the looping belt, eat and pay; chefs cook only when someone is waiting",
      "The simulation reports events each tick, and the view just animates them",
      "Full idle economy from one config file: seat, price and speed upgrades, chef hiring, dish levels, multiple restaurants, XP, boosts and offline earnings",
      "A greedy bot plays the real simulation to time each milestone and check the balance",
      "Version-tolerant saves that repair old or damaged data instead of crashing",
    ],
    play: "https://samin2o35.itch.io/hungry-bar",
    repo: "",
    media: { cover: "media/hungry-bar/cover.png", gif: "media/hungry-bar/play.gif", fit: "contain" },
  },

  /* ---------------- FEATURED CLIENT WORK (systems) ---------------- */
  {
    slug: "feed-match-3",
    title: "Match-3 Engine",
    kind: "client",
    featured: true,
    client: "FarmVille 2: Country Escape",
    tagline: "A complete match-3 core with a solver that drives both hints and deadlock detection.",
    credits: "Sole programmer · Art & audio: Revo creative team · Design: client brief",
    tech: "Cocos Creator · TypeScript",
    year: "2025",
    systems: [
      "Run-length match detection across rows and columns",
      "Cascade loop: destroy, gravity compaction, refill, re-check",
      "Swap validation with rollback; boards generated with no starting matches",
      "Grid-cloning solver tests every possible swap to find hints and detect deadlock",
      "One flag turns it into a second shipped variant (Winter)",
    ],
    media: { cover: "media/feed-match-3/cover.png", gif: "media/feed-match-3/play.gif" },
  },
  {
    slug: "pimd-state-machine",
    builds: 2,
    title: "Hierarchical State Machine",
    kind: "client",
    featured: true,
    client: "Party in My Dorm",
    tagline: "A generic, typed state machine that ran a full multi-step character-creation flow.",
    credits: "Programmer (team of 2) · Art & audio: Revo creative team · Design: client brief",
    tech: "Cocos Creator · TypeScript",
    year: "2025",
    systems: [
      "Stack-based push / pop / change with async guarded enter and exit",
      "Serialized transition queue, history, undo and redo",
      "Used hierarchically: one state owns its own nested state machine",
      "Shipped in two iterations of the game",
    ],
    media: { cover: "media/pimd-state-machine/cover.png", gif: "media/pimd-state-machine/play.gif" },
  },
  {
    slug: "pet-rescue",
    title: "Pathfinding & Distance Fields",
    kind: "client",
    featured: true,
    client: "Two Dots — Pet Rescue",
    tagline: "Dig a route to the pet: BFS routing that understands walls and scores progress toward the goal.",
    credits: "Sole programmer · Art & audio: Revo creative team · Design: client brief",
    tech: "Cocos Creator · TypeScript",
    year: "2026",
    systems: [
      "BFS shortest path with parent-pointer reconstruction",
      "Multi-source goal distance field flowing around walls and blockades",
      "A 0–1 proximity metric that scores how close the dug area is to the goal",
      "Level builder and config system",
    ],
    media: { cover: "media/pet-rescue/cover.png", gif: "media/pet-rescue/play.gif" },
  },
  {
    slug: "throw-merge",
    title: "Physics Merge",
    kind: "client",
    featured: true,
    client: "Monster Legends — Throw Merge",
    tagline: "Launch eggs across a table; matching eggs merge on contact, Suika-style.",
    credits: "Sole programmer · Art & audio: Revo creative team · Design: client brief",
    tech: "Cocos Creator · TypeScript · 2D physics",
    year: "2026",
    systems: [
      "Built on the 2D physics engine with tunable damping, bounce, friction and density",
      "Perspective-tilted launcher whose aim angle follows the table",
      "Deferred merge queue with a grace period and momentum inheritance",
      "Lose-line check that waits for pieces to settle; impact-scaled sound",
    ],
    media: { cover: "media/throw-merge/cover.png", gif: "media/throw-merge/play.gif" },
  },
  {
    slug: "csr2-car-assembly",
    title: "3D Car Assembly",
    kind: "client",
    featured: true,
    client: "CSR2",
    tagline: "Assemble a car part by part with a fully controllable 3D camera.",
    credits: "Programmer (team of 2) · Art & audio: Revo creative team · Design: client brief",
    tech: "Cocos Creator · TypeScript · 3D",
    year: "2026",
    systems: [
      "Orbital camera with framerate-independent smoothing, pinch-zoom and swipe-orbit",
      "Camera auto-frames each part; behaviour and input are separate controllers",
      "Stage-gated assembly with code-authored attach animations",
    ],
    story: {
      problem: "A sprite swap made in the same frame as a colour reset silently reverted.",
      solution:
        "Traced it to the engine flushing sprite state at the end of the frame, and deferred the swap by one frame.",
    },
    media: { cover: "media/csr2-car-assembly/cover.png", gif: "media/csr2-car-assembly/play.gif" },
  },
  {
    slug: "two-dots-engine",
    builds: 5,
    title: "One Engine, Five Games",
    kind: "client",
    featured: true,
    client: "Two Dots",
    tagline: "A reusable connect-the-dots engine that shipped five different playables.",
    credits: "Sole programmer · Art & audio: Revo creative team · Design: client briefs",
    tech: "Cocos Creator · TypeScript",
    year: "2026",
    systems: [
      "Core: hit-testing, adjacency-validated colour chains, live line rendering",
      "Variants added as modules: walls and safes, a monster, timers, 6-connect",
      "Deadlock detection and a weighted-random booster system",
      "Shipped as Remove All Dots, Steal the Diamonds, Monster Stop, IQ Test and February Concept",
    ],
    media: { cover: "media/two-dots-engine/cover.png", gif: "media/two-dots-engine/play.gif" },
  },
  {
    slug: "got-legends",
    builds: 2,
    title: "Match-3 Combat",
    kind: "client",
    featured: true,
    client: "Game of Thrones: Legends",
    tagline: "Matches power attacks in a turn-based fight, with a boss variant and cutscenes.",
    credits: "Sole programmer · Art & audio: Revo creative team · Design: client brief",
    tech: "Cocos Creator · TypeScript",
    year: "2025",
    systems: [
      "Turn system where enemies attack if the player stalls",
      "Multi-attacker projectile choreography that resolves damage when every hit lands",
      "Health and damage systems with hurt feedback; cutscene and dialogue sequencing",
    ],
    story: {
      problem: "The effects pushed the build to 65 MB against a 5 MB limit.",
      solution: "Worked with the art team to set a size budget for every asset, and delivered ahead of the new deadline.",
    },
    media: { cover: "media/got-legends/cover.png", gif: "media/got-legends/play.gif" },
  },

  {
    slug: "drain-the-flood",
    title: "Multi-Phase State Machine",
    kind: "client",
    featured: true,
    client: "FarmVille 3 — Drain the Flood",
    tagline: "Clear debris, drain the flood, dry the floor: three phases, three different touch mechanics.",
    credits: "Sole programmer · Art & audio: Revo creative team · Design: client brief",
    tech: "Cocos Creator · TypeScript",
    year: "2025",
    systems: [
      "Callback-driven state machine; each phase is unaware of the others",
      "Three input models: drag-to-collect, tap-to-drain, drag-to-dry",
      "Distance-based hit detection instead of physics colliders, to save file size",
      "One reusable tutorial hand-hint shared across every phase",
    ],
    media: { cover: "media/drain-the-flood/cover.png", gif: "media/drain-the-flood/play.gif" },
  },
  {
    slug: "dice-companion-mining",
    title: "Grid Mining Tools",
    kind: "client",
    featured: true,
    client: "Dice Companion — Mining",
    tagline: "Dig for gems with three tools, each breaking the grid in a different pattern.",
    credits: "Sole programmer · Art & audio: Revo creative team · Design: client brief",
    tech: "Cocos Creator · TypeScript",
    year: "2026",
    systems: [
      "Three area-of-effect break patterns: single tile, X-shape and row of three",
      "Multi-tile gems placed by distance without overlapping",
      "Reveal detection once every tile of a gem is uncovered",
      "Completion sent as an event, so gameplay never references the end screen",
    ],
    media: { cover: "media/dice-companion-mining/cover.png", gif: "media/dice-companion-mining/play.gif" },
  },

  /* ---------------- CATALOGUE (all other client playables) ---------------- */
  ...[
    ["Two Dots", ["Color Match", "Find Square", "Gem Odyssey", "Grandma's Recipe", "Light Up", "Moving Box", "Narrative Story", "Special", "Suika Dots", "SVH Maze Puzzle", "Word Linker"]],
    ["Zynga Poker", ["Pot Limit Omaha", "Chip Sorter", "Multi-Table Poker"]],
    ["FarmVille", ["Conveyor"]],
    ["Monster Legends", ["Addition Battle", "Sliding Puzzle"]],
    ["Scrabble", ["2 Letter Words", "Daily Ritual", "Guess the Monster"]],
    ["Dice Companion", ["Minigame: Dice Roll"]],
    ["Dragon City", ["Coin Mechanic"]],
    ["Words With Friends", ["Power Wash"]],
    ["Enchanted Inn", ["Egg Sort"]],
    ["MoneyTime", ["Cash Slither", "Dollar Dash", "Darts", "Scratch Card"]],
  ].flatMap(([client, titles]) =>
    titles.map((t) => ({
      slug: (client + "-" + t).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, ""),
      title: t,
      kind: "client",
      featured: false,
      client,
      media: {},
    }))
  ),
];
