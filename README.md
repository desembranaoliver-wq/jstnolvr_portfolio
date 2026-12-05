# JSTN — Personal Portfolio

**This is the complete updated project. All requested code changes are already applied; there is no separate patch to install.**

A Next.js portfolio presented as a custom, dark editorial workspace. It includes a resizable Explorer, multi-file editor tabs, an empty-editor Welcome screen with the supplied portrait and existing OLVR logo, an openable Home page with a professional introduction and six linked image previews representing EUSPACE, JSTNOLVR, Let's Play!, portraits, character art, and commissions, a docked terminal-style portfolio Q&A panel, and a visual status strip.

## Requirements

- Node.js 20.9 or newer
- npm

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by the development server.

## Production check

```bash
npm run typecheck
npm run build
npm start
```

## Deploy with GitHub and Vercel

1. Create a GitHub repository for this project.
2. Upload the **contents of this folder** to the repository root. The root should contain `package.json`, `app/`, `components/`, and `lib/`.
3. Import the GitHub repository in Vercel.
4. Keep the detected Next.js framework settings and repository root as the Root Directory.
5. Deploy. Vercel can install dependencies from `package.json` and run `npm run build` automatically.

No API key or environment variable is required for the current portfolio features. Scroll areas keep normal interaction but hide visual scrollbar tracks.

After running `npm install` locally, commit the generated `package-lock.json` to GitHub so future installs use a consistent dependency tree.

## Project structure

- `app/` — Next.js routes and global styles
- `components/` — workspace, editor, galleries, and terminal UI
- `lib/` — portfolio content, editor navigation, and Q&A data
- `package.json` — application scripts and dependencies
- `next.config.ts`, `postcss.config.mjs`, `tsconfig.json` — build configuration

Image assets, including the Welcome portrait and existing OLVR logo, are loaded from the supplied public image URLs and are not bundled as local files. The Welcome screen is shown only when no file tabs are open; `src/home.js` opens the separate Home page.
