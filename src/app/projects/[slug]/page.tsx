import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/layout/Navbar";
import Connect from "@/components/sections/Connect";
import ProjectScreenGallery from "@/components/projects/ProjectScreenGallery";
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
      <main className="min-h-screen bg-[#e5e5e5] px-4 py-6 text-[#333] sm:px-8 sm:py-8 lg:min-h-0 lg:pb-16">
        <header className="relative mx-auto mb-8 h-14 sm:mb-12">
          <Navbar links={[
            { label: "Home", href: "/#home" },
            { label: "Projects", href: "/#projects" },
            { label: "Contact", href: "/#contact" },
          ]} />
          <nav aria-label="Project navigation" className="hidden">
            <ul className="flex gap-5 text-sm font-semibold text-neutral-600 sm:gap-10 sm:text-base">
              <li><Link href="/" className="transition-colors hover:text-black">⌂ Home</Link></li>
              <li><Link href="/#projects" className="transition-colors hover:text-black">▣ Projects</Link></li>
              <li><Link href="/#contact" className="transition-colors hover:text-black">☎ Contact</Link></li>
            </ul>
          </nav>
        </header>

        <article className="w-full overflow-hidden rounded-2xl bg-white shadow-xl">
          <div className="grid lg:grid-cols-2">
            <section id="demo" className="flex min-h-[320px] items-center justify-center overflow-hidden bg-black p-6 sm:p-8 lg:block lg:min-h-[440px] lg:p-0" aria-label={`${project.name} demo`}>
              <video
                className="h-auto w-full rounded-lg object-contain lg:h-full lg:min-h-[440px] lg:w-full lg:rounded-none lg:object-cover"
                src={project.videoFile}
                autoPlay
                muted
                loop
                playsInline
                aria-label={`${project.name} product demonstration`}
              />
            </section>

            <section id="case-study" className="flex min-h-[320px] flex-col justify-center p-8 sm:p-12 lg:min-h-[440px]">
              <h1 className="mb-6 text-4xl font-bold tracking-tight text-neutral-900 sm:text-6xl">{project.name}</h1>
              <p className="max-w-xl text-sm leading-7 text-neutral-600 sm:text-base sm:leading-8">{project.description}</p>
            </section>
          </div>

          <div className="grid border-t border-neutral-200 sm:grid-cols-2">
            <ProjectScreenGallery projectId={project.id} projectName={project.name} screens={project.screens} />
            <Link href={`/projects/${project.id}/about`} className="px-6 py-5 text-center font-semibold transition-colors hover:bg-neutral-50">More about the project</Link>
          </div>
        </article>
      </main>
      <Connect />
    </>
  );
}
