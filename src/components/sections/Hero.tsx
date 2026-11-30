import Image from "next/image";
import Navbar from "@/components/layout/Navbar";
import coverArtwork from "../../../assets/Cover image.png";
import mobileCoverArtwork from "../../../assets/Phone cover page.webp";

export default function Hero() {
  return (
    <section id="home" className="relative w-full overflow-hidden md:-ml-[7%] md:w-[114%]">
      <Navbar />
      <Image
        src={coverArtwork}
        alt="Rhythm Nandi, graphic designer"
        className="hidden h-auto w-full md:block"
        priority
        sizes="(max-width: 1440px) 100vw, 1440px"
      />
      <Image
        src={mobileCoverArtwork}
        alt="Rhythm Nandi, graphic designer"
        className="h-auto w-full md:hidden"
        priority
        sizes="100vw"
      />
    </section>
  );
}
