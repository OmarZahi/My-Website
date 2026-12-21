# Personal portfolio

A single-page portfolio built with Next.js, React, TypeScript, and Tailwind CSS. It brings projects, awards, activities, and photos together in one place. Framer Motion handles transitions between sections.

## How it fits together

[The homepage](app/page.tsx) composes the page from independent [section components](components/sections). The sections read from [a shared portfolio data file](data/portfolio.ts), so updating a project entry does not require editing the layout.

| To change | Start here |
| --- | --- |
| Project cards and achievements | [Portfolio content](data/portfolio.ts) |
| Activity timeline | [Activities section](components/sections/ActivitiesSection.tsx) |
| Photo gallery | [Gallery section](components/sections/GallerySection.tsx) |
| Typography and colors | [Global styles](styles/globals.css) and [Tailwind configuration](tailwind.config.ts) |

## Run locally

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). Use `npm run type-check` to check TypeScript and `npm run build` to create a production build. Review the [setup guide](SETUP_GUIDE.md) before configuring a deployment.

## License

MIT
