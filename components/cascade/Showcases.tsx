import type { ReactNode } from "react";

import { LoopVideo } from "./LoopVideo";
import { Picture } from "./Picture";

function Shell({
  id,
  title,
  children,
  className = "",
}: {
  id: string;
  title: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`cx-rule ${className}`}>
      <div className="mx-auto w-full max-w-[1240px] px-5 py-20 sm:px-8 sm:py-28">
        <h2 id={`${id}-title`} className="cx-display max-w-[40rem] text-[2rem] leading-[1.12] sm:text-[2.6rem]">
          {title}
        </h2>
        {children}
      </div>
    </section>
  );
}

function Points({ items }: { items: readonly ReactNode[] }) {
  return (
    <ul className="cx-points mt-8">
      {items.map((item, i) => (
        <li key={i}>{item}</li>
      ))}
    </ul>
  );
}

export function Mapping() {
  return (
    <Shell id="mapping" title="Everything you reach for while you chart">
      <div className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,26rem)_minmax(0,1fr)] lg:gap-14">
        <div>
          <p className="cx-lead">
            Place notes on any snap from 1/1 to 1/16 or off the grid, switch between Note, Hold and Select
            with <span className="whitespace-nowrap"><kbd className="cx-key">Q</kbd>,</span> and change a
            selection with one key: mirror, reverse,
            shuffle, halve or double its spacing. Keep another difficulty open beside yours and jump
            anywhere from the map overview.
          </p>
          <Points
            items={[
              "Undo history, clipboard history and saved pattern presets",
              "Copy a pattern as an image to share it in chat",
              <>
                Any action by name from the command palette,{" "}
                <span className="whitespace-nowrap">
                  <kbd className="cx-key">Ctrl</kbd> + <kbd className="cx-key">K</kbd>
                </span>
              </>,
              "Colour notes by snap to spot a stray one at a glance",
            ]}
          />
        </div>
        <figure>
          <div className="cx-frame">
            <Picture
              name="reference"
              sizes="(min-width: 1240px) 740px, (min-width: 1024px) 60vw, 94vw"
              alt="Two Onus Regulus difficulties side by side in Cascade: Conqueror Of The Universe being edited on the left and Judgmental Obliteration shown as a reference on the right."
            />
          </div>
          <figcaption className="cx-caption">
            The reference view: the 4K Extreme of Onus Regulus beside its 4K Extra.
          </figcaption>
        </figure>
      </div>
    </Shell>
  );
}

export function Playtest() {
  return (
    <Shell id="playtest" title="Press F5. You are playing it.">
      <div className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,24rem)] lg:gap-14">
        <figure className="order-2 lg:order-1">
          <LoopVideo
            src="/cascade/playtest"
            label="A Cascade playtest on autoplay: a 4K chart scrolling with the combo, judgements, accuracy, density graph and hit error bar on screen."
            poster={
              <Picture
                name="playtest-poster"
                sizes="(min-width: 1240px) 760px, (min-width: 1024px) 62vw, 94vw"
                alt="A Cascade playtest of Onus Regulus on autoplay at 100% accuracy, with run stats, judgement counts, a density graph and the hit error bar."
              />
            }
          />
          <figcaption className="cx-caption">
            Autoplay on Onus Regulus by Ludicin, mapped by uL-. Recorded in Cascade.
          </figcaption>
        </figure>
        <div className="order-1 lg:order-2">
          <p className="cx-lead">
            Cascade plays the chart you are editing from the playhead, judged the way osu!lazer judges
            osu!mania: hit windows from the map&apos;s OD, note lock and its long note rules. Press{" "}
            <kbd className="cx-key">F5</kbd> again and you are back where you stopped.
          </p>
          <Points
            items={[
              "Combo, accuracy, unstable rate, a hit error bar and a density graph",
              "Autoplay, with an optional human timing model and physical limits based on the dan courses",
              "Practice at 0.75x to 2x, with hit windows that scale with the rate",
              "A HUD editor to arrange all of it over a live preview",
            ]}
          />
        </div>
      </div>
    </Shell>
  );
}

