"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { projects } from "@/data/projects";
import projectsHeading from "../../../assets/Projects heading.webp";
import caseStudiesHeading from "../../../assets/Case studies heading.webp";
import virgoArtwork from "../../../assets/Virgo tile.webp";
import fenderBudArtwork from "../../../assets/FenderBud tile.webp";
import orbitPayArtwork from "../../../assets/OrbitPay tile.webp";
import vaultedArtwork from "../../../assets/Vaulted tile.webp";
import customDonutsArtwork from "../../../assets/Donut tile.webp";
import saintFlaireArtwork from "../../../assets/Saintflaire tile.webp";
import virgoLabel from "../../../assets/Virgo label.webp";
import fenderBudLabel from "../../../assets/FenderBud label.webp";
import orbitPayLabel from "../../../assets/OrbitPay label.webp";
import vaultedLabel from "../../../assets/Vaulted label.webp";
import customDonutsLabel from "../../../assets/Donut label.webp";
import saintFlaireLabel from "../../../assets/Saintflaire label.webp";

const projectArtwork: Record<(typeof projects)[number]["id"], typeof virgoArtwork> = {
  virgo: virgoArtwork,
  fenderbud: fenderBudArtwork,
  orbitpay: orbitPayArtwork,
  vaulted: vaultedArtwork,
  "custom-donuts": customDonutsArtwork,
  "saint-laire": saintFlaireArtwork,
};

const projectLabels: Record<(typeof projects)[number]["id"], typeof virgoLabel> = {
  virgo: virgoLabel,
  fenderbud: fenderBudLabel,
  orbitpay: orbitPayLabel,
  vaulted: vaultedLabel,
  "custom-donuts": customDonutsLabel,
  "saint-laire": saintFlaireLabel,
};

export default function Projects() {
  const [showCaseStudies, setShowCaseStudies] = useState(false);

  const tiles = (side: "projects" | "case-studies") => (
    <ul className="mt-6 grid grid-cols-1 gap-4 sm:mt-8 sm:grid-cols-2 sm:gap-5" aria-label={side === "projects" ? "Projects" : "Case studies"}>
      {projects.map((p) => (
        <li key={p.id}>
          {side === "projects" ? (
            <Link href={`/projects/${p.id}`} aria-label={`${p.name} project`} className="group relative block overflow-hidden rounded-xl transition-transform duration-300 hover:scale-[1.015] focus-visible:scale-[1.015]">
              <Image src={projectArtwork[p.id]} alt={`${p.name} project artwork`} className="h-auto w-full" sizes="(max-width: 640px) 100vw, (max-width: 1440px) 50vw, 720px" />
              <Image src={projectLabels[p.id]} alt="" aria-hidden="true" className="pointer-events-none absolute bottom-0 left-1/2 h-auto w-[96%] -translate-x-1/2 translate-y-full opacity-0 transition-all duration-300 ease-out group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100" />
            </Link>
          ) : (
            <a href="#" aria-label={`${p.name} case study — link coming soon`} className="group relative block overflow-hidden rounded-xl transition-transform duration-300 hover:scale-[1.015] focus-visible:scale-[1.015]">
              <Image src={projectArtwork[p.id]} alt={`${p.name} project artwork`} className="h-auto w-full" sizes="(max-width: 640px) 100vw, (max-width: 1440px) 50vw, 720px" />
              <Image src={projectLabels[p.id]} alt="" aria-hidden="true" className="pointer-events-none absolute bottom-0 left-1/2 h-auto w-[96%] -translate-x-1/2 translate-y-full opacity-0 transition-all duration-300 ease-out group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100" />
            </a>
          )}
        </li>
      ))}
    </ul>
  );

  return (
    <section id="projects" className="drop-shadow-[0_24px_30px_rgba(0,0,0,0.3)]">
      <div className="relative z-10 flex h-16 left-4 lg:left-0 translate-y-16 items-center justify-end pr-[4%] sm:translate-y-4">
        <button
          type="button"
          onClick={() => setShowCaseStudies((current) => !current)}
          aria-pressed={showCaseStudies}
          aria-label={showCaseStudies ? "Show projects" : "Show case studies"}
          className="transition-transform duration-300 hover:scale-[1.03] focus-visible:scale-[1.03]"
        >
          <Image
            src={showCaseStudies ? projectsHeading : caseStudiesHeading}
            alt={showCaseStudies ? "Projects" : "Case Studies"}
            className={showCaseStudies ? "w-[150px] -translate-x-3 -translate-y-[3px] sm:w-[185px] lg:w-[350px] lg:translate-x-0 lg:translate-y-0 lg:pt-20" : "w-[175px] -translate-x-2 -translate-y-[2px] sm:w-[185px] sm:translate-x-0 sm:translate-y-0 lg:w-[350px] lg:pt-20"}
          />
        </button>
      </div>

      <div className="[perspective:1800px]">
        <div className={`relative transition-transform duration-700 [transform-style:preserve-3d] ${showCaseStudies ? "[transform:rotateY(180deg)]" : ""}`}>
          <div className="shape-tab-left relative rounded-3xl bg-black p-4 pb-8 [backface-visibility:hidden] sm:p-8 sm:pb-12">
            <div className="relative h-12 px-2 sm:h-[64px]">
              <Image src={projectsHeading} alt="Projects" className="absolute left-2 top-1/2 h-auto w-[120px] -translate-y-1/2 sm:w-[190px]" />
            </div>
            {tiles("projects")}
          </div>

          <div className="shape-tab-left absolute inset-0 rounded-3xl bg-black p-4 pb-8 [backface-visibility:hidden] [transform:rotateY(180deg)] sm:p-8 sm:pb-12">
            <div className="relative h-12 px-2 sm:h-[64px]">
              <Image src={caseStudiesHeading} alt="Case Studies" className="absolute left-2 top-1/2 h-auto w-[150px] -translate-y-1/2 sm:w-[230px]" />
            </div>
            {tiles("case-studies")}
          </div>
        </div>
      </div>
    </section>
  );
}
