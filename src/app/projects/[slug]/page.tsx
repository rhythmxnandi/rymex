import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Connect from "@/components/sections/Connect";
import { projects } from "@/data/projects";

type ProjectPageProps = { params: { slug: string } };

export function generateStaticParams() {
  return projects.map(({ id }) => ({ slug: id }));
}

export function generateMetadata({ params }: ProjectPageProps): Metadata {
  const project = projects.find(({ id }) => id === params.slug);
  return { title: project ? `${project.name} | Rhythm Nandi` : "Project | Rhythm Nandi" };
}

export default function ProjectPage({ params }: ProjectPageProps) {
  const project = projects.find(({ id }) => id === params.slug);

  if (!project) notFound();

  return (
    <>
      <main className="min-h-screen bg-[#e5e5e5] px-4 py-6 text-[#333] sm:px-8 sm:py-8">
        <header className="mx-auto mb-8 flex justify-center sm:mb-12">
          <nav aria-label="Project navigation">
            <ul className="flex gap-5 text-sm font-semibold text-neutral-600 sm:gap-10 sm:text-base">
              <li><Link href="/" className="transition-colors hover:text-black">⌂ Home</Link></li>
              <li><Link href="/#projects" className="transition-colors hover:text-black">▣ Projects</Link></li>
              <li><Link href="/#contact" className="transition-colors hover:text-black">☎ Contact</Link></li>
            </ul>
          </nav>
        </header>

        <article className="w-full overflow-hidden rounded-2xl bg-white shadow-xl">
          <div className="grid lg:grid-cols-2">
            <section id="demo" className="min-h-[320px] overflow-hidden bg-black" aria-label={`${project.name} demo`}>
              <video
                className="h-full min-h-[320px] w-full object-cover"
                src={project.videoFile}
                autoPlay
                muted
                loop
                playsInline
                aria-label={`${project.name} product demonstration`}
              />
            </section>

            <section id="case-study" className="flex min-h-[320px] flex-col justify-center p-8 sm:p-12">
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-neutral-500">Selected project</p>
              <h1 className="mb-6 text-4xl font-bold tracking-tight text-neutral-900 sm:text-6xl">{project.name}</h1>
              <p className="max-w-xl text-sm leading-7 text-neutral-600 sm:text-base sm:leading-8">{project.description}</p>
            </section>
          </div>

          <div className="grid border-t border-neutral-200 sm:grid-cols-2">
            <a href="#demo" className="border-b border-neutral-200 px-6 py-5 text-center font-semibold transition-colors hover:bg-neutral-50 sm:border-b-0 sm:border-r">Test Figma Prototype</a>
            <a href="#case-study" className="px-6 py-5 text-center font-semibold transition-colors hover:bg-neutral-50">Read Case Study</a>
          </div>
        </article>
      </main>
      <Connect />
    </>
  );
}
