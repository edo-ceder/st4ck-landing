import { ArrowLeft, BookOpen, CheckCircle2 } from "lucide-react";
import { Link } from "react-router-dom";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { productDocs } from "@/content/st4ckDocs";

const sectionId = (title: string) =>
  title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export function ProductDocsPage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-30 border-b bg-background/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link to="/" className="flex items-center gap-2 text-sm font-medium">
            <ArrowLeft className="h-4 w-4" />
            st4ck
          </Link>
          <ThemeToggle />
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[280px_minmax(0,1fr)]">
          <aside className="lg:sticky lg:top-24 lg:self-start">
            <div className="border bg-card p-4">
              <div className="flex items-center gap-2 font-semibold">
                <BookOpen className="h-4 w-4 text-sky-700" />
                Documentation
              </div>
              <nav className="mt-4 grid gap-2 text-sm text-muted-foreground">
                {productDocs.sections.map((section) => (
                  <a key={section.title} href={`#${sectionId(section.title)}`} className="hover:text-foreground">
                    {section.title}
                  </a>
                ))}
              </nav>
            </div>
          </aside>

          <article>
            <p className="text-sm font-semibold uppercase tracking-wide text-sky-700">Product docs</p>
            <h1 className="mt-3 text-4xl font-semibold tracking-normal sm:text-5xl">{productDocs.title}</h1>
            <p className="mt-4 max-w-4xl text-xl leading-8 text-foreground">{productDocs.subtitle}</p>
            <p className="mt-5 max-w-4xl leading-7 text-muted-foreground">{productDocs.intro}</p>

            <div className="mt-10 grid gap-6">
              {productDocs.sections.map((section) => (
                <section id={sectionId(section.title)} key={section.title} className="scroll-mt-24 border-t pt-8">
                  <h2 className="text-2xl font-semibold tracking-normal">{section.title}</h2>
                  <p className="mt-4 max-w-4xl leading-7 text-muted-foreground">{section.body}</p>
                  <ul className="mt-5 grid gap-3">
                    {section.items.map((item) => (
                      <li key={item} className="flex gap-3 border bg-card p-4 text-sm leading-6 text-muted-foreground">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sky-700" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              ))}
            </div>
          </article>
        </div>
      </div>
    </main>
  );
}