export function Difficulty() {
  return (
    <Shell id="difficulty" title="See which seconds decide the rating">
      <p className="cx-lead mt-6 max-w-[42rem]">
        Star rating, max pp and Etterna&apos;s MSD skillsets update as you place notes. The graph above the
        timeline swaps between the skillsets and osu!&apos;s star rating, and tells you how much of the
        rating each moment of the song provides.
      </p>
      <figure className="mt-12">
        <div className="cx-frame">
          <Picture
            name="graph-peak"
            sizes="(min-width: 1240px) 1176px, 94vw"
            alt="Cascade's star rating graph across BUZZ CUTZ, with a tooltip at 4:41 reading 8.66 stars here, 8.43 overall, and that the moment makes up 12.4% of the rating."
          />
        </div>
        <figcaption className="cx-caption">
          The hardest stretch of BUZZ CUTZ [Master]: 8.66 stars here, and 12.4% of the whole rating.
        </figcaption>
      </figure>
      <figure className="mt-8">
        <LoopVideo
          controls="below"
          src="/cascade/graph-swap"
          label="The difficulty graph turning from coloured skillset bars into the star rating line and back."
          poster={
            <Picture
              name="graph-swap-poster"
              sizes="(min-width: 1240px) 1176px, 94vw"
              alt="The skillset graph: bars coloured by the skillset that leads each moment of the song."
            />
          }
        />
        <figcaption className="cx-caption pr-12">Onus Regulus [Conqueror Of The Universe], swapping between skillsets and star rating.</figcaption>
      </figure>

      <div className="mt-20 grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)] lg:items-center lg:gap-16">
        <figure className="order-2 mx-auto w-full max-w-[34rem] lg:order-1">
          <div className="cx-frame">
            <Picture
              name="aimod"
              sizes="(min-width: 1024px) 544px, 92vw"
              alt="An AiMod report for the BUZZ CUTZ mapset: a readiness score of 69 out of 100, a score for each of the eight difficulties, and warnings with timestamps."
            />
          </div>
        </figure>
        <div className="order-1 lg:order-2">
          <h3 className="cx-display text-[1.5rem] leading-tight">AiMod, before the modders</h3>
          <p className="cx-lead mt-4">
            A readiness score out of 100 for every difficulty, findings sorted into criteria, guidelines,
            patterns, compose, timing and metadata, and a timestamp on each one that jumps straight to it.
            Patterns are compared with 1,152 ranked difficulties.
          </p>
          <p className="mt-4 text-[0.9375rem] leading-relaxed text-cx-500">
            It points at things worth a second look. It does not replace a modder or an official review.
          </p>
        </div>
      </div>
    </Shell>
  );
}

export function ScrollVelocity() {
  return (
    <Shell id="sv" title="Draw SV instead of typing it">
      <div className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,26rem)_minmax(0,1fr)] lg:items-start lg:gap-16">
        <div>
          <p className="cx-lead">
            Take a range from the playhead or two bookmarks, then hold one speed, drag a curve with keyframes
            and easing presets, or generate stutter. A graph compares the scroll rate before and after and
            says how many points will change, before anything is applied.
          </p>
          <dl className="mt-8 grid grid-cols-[auto_1fr] gap-x-6 gap-y-3 text-[0.9375rem]">
            <dt className="font-semibold text-cx-100">Constant</dt>
            <dd className="text-cx-400">One speed across the range</dd>
            <dt className="font-semibold text-cx-100">Curve</dt>
            <dd className="text-cx-400">Keyframes, handles and presets such as sine in-out</dd>
            <dt className="font-semibold text-cx-100">Stutter</dt>
            <dd className="text-cx-400">Generated stutter SV</dd>
            <dt className="font-semibold text-cx-100">Normalize</dt>
            <dd className="text-cx-400">Even out the points already there</dd>
            <dt className="font-semibold text-cx-100">Remove</dt>
            <dd className="text-cx-400">Clear a range</dd>
          </dl>
          <p className="mt-8 text-[0.9375rem] leading-relaxed text-cx-500">
            Preview SV during playback, or switch to osu!&apos;s BPM-scaled scroll so freezes and teleports
            look the way they will in game.
          </p>
        </div>
        <figure className="mx-auto w-full max-w-[44rem]">
          <div className="cx-frame">
            <Picture
              name="sv-curve"
              sizes="(min-width: 1240px) 700px, (min-width: 1024px) 56vw, 94vw"
              alt="The Curve tab of Cascade's SV editor: a range from 1:05 to 1:07, an eased curve between two keyframes, and an Apply SV button."
            />
          </div>
        </figure>
      </div>
    </Shell>
  );
}

const SKINS = [
  { name: "skin-default", title: "Default", alt: "A 4K section of Onus Regulus in Cascade's default look." },
  { name: "skin-kaan", title: "Kaan - Green", alt: "The same section with the Kaan - Green skin: round green notes and ring receptors." },
  { name: "skin-rskin", title: "R Skin v3.0 (Bars)", alt: "The same section with R Skin v3.0 (Bars): flat white and blue bars." },
] as const;

