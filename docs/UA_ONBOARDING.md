# Portfolio onboarding guide

A short tour of the code, written to read well on a phone. Started from the Understand-Anything knowledge graph, then checked by hand against the code on 2026-12-11.

**On this page**

- [In 30 seconds](#in-30-seconds)
- [Where to change things](#where-to-change-things)
- [How it fits together](#how-it-fits-together)
- [Key ideas](#key-ideas)
- [Reading order](#reading-order)
- [File map](#file-map)
- [Handle with care](#handle-with-care)
- [Tips](#tips)

## In 30 seconds

- **What:** Madhav Ramdin's portfolio. A single-page site that looks like a Kali or Parrot desktop, with a GRUB-style boot menu and switchable skins.
- **Stack:** React 19, React Router 7, Vite, TypeScript. Lint with oxlint.
- **Hosting:** Vercel. Every push to `main` redeploys the site.
- **GitHub stats:** a GitHub Action refreshes them every two days and commits the result.
- **Commands:** see [Run it locally](../README.md#run-it-locally) in the README.

## Where to change things

- **Your intro, socials, skills, hobbies or timeline:** `src/data/profile.ts`
- **A project card:** `featuredProjects` in `src/data/projects.ts`
- **The name or tagline of a small repo in the repo list:** `otherProjects` in `src/data/projects.ts`
- **A job:** `src/data/experience.ts`
- **A page or a menu entry:** `src/data/nav.ts`
- **A new skin:** four places. Add it to `THEMES` in `src/data/themes.ts`, give it a block in `src/styles/theme.css`, add its id to the `known` list in `index.html`, and give it an entry in `ENTRIES` in `src/components/BootScreen.tsx` so it shows in the boot menu.
- **The GitHub stats:** nowhere by hand. Run `npm run sync`, or wait for the bot.

## How it fits together

1. `index.html` applies the saved skin, then loads `src/main.tsx`.
2. `main.tsx` mounts `App.tsx` inside a router.
3. `App.tsx` wires the hooks, then shows the boot menu, the top bar, the current page and the footer.
4. The pages in `src/pages/` build their sections from the files in `src/data/`.
5. `src/data/github.json` holds the GitHub stats. `scripts/sync-github.mjs` writes it.

## Key ideas

**Content lives apart from layout.** Almost all text is in `src/data/`. To change what the site says, edit those files, not the components.

**Skins are CSS variables.** Each skin is a block in `src/styles/theme.css`, picked by `<html data-theme>`. `useTheme` sets that attribute and saves the choice in `localStorage`.

**No flash of the wrong skin.** A small script in `index.html` applies the saved skin before React loads. It keeps its own copy of the skin ids, because it runs before the bundle.

**The boot menu also sets the motion mode.** Its fail-safe entry turns animations off. `usePrefersReducedMotion` combines that choice with the phone or computer's "reduce motion" setting.

**GitHub stats are fetched at build time, not in the browser.** The workflow `.github/workflows/sync-github.yml` runs `scripts/sync-github.mjs` every two days. The script writes `src/data/github.json`, the workflow commits it, and Vercel redeploys. If any part of the fetch fails, the old values stay and the run fails, so nothing stale gets committed.

**The site is a terminal metaphor.** Sections are framed as tools: `whoami`, `whois`, an `nmap` scan of the skills, a `traceroute` history, and a 404 page styled as a failed `cd`. `Prompt.tsx` draws the shell prompt for each skin.

**Keyboard first.** Keys `1` `2` `3` switch pages and `t` cycles skins. `useHotkeys` ignores keys typed in form fields or pressed with a modifier.

**Deep links work on Vercel.** `vercel.json` sends every path to `index.html`, so opening `/projects` directly still loads the site.

## Reading order

1. `README.md`: what the site is and where the content lives.
2. `index.html`, then `src/main.tsx`: from the HTML page to React.
3. `src/App.tsx`: the hub that wires everything together.
4. Skins: `src/data/themes.ts`, `src/hooks/useTheme.ts`, `src/styles/theme.css`.
5. Boot menu: `src/components/BootScreen.tsx`, `src/hooks/useBoot.ts`, `src/hooks/usePrefersReducedMotion.ts`.
6. Top panel: `Bar.tsx`, `AppMenu.tsx`, `ThemeMenu.tsx`, `src/hooks/useMenu.ts`, `src/data/nav.ts`, `src/hooks/useHotkeys.ts`.
7. Content: `src/data/profile.ts`, `projects.ts`, `experience.ts`.
8. Small building blocks: `Prompt.tsx`, `src/icons/Icon.tsx`, `Typewriter.tsx`, `Socials.tsx`.
9. Pages: `src/pages/Home.tsx`, `Projects.tsx`, `Experience.tsx`, `NotFound.tsx`.
10. GitHub sync: `.github/workflows/sync-github.yml`, `scripts/sync-github.mjs`, `src/data/github.ts`, `src/components/Activity.tsx`.
11. Build and deploy: `package.json`, `vite.config.ts`, `tsconfig.json`, `.oxlintrc.json`, `vercel.json`.

## File map

### Start and global styles

- **`index.html`:** the page Vite serves. Fonts, the pre-paint skin script, and the `#root` element.
- **`src/main.tsx`:** mounts `App` inside the router and loads the global CSS.
- **`src/App.tsx`:** the routes, the boot menu, the top bar and the footer. Also sets the tab title and scrolls to `#section` links.
- **`src/index.css`:** styles used everywhere: page layout, section headings, buttons, window frames.
- **`src/styles/theme.css`:** the colours, fonts and prompt of each skin.

### Pages

- **`Home.tsx`:** nine sections. `whoami` hero, `whois` card, about, `nmap` skills scan, live GitHub stats, three featured projects, `traceroute` history, hobbies, contact.
- **`Projects.tsx`:** network and security labs, the activity graph, project cards with a category filter, the list of every public repo, coursework, and a link to GitHub.
- **`Experience.tsx`:** jobs as terminal windows, the current one marked as running.
- **`NotFound.tsx`:** the 404 page, styled as a failed `cd`.
- Each page has its own `.css` file next to it.

### Components

- **`Bar.tsx`:** the top panel. Applications menu, page buttons, Montréal clock, sync date, skin picker, GitHub and LinkedIn links.
- **`AppMenu.tsx`:** the Applications menu. Sections listed as Kali tool categories, plus Reboot.
- **`ThemeMenu.tsx`:** the skin picker.
- **`BootScreen.tsx`:** the GRUB-style boot menu, its countdown and the fake boot log.
- **`Activity.tsx`:** the contribution graph, streak stats and the language bar.
- **`Prompt.tsx`:** the shell prompt above headings, and `SectionHead`.
- **`Typewriter.tsx`:** the typing effect. Shows plain text when motion is off.
- **`Socials.tsx`:** the contact tiles.
- **`Footer.tsx`:** the animated car, key hints, links, sync date and copyright line.
- **`src/icons/`:** the line icons and the `IconName` type.

### Hooks

- **`useTheme.ts`:** the active skin, saved in `localStorage`.
- **`useBoot.ts`:** whether the boot menu shows, and the no-animation setting.
- **`usePrefersReducedMotion.ts`:** true when the device or the fail-safe asks for less motion.
- **`useHotkeys.ts`:** the single-key shortcuts.
- **`useMenu.ts`:** what the two top-panel menus share. Close on Escape or an outside click, arrow keys between entries.

### Content and data

- **`profile.ts`:** name, intro, socials, the `whois` rows, traits, hobbies, the skills scan and the timeline.
- **`projects.ts`:** project cards, the small repos' display names, labs, coursework, and the category colours.
- **`experience.ts`:** jobs, newest first.
- **`nav.ts`:** the pages with their keys, and the Applications menu entries.
- **`themes.ts`:** the list of skins and the default one.
- **`github.ts`:** helpers over the GitHub snapshot: sorted repos, dates, language shares.
- **`github.json`:** the GitHub snapshot. Generated, never edited by hand.

### Sync, build and deploy

- **`.github/workflows/sync-github.yml`:** runs the sync every two days and commits `github.json`. The only thing that pushes to `main` by itself.
- **`scripts/sync-github.mjs`:** fetches repos, languages and contributions from the GitHub API.
- **`package.json`:** the npm scripts and the dependencies.
- **`vite.config.ts`:** turns on the React plugin.
- **`tsconfig*.json`:** TypeScript settings for the site and for the Node tooling.
- **`.oxlintrc.json`:** the lint rules.
- **`vercel.json`:** sends every path to `index.html`.
- **`.gitattributes`:** keeps line endings as LF.

## Handle with care

The biggest or busiest files. Read them before you change them.

- **`src/index.css`** (612 lines): a change here shows on every page and in every skin.
- **`src/pages/Home.css`** (580 lines): many sections, animations and breakpoints.
- **`src/pages/Home.tsx`** (398 lines): builds nine sections from profile, GitHub and project data.
- **`src/pages/Projects.css`** (307 lines): the filter buttons, cards, repo list and panels.
- **`src/pages/Projects.tsx`** (303 lines): mixes live GitHub data with hand-written project details.
- **`src/data/profile.ts`** (248 lines): the most used file. Renaming a field breaks several pages.
- **`src/data/projects.ts`** (225 lines): the pages depend on its shape.
- **`src/components/BootScreen.tsx`** (187 lines): keyboard navigation, a countdown, skin choice and the boot log in one component.

## Tips

- After changing anything in `src/data/`, run `npm run build`. The type check catches broken fields.
- Check style changes in all three skins (press `t`) and with the fail-safe boot entry.
- Never edit `src/data/github.json` by hand. The next sync overwrites it.
- If the GitHub Action fails, open its log in the Actions tab. A failed run commits nothing, so the site keeps the last good stats.
