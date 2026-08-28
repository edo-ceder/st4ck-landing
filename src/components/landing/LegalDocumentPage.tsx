import { ArrowLeft, CheckCircle2, ScrollText } from "lucide-react";
import { Link } from "react-router-dom";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import type { LegalDocument } from "@/content/st4ckLegal";

type LegalDocumentPageProps = {
  document: LegalDocument;
};

const sectionId = (title: string) =>
  title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export function LegalDocumentPage({ document }: LegalDocumentPageProps) {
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
                <ScrollText className="h-4 w-4 text-sky-700" />
                Legal
              </div>
              <nav className="mt-4 grid gap-2 text-sm text-muted-foreground">
                {document.sections.map((section) => (
                  <a key={section.title} href={`#${sectionId(section.title)}`} className="hover:text-foreground">
                    {section.title}
                  </a>
                ))}
              </nav>
            </div>
          </aside>

          <article>
            <p className="text-sm font-medium text-muted-foreground">Effective {document.effectiveDate}</p>
            <h1 className="mt-3 text-4xl font-semibold tracking-normal sm:text-5xl">{document.title}</h1>
            <p className="mt-5 max-w-4xl leading-7 text-muted-foreground">{document.intro}</p>

            <div className="mt-10 grid gap-8">
              {document.sections.map((section) => (
                <section id={sectionId(section.title)} key={section.title} className="scroll-mt-24 border-t pt-6">
                  <h2 className="text-2xl font-semibold tracking-normal">{section.title}</h2>
                  <p className="mt-3 max-w-4xl leading-7 text-muted-foreground">{section.body}</p>
                  {section.items && (
                    <ul className="mt-5 grid gap-3">
                      {section.items.map((item) => (
                        <li key={item} className="flex gap-3 border bg-card p-4 text-sm leading-6 text-muted-foreground">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sky-700" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}
            </div>
          </article>
        </div>
      </div>
    </main>
  );
}
