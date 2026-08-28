import {
  Activity,
  ArrowRight,
  Check,
  Code2,
  Database,
  FileText,
  Layers3,
  LockKeyhole,
  MessageSquareText,
  Search,
  ShieldCheck,
} from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import {
  buildWalkthroughMailto,
  contextSources,
  controlPoints,
  landingHero,
  heroUseCases,
  ownershipSteps,
  teamMessage,
  walkthroughRequest,
} from "@/content/st4ckLanding";

const appBaseUrl = (import.meta.env.VITE_ST4CK_APP_BASE_URL ?? "https://app.st4ck.io").replace(/\/$/, "");
const appHref = (path: string) => (appBaseUrl ? `${appBaseUrl}${path}` : path);

const stepIcons = [Layers3, MessageSquareText, ShieldCheck];
const sourceIcons = [Code2, FileText, Database, Layers3, Activity, ShieldCheck];
const heroSourceIcons = {
  "Imported code": Code2,
  "Product guides": FileText,
  "Connected data": Database,
  "Product state": Layers3,
  "Tasks and issues": Search,
} as const;
const HERO_USE_CASE_ROTATION_MS = 5_000;
const inputClassName =
  "mt-2 w-full rounded-xl border border-border bg-background px-3.5 py-3 text-sm shadow-sm outline-none transition placeholder:text-muted-foreground focus:border-violet-500 focus:ring-4 focus:ring-violet-500/10";