export function Skins() {
  return (
    <Shell id="skins" title="Your skin, laid out the way osu! lays it out">
      <p className="cx-lead mt-6 max-w-[44rem]">
        Drop in an .osk and Cascade reads its skin.ini: stage, keys, notes, hold bodies, hit lighting,
        combo, judgements and the ranking screen, placed with osu!stable&apos;s layout. The editor draws the
        same stage, so what you place is what you play.
      </p>
      <div className="mt-12 grid grid-cols-3 gap-3 sm:gap-5">
        {SKINS.map((skin) => (
          <figure key={skin.name}>
            <div className="cx-frame">
              <Picture name={skin.name} sizes="(min-width: 1240px) 380px, 31vw" alt={skin.alt} />
            </div>
            <figcaption className="mt-3 text-[0.8125rem] text-cx-400 sm:text-sm">{skin.title}</figcaption>
          </figure>
        ))}
      </div>
      <p className="cx-caption">
        One moment of Onus Regulus in three looks. Kaan - Green and R Skin v3.0 (Bars) come with Cascade.
      </p>
    </Shell>
  );
}

const TOGETHER = [
  {
    title: "Live edits",
    text: "Each person's cursor and playhead show on your playfield. If the live connection drops, changes keep arriving through a slower, durable path.",
  },
  {
    title: "Comments",
    text: "A comments sidebar on the map, with unread counts and notifications for invitations.",
  },
  {
    title: "Cloud projects",
    text: "Maps, settings and two skin slots follow your account to any device, next to your local projects.",
  },
  {
    title: "Share links",
    text: "Anyone with the link can play a preview of any difficulty, open the map in Cascade or download the .osz.",
  },
] as const;

