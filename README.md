# InnovaTech Landing Page

An open-source landing page for a tech agency, built with Next.js, TypeScript and Tailwind CSS.

The original site was designed in Figma and built in Framer: [inovatech.framer.website](https://inovatech.framer.website/). This repository is the same page rebuilt in code, so anyone can read it, reuse it and change it.

## Run it

You need Node.js 20 or later.

```bash
git clone https://github.com/hareth-labadi/InnovaTech-Landing-Page.git
cd InnovaTech-Landing-Page
npm install
npm run dev
```

Then open http://localhost:3000.

## Make it yours

- **Text**: everything is in `src/data/site.ts` (services, projects, team, quotes, questions, email).
- **Colours and fonts**: `tailwind.config.ts` and `src/app/layout.tsx`.
- **Sections**: one file each in `src/components/`; their order is in `src/app/page.tsx`.

The partners, people and quotes are samples, and so is the contact email. Replace them before you publish.

## Differences from the Framer site

- Responsive on phones and tablets (the Framer site is desktop only).
- Drawn placeholders and initials in place of the photos, mockups and company logos, so everything here is free to reuse.
- No sign-up and login buttons, countdown or video: they need a real product behind them.

## Contributing

Issues and pull requests are welcome.

## License

[MIT](LICENSE)
