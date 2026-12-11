"use client";

import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { useEffect, useRef, useState } from "react";
import { projects } from "@/data/projects";
import projectsHeading from "../../../assets/Projects heading.webp";
import caseStudiesHeading from "../../../assets/Case studies heading.webp";
import projectUnderwayArtwork from "../../../assets/Case study project underway.webp";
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
  const [sectionWidth, setSectionWidth] = useState<number | null>(null);
  const [sectionHeight, setSectionHeight] = useState<number | null>(null);

  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new ResizeObserver(([entry]) => {
      setSectionWidth(entry.contentRect.width);
      setSectionHeight(entry.contentRect.height);

    });
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  const boxTopScale = sectionWidth !== null && sectionHeight ? sectionWidth * 1805 / (1790 * sectionHeight) : 1;
  const scaleBoxY = (value: number) => Number((value * boxTopScale).toFixed(2));
  const cornerControl = 0.55228475;
  const bottomY = 1695.2;
  const bottomLeftRadius = 46.76;
  const bottomRightRadius = 46.76;
  const framePath = `M73 ${scaleBoxY(83.96)}C73 ${scaleBoxY(58.14)} 98.83 ${scaleBoxY(37.2)} 119.76 ${scaleBoxY(37.2)}H881C892.61 ${scaleBoxY(37.2)} 901.2 ${scaleBoxY(45.8)} 901.2 ${scaleBoxY(56.41)}V${scaleBoxY(154.5)}C901.2 ${scaleBoxY(165.1)} 909.8 ${scaleBoxY(173.7)} 920.4 ${scaleBoxY(173.7)}H1716.2V${bottomY - bottomRightRadius * boxTopScale}C1716.2 ${bottomY - bottomRightRadius * (1 - cornerControl) * boxTopScale} ${1716.2 - bottomRightRadius * (1 - cornerControl)} ${bottomY} ${1716.2 - bottomRightRadius} ${bottomY}H${73.2 + bottomLeftRadius}C${73.2 + bottomLeftRadius * (1 - cornerControl)} ${bottomY} 73.2 ${bottomY - bottomLeftRadius * (1 - cornerControl) * boxTopScale} 73.2 ${bottomY - bottomLeftRadius * boxTopScale}Z`;
  const sectionStyle = sectionWidth === null ? undefined : ({
    "--frame-height": `${sectionWidth * (showCaseStudies ? 1320 : 1805) / 1790}px`,
    "--heading-top": `${sectionWidth * 37 / 1790}px`,
    "--heading-height": `${sectionWidth * 137 / 1790}px`,

    "--tiles-top": `${sectionWidth * 226 / 1790}px`,
  } as CSSProperties);

  const tiles = (side: "projects" | "case-studies") => (
  <ul
    className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-[1.7%]"
    aria-label={side === "projects" ? "Projects" : "Case studies"}
  >
    {(side === "case-studies" ? projects.slice(0, 4) : projects).map((p) => {
      const isUnderway =
        side === "case-studies" &&
        (p.id === "orbitpay" || p.id === "vaulted");

      const artwork = isUnderway
        ? projectUnderwayArtwork
        : projectArtwork[p.id];

      return (
        <li key={p.id}>
          {side === "projects" ? (
            <Link
              href={`/projects/${p.id}`}
              aria-label={`${p.name} project`}
              className="group relative block overflow-hidden rounded-xl"
            >
              <Image
                src={artwork}
                alt={`${p.name} project artwork`}
                className="h-auto w-full"
                sizes="(max-width: 640px) 100vw, (max-width: 1440px) 50vw, 720px"
              />

              {!isUnderway && (
                <Image
                  src={projectLabels[p.id]}
                  alt=""
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-0 left-1/2 h-auto w-[96%] -translate-x-1/2 translate-y-full opacity-0 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100"
                />
              )}
            </Link>
          ) : isUnderway ? (
            <div className="relative block overflow-hidden rounded-xl">
              <Image
                src={artwork}
                alt={`${p.name} project artwork`}
                className="h-auto w-full"
                sizes="(max-width: 640px) 100vw, (max-width: 1440px) 50vw, 720px"
              />
            </div>
          ) : (
            
<a
  href={
    p.id === "virgo"
      ? "https://virgo-delta-rouge.vercel.app/"
      : p.id === "fenderbud"
        ? "https://fenderbudcasestudy.vercel.app/"
        : undefined
  }
  target={
    p.id === "virgo" || p.id === "fenderbud"
      ? "_blank"
      : undefined
  }
  rel={
    p.id === "virgo" || p.id === "fenderbud"
      ? "noreferrer"
      : undefined
  }
  aria-label={
    p.id === "virgo"
      ? "Open Virgo case study in a new tab"
      : p.id === "fenderbud"
        ? "Open FenderBud case study in a new tab"
        : `${p.name} case study — link coming soon`
  }
  className="group relative block overflow-hidden rounded-xl"
>
              <Image
                src={artwork}
                alt={`${p.name} project artwork`}
                className="h-auto w-full"
                sizes="(max-width: 640px) 100vw, (max-width: 1440px) 50vw, 720px"
              />

              <Image
                src={projectLabels[p.id]}
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute bottom-0 left-1/2 h-auto w-[96%] -translate-x-1/2 translate-y-full opacity-0 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100"
              />
            </a>
          )}
        </li>
      );
    })}
  </ul>
);

  return (
    <section ref={sectionRef} id="projects" style={sectionStyle} className={`relative isolate overflow-hidden rounded-[20px] bg-black pb-6 pt-[72px] md:overflow-visible md:rounded-none md:bg-transparent md:p-0 md:transition-[height] md:duration-700 md:ease-in-out ${sectionWidth === null ? "md:aspect-[1790/1805]" : "md:aspect-auto md:h-[var(--frame-height)]"}`}>
      <svg className="pointer-events-none absolute inset-0 hidden h-full w-full overflow-visible drop-shadow-[0_24px_22px_rgba(0,0,0,0.42)] md:block" viewBox="0 0 1790 1805" preserveAspectRatio="none" aria-hidden="true">
        <path d={framePath} fill="black" />
      </svg>
      <div className={`absolute inset-x-0 top-0 z-10 grid h-[60px] grid-cols-2 ${showCaseStudies ? "md:left-[4%] md:right-[4.1%]" : "md:left-[5.2%] md:right-[4.1%]"} ${sectionWidth === null ? (showCaseStudies ? "md:top-[2.8%] md:h-[10.38%]" : "md:top-[2.05%] md:h-[7.6%]") : "md:top-[var(--heading-top)] md:h-[var(--heading-height)]"}`}>
        <button
          type="button"
          onClick={() => setShowCaseStudies(false)}
          aria-pressed={!showCaseStudies}
          aria-label="Show projects"
          className={`relative flex items-center justify-center rounded-tl-[19.21px] transition-none focus-visible:z-10 ${showCaseStudies ? "bg-[#c4c4c4]" : "bg-black"}`}
        >
          <Image
            src={projectsHeading}
            alt="Projects"
            className={`absolute left-[calc(50%_-_3px)] top-[calc(50%_+_2px)] h-auto w-[120px] -translate-x-1/2 -translate-y-1/2 sm:w-[140px] md:w-[40%] md:max-w-[327px] ${showCaseStudies ? "brightness-0" : ""}`}
          />
        </button>
        <button
          type="button"
          onClick={() => setShowCaseStudies(true)}
          aria-pressed={showCaseStudies}
          aria-label="Show case studies"
          className={`relative flex items-center justify-center rounded-none rounded-tr-[19.21px] transition-none focus-visible:z-10 ${showCaseStudies ? "bg-black after:content-[''] after:absolute after:inset-x-0 after:-bottom-[2px] after:h-[2px] after:bg-black" : "bg-[#c4c4c4]"}`}
        >
          <Image
            src={caseStudiesHeading}
            alt="Case Studies"
            className={`absolute left-1/2 top-[calc(50%_+_4px)] h-auto w-[145px] -translate-x-1/2 -translate-y-1/2 sm:w-[180px] md:w-[57.5%] md:max-w-[467px] ${showCaseStudies ? "" : "brightness-0"}`}
          />
        </button>
      </div>

      <div className={`relative px-4 md:absolute md:inset-x-[7.26%] md:px-0 ${sectionWidth === null ? (showCaseStudies ? "md:top-[17.12%]" : "md:top-[12.52%]") : "md:top-[var(--tiles-top)]"}`}>
        <div className="[perspective:1800px]">
          <div className={`relative transition-transform duration-700 [transform-style:preserve-3d] ${showCaseStudies ? "[transform:rotateY(180deg)]" : ""}`}>
            <div className="relative [backface-visibility:hidden]">
              {tiles("projects")}
            </div>

            <div className="absolute inset-0 [backface-visibility:hidden] [transform:rotateY(180deg)]">
              {tiles("case-studies")}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}