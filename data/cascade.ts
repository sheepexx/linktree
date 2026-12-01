/**
 * Everything the Cascade page says, in one place.
 *
 * Every claim here is about what Cascade (or another editor) does today and
 * was checked against Cascade's own source and README, or the other editors'
 * documentation and source, on the date below. Keep it that way: update the
 * facts and `checkedOn` together, and never add a statistic, quote or user
 * count that is not real.
 */

export const cascade = {
  name: "Cascade",
  appUrl: "https://cascade.sheepex.net/",
  downloadUrl: "https://cascade.sheepex.net/download",
  docsUrl: "https://cascade.sheepex.net/docs",
  githubUrl: "https://github.com/sheepexx/cascade",
  discordUrl: "https://discord.gg/zczMegSvgG",
  authorUrl: "https://osu.ppy.sh/users/26699280",
  contributorUrl: "https://github.com/kaanreal",
  pageUrl: "https://sheepex.org/cascade/",
  checkedOn: "1 December 2026",
} as const;

/** Development activity, read from the public repository on `checkedOn`. */
export const activity = [
  { value: "577", label: "commits since the first one on 18 June 2026" },
  { value: "32", label: "commits in November 2026 alone" },
  { value: "1.2.492", label: "the version that was live when this page was written" },
  { value: "5", label: "interface languages: English, German, Russian, Simplified Chinese and Brazilian Portuguese" },
] as const;

/**
 * Images on the page: each was captured from the running editor and encoded
 * at the listed widths as AVIF and WebP into /cascade/.
 */
export const images = {
  hero: { width: 1920, height: 1200, widths: [960, 1440, 1920] },
  "playtest-poster": { width: 1920, height: 1200, widths: [960, 1440, 1920] },
  "graph-peak": { width: 2720, height: 404, widths: [1000, 1600, 2400] },
  "graph-swap-poster": { width: 1632, height: 54, widths: [1632] },
  aimod: { width: 1344, height: 1908, widths: [600, 900, 1300] },
  "sv-curve": { width: 1344, height: 1216, widths: [600, 900, 1300] },
  "map-card": { width: 1444, height: 778, widths: [720, 1080, 1440] },
  "skin-default": { width: 1200, height: 1528, widths: [420, 840] },
  "skin-kaan": { width: 1200, height: 1528, widths: [420, 840] },
  "skin-rskin": { width: 1200, height: 1528, widths: [420, 840] },
  "pack-creator": { width: 2560, height: 1400, widths: [960, 1440, 1920] },
  reference: { width: 3200, height: 2000, widths: [960, 1440, 1920] },
  "phone-editor": { width: 1530, height: 3036, widths: [400, 800] },
  arrange: { width: 3200, height: 2000, widths: [960, 1440, 1920] },
  timing: { width: 1344, height: 1152, widths: [600, 900, 1300] },
} as const;

export type ImageName = keyof typeof images;

/** The short facts under the hero. */
export const facts = [
  { title: "1K to 18K", detail: "Every key count osu!mania supports" },
  { title: "F5 to playtest", detail: "Judged with osu!lazer's mania rules" },
  { title: "Live collaboration", detail: "Shared edits, cursors and comments" },
  { title: "Four ecosystems", detail: "osu!, StepMania and Etterna, Quaver, Malody" },
  { title: "Browser and desktop", detail: "Windows, macOS, Linux and phones" },
] as const;

export type FeatureGroup = { title: string; items: readonly string[] };

