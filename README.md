# Typography Marquee

A typographic hero with scrolling text and an animated foreground card.

[Live Spy UI demo](https://spyui.online/blocks/typography-marquee-hero)

![Rendered showcase with original media](preview-loaded.png)

## Install

Prerequisites: React 19, Next.js App Router (or compatible client React setup), Tailwind CSS 4, shadcn/ui configuration with standard semantic color tokens.

From your existing shadcn project, install directly from this public GitHub repository:

```bash
npx shadcn@latest add spyui-library/typography-marquee-hero/typography-marquee-hero
```

Alternatively, use the published registry item URL:

```bash
npx shadcn@latest add https://raw.githubusercontent.com/spyui-library/typography-marquee-hero/main/r/typography-marquee-hero.json
```

Or copy [the standalone source](components/typography-marquee-hero.tsx) into your configured components directory and install:

```bash
npm install framer-motion@15.0.4
```

## Usage

```tsx
import TypographyMarqueeHero from "@/components/typography-marquee-hero";

export default function Example() {
  return <TypographyMarqueeHero imageSrc="/demo/typography-marquee-hero/editorial.svg" />;
}
```

The illustrated previews use original demo-only media. Copy the included `public/demo/` folder into your project, or supply your own authorized image URLs and production links.

## Props and behavior

imageSrc: caller-supplied image URL; rows: array of {text,reverse,speed,outline?}. Default illustration is neutral.

## License and attribution

MIT applies to the original source code and permitted modifications only; see LICENSE and NOTICE. Source from Spy UI owner-authorized exact free component at f1621224; neutral release adaptations only. No independent third-party authorship claim is made. Example content and neutral placeholder geometry are supplied to demonstrate the code; no third-party trademark, brand asset or media rights are granted. This is a standalone showcase, not a license for the broader Spy UI catalog.
