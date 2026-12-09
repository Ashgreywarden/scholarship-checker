import Link from "next/link";
import { ArrowRight, Check, LockKeyhole } from "lucide-react";

const STEPS = [
  ["Tell us about you", "A short profile, one step at a time."],
  ["Understand your options", "See the best matches and the rules behind them."],
  ["Take your next step", "Apply through the official portal."],
] as const;

// No scheme counts here: the landing page makes no numeric claims about the data.
export function Landing() {
  return (
    <main id="main-content">
      {/* One lilac wash band carries the whole first viewport. */}
      <section className="band band-wash">
        <div className="band-inner grid gap-10 py-12 lg:grid-cols-[1.25fr_0.75fr] lg:gap-16 lg:py-20">
          <div>
            <h1 className="lettering motion-safe:animate-paint max-w-4xl text-[2.75rem] leading-[1.05] sm:text-6xl lg:text-7xl">
              Find scholarships that may fit you.
            </h1>
            <p className="mt-6 max-w-lg text-xl leading-relaxed text-muted">
              Answer a few questions. See support for college, understand the rules,
              and know where to apply.
            </p>

            <Link href="/profile" className="btn-primary mt-8 px-7 text-xl">
              Find my scholarships
              <ArrowRight size={22} aria-hidden="true" />
            </Link>

            <div className="mt-8 space-y-2 text-ink">
              <p className="flex items-start gap-2">
                <Check size={18} className="mt-1.5 shrink-0 text-accent" aria-hidden="true" />
                Every rule is quoted from the official source
              </p>
              <p className="flex items-start gap-2">
                <LockKeyhole size={17} className="mt-1.5 shrink-0 text-accent" aria-hidden="true" />
                No login, no name, no phone number. Your answers are saved in your browser, not on our server.
              </p>
            </div>
          </div>

          {/* The three steps painted as one strip, divided by brush hairlines. */}
          <ol className="divide-y divide-brand/30 border-y border-brand/30 self-center">
            {STEPS.map(([title, description], index) => (
              <li key={title} className="flex gap-4 py-5">
                <span aria-hidden="true" className="font-display text-4xl leading-none text-accent">
                  {index + 1}
                </span>
                <div>
                  <h2 className="font-display text-2xl leading-tight">{title}</h2>
                  <p className="mt-1 text-muted">{description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="band-inner flex flex-col gap-4 py-10 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-xl text-lg text-muted">
          A match is a starting point. The scholarship provider makes the final
          decision.
        </p>
        <Link href="/coverage" className="text-link">
          See what the data bank covers
          <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </section>
    </main>
  );
}
