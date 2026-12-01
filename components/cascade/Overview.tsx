import Link from "next/link";

import {
  activity,
  cascade,
  comparison,
  comparisonEditors,
  comparisonExtra,
  comparisonNotes,
  comparisonSources,
  featureGroups,
  sampleMapCredits,
  type Cell,
} from "@/data/cascade";

export function FeatureIndex() {
  return (
    <section id="features" aria-labelledby="features-title" className="cx-rule">
      <div className="mx-auto w-full max-w-[1240px] px-5 py-20 sm:px-8 sm:py-28">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <h2 id="features-title" className="cx-display text-[2rem] leading-[1.12] sm:text-[2.6rem]">
              Everything in Cascade
            </h2>
          </div>
          <a href={cascade.docsUrl} className="cx-link text-sm">
            Read the guides in the docs
          </a>
        </div>
        <div className="mt-12 columns-1 gap-x-12 sm:columns-2 lg:columns-3">
          {featureGroups.map((group) => (
            <div key={group.title} className="mb-10 break-inside-avoid">
              <h3 className="text-[0.9375rem] font-semibold text-cx-50">{group.title}</h3>
              <ul className="mt-3 space-y-1.5 text-[0.875rem] leading-snug text-cx-400">
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ToneIcon({ tone }: { tone: Cell["tone"] }) {
  if (tone === "yes") {
    return (
      <svg viewBox="0 0 16 16" aria-hidden fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 8.5 6.5 12 13 4.5" />
      </svg>
    );
  }
  if (tone === "partial") {
    return (
      <svg viewBox="0 0 16 16" aria-hidden fill="none" stroke="currentColor" strokeWidth="1.6">
        <circle cx="8" cy="8" r="5.5" />
        <path d="M8 2.5a5.5 5.5 0 0 1 0 11Z" fill="currentColor" stroke="none" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 16 16" aria-hidden fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <path d="M4 8h8" />
    </svg>
  );
}

function CellText({ cell }: { cell: Cell }) {
  const note = cell.note ? (
    <sup className="ml-0.5 text-cx-500">
      <a href={`#compare-note-${cell.note}`} aria-label={`Note ${cell.note}`} className="hover:text-cx-100">
        {cell.note}
      </a>
    </sup>
  ) : null;
  if (!cell.tone) {
    return (
      <>
        {cell.text}
        {note}
      </>
    );
  }
  return (
    <span className="cx-tone" data-tone={cell.tone}>
      <ToneIcon tone={cell.tone} />
      <span>
        {cell.text}
        {note}
      </span>
    </span>
  );
}

export function Comparison() {
  return (
    <section id="compare" aria-labelledby="compare-title" className="cx-rule">
      <div className="mx-auto w-full max-w-[1240px] px-5 py-20 sm:px-8 sm:py-28">
        <h2 id="compare-title" className="cx-display max-w-[40rem] text-[2rem] leading-[1.12] sm:text-[2.6rem]">
          How Cascade compares
        </h2>
        <p className="cx-lead mt-6 max-w-[44rem]">
          All five editors are free, and each is good at something. This is where they differ, checked
          against each project&apos;s own download page, documentation and source on {cascade.checkedOn}.
        </p>
        <div className="mt-12 overflow-x-auto" tabIndex={0} role="region" aria-labelledby="compare-title">
          <table className="cx-compare min-w-[60rem]">
            <caption className="sr-only">
              Cascade compared with osu!stable, osu!lazer, Quaver and ArrowVortex
            </caption>
            <thead>
              <tr>
                <th scope="col">
                  <span className="sr-only">Feature</span>
                </th>
                {comparisonEditors.map((editor, i) => (
                  <th key={editor} scope="col" className={i === 0 ? "cx-us" : undefined}>
                    {editor}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {comparison.map((row) => (
                <tr key={row.label}>
                  <th scope="row">{row.label}</th>
                  {row.cells.map((cell, i) => (
                    <td key={i} className={i === 0 ? "cx-us" : undefined}>
                      <CellText cell={cell} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-8 grid gap-8 text-[0.8125rem] leading-relaxed text-cx-500 lg:grid-cols-2">
          <ol className="space-y-1.5">
            {comparisonNotes.map((note, i) => (
              <li key={i} id={`compare-note-${i + 1}`}>
                <span className="text-cx-400">{i + 1}.</span> {note}
              </li>
            ))}
            <li>{comparisonExtra}</li>
          </ol>
          <div>
            <p>Sources:</p>
            <ul className="mt-1.5 flex flex-wrap gap-x-4 gap-y-1">
              {comparisonSources.map((source) => (
                <li key={source.url}>
                  <a href={source.url} className="cx-link" rel="noopener noreferrer">
                    {source.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Activity() {
  return (
    <section id="activity" aria-labelledby="activity-title" className="cx-rule">
      <div className="mx-auto grid w-full max-w-[1240px] gap-12 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-[minmax(0,24rem)_minmax(0,1fr)] lg:gap-16">
        <div>
          <h2 id="activity-title" className="cx-display text-[2rem] leading-[1.12] sm:text-[2.6rem]">
            Built in the open, updated often
          </h2>
          <p className="cx-lead mt-6">
            Cascade is made by{" "}
            <a href={cascade.authorUrl} className="cx-link">
              sheepex_
            </a>
            , with contributions from{" "}
            <a href={cascade.contributorUrl} className="cx-link">
              kaanreal
            </a>
            . The source is public on GitHub, and bug reports, ideas and release notes go through the Discord.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={cascade.discordUrl} className="cx-btn cx-btn-ghost">
              Join the Discord
            </a>
            <a href={cascade.githubUrl} className="cx-btn cx-btn-ghost">
              Source on GitHub
            </a>
          </div>
        </div>
        <div>
          <dl className="grid gap-x-10 sm:grid-cols-2">
            {activity.map((item) => (
              <div key={item.label} className="border-t border-white/[0.08] py-6">
                <dt className="sr-only">{item.label}</dt>
                <dd>
                  <span className="block font-[family-name:var(--font-cx-display)] text-[2.25rem] font-bold leading-none text-cx-50 tabular-nums">
                    {item.value}
                  </span>
                  <span className="mt-2 block text-[0.9375rem] leading-snug text-cx-400">{item.label}</span>
                </dd>
              </div>
            ))}
          </dl>
          <p className="mt-2 text-[0.8125rem] text-cx-500">
            From the public repository on {cascade.checkedOn}.
          </p>
        </div>
      </div>
    </section>
  );
}

export function FinalCall() {
  return (
    <section aria-labelledby="start-title" className="cx-rule">
      <div className="mx-auto flex w-full max-w-[1240px] flex-col items-center px-5 py-24 text-center sm:px-8 sm:py-32">
        {/* eslint-disable-next-line @next/next/no-img-element -- static logo */}
        <img
          src="/cascade/logo-256.webp"
          alt=""
          width={112}
          height={112}
          loading="lazy"
          className="h-28 w-28 rounded-full shadow-[0_0_80px_-10px_rgb(232_104_104/0.55)]"
        />
        <h2 id="start-title" className="cx-display mt-10 text-[2.25rem] leading-[1.1] sm:text-[3rem]">
          Start mapping
        </h2>
        <p className="cx-lead mt-4 max-w-[32rem]">
          Open a sample map, an .osz you already have or a blank project. It takes one click.
        </p>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <a href={cascade.appUrl} className="cx-btn cx-btn-primary">
            Open Cascade
          </a>
          <a href={cascade.downloadUrl} className="cx-btn cx-btn-ghost">
            Download for desktop
          </a>
          <a href={cascade.discordUrl} className="cx-btn cx-btn-ghost">
            Join the Discord
          </a>
        </div>
      </div>
    </section>
  );
}

export function PageFooter() {
  return (
    <footer className="cx-rule">
      <div className="mx-auto flex w-full max-w-[1240px] flex-col gap-6 px-5 py-10 text-[0.8125rem] leading-relaxed text-cx-500 sm:px-8 lg:flex-row lg:justify-between">
        <div className="max-w-[44rem] space-y-2">
          <p>{sampleMapCredits}</p>
          <p>Cascade is an independent project. It is not affiliated with or endorsed by osu! or ppy.</p>
        </div>
        <nav aria-label="More" className="flex shrink-0 flex-wrap gap-x-5 gap-y-1">
          <Link href="/" className="cx-link">sheepex.org</Link>
          <a href={cascade.docsUrl} className="cx-link">Docs</a>
          <a href={cascade.downloadUrl} className="cx-link">Download</a>
          <a href={cascade.githubUrl} className="cx-link">GitHub</a>
        </nav>
      </div>
    </footer>
  );
}
