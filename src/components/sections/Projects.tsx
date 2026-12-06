import Image from "next/image";
import Link from "next/link";
import { projects } from "@/data/projects";
import projectsHeading from "../../../assets/Projects heading.png";
import caseStudiesHeading from "../../../assets/Case studies heading.png";
import virgoArtwork from "../../../assets/Virgo tile.png";
import fenderBudArtwork from "../../../assets/FenderBud tile.png";
import orbitPayArtwork from "../../../assets/OrbitPay tile.png";
import vaultedArtwork from "../../../assets/Vaulted tile.png";
import customDonutsArtwork from "../../../assets/Donut tile.png";
import saintFlaireArtwork from "../../../assets/Saintflaire tile.png";
import virgoLabel from "../../../assets/Virgo label.png";
import fenderBudLabel from "../../../assets/FenderBud label.png";
import orbitPayLabel from "../../../assets/OrbitPay label.png";
import vaultedLabel from "../../../assets/Vaulted label.png";
import customDonutsLabel from "../../../assets/Donut label.png";
import saintFlaireLabel from "../../../assets/Saintflaire label.png";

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
  return (
    <section id="projects" className="drop-shadow-[0_24px_30px_rgba(0,0,0,0.3)]">
      <div className="relative z-10 flex h-16 left-4 lg:left-0 translate-y-16 items-center justify-end pr-[4%] sm:translate-y-4">
      
        <Image
          src={caseStudiesHeading}
          alt="Case Studies"
          className="lg:w-[350px] lg:pt-20 w-[185px]"
        />
     
      </div>
      <div className="shape-tab-left relative rounded-3xl bg-black p-4 pb-8 sm:p-8 sm:pb-12">
        <div className="relative h-12 px-2 sm:h-[64px]">
          <Image
            src={projectsHeading}
            alt="Projects"
            className="absolute left-2 top-1/2 h-auto w-[120px] -translate-y-1/2 sm:w-[190px]"
          />
        </div>
        <ul className="mt-6 grid grid-cols-1 gap-4 sm:mt-8 sm:grid-cols-2 sm:gap-5">
          {projects.map((p) => (
            <li key={p.id}>
              <Link
                href={`/projects/${p.id}`}
                aria-label={`${p.name} case study`}
                className="group relative block overflow-hidden rounded-xl transition-transform duration-300 hover:scale-[1.015] focus-visible:scale-[1.015]"
              >
                <Image
                  src={projectArtwork[p.id]}
                  alt={`${p.name} project artwork`}
                  className="h-auto w-full"
                  sizes="(max-width: 640px) 100vw, (max-width: 1440px) 50vw, 720px"
                  // The original donut artwork is a large PNG; bypass the optimizer so
                  // its source image is served reliably with the other project tiles.
                  unoptimized={p.id === "custom-donuts"}
                />
                <Image
                  src={projectLabels[p.id]}
                  alt=""
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-0 left-1/2 h-auto w-[96%] -translate-x-1/2 translate-y-full opacity-0 transition-all duration-300 ease-out group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100"
                />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
