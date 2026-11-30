# Rhythm Nandi Portfolio (Next.js 14 + Tailwind)

    npm install
    npm run dev      # http://localhost:3000

## Structure
- `src/app` layout, page, global styles (folder-tab clip-paths live in globals.css)
- `src/components/layout` Navbar, Footer
- `src/components/sections` Hero, Projects, About, Connect
- `src/components/ui` ImagePlaceholder, Tag
- `src/data` editable content (site info, projects)
- `public/images/{hero,projects,about}` drop real images here

## Adding images
Replace each `<ImagePlaceholder />` with `next/image`, e.g.
`<Image src="/images/hero/portrait.png" alt="..." width={400} height={600} />`