export function St4ckLandingPage() {
  const [activeUseCaseIndex, setActiveUseCaseIndex] = useState(0);
  const activeUseCase = heroUseCases[activeUseCaseIndex] ?? heroUseCases[0];

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;

    const intervalId = window.setInterval(() => {
      setActiveUseCaseIndex((current) => (current + 1) % heroUseCases.length);
    }, HERO_USE_CASE_ROTATION_MS);

    return () => window.clearInterval(intervalId);
  }, []);

  const handleWalkthroughRequest = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    window.location.href = buildWalkthroughMailto(new FormData(event.currentTarget));
  };

  return (
    <main className="min-h-screen overflow-x-hidden bg-background text-foreground">
      <header className="sticky top-0 z-30 border-b border-border/70 bg-background/85 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          <a href="#top" className="flex shrink-0 items-center gap-2.5 font-semibold" aria-label="ST4CK home">
            <img src="/image.png" alt="" className="h-9 w-9 rounded-md" />
            <span className="text-lg tracking-tight">st4ck</span>
          </a>

          <nav className="hidden items-center gap-6 text-sm text-muted-foreground lg:flex" aria-label="Landing page">
            <a href="#how-it-works" className="transition hover:text-foreground">How it works</a>
            <a href="#control" className="transition hover:text-foreground">Your control</a>
            <a href="#for-teams" className="transition hover:text-foreground">For teams</a>
            <Link to="/bubble" className="transition hover:text-foreground">For Bubble owners</Link>
            <Link to="/docs" className="transition hover:text-foreground">Docs</Link>
          </nav>

          <div className="flex items-center gap-2">
            <div className="hidden sm:block"><ThemeToggle /></div>
            <Button variant="ghost" size="sm" className="hidden sm:inline-flex" asChild>
              <a href={appHref("/auth")}>Sign in</a>
            </Button>
            <Button size="sm" className="rounded-full bg-violet-700 px-4 text-white hover:bg-violet-800" asChild>
              <a href={`#${walkthroughRequest.anchorId}`}>
                <span className="hidden sm:inline">Request a walkthrough</span>
                <span className="sm:hidden">Talk to us</span>
              </a>
            </Button>
          </div>
        </div>
      </header>

      <section id="top" className="relative isolate border-b border-border/70">
        <div aria-hidden="true" className="absolute inset-x-0 top-0 -z-10 h-[32rem] bg-[radial-gradient(ellipse_at_top_right,_rgba(139,92,246,0.18),_transparent_53%),radial-gradient(ellipse_at_10%_15%,_rgba(56,189,248,0.12),_transparent_45%)] dark:bg-[radial-gradient(ellipse_at_top_right,_rgba(139,92,246,0.23),_transparent_48%),radial-gradient(ellipse_at_10%_15%,_rgba(56,189,248,0.12),_transparent_43%)]" />
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-[minmax(0,1fr)_minmax(25rem,0.85fr)] lg:px-8 lg:py-24">
          <div className="max-w-3xl">
            <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-violet-200 bg-violet-50 px-3 py-1.5 text-sm font-medium text-violet-900 dark:border-violet-400/20 dark:bg-violet-500/10 dark:text-violet-200">
              <span className="h-1.5 w-1.5 rounded-full bg-violet-500" />
              {landingHero.eyebrow}
            </p>
            <h1 className="text-balance text-5xl font-semibold leading-[1.02] tracking-[-0.055em] sm:text-6xl lg:text-7xl">
              <span className="block text-violet-700 dark:text-violet-300">ST4CK.</span>
              <span className="block">{landingHero.headline}</span>
            </h1>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-muted-foreground sm:text-xl">
              {landingHero.body}
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Button size="lg" className="rounded-full bg-violet-700 px-6 text-white hover:bg-violet-800" asChild>
                <a href={`#${walkthroughRequest.anchorId}`}>
                  {landingHero.primaryCta}
                  <ArrowRight className="h-4 w-4" />
                </a>
              </Button>
              <Button variant="outline" size="lg" className="rounded-full px-6" asChild>
                <a href="#how-it-works">{landingHero.secondaryCta}</a>
              </Button>
            </div>
            <p className="mt-5 text-sm text-muted-foreground">
              {landingHero.aiAppLine} ST4CK keeps access project-scoped—not a shared production credential.
            </p>
          </div>

          <div className="relative mx-auto w-full max-w-[34rem]">
            <div aria-hidden="true" className="absolute -inset-4 -z-10 rounded-[2rem] bg-violet-500/10 blur-2xl" />
            <div className="rounded-[1.75rem] border border-slate-200 bg-slate-950 p-3 shadow-2xl shadow-violet-950/15 dark:border-white/10">
              <div className="rounded-[1.3rem] border border-white/10 bg-[linear-gradient(145deg,#24203f_0%,#151522_50%,#10111c_100%)] p-4 text-slate-100 sm:p-5">
                <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-4">
                  <div className="flex items-center gap-2.5">
                    <img src="/image.png" alt="" className="h-8 w-8 rounded-md" />
                    <div>
                      <p className="text-sm font-semibold">Your product, in context</p>
                      <p className="text-xs text-slate-400">Your favorite AI, connected to your software</p>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-300/20 bg-emerald-300/10 px-2.5 py-1 text-[11px] font-medium text-emerald-200">
                    <LockKeyhole className="h-3 w-3" />
                    Scoped access
                  </span>
                </div>

                <div className="mt-5 rounded-2xl border border-white/10 bg-white/[0.06] p-4">
                  <p className="text-xs font-medium uppercase tracking-[0.14em] text-violet-200">
                    {activeUseCase.person} asks in {activeUseCase.aiApp}
                  </p>
                  <p className="mt-2 min-h-[7.5rem] text-base font-medium leading-6 text-white sm:min-h-[5.5rem]" key={activeUseCase.label}>
                    “{activeUseCase.question}”
                  </p>
                </div>

                <div className="mt-3 rounded-2xl border border-white/10 bg-white/[0.08] p-4">
                  <div className="flex items-center gap-2 text-sm font-medium text-white">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-violet-400 text-xs text-violet-950">S</span>
                    ST4CK gives {activeUseCase.aiApp} the evidence
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {activeUseCase.sources.map((source) => {
                      const Icon = heroSourceIcons[source];

                      return (
                        <span key={source} className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-black/15 px-2.5 py-1.5 text-xs text-slate-200">
                          <Icon className="h-3.5 w-3.5 text-cyan-200" />
                          {source}
                        </span>
                      );
                    })}
                  </div>
                  <div className="mt-4 flex items-center justify-between gap-3 text-[11px] text-slate-400">
                    <span>{activeUseCase.label} · rotates every few seconds</span>
                    <div className="flex items-center gap-1.5" role="group" aria-label="Example product questions">
                      {heroUseCases.map((useCase, index) => (
                        <button
                          key={useCase.label}
                          type="button"
                          aria-label={`Show ${useCase.label} example`}
                          aria-pressed={index === activeUseCaseIndex}
                          onClick={() => setActiveUseCaseIndex(index)}
                          className={`h-2 w-2 rounded-full transition ${index === activeUseCaseIndex ? "bg-violet-300" : "bg-white/25 hover:bg-white/50"}`}
                        />
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-3 rounded-2xl border border-cyan-200/15 bg-cyan-100/[0.07] p-3.5" key={`${activeUseCase.label}-answer`}>
                  <div>
                    <p className="text-xs font-medium uppercase tracking-[0.14em] text-cyan-100">Answer</p>
                    <p className="mt-1.5 min-h-[7.5rem] text-sm font-medium leading-5 text-white sm:min-h-[6.25rem]">{activeUseCase.answer}</p>
                    <p className="mt-2 text-xs leading-5 text-slate-400">Returned in the AI app you already use, grounded in the sources you approve.</p>
                  </div>
                  <MessageSquareText className="h-5 w-5 shrink-0 text-cyan-200" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.15em] text-violet-700 dark:text-violet-300">Practical ownership</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-[-0.035em] sm:text-4xl">
              Owning the code is not enough.
            </h2>
          </div>
          <div className="max-w-2xl text-lg leading-8 text-muted-foreground">
            <p>
              If every question about your own product still begins with a support ticket, ownership is mostly on paper. ST4CK gives the client accountable for the project a direct line to the context behind it.
            </p>
            <p className="mt-4">
              It is not unrestricted access. It is useful access: the right answers, grounded in the systems you choose to connect, within the boundaries you set.
            </p>
          </div>
        </div>
      </section>

      <section id="how-it-works" className="border-y border-border/70 bg-muted/35">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.15em] text-violet-700 dark:text-violet-300">How it works</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-[-0.035em] sm:text-4xl">
              See. Ask. Act.
            </h2>
            <p className="mt-4 text-lg leading-8 text-muted-foreground">
              A simple way to move from a product question to a useful next step—without pretending every answer needs a developer in the room.
            </p>
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {ownershipSteps.map((step, index) => {
              const Icon = stepIcons[index] ?? Layers3;
              return (
                <article key={step.title} className="rounded-2xl border bg-card p-6 shadow-sm">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-100 text-violet-700 dark:bg-violet-400/10 dark:text-violet-200">
                    <Icon className="h-5 w-5" />
                  </div>
                  <p className="mt-7 text-sm font-semibold text-violet-700 dark:text-violet-300">0{index + 1}</p>
                  <h3 className="mt-2 text-xl font-semibold">{step.title}</h3>
                  <p className="mt-3 leading-7 text-muted-foreground">{step.body}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.15em] text-violet-700 dark:text-violet-300">The context behind the answer</p>
          <h2 className="mt-4 text-3xl font-semibold tracking-[-0.035em] sm:text-4xl">
            Your software, made understandable.
          </h2>
          <p className="mt-4 text-lg leading-8 text-muted-foreground">
            ST4CK is built around the sources people need to understand a live product—not a generic chat window with a vague promise.
          </p>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {contextSources.map((source, index) => {
            const Icon = sourceIcons[index] ?? Layers3;
            return (
              <article key={source.title} className="group min-h-56 rounded-2xl border border-border bg-card p-5 transition duration-200 hover:-translate-y-1 hover:border-violet-300 hover:shadow-lg hover:shadow-violet-950/5 dark:hover:border-violet-400/50">
                <Icon className="h-5 w-5 text-violet-700 dark:text-violet-300" />
                <h3 className="mt-6 text-base font-semibold leading-6">{source.title}</h3>
                <p className="mt-3 text-sm leading-6 text-muted-foreground">{source.body}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section id="control" className="border-y border-border/70 bg-slate-950 text-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8 lg:py-24">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.15em] text-violet-200">Your control</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-[-0.035em] text-white sm:text-4xl">
              Useful access, not a back door.
            </h2>
            <p className="mt-5 max-w-xl text-lg leading-8 text-slate-300">
              Clients should be able to understand the software they are responsible for. That does not mean an AI gets free rein over your systems.
            </p>
          </div>
          <div className="rounded-[1.5rem] border border-white/10 bg-white/[0.06] p-6 shadow-2xl shadow-black/20 sm:p-8">
            <p className="text-lg font-semibold text-white">Built around clear boundaries</p>
            <ul className="mt-6 space-y-4">
              {controlPoints.map((point) => (
                <li key={point} className="flex items-start gap-3 text-slate-300">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-300/15 text-emerald-200">
                    <Check className="h-3.5 w-3.5" />
                  </span>
                  <span className="leading-6">{point}</span>
                </li>
              ))}
            </ul>
            <p className="mt-7 border-t border-white/10 pt-5 text-sm leading-6 text-slate-400">
              The goal is clarity and forward motion for your product—not access for its own sake.
            </p>
          </div>
        </div>
      </section>

      <section id="for-teams" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="overflow-hidden rounded-[1.75rem] border bg-[linear-gradient(135deg,rgba(245,243,255,0.9),rgba(255,255,255,1)_50%,rgba(236,253,245,0.75))] p-7 dark:bg-[linear-gradient(135deg,rgba(76,29,149,0.18),rgba(15,23,42,0.75)_52%,rgba(6,78,59,0.12))] sm:p-10 lg:grid lg:grid-cols-[1fr_0.78fr] lg:gap-12 lg:p-14">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.15em] text-violet-700 dark:text-violet-300">{teamMessage.eyebrow}</p>
            <h2 className="mt-4 max-w-2xl text-3xl font-semibold tracking-[-0.035em] sm:text-4xl">
              {teamMessage.headline}
            </h2>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-muted-foreground">{teamMessage.body}</p>
            <p className="mt-6 text-base font-semibold text-violet-700 dark:text-violet-300">{teamMessage.tagline}</p>
            <Button variant="outline" className="mt-8 rounded-full" asChild>
              <a href={`#${walkthroughRequest.anchorId}`}>
                Talk about your team
                <ArrowRight className="h-4 w-4" />
              </a>
            </Button>
          </div>
          <ul className="mt-9 space-y-4 lg:mt-0">
            {teamMessage.points.map((point) => (
              <li key={point} className="rounded-2xl border bg-background/75 p-5 shadow-sm backdrop-blur dark:bg-slate-950/35">
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-violet-100 text-violet-700 dark:bg-violet-400/10 dark:text-violet-200">
                  <Check className="h-4 w-4" />
                </span>
                <p className="mt-4 font-medium leading-6">{point}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id={walkthroughRequest.anchorId} className="border-t border-border/70 bg-muted/35">
        <div className="mx-auto grid max-w-7xl gap-9 px-4 py-16 sm:px-6 lg:grid-cols-[0.82fr_1.18fr] lg:px-8 lg:py-24">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.15em] text-violet-700 dark:text-violet-300">Get a closer look</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-[-0.035em] sm:text-4xl">
              Make your software understandable again.
            </h2>
            <p className="mt-5 max-w-xl text-lg leading-8 text-muted-foreground">{walkthroughRequest.intro}</p>
          </div>

          <form className="rounded-2xl border bg-card p-5 shadow-sm sm:p-7" onSubmit={handleWalkthroughRequest}>
            <div className="grid gap-5 sm:grid-cols-2">
              {walkthroughRequest.fields.map((field) => (
                <label key={field.name} className={field.type === "textarea" ? "sm:col-span-2" : undefined} htmlFor={`walkthrough-${field.name}`}>
                  <span className="text-sm font-medium">{field.label}</span>
                  {field.type === "textarea" ? (
                    <textarea
                      id={`walkthrough-${field.name}`}
                      name={field.name}
                      required={field.required}
                      rows={field.rows}
                      placeholder={field.placeholder}
                      className={inputClassName}
                    />
                  ) : (
                    <input
                      id={`walkthrough-${field.name}`}
                      name={field.name}
                      type={field.type}
                      required={field.required}
                      placeholder={field.placeholder}
                      className={inputClassName}
                    />
                  )}
                </label>
              ))}
            </div>
            <p className="mt-5 text-sm leading-6 text-muted-foreground">
              This opens your email client; it does not submit your details to ST4CK automatically.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Button type="submit" className="rounded-full bg-violet-700 px-5 text-white hover:bg-violet-800">
                {landingHero.primaryCta}
                <ArrowRight className="h-4 w-4" />
              </Button>
              <a href={`mailto:${walkthroughRequest.submitEmail}`} className="text-sm font-medium text-muted-foreground transition hover:text-foreground">
                {walkthroughRequest.submitEmail}
              </a>
            </div>
          </form>
        </div>
      </section>

      <footer className="border-t border-border/70">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 px-4 py-8 text-sm text-muted-foreground sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
          <div className="flex items-center gap-2.5 text-foreground">
            <img src="/image.png" alt="" className="h-7 w-7 rounded-md" />
            <p className="font-medium">ST4CK. Own your software.</p>
          </div>
          <nav className="flex flex-wrap gap-x-5 gap-y-2" aria-label="Footer">
            <Link to="/docs" className="transition hover:text-foreground">Docs</Link>
            <Link to="/bubble" className="transition hover:text-foreground">For Bubble owners</Link>
            <Link to="/privacy" className="transition hover:text-foreground">Privacy</Link>
            <Link to="/terms" className="transition hover:text-foreground">Terms</Link>
            <a href={appHref("/auth")} className="transition hover:text-foreground">Sign in</a>
          </nav>
        </div>
      </footer>
    </main>
  );
}
