import Image from "next/image";
import Hero from "@/components/sections/Hero";
import Projects from "@/components/sections/Projects";
import About from "@/components/sections/About";
import Connect from "@/components/sections/Connect";
import taglineArtwork from "../../assets/I turn complex problems into intuitive digital experiences..webp";

export default function Home() {
  return (
    <main>
      <div className="mx-auto max-w-[1440px] space-y-12 px-4 pt-6 sm:px-8 md:space-y-20 lg:px-16">
        <Hero />
        <Image
          src={taglineArtwork}
          alt="I turn complex problems into intuitive digital experiences."
          className="mx-auto h-auto w-full max-w-[860px]"
          priority
        />
        <Projects />
        <About />
      </div>
      <Connect />
    </main>
  );
}
