import { site } from "@/data/site";

export default function Footer() {
  return (
    <footer className="bg-black px-6 pb-8 pt-[72px] text-sm text-white/70 sm:px-16 lg:px-20">
      <ul className="flex flex-wrap gap-x-16 gap-y-3">
        {site.footerLinks.map((l) => (
          <li key={l.label}><a href={l.href} className="hover:text-white">{l.label}</a></li>
        ))}
      </ul>
    </footer>
  );
}
