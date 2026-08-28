import {
  ArrowRight,
  Check,
  Code2,
  Database,
  FileText,
  GitBranch,
  Layers3,
  MessageSquareText,
  Search,
  ShieldCheck,
  Workflow,
} from "lucide-react";
import { type FormEvent } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import {
  bubbleControlPoints,
  bubbleFuture,
  bubbleLanding,
  bubbleQuestion,
  bubbleToday,
} from "@/content/st4ckBubbleLanding";
import {
  buildWalkthroughMailto,
  walkthroughRequest,
} from "@/content/st4ckLanding";

const appBaseUrl = (import.meta.env.VITE_ST4CK_APP_BASE_URL ?? "https://app.st4ck.io").replace(/\/$/, "");
const appHref = (path: string) => (appBaseUrl ? `${appBaseUrl}${path}` : path);
const todayIcons = [Layers3, Search, MessageSquareText];
const futureIcons = [GitBranch, Workflow, Code2];
const sourceIcons = [Workflow, Database, Search, FileText];
const inputClassName =
  "mt-2 w-full rounded-xl border border-border bg-background px-3.5 py-3 text-sm shadow-sm outline-none transition placeholder:text-muted-foreground focus:border-violet-500 focus:ring-4 focus:ring-violet-500/10";

export function BubbleAppOwnersLandingPage() {
  const handleWalkthroughRequest = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    window.location.href = buildWalkthroughMailto(new FormData(event.currentTarget));
  };

  return (
    <main className="min-h-screen overflow-x-hidden bg-background text-foreground">
      <header className="sticky top-0 z-30 border-b border-border/70 bg-background/85 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          <Link to="/" className="flex shrink-0 items-center gap-2.5 font-semibold" aria-label="ST4CK home">
            <img src="/image.png" alt="" className="h-9 w-9 rounded-md" />
            <span className="text-lg tracking-tight">st4ck</span>
          </Link>

          <nav className="hidden items-center gap-6 text-sm text-muted-foreground lg:flex" aria-label="Bubble landing page">
            <a href="#today" className="transition hover:text-foreground">Manage today</a>
            <a href="#future" className="transition hover:text-foreground">Keep the future open</a>
            <Link to="/" className="transition hover:text-foreground">For all app owners</Link>
            <Link to="/docs" className="transition hover:text-foreground">Docs</Link>
          </nav>

          <div className="flex items-center gap-2">
            <div className="hidden sm:block"><ThemeToggle /></div>
            <Button variant="ghost" size="sm" className="hidden sm:inline-flex" asChild>
              <a href={appHref("/auth")}>Sign in</a>
            </Button>
            <Button size="sm" className="rounded-full bg-violet-700 px-4 text-white hover:bg-violet-800" asChild>
              <a href="#bubble-walkthrough">
                <span className="hidden sm:inline">Talk about your Bubble app</span>
                <span className="sm:hidden">Talk to us</span>
              </a>
            </Button>
          </div>
        </div>
      </header>

      <section className="relative isolate border-b border-border/70">
        <div aria-hidden="true" className="absolute inset-x-0 top-0 -z-10 h-[36rem] bg-[radial-gradient(ellipse_at_top_right,_rgba(139,92,246,0.2),_transparent_50%),radial-gradient(ellipse_at_8%_20%,_rgba(20,184,166,0.13),_transparent_44%)] dark:bg-[radial-gradient(ellipse_at_top_right,_rgba(139,92,246,0.28),_transparent_48%),radial-gradient(ellipse_at_8%_20%,_rgba(20,184,166,0.13),_transparent_42%)]" />
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-[minmax(0,1fr)_minmax(25rem,0.85fr)] lg:px-8 lg:py-24">
          <div className="max-w-3xl">
            <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-teal-200 bg-teal-50 px-3 py-1.5 text-sm font-medium text-teal-900 dark:border-teal-400/20 dark:bg-teal-500/10 dark:text-teal-200">
              <span className="h-1.5 w-1.5 rounded-full bg-teal-500" />
              {bubbleLanding.eyebrow}
            </p>
            <h1 className="text-balance text-5xl font-semibold leading-[1.02] tracking-[-0.055em] sm:text-6xl lg:text-7xl">
              Own your <span className="text-violet-700 dark:text-violet-300">Bubble app.</span>
            </h1>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-muted-foreground sm:text-xl">
              {bubbleLanding.body}
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Button size="lg" className="rounded-full bg-violet-700 px-6 text-white hover:bg-violet-800" asChild>
                <a href="#bubble-walkthrough">
                  {bubbleLanding.primaryCta}
                  <ArrowRight className="h-4 w-4" />
                </a>
              </Button>
              <Button variant="outline" size="lg" className="rounded-full px-6" asChild>
                <a href="#future">{bubbleLanding.secondaryCta}</a>
              </Button>
            </div>
            <p className="mt-5 max-w-2xl text-sm leading-6 text-muted-foreground">
              Keep the intelligence about your app in ST4CK—not only in a Bubble editor or one developer’s head. If you ever move out of Bubble, that brain goes with you.
            </p>
          </div>

          <div className="relative mx-auto w-full max-w-[34rem]">
            <div aria-hidden="true" className="absolute -inset-4 -z-10 rounded-[2rem] bg-teal-500/10 blur-2xl" />
            <div className="rounded-[1.75rem] border border-slate-200 bg-slate-950 p-3 shadow-2xl shadow-violet-950/15 dark:border-white/10">
              <div className="rounded-[1.3rem] border border-white/10 bg-[linear-gradient(145deg,#1c3b3b_0%,#151522_52%,#10111c_100%)] p-4 text-slate-100 sm:p-5">
                <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-4">
                  <div className="flex items-center gap-2.5">
                    <img src="/image.png" alt="" className="h-8 w-8 rounded-md" />
                    <div>
                      <p className="text-sm font-semibold">Your Bubble app, in context</p>
                      <p className="text-xs text-slate-400">Ask in {bubbleQuestion.app}; ST4CK supplies the project context</p>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-300/20 bg-emerald-300/10 px-2.5 py-1 text-[11px] font-medium text-emerald-200">
                    <ShieldCheck className="h-3 w-3" />
                    Scoped access
                  </span>
                </div>

                <div className="mt-5 rounded-2xl border border-white/10 bg-white/[0.06] p-4">
                  <p className="text-xs font-medium uppercase tracking-[0.14em] text-teal-100">An owner asks in {bubbleQuestion.app}</p>
                  <p className="mt-2 text-base font-medium leading-6 text-white">“{bubbleQuestion.question}”</p>
                </div>

                <div className="mt-3 rounded-2xl border border-white/10 bg-white/[0.08] p-4">
                  <div className="flex items-center gap-2 text-sm font-medium text-white">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-teal-300 text-xs text-teal-950">S</span>
                    ST4CK connects the evidence
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {bubbleQuestion.sources.map((source, index) => {
                      const Icon = sourceIcons[index] ?? Layers3;
                      return (
                        <span key={source} className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-black/15 px-2.5 py-1.5 text-xs text-slate-200">
                          <Icon className="h-3.5 w-3.5 text-teal-200" />
                          {source}
                        </span>
                      );
                    })}
                  </div>
                </div>

                <div className="mt-3 rounded-2xl border border-cyan-200/15 bg-cyan-100/[0.07] p-3.5">
                  <p className="text-xs font-medium uppercase tracking-[0.14em] text-cyan-100">Answer</p>
                  <p className="mt-1.5 text-sm font-medium leading-5 text-white">{bubbleQuestion.answer}</p>
                  <p className="mt-2 text-xs leading-5 text-slate-400">A clearer starting point for support, investigation, or a well-scoped task.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-border/70 bg-muted/35">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <p className="text-center text-sm font-medium text-muted-foreground">Works alongside the tools your app already depends on</p>
          <div className="mt-4 flex flex-wrap justify-center gap-2.5">
            {bubbleLanding.integrations.map((integration) => (
              <span key={integration} className="rounded-full border bg-background px-4 py-2 text-sm font-medium shadow-sm">{integration}</span>
            ))}
          </div>
        </div>
      </section>

      <section id="today" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.15em] text-violet-700 dark:text-violet-300">Manage the Bubble app you have today</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-[-0.035em] sm:text-4xl">Stop managing it through fragments.</h2>
          </div>
          <p className="max-w-2xl text-lg leading-8 text-muted-foreground">
            You should not need a developer to translate every workflow, a separate dashboard to answer every data question, and a support ticket to understand every failure. ST4CK brings those pieces into one accountable product context.
          </p>
        </div>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {bubbleToday.map((item, index) => {
            const Icon = todayIcons[index] ?? Layers3;
            return (
              <article key={item.title} className="min-h-60 rounded-2xl border bg-card p-6 shadow-sm">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-100 text-teal-700 dark:bg-teal-400/10 dark:text-teal-200">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-7 text-xl font-semibold">{item.title}</h3>
                <p className="mt-3 leading-7 text-muted-foreground">{item.body}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section id="future" className="border-y border-border/70 bg-slate-950 text-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="grid gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:items-end">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.15em] text-teal-200">Keep the future open</p>
              <h2 className="mt-4 text-3xl font-semibold tracking-[-0.035em] text-white sm:text-4xl">If you ever move, your app’s brain goes with you.</h2>
            </div>
            <p className="max-w-2xl text-lg leading-8 text-slate-300">
              Moving platforms is hard enough. Losing the reasoning behind your product makes it far harder. ST4CK preserves the app’s working model so your next team can rebuild from understanding, not archaeology.
            </p>
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {bubbleFuture.map((item, index) => {
              const Icon = futureIcons[index] ?? GitBranch;
              return (
                <article key={item.title} className="rounded-2xl border border-white/10 bg-white/[0.06] p-6">
                  <Icon className="h-5 w-5 text-teal-200" />
                  <h3 className="mt-7 text-xl font-semibold text-white">{item.title}</h3>
                  <p className="mt-3 leading-7 text-slate-300">{item.body}</p>
                </article>
              );
            })}
          </div>
          <div className="mt-10 rounded-2xl border border-teal-200/15 bg-teal-300/[0.07] p-5 text-base font-medium leading-7 text-teal-50 sm:p-6">
            Bubble can be the right platform today. ST4CK makes sure it is not the only place your product’s knowledge can live tomorrow.
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="grid gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:items-start">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.15em] text-violet-700 dark:text-violet-300">Your control</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-[-0.035em] sm:text-4xl">Keep the context useful and bounded.</h2>
            <p className="mt-5 max-w-xl text-lg leading-8 text-muted-foreground">
              The point is not to give an AI the keys to everything. It is to give owners and their teams the project context they need, with the boundaries they choose.
            </p>
          </div>
          <ul className="space-y-4 rounded-[1.5rem] border bg-card p-6 shadow-sm sm:p-8">
            {bubbleControlPoints.map((point) => (
              <li key={point} className="flex items-start gap-3">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-300">
                  <Check className="h-3.5 w-3.5" />
                </span>
                <span className="leading-6 text-muted-foreground">{point}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="bubble-walkthrough" className="border-t border-border/70 bg-muted/35">
        <div className="mx-auto grid max-w-7xl gap-9 px-4 py-16 sm:px-6 lg:grid-cols-[0.82fr_1.18fr] lg:px-8 lg:py-24">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.15em] text-violet-700 dark:text-violet-300">Talk through your Bubble app</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-[-0.035em] sm:text-4xl">Bring the app you have. Keep the knowledge you need.</h2>
            <p className="mt-5 max-w-xl text-lg leading-8 text-muted-foreground">
              Tell us what you are trying to understand, support, or eventually rebuild. We will show you the right ST4CK starting point.
            </p>
          </div>

          <form className="rounded-2xl border bg-card p-5 shadow-sm sm:p-7" onSubmit={handleWalkthroughRequest}>
            <div className="grid gap-5 sm:grid-cols-2">
              {walkthroughRequest.fields.map((field) => (
                <label key={field.name} className={field.type === "textarea" ? "sm:col-span-2" : undefined} htmlFor={`bubble-walkthrough-${field.name}`}>
                  <span className="text-sm font-medium">{field.label}</span>
                  {field.type === "textarea" ? (
                    <textarea
                      id={`bubble-walkthrough-${field.name}`}
                      name={field.name}
                      required={field.required}
                      rows={field.rows}
                      placeholder={field.placeholder}
                      className={inputClassName}
                    />
                  ) : (
                    <input
                      id={`bubble-walkthrough-${field.name}`}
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
            <p className="mt-5 text-sm leading-6 text-muted-foreground">This opens your email client; it does not submit your details to ST4CK automatically.</p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Button type="submit" className="rounded-full bg-violet-700 px-5 text-white hover:bg-violet-800">
                {bubbleLanding.primaryCta}
                <ArrowRight className="h-4 w-4" />
              </Button>
              <a href={`mailto:${walkthroughRequest.submitEmail}`} className="text-sm font-medium text-muted-foreground transition hover:text-foreground">{walkthroughRequest.submitEmail}</a>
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
            <Link to="/" className="transition hover:text-foreground">For all app owners</Link>
            <Link to="/docs" className="transition hover:text-foreground">Docs</Link>
            <Link to="/privacy" className="transition hover:text-foreground">Privacy</Link>
            <Link to="/terms" className="transition hover:text-foreground">Terms</Link>
          </nav>
        </div>
      </footer>
    </main>
  );
}
