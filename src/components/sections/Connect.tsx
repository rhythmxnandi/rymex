import Image from "next/image";
import Link from "next/link";
import connectArtwork from "../../../assets/Connect section.webp";

export default function Connect() {
  return (
    <section id="contact" className="relative bg-black">
      <Image
        src={connectArtwork}
        alt="Connect with Rhythm Nandi: phone and email details"
        className="h-auto w-full"
        sizes="100vw"
      />
      <Link
        href="/legal/terms-and-conditions"
        aria-label="Read the Terms and Conditions"
        target="_blank"
        rel="noopener noreferrer"
        className="absolute left-[6%] top-[86%] h-[12%] w-[21%] rounded-md focus-visible:outline-white"
      />
      <Link
        href="/legal/licensing-and-agreement"
        aria-label="Read the Licensing and Agreement"
        className="absolute left-[29%] top-[86%] h-[12%] w-[26%] rounded-md focus-visible:outline-white"
      />
    </section>
  );
}
