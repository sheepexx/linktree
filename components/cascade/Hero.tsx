import { cascade, facts } from "@/data/cascade";

import { LoopVideo } from "./LoopVideo";
import { Picture } from "./Picture";

function ArrowIcon() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 10h11M11 5.5 15.5 10 11 14.5" />
    </svg>
  );
}

function DownloadIcon() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M10 3.5v9M6 9l4 4 4-4M4 16.5h12" />
    </svg>
  );
}

export function Nav() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/[0.06] bg-cx-950/85 backdrop-blur-md">
      <div className="mx-auto flex h-14 w-full max-w-[1240px] items-center gap-6 px-5 sm:px-8">
        <a href="#top" className="flex items-center gap-2.5 font-[family-name:var(--font-cx-display)] text-[1.0625rem] font-bold text-cx-50">
          {/* eslint-disable-next-line @next/next/no-img-element -- tiny static logo */}
          <img src="/cascade/logo-64.webp" alt="" width={28} height={28} className="h-7 w-7 rounded-full" />
          Cascade
        </a>
        <nav aria-label="On this page" className="hidden items-center gap-6 text-sm text-cx-400 md:flex">
          <a href="#playtest" className="transition-colors hover:text-cx-50">Playtest</a>
          <a href="#tools" className="transition-colors hover:text-cx-50">Tools</a>
          <a href="#features" className="transition-colors hover:text-cx-50">All features</a>
          <a href="#compare" className="transition-colors hover:text-cx-50">Compare</a>
          <a href={cascade.docsUrl} className="transition-colors hover:text-cx-50">Docs</a>
        </nav>
        <a href={cascade.appUrl} className="cx-btn cx-btn-primary ml-auto !h-9 !px-3.5 !text-sm">
          Open Cascade
        </a>
      </div>
    </header>
  );
}

export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="relative overflow-hidden">
      <div className="mx-auto w-full max-w-[1240px] px-5 pt-16 sm:px-8 sm:pt-24">
        <div className="max-w-[46rem]">
          <h1 id="hero-title" className="cx-display text-[2.6rem] leading-[1.06] sm:text-[3.75rem]">
            The osu!mania editor that runs in your browser
          </h1>
          <p className="cx-lead mt-6 max-w-[38rem] !text-[1.125rem]">
            Chart 1K to 18K, playtest with osu!lazer&apos;s rules, shape scroll velocity and check your
            map before anyone mods it. Map alone or with others, in a tab or in the desktop app.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a href={cascade.appUrl} className="cx-btn cx-btn-primary">
              Open Cascade
              <ArrowIcon />
            </a>
            <a href={cascade.downloadUrl} className="cx-btn cx-btn-ghost">
              <DownloadIcon />
              Download for desktop
            </a>
          </div>
          <p className="mt-4 text-[0.8125rem] text-cx-500">
            No account needed. Windows, macOS and Linux builds are free too.
          </p>
        </div>
      </div>

      <div className="mx-auto mt-14 w-full max-w-[1400px] px-3 sm:mt-16 sm:px-8">
        <figure>
          <LoopVideo
            eager
            minWidth={768}
            src="/cascade/hero-editor"
            label="The Cascade editor playing a 7K map: notes and long notes scroll past the judgement line while the skillset graph and waveform timeline follow the song."
            poster={
              <Picture
                name="hero"
                priority
                sizes="(min-width: 1400px) 1336px, 96vw"
                alt="The Cascade editor with the BUZZ CUTZ mapset open: eight 7K difficulties in the sidebar coloured by star rating, the Enhance difficulty on the playfield, and the skillset graph and waveform timeline along the bottom."
              />
            }
          />
          <figcaption className="cx-caption px-2 sm:px-0">
            The editor playing BUZZ CUTZ by TWC Sound Team &quot;Strike Back Squad&quot;, mapped by Blocko. It
            ships with Cascade as a sample map.
          </figcaption>
        </figure>
      </div>

      <div className="mx-auto mt-16 w-full max-w-[1240px] px-5 sm:px-8">
        <dl className="grid grid-cols-2 gap-x-8 gap-y-7 border-t border-white/[0.06] pt-8 md:grid-cols-5">
          {facts.map((fact) => (
            <div key={fact.title}>
              <dt className="font-[family-name:var(--font-cx-display)] text-[1.0625rem] font-bold text-cx-50">
                {fact.title}
              </dt>
              <dd className="mt-1 text-[0.8125rem] leading-snug text-cx-500">{fact.detail}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
