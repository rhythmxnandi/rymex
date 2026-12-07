import Image from "next/image";
import aboutArtwork from "../../../assets/About section (new).webp";
import mobileAboutArtwork from "../../../assets/Phone about section.webp";

export default function About() {
  return (
    <section id="about">
      <Image
        src={aboutArtwork}
        alt="About Rhythm Nandi"
        className="hidden h-auto w-full md:block pb-10"
        sizes="(max-width: 1440px) 100vw, 1440px"
      />
      <Image
        src={mobileAboutArtwork}
        alt="About Rhythm Nandi"
        className="h-auto w-full md:hidden pb-10"
        sizes="100vw"
      />
    </section>
  );
}
