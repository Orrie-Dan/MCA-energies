# MCA Energies

Standalone website project. See the [kickoff plan](docs/kickoff.md) and [brand assets](docs/brand/). Original client files stay in the local references folder. Keep them outside public web assets.

## Development

Vite and React with prerendered static pages. Use Node.js 22 or 24.

- `npm ci` installs the locked dependencies.
- `npm run dev` starts the bilingual review site at http://localhost:5173/en/.
- `npm run build` exports release pages to `out/` with the approval gates in place.
- `npm run build:review` exports both languages and draft specs for private review only.
- `npm run preview` serves the latest export at http://localhost:4173/.
- `npm run typecheck` checks the React and TypeScript sources.

The client entry is `src/main.tsx`. The route table in `src/App.tsx` is shared with the static renderer in `src/render.tsx`. Deploy only `out/` to a server supporting directory indexes. The existing enquiry environment variables still work. Vite builds also accept `VITE_ENQUIRY_URL` and `VITE_ENQUIRY_PREVIEW`.

The site started as a clone of aggreko.com/en-za. The original capture data is kept in `references/aggreko-clone/`.

Follow the [seven-phase development plan](docs/development-plan.md) for tasks, review criteria and starter prompts.

## Phase 3
The English catalogue is in src/app/catalogue.ts. Use npm run dev for review or set MCA_REVIEW=1 only for a private review build. The current out/ is a review export. Rebuild without the flag before release. Approve the technical specifications per item only after MCA confirmation. For approved files use the locale-specific documents map in content/site.json as described in [the editorial guide](docs/editor.md). Keep drafts outside public/. See [the enquiry setup](docs/enquiries.md) for the local preview and server configuration.

## Phase 5
Use [the editorial workflow](docs/editor.md) for editing, native review, downloads, publishing and rollback.