/** The complete feature overview, grouped the way a mapper looks for things. */
export const featureGroups: readonly FeatureGroup[] = [
  {
    title: "Editing",
    items: [
      "1K to 18K charts with rice and long notes",
      "Snap from 1/1 to 1/16, or place freely",
      "Note, Hold and Select tools (Q to switch)",
      "Cut, copy, paste and an undo history",
      "Mirror, reverse, shuffle, halve or double spacing",
      "Drag notes across lanes with a swap preview",
      "Clipboard history you can drag onto the chart",
      "Reference view of another difficulty beside yours",
      "Map overview of the whole chart in strips",
      "Waveform over the lanes (W) and colour by snap",
      "Copy a pattern as a PNG to share it",
    ],
  },
  {
    title: "Timing and audio",
    items: [
      "Red and green points, kiai and bookmarks",
      "Tap tempo and automatic BPM detection",
      "Metronome and offset nudges of 1, 5 or 10 ms",
      "Shift all timing, optionally moving notes with it",
      "Audio offset calibration with a click track",
      "Pitch-preserving slowdown to 25%, or hold S",
      "Trim brackets and fades applied on export",
      "Loop between two bookmarks",
    ],
  },
  {
    title: "Scroll velocity",
    items: [
      "Constant SV over a range",
      "Curves with keyframes and easing presets",
      "Generated stutter SV",
      "Normalize or remove existing points",
      "Before and after preview of the scroll rate",
      "Preview SV during playback",
      "Optional osu!-style BPM-scaled scroll for gimmicks",
    ],
  },
  {
    title: "Playtest",
    items: [
      "F5 from the playhead, F5 back to the editor",
      "osu!lazer's hit windows, note lock and long note rules",
      "Autoplay, with an optional human timing model",
      "Physical limits modelled on the dan courses",
      "Unstable rate, hit error bar, density graph",
      "HUD editor over a live autoplay preview",
      "Practice rates from 0.75x to 2x",
      "Rebindable lane keys and quick restart",
    ],
  },
  {
    title: "Checks and stats",
    items: [
      "AiMod with a ranking readiness score per difficulty",
      "Findings with clickable timestamps",
      "Pattern statistics against 1,152 ranked difficulties",
      "Export validation and duplicate note removal",
      "Resnap to the nearest valid divisor",
      "Star rating and max pp while you map",
      "MSD skillsets from Etterna's MinaCalc (4K, 6K, 7K)",
      "Star rating graph across the song",
      "NPS, long note share and notes per column",
    ],
  },
  {
    title: "Files and sharing",
    items: [
      ".osu and .osz in and out",
      ".sm in and out, .ssc in",
      ".qp sets in and out, .qua in",
      ".mcz sets in and out, .mc in",
      "osu! skins (.osk), including stage art",
      "Open an osu! beatmap link directly",
      "Etterna and StepMania pack folders",
      "Pack Creator for multi-map .osz packs",
      "Map Card images for your description",
      "Rate changer that writes a new difficulty",
      "Full LN, Full RC and crop to brackets",
    ],
  },
  {
    title: "Accounts and collaboration",
    items: [
      "Log in with osu! or Discord",
      "Cloud projects and synced settings",
      "Live editing with cursors and playheads",
      "Comments with unread counts",
      "Public share links with a playable preview",
      "Private and public pattern presets",
      "Profiles, friends and private messages",
      "Mapping time per day, map and difficulty",
    ],
  },
  {
    title: "Desktop app",
    items: [
      "Windows, macOS and Linux builds",
      "Projects mirrored to Documents/Cascade",
      "The last 20 autosaves of every map",
      "File associations and signed updates",
      "Discord status",
      "Windows: save straight into osu!'s Songs folder",
      "Windows: open the map selected in osu!",
      "Windows: installed osu! skins and WASAPI audio",
    ],
  },
  {
    title: "Interface",
    items: [
      "Arrange panels on any edge of the editor",
      "Move the corner widgets or hide them",
      "Accent and background colours",
      "Command palette (Ctrl+K)",
      "Rebindable single-key shortcuts",
      "Interface scale and a performance mode",
      "Colourblind-friendly lane colours",
      "Touch layout for phones",
      "Crash recovery and automatic backups",
    ],
  },
];

export type Cell = { text: string; tone?: "yes" | "no" | "partial"; note?: number };
export type ComparisonRow = { label: string; cells: readonly [Cell, Cell, Cell, Cell, Cell] };

export const comparisonEditors = ["Cascade", "osu!stable", "osu!lazer", "Quaver", "ArrowVortex"] as const;

/**
 * Where the editors differ. Each cell is what the editor's own download page,
 * documentation or source showed on `checkedOn`; see `comparisonSources`.
 */