export function Together() {
  return (
    <Shell id="together" title="Map with your GD partner, live">
      <div className="mt-8 grid gap-12 lg:grid-cols-[minmax(0,26rem)_minmax(0,1fr)] lg:gap-16">
        <div>
          <p className="cx-lead">
            Log in with osu! or Discord and invite people by osu! username, as editors or viewers. Their edits
            arrive while they make them, and the difficulty list shows who is working on which difficulty.
          </p>
          <p className="mt-6 text-[0.9375rem] leading-relaxed text-cx-500">
            Collaboration, cloud saves and share links need an account. Everything else on this page works
            without one.
          </p>
        </div>
        <dl className="grid gap-x-10 sm:grid-cols-2">
          {TOGETHER.map((item) => (
            <div key={item.title} className="border-t border-white/[0.08] py-6">
              <dt className="font-[family-name:var(--font-cx-display)] text-[1.125rem] font-bold text-cx-50">
                {item.title}
              </dt>
              <dd className="mt-2 text-[0.9375rem] leading-relaxed text-cx-400">{item.text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Shell>
  );
}

const FORMATS = [
  { game: "osu!mania", files: ".osu, .osz", open: "Yes", save: "Yes" },
  { game: "StepMania and Etterna", files: ".sm, .ssc", open: "Yes", save: ".sm" },
  { game: "Quaver", files: ".qp, .qua", open: "Yes", save: ".qp" },
  { game: "Malody", files: ".mcz, .mc", open: "Yes", save: ".mcz" },
  { game: "osu! skins", files: ".osk", open: "Yes", save: "No" },
] as const;

export function Files() {
  return (
    <Shell id="tools" title="Opens what you have, exports what you need">
      <div className="mt-8 grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-16">
        <div className="min-w-0">
          <p className="cx-lead">
            Every format goes through the same project, so Cascade doubles as a converter. Paste an osu!
            beatmap link to open a mapset from a mirror, or open an Etterna pack folder and pick a song.
          </p>
          <div className="mt-8 overflow-x-auto">
          <table className="cx-compare">
            <caption className="sr-only">Chart and skin formats Cascade opens and saves</caption>
            <thead>
              <tr>
                <th scope="col">Game</th>
                <th scope="col">Files</th>
                <th scope="col">Opens</th>
                <th scope="col">Saves</th>
              </tr>
            </thead>
            <tbody>
              {FORMATS.map((row) => (
                <tr key={row.game}>
                  <th scope="row" className="!static !min-w-0 !bg-transparent">{row.game}</th>
                  <td className="font-mono text-[0.8125rem]">{row.files}</td>
                  <td>{row.open}</td>
                  <td>{row.save}</td>
                </tr>
              ))}
            </tbody>
          </table>
          </div>
        </div>
        <div className="min-w-0">
          <figure>
            <div className="cx-frame">
              <Picture
                name="map-card"
                sizes="(min-width: 1240px) 560px, (min-width: 1024px) 46vw, 94vw"
                alt="A Map Card for BUZZ CUTZ [Master]: 8.43 stars, MSD 20.33 with chordstream on top, and BPM, length, note, long note, NPS and OD/HP figures."
              />
            </div>
          </figure>
          <h3 className="cx-display mt-8 text-[1.5rem] leading-tight">Map Card</h3>
          <p className="mt-3 text-[0.9375rem] leading-relaxed text-cx-400">
            A 1600 px image of a difficulty&apos;s stats and MSD skillsets for your osu! description or
            Discord, with presets, layouts, accent colours and an optional hosted link that stays the same
            when you update it.
          </p>
        </div>
      </div>

      <div className="mt-20 grid gap-10 lg:grid-cols-[minmax(0,22rem)_minmax(0,1fr)] lg:items-center lg:gap-14">
        <div>
          <h3 className="cx-display text-[1.5rem] leading-tight">Pack Creator</h3>
          <p className="mt-3 text-[0.9375rem] leading-relaxed text-cx-400">
            Combine mania maps into a single .osz pack for local play: a shared title and creator, rate
            labels such as x1.2 or DT, and the difficulty name built the way you choose for each entry.
          </p>
        </div>
        <figure>
          <div className="cx-frame">
            <Picture
              name="pack-creator"
              sizes="(min-width: 1240px) 800px, (min-width: 1024px) 64vw, 94vw"
              alt="Pack Creator with ten difficulties from three sample mapsets, the selected entry's song name, rate, OD and HP, and the pack settings."
            />
          </div>
        </figure>
      </div>
    </Shell>
  );
}

const PLATFORMS = [
  {
    title: "In the browser",
    text: "Nothing to install and no account needed. Projects save in your browser, with crash recovery and a backup every few minutes.",
  },
  {
    title: "On the desktop",
    text: "Windows, macOS and Linux. Projects mirrored to Documents/Cascade, the last 20 autosaves of each map, file associations and signed updates.",
  },
  {
    title: "With osu! on Windows",
    text: "Save straight into osu!'s Songs folder, open the map selected in osu!, use your installed skins and play through WASAPI exclusive audio.",
  },
  {
    title: "On a phone",
    text: "A touch layout with Move, Note, Select and Erase, pinch to zoom, and sheets for difficulties, stats and the timeline.",
  },
] as const;

export function Anywhere() {
  return (
    <Shell id="anywhere" title="In a tab, on your desktop or on your phone">
      <div className="mt-12 grid items-start gap-12 md:grid-cols-[minmax(0,17.5rem)_minmax(0,1fr)] md:gap-16">
        <figure className="mx-auto w-full max-w-[17.5rem] drop-shadow-[0_28px_48px_rgb(0_0_0/0.6)]">
          <Picture
            name="phone-editor"
            sizes="280px"
            className="block h-auto w-full"
            alt="Cascade on an iPhone 15 Pro Max: a 4K chart filling the screen, the waveform, playback controls and the Move, Note, Select and Erase tools."
          />
        </figure>
        <dl className="grid gap-x-10 sm:grid-cols-2">
          {PLATFORMS.map((item) => (
            <div key={item.title} className="border-t border-white/[0.08] py-6">
              <dt className="font-[family-name:var(--font-cx-display)] text-[1.125rem] font-bold text-cx-50">
                {item.title}
              </dt>
              <dd className="mt-2 text-[0.9375rem] leading-relaxed text-cx-400">{item.text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Shell>
  );
}

export function Workspace() {
  return (
    <Shell id="workspace" title="Arrange the editor around how you map">
      <p className="cx-lead mt-6 max-w-[46rem]">
        Drag the top bar, playback bar, difficulty list, graph and timeline to any edge, move or hide the
        widgets in the playfield&apos;s corners, pick an accent and background colour and rebind single-key
        shortcuts. The interface comes in five languages, scales to your screen and has a performance mode
        for older machines.
      </p>
      <figure className="mt-12">
        <div className="cx-frame">
          <Picture
            name="arrange"
            sizes="(min-width: 1240px) 1176px, 94vw"
            alt="Cascade's Arrange panels mode: the top bar, playback bar, difficulty list, difficulty info, skillset graph, timeline and corner widgets each show a drag handle and a visibility toggle."
          />
        </div>
        <figcaption className="cx-caption">Arrange panels: every panel and corner widget can be dragged or hidden.</figcaption>
      </figure>
    </Shell>
  );
}
