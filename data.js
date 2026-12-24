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
    compare   a before/after slider, on a second page of the project's card (optional, original games only):
              { folder, before, after, page, shots: [[name, label], ...] }
              Each shot needs <folder><name>_before.webp and <folder><name>_after.webp, same size.
    pending   true = details still to be filled in (shows no systems/story yet)

  To add a new game: copy an existing block, change the fields, save, push to GitHub.
*/

const SITE = {
  /* Client gameplay GIFs stay hidden until Revo has OK'd them in writing.
     When it has: add the client-media files to media/, then set this to true. */
  showClientMedia: true,
  name: "Samin Mohammed",
  role: "Gameplay Systems Programmer",
  intro:
    "I program the rules and logic behind games: match-3 boards, pathfinding, state machines and physics. " +
    "At Revo Interactive I have shipped 40+ HTML5 playable ads for games like Two Dots, FarmVille, Zynga Poker and Monster Legends. " +
    "I also make my own games.",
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
      "A card game where poker hands fight for you. Every row and column of your grid is a hand, and each one attacks, heals or shields on its own timer.",
    credits:
      "Made solo: design, engine setup, playtesting and release · Code written with an AI assistant (Claude) to my design · Art and audio: licensed packs",
    tech: "Cocos Creator 3.8 · TypeScript · Web",
    year: "2026",
    systems: [
      "Game rules kept separate from the engine, so the same random seed always replays the same run",
      "147 automated tests, and a bot that plays thousands of fights to check the balance",
      "While you drag a card, the table shows which hands it would make or break before you let go",
      "Hits that feel heavy: one big suit-shaped blow per hand, screen shake, and a short freeze on the last hit",
      "The pixel-art interface is drawn by code to match the card art",
      "Saves your run, with options for larger text, softer flashes and less screen shake",
    ],
    story: {
      problem:
        "The web version wouldn't start a run, and long fights slowed to 3 frames per second.",
      solution:
        "The release build compiled some code differently and broke hand detection; a test now catches that. Reusing effects instead of recreating them every frame, and repacking the card art, cut texture memory from 197 MB to 30 MB.",
    },
    play: "https://samin2o35.itch.io/hands-of-fate",
    repo: "",
    media: { cover: "media/hands-of-fate/cover.png", gif: "media/hands-of-fate/play.gif", fit: "contain" },
    compare: {
      title: "The December redesign",
      note: "After the November release I went through every screen again: bigger text, nothing hidden in drawers, and a look of its own. Drag the line to compare.",
      folder: "hof-before-after/img/",
      before: "November",
      after: "December",
      page: "hof-before-after/",
      shots: [
        ["plan", "Planning"], ["fight", "Fight"], ["forge", "Forge"], ["boss", "King"], ["title", "Title"],
        ["view", "Their table"], ["won", "Round won"], ["over", "Run over"], ["opt", "Options"], ["aces", "Aces"],
      ],
    },
  },
  {
    slug: "face-drop",
    title: "FaceDrop",
    kind: "original",
    featured: true,
    tagline:
      "A colour puzzle inspired by Fluffy Drop. Drag each hole over faces of the same colour until they all drop in. Every ten levels a new kind of face changes the rules.",
    credits:
      "Made solo: game and level design, engine setup, playtesting and release · Code written with an AI assistant (Claude) to my design · Faces: Kenney (CC0) · Sound: Helton Yan & Beto Bezerra · Music: DavidKBD",
    tech: "Cocos Creator 3.8 · TypeScript · Web",
    year: "2026",
    systems: [
      "100 levels, each generated by code and checked by a solver that plays it to the end",
      "The solver's winning moves also drive the hint hand",
      "Difficulty is measured: how often random play gets stuck on each level",
      "Eight twists, from sleepy faces to bombs and the Watcher, each added in one place so the game, solver and level generator all support it",
      "Flame effects from a single shader, with a simpler version for weaker phones",
      "A move limit from level 11, with stars for solving in fewer moves",
      "89 tests, including one that wins every level by simulated taps",
    ],
    story: {
      problem: "Making levels by hand is slow, and random boards can be impossible or far too easy.",
      solution:
        "Levels are generated in difficulty tiers. The solver plays each one, and any board it can't finish is thrown away.",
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
      "An idle restaurant game. Customers sit at a conveyor-belt bar, chefs send plates round, and upgrades bring in more money.",
    credits:
      "Made solo: design, economy balancing, engine setup, playtesting and release · Code written with an AI assistant (Claude) to my design · Art and animation: CraftPix's Hungry Bar asset pack (licensed)",
    tech: "Cocos Creator 3.8 · TypeScript · Spine · Web",
    year: "2026",
    systems: [
      "The restaurant runs as a simulation separate from the graphics: customers sit, wait for a plate, eat and pay, and chefs cook only when someone is waiting",
      "All prices and upgrade costs live in one config file: seats, chefs, dishes, extra restaurants, boosts and offline earnings",
      "A bot plays the real simulation to check how long each upgrade takes to reach",
      "Old or damaged save files get repaired instead of crashing the game",
    ],
    play: "https://samin2o35.itch.io/hungry-bar",
    repo: "",
    media: { cover: "media/hungry-bar/cover.png", gif: "media/hungry-bar/play.gif", fit: "contain" },
  },

  /* ---------------- FEATURED CLIENT WORK (systems) ---------------- */
  {
    slug: "feed-match-3",
    builds: 2,
    title: "Match-3 Engine",
    kind: "client",
    featured: true,
    client: "FarmVille 2: Country Escape",
    tagline: "A full match-3 board, plus a solver that finds hints and spots when no moves are left.",
    credits: "Sole programmer · Art & audio: Revo creative team · Design: client brief",
    tech: "Cocos Creator · TypeScript",
    year: "2025",
    systems: [
      "Finds matches in rows and columns",
      "Cascades: clear, drop, refill, then check again",
      "Swaps back a move that makes no match; new boards never start with a match",
      "The solver tries every possible swap on a copy of the board",
      "One setting turns it into the second shipped version (Winter)",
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
    tagline: "A reusable state machine that runs the whole character-creation flow, step by step.",
    credits: "Programmer: took the project over from another developer and finished it · Art & audio: Revo creative team · Design: client brief",
    tech: "Cocos Creator · TypeScript",
    year: "2025",
    systems: [
      "Each step can check whether it's allowed to start or finish",
      "Transitions wait their turn in a queue, with history, undo and redo",
      "A step can hold its own smaller state machine inside it",
      "Shipped in two versions of the playable",
    ],
    media: { cover: "media/pimd-state-machine/cover.png", gif: "media/pimd-state-machine/play.gif" },
  },
  {
    slug: "pet-rescue",
    title: "Pathfinding & Distance Fields",
    kind: "client",
    featured: true,
    client: "Two Dots — Pet Rescue",
    tagline: "Clear a path for the pet. The code finds the shortest route around walls and measures how close the player is to the goal.",
    credits: "Sole programmer · Art & audio: Revo creative team · Design: client brief",
    tech: "Cocos Creator · TypeScript",
    year: "2026",
    systems: [
      "Shortest-path search (BFS) across the board",
      "A distance map from the goal that flows around walls and blockers",
      "A score from 0 to 1 for how close the cleared area is to the goal",
      "Levels and settings loaded from config files",
    ],
    media: { cover: "media/pet-rescue/cover.png", gif: "media/pet-rescue/play.gif" },
  },
  {
    slug: "throw-merge",
    title: "Physics Merge",
    kind: "client",
    featured: true,
    client: "Monster Legends — Throw Merge",
    tagline: "Throw eggs across a table. When two matching eggs touch, they merge into a bigger one.",
    credits: "Sole programmer · Art & audio: Revo creative team · Design: client brief",
    tech: "Cocos Creator · TypeScript · 2D physics",
    year: "2026",
    systems: [
      "Uses 2D physics, with bounce, friction and weight tuned by hand",
      "The aim follows the table's perspective",
      "Merges wait in a queue, and the new egg keeps some of the old ones' speed",
      "The game only checks the lose line once eggs stop moving; harder hits sound louder",
    ],
    media: { cover: "media/throw-merge/cover.png", gif: "media/throw-merge/play.gif" },
  },
  {
    slug: "csr2-car-assembly",
    title: "3D Car Assembly",
    kind: "client",
    featured: true,
    client: "CSR2",
    tagline: "Build a car part by part, with a 3D camera the player can turn and zoom.",
    credits: "Programmer, my first 3D project: some scripts reused from another developer's earlier project, with his guidance on the 3D work · Art & audio: Revo creative team · Design: client brief",
    tech: "Cocos Creator · TypeScript · 3D",
    year: "2026",
    systems: [
      "Camera that orbits the car, with pinch-zoom and swipe, and moves smoothly at any frame rate",
      "The camera frames each part as it goes on",
      "Parts go on in order, each with its own animation",
    ],
    story: {
      problem: "An image change made in the same frame as a colour reset was quietly undone.",
      solution:
        "The engine resets image state at the end of each frame, so I moved the change one frame later.",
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
    tagline: "One connect-the-dots engine, reused for five different playables.",
    credits: "Sole programmer · Art & audio: Revo creative team · Design: client briefs",
    tech: "Cocos Creator · TypeScript",
    year: "2026",
    systems: [
      "The core handles touch, checks that dots in a chain are neighbours, and draws the line",
      "Each new game adds its own pieces: walls and safes, a monster, a timer",
      "Detects when no moves are left; boosters drop at weighted random",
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
    tagline: "Matches on the board power attacks in a turn-based fight. A second version adds a boss.",
    credits: "Sole programmer · Art & audio: Revo creative team · Design: client brief",
    tech: "Cocos Creator · TypeScript",
    year: "2025",
    systems: [
      "Enemies attack if the player waits too long",
      "Several attackers fire at once, and damage counts only when every hit has landed",
      "Health bars, hit reactions, cutscenes and dialogue",
    ],
    story: {
      problem: "The effects made the build 65 MB, against a 5 MB limit.",
      solution: "I set a size limit for every asset with the art team, and we delivered ahead of the new deadline.",
    },
    media: { cover: "media/got-legends/cover.png", gif: "media/got-legends/play.gif" },
  },

  {
    slug: "drain-the-flood",
    title: "Multi-Phase State Machine",
    kind: "client",
    featured: true,
    client: "FarmVille 3 — Drain the Flood",
    tagline: "Clear the debris, drain the water, dry the floor. Each phase uses a different touch control.",
    credits: "Sole programmer · Art & audio: Revo creative team · Design: client brief",
    tech: "Cocos Creator · TypeScript",
    year: "2025",
    systems: [
      "A state machine moves between phases; each phase knows nothing about the others",
      "Drag to collect, tap to drain, drag to dry",
      "Simple distance checks instead of a physics engine, to keep the file small",
      "One tutorial hand reused in every phase",
    ],
    media: { cover: "media/drain-the-flood/cover.png", gif: "media/drain-the-flood/play.gif" },
  },
  {
    slug: "dice-companion-mining",
    title: "Grid Mining Tools",
    kind: "client",
    featured: true,
    client: "Dice Companion — Mining",
    tagline: "Dig for gems with three tools. Each tool breaks tiles in a different shape.",
    credits: "Sole programmer · Art & audio: Revo creative team · Design: client brief",
    tech: "Cocos Creator · TypeScript",
    year: "2026",
    systems: [
      "Breaks one tile, an X shape, or a row of three",
      "Gems take up several tiles and never overlap",
      "A gem counts as found once all its tiles are uncovered",
      "The game sends a \"finished\" event, so the end screen stays separate from gameplay",
    ],
    media: { cover: "media/dice-companion-mining/cover.png", gif: "media/dice-companion-mining/play.gif" },
  },

  {
    slug: "chip-sorter",
    title: "Always-Winnable Chip Sort",
    kind: "client",
    featured: true,
    client: "Zynga Poker — Chip Sorter",
    tagline: "Sort poker chips by colour. The player can never get stuck, because every board is built to be winnable.",
    credits: "Sole programmer · Art & audio: Revo creative team · Design: client brief",
    tech: "Cocos Creator · TypeScript",
    year: "2026",
    systems: [
      "Each board starts solved and is shuffled with moves played in reverse, so it can always be solved",
      "The solver treats a stack of same-coloured chips as one block, so big boards are as fast as small ones",
      "Before a move lands, the solver checks the board can still be won, and blocks the move if not",
      "The tutorial hand shows a move from a real solution",
    ],
    story: {
      problem: "Shuffling randomly and testing each board took about 100 tries at 5 chips per colour, and found nothing at 6 or more.",
      solution:
        "I switched to building boards backwards from the solved state. A separate check confirmed all 360 test boards were solvable.",
    },
    media: { cover: "media/chip-sorter/cover.png", gif: "media/chip-sorter/play.gif" },
  },
  {
    slug: "scrabble",
    builds: 3,
    title: "Scrabble Rules (PixiJS)",
    kind: "client",
    featured: true,
    client: "Scrabble",
    tagline: "A real Scrabble board in a playable ad, against a scripted opponent. Built in PixiJS, not Cocos.",
    credits: "Sole programmer · Art & audio: Revo creative team · Design: client brief",
    tech: "PixiJS · TypeScript · Vite",
    year: "2026",
    systems: [
      "Checks each move: tiles in one line, no gaps, touching the board, and every word in the dictionary",
      "Real Scrabble scoring, including bonus squares and the seven-tile bonus",
      "Finds every legal place a word fits, and deals tiles so the scripted moves always work",
      "A blocklist stops offensive words from being accepted",
      "Drag tiles from the rack, or tap to place them",
    ],
    media: { cover: "media/scrabble/cover.png", gif: "media/scrabble/play.gif" },
  },

  /* ---------------- CATALOGUE (all other client playables) ---------------- */
  ...[
    ["Two Dots", ["Color Match", "Find Square", "Gem Odyssey", "Grandma's Recipe", "Light Up: Tree", "Light Up: Town", "Light Up: Sleigh", "Moving Box", "Narrative Story", "Special", "Suika Dots", "SVH Maze Puzzle", "Word Linker"]],
    ["Zynga Poker", ["Pot Limit Omaha", "Multi-Table Poker"]],
    ["FarmVille", ["Conveyor"]],
    ["Monster Legends", ["Addition Battle", "Sliding Puzzle"]],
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