export const comparison: readonly ComparisonRow[] = [
  {
    label: "Runs in a web browser",
    cells: [
      { text: "Yes, nothing to install", tone: "yes" },
      { text: "No", tone: "no" },
      { text: "No", tone: "no" },
      { text: "No", tone: "no" },
      { text: "No", tone: "no" },
    ],
  },
  {
    label: "Desktop",
    cells: [
      { text: "Windows, macOS, Linux", tone: "yes" },
      { text: "Windows", tone: "partial", note: 1 },
      { text: "Windows, macOS, Linux", tone: "yes" },
      { text: "Windows, macOS, Linux", tone: "yes" },
      { text: "Windows, macOS, Linux", tone: "yes" },
    ],
  },
  {
    label: "Phones and tablets",
    cells: [
      { text: "Touch editing in the browser", tone: "yes" },
      { text: "No", tone: "no" },
      { text: "The game runs on iOS and Android", tone: "partial" },
      { text: "No", tone: "no" },
      { text: "No", tone: "no" },
    ],
  },
  {
    label: "Key counts",
    cells: [
      { text: "1K to 18K" },
      { text: "1K to 18K with co-op" },
      { text: "1K to 18K with dual stages" },
      { text: "1K to 10K" },
      { text: "Dance and pump styles, custom styles" },
    ],
  },
  {
    label: "Chart formats",
    cells: [
      { text: "osu!, StepMania, Etterna, Quaver, Malody" },
      { text: "osu!" },
      { text: "osu!" },
      { text: "Quaver, with imports from osu!, StepMania and Malody", note: 2 },
      { text: "StepMania, DWI, osu!" },
    ],
  },
  {
    label: "Playtest from the editor",
    cells: [
      { text: "F5, judged with osu!lazer's rules, autoplay", tone: "yes" },
      { text: "Test mode with autoplay", tone: "yes" },
      { text: "Test gameplay", tone: "yes" },
      { text: "Test play", tone: "yes" },
      { text: "Dancing Bot preview, no judgements", tone: "partial" },
    ],
  },
  {
    label: "SV generators (curves, stutter)",
    cells: [
      { text: "Built in, with a preview", tone: "yes" },
      { text: "Place points by hand", tone: "no" },
      { text: "Place points by hand", tone: "no" },
      { text: "Through Lua plugins", tone: "partial" },
      { text: "No", tone: "no" },
    ],
  },
  {
    label: "Automated map checks",
    cells: [
      { text: "AiMod with a readiness score", tone: "yes" },
      { text: "AiMod", tone: "yes" },
      { text: "Verify tab", tone: "yes" },
      { text: "AutoMods", tone: "yes" },
      { text: "No", tone: "no" },
    ],
  },
  {
    label: "Live collaboration",
    cells: [
      { text: "Yes, with cursors and comments", tone: "yes" },
      { text: "No", tone: "no" },
      { text: "No", tone: "no" },
      { text: "No", tone: "no", note: 3 },
      { text: "No", tone: "no" },
    ],
  },
  {
    label: "Cloud saves across devices",
    cells: [
      { text: "Yes, with an account", tone: "yes" },
      { text: "No", tone: "no" },
      { text: "No", tone: "no" },
      { text: "No", tone: "no" },
      { text: "No", tone: "no" },
    ],
  },
  {
    label: "Submit to the game's servers",
    cells: [
      { text: "No, it exports files for that", tone: "no" },
      { text: "Yes", tone: "yes" },
      { text: "Yes", tone: "yes" },
      { text: "Yes", tone: "yes" },
      { text: "No", tone: "no" },
    ],
  },
  {
    label: "Price",
    cells: [{ text: "Free" }, { text: "Free" }, { text: "Free" }, { text: "Free" }, { text: "Free" }],
  },
];

export const comparisonNotes = [
  "osu!stable is offered for Windows; ppy's download page links a separate guide for macOS players.",
  "Quaver's map library reads osu!, StepMania and Malody charts and converts them on import.",
  "Shared live editing is an open feature request on Quaver's issue tracker.",
] as const;

export const comparisonExtra =
  "osu!stable also has a storyboard editor (its Design tab), which Cascade does not have.";

export const comparisonSources = [
  { label: "osu! download page", url: "https://osu.ppy.sh/home/download" },
  { label: "osu! wiki: Test mode", url: "https://osu.ppy.sh/wiki/Client/Beatmap_editor/Test_mode" },
  { label: "osu! wiki: AiMod", url: "https://osu.ppy.sh/wiki/Client/Beatmap_editor/AiMod" },
  { label: "osu! wiki: Song setup", url: "https://osu.ppy.sh/wiki/Client/Beatmap_editor/Song_setup" },
  { label: "osu!lazer source and platforms", url: "https://github.com/ppy/osu" },
  { label: "Quaver source", url: "https://github.com/Quaver/Quaver" },
  { label: "Quaver live editing request", url: "https://github.com/Quaver/Quaver/issues/4074" },
  { label: "ArrowVortex source and releases", url: "https://github.com/uvcat7/ArrowVortex" },
] as const;

/** Credits for the sample maps that appear in the screenshots. */
export const sampleMapCredits =
  "The screenshots and clips use sample maps that ship with Cascade: BUZZ CUTZ by TWC Sound Team \"Strike Back Squad\" (mapped by Blocko), Onus Regulus by Ludicin (mapped by uL-), Galaxy Collapse by Kurokotei (mapped by Mat) and Sendan Life (katagiri Bootleg) by Remo Prototype (mapped by tyrcs).";
