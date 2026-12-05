import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projectDetails } from "@/data/projectDetails";
import { projects } from "@/data/projects";

type ProjectAboutPageProps = { params: { slug: string } };

export function generateStaticParams() {
  return projects.map(({ id }) => ({ slug: id }));
}

export function generateMetadata({ params }: ProjectAboutPageProps): Metadata {
  const project = projects.find(({ id }) => id === params.slug);
  return { title: project ? `${project.name} | Rhythm Nandi` : "Project | Rhythm Nandi" };
}

export default function ProjectAboutPage({ params }: ProjectAboutPageProps) {
  const project = projects.find(({ id }) => id === params.slug);
  if (!project) notFound();

  const detail = projectDetails[project.id];

  return (
    <main className="min-h-screen bg-fog text-neutral-900">
      <header className="border-b border-neutral-300 bg-black px-6 py-5 text-white sm:px-10">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-6">
          <Link href="/" className="text-sm font-bold tracking-[0.18em] transition-opacity hover:opacity-70">RHYTHM NANDI</Link>
          <Link href="/" className="text-sm text-white/70 transition-colors hover:text-white">❮ Back to portfolio</Link>
        </div>
      </header>

      <article className="mx-auto max-w-5xl px-4 py-12 sm:px-8 sm:py-20">
        <div className="overflow-hidden rounded-3xl bg-white shadow-[0_24px_50px_rgba(0,0,0,0.14)]">
          <div className="border-b border-neutral-200 bg-black px-7 py-9 text-white sm:px-12 sm:py-14">
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-white/60">Project overview</p>
            <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">{project.name}</h1>
            <p className="mt-5 max-w-3xl text-sm leading-7 text-white/65 sm:text-base sm:leading-8">{detail.intro}</p>
          </div>

          <div className="space-y-10 px-7 py-10 text-sm leading-7 text-neutral-600 sm:px-12 sm:py-14 sm:text-base sm:leading-8">
            {detail.sections.map((section) => (
              <section key={section.title}>
                <h2 className="mb-4 text-xl font-bold tracking-tight text-neutral-950 sm:text-2xl">{section.title}</h2>
                <ul className="list-disc space-y-2 pl-5 marker:text-neutral-950">
                  {section.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
                </ul>
              </section>
            ))}

            <section className="border-t border-neutral-200 pt-10">
              <h2 className="mb-4 text-xl font-bold tracking-tight text-neutral-950 sm:text-2xl">{detail.closingTitle}</h2>
              <p>{detail.closing}</p>
              <p className="mt-5 font-semibold text-neutral-950">{detail.signOff}</p>
            </section>
          </div>
        </div>
      </article>
    </main>
  );
}
