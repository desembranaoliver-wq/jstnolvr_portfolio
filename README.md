# JSTN — Personal Portfolio

A Next.js portfolio presented as a custom, dark editorial workspace. It includes a resizable Explorer, multi-file editor tabs, a welcome screen, image collections, a docked terminal-style portfolio Q&A panel, and a visual status strip.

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

No API key or environment variable is required for the current portfolio features.

After running `npm install` locally, commit the generated `package-lock.json` to GitHub so future installs use a consistent dependency tree.

## Project structure

- `app/` — Next.js routes and global styles
- `components/` — workspace, editor, galleries, and terminal UI
- `lib/` — portfolio content, editor navigation, and Q&A data
- `package.json` — application scripts and dependencies
- `next.config.ts`, `postcss.config.mjs`, `tsconfig.json` — build configuration

Image assets are currently loaded from the supplied public image URLs and are not bundled as local files.
