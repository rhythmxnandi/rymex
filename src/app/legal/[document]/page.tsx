import type { Metadata } from "next";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import Link from "next/link";

const documents = {
  "terms-and-conditions": {
    file: "Terms and conditions ui ux portfolio.txt",
    title: "Terms & Conditions",
  },
  "licensing-and-agreement": {
    file: "Licensing and agreement ui ux portfolio.txt",
    title: "Licensing & Agreement",
  },
} as const;

type DocumentSlug = keyof typeof documents;
type LegalPageProps = { params: { document: string } };

function isDocumentSlug(value: string): value is DocumentSlug {
  return value in documents;
}

function getDocumentContent(slug: DocumentSlug) {
  return readFileSync(join(process.cwd(), "tnc", documents[slug].file), "utf8")
    .replace(/\r/g, "")
    .replace(/Â©/g, "©")
    .trim();
}

function richText(text: string) {
  return text.split(/(\*\*.*?\*\*)/g).map((part, index) =>
    part.startsWith("**") && part.endsWith("**")
      ? <strong key={index} className="font-semibold text-neutral-950">{part.slice(2, -2)}</strong>
      : part,
  );
}

export function generateStaticParams() {
  return Object.keys(documents).map((document) => ({ document }));
}

export function generateMetadata({ params }: LegalPageProps): Metadata {
  if (!isDocumentSlug(params.document)) return { title: "Legal | Rhythm Nandi" };
  return { title: `${documents[params.document].title} | Rhythm Nandi` };
}

export default function LegalPage({ params }: LegalPageProps) {
  if (!isDocumentSlug(params.document)) return null;

  const content = getDocumentContent(params.document);
  const sections = content.split("\n\n").filter((section) => section !== "---");
  const title = sections.shift()?.replace(/^#\s*/, "") ?? documents[params.document].title;
  const updated = sections.shift()?.replace(/\*\*/g, "") ?? "";

  return (
    <main className="min-h-screen bg-fog text-neutral-900">
      <header className="border-b border-neutral-300 bg-black px-6 py-5 text-white sm:px-10">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-6">
          <Link href="/" className="text-sm font-bold tracking-[0.18em] transition-opacity hover:opacity-70">RHYTHM NANDI</Link>
          <Link href="/" className="text-sm text-white/70 transition-colors hover:text-white">← Back to portfolio</Link>
        </div>
      </header>

      <article className="mx-auto max-w-5xl px-4 py-12 sm:px-8 sm:py-20">
        <div className="overflow-hidden rounded-3xl bg-white shadow-[0_24px_50px_rgba(0,0,0,0.14)]">
          <div className="border-b border-neutral-200 bg-black px-7 py-9 text-white sm:px-12 sm:py-14">
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-white/60">Legal</p>
            <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">{title}</h1>
            <p className="mt-5 text-sm text-white/65">{updated}</p>
          </div>

          <div className="space-y-8 px-7 py-10 text-sm leading-7 text-neutral-600 sm:px-12 sm:py-14 sm:text-base sm:leading-8">
            {sections.map((section, index) => {
              if (section.startsWith("### ")) {
                return <h2 key={index} className="pt-3 text-xl font-bold tracking-tight text-neutral-950 sm:text-2xl">{section.replace(/^###\s*/, "")}</h2>;
              }

              const lines = section.split("\n");
              if (lines.every((line) => line.startsWith("- "))) {
                return <ul key={index} className="list-disc space-y-2 pl-5 marker:text-neutral-950">{lines.map((line) => <li key={line}>{richText(line.slice(2))}</li>)}</ul>;
              }

              return <p key={index}>{lines.map((line, lineIndex) => <span key={lineIndex}>{richText(line)}{lineIndex < lines.length - 1 && <br />}</span>)}</p>;
            })}
          </div>
        </div>
      </article>
    </main>
  );
}
