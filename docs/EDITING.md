# Editing portfolio stories

## Blogs and reusable image galleries

Edit blog entries in `data/blogs.ts`, including their slug, title, excerpt,
category, image, and sections. The shared `app/blogs/[slug]/page.tsx` renders
each article. Entries appear automatically in the landing-page Blog list,
Stories picker, and sitemap. Do not create a separate route folder per post.
The existing sample uses `/images/story-workspace.svg`; replace its content
and image when a finished article is available.

`StoryGallery` renders exactly the images passed in its `images` array. Supply
one item for one image, or several for a centered, wrapping gallery without
horizontal scrolling. An empty array renders nothing. Use `layout="feature"`
for full-width images, or the default polaroid layout for smaller framed photos.

## Shared loading indicator

Use `LoadingIndicator` from `@/components/LoadingIndicator` for asynchronous UI.
It accepts `label` and `variant` (`inline`, `section`, or `page`). For example:
`<LoadingIndicator variant="section" label="Loading projects…" />`.
Render it only while work is pending. It uses CSS animation, respects reduced
motion, and announces its label to screen readers without browser-only rendering.
The route loading boundary, tab transitions, story fallback, and heatmap all use it.
Add `className="content-reveal"` to the content replacing a loader for a short
fade and upward entrance. It runs on mount or when a hidden panel becomes visible,
adds no artificial loading delay, and is disabled for reduced-motion preferences.

## Current work and GitHub activity

Edit `data/currentWork.ts` to update the “Currently working on” list below Bio.
Each item has a title, status, short description of the current focus, and href.
Keep this list curated; remove finished projects or link to their full case study.

`ContributionHeatmap` loads the public profile in `profile.github` on the server
through https://github.com/grubersjoe/github-contributions-api, cached for one hour.
It shows an unavailable message if the service fails, never invented activity.
The heatmap has SSR disabled in `ClientContributionHeatmap` and fetches the
same-origin `/api/github-contributions` route inside `useEffect` after mounting.
Its effect aborts on unmount. Bio, current work, and project text remain SSR-rendered.
Development assets use a fresh session prefix to avoid old browser bundles after
server restarts. Restart the dev server after changing asset configuration.

## Landing-page hydration checks

The landing page resolves the URL tab in `app/page.tsx` and passes `activeTab`
and server-rendered content to `LandingIntro`. Keep project content in that
server-provided slot so the server and browser hydrate the same tree. Avoid
browser-only values or independently generated content in the initial render.

After changing tabs or their content, run `npm run typecheck`, then check `/`
and `/?tab=resume` with full reloads and inspect the browser console for
hydration errors. Switch both ways between Bio and Resume, and follow a
project link back to Resume. Projects should appear only under Resume.
If an old development tab reports a different structure than the current code,
reload it and verify the development server is using this checkout. Do not hide
structural mismatches with `suppressHydrationWarning`.

Each company and project has its own page. Edit the text, JSX sections, or image
arrays in that page without changing the others.

## Company pages

- `app/companies/wilcon/page.tsx`
- `app/companies/aboitiz-foods/page.tsx`
- `app/companies/schneider-electric/page.tsx`

These are the same pages linked from the homepage Bio and the Experience page.

## Project pages

- `app/work/count-tag-qr/page.tsx`
- `app/work/inventory-count/page.tsx`
- `app/work/sales-mobility/page.tsx`
- `app/work/health-benefits/page.tsx`
- `app/work/manna-app/page.tsx`
- `app/work/bright-walk/page.tsx`
- `app/work/keynergy/page.tsx`
- `app/work/uniform-detection/page.tsx`
- `app/work/mpl-data-automation/page.tsx`

## Shared parts

- `components/DetailLayout.tsx`: shared page layout and centered content.
- `components/DetailView.tsx`: reading mode and return links. The sidebar appears
  only with `?view=stories`; `from=resume` returns to the Resume tab. Older section tab URLs also resolve to Resume.
- `components/DetailSidebar.tsx`: company/project navigation, proximity brightness, and animated underlines.
- `components/StoryArticle.tsx`: article title, dates, and shared layout.
- `components/StoryGallery.tsx`: large images and scrollable photo cards.
- `data/portfolio.ts`: shared company and project facts used by the lists.
- `app/globals.css`: colors, spacing, typography, and responsive layout.

To use your own photos, put them in `public/images/`, then pass an array of
`{ src, alt, caption }` objects to `StoryGallery` in the individual page.
Use `layout="feature"` for a large image; omit it for photo cards.
Changing `temporaryStoryImages` changes every page that still uses that array.

Run `npm run typecheck` and `npm run build` after editing.

## Local development

Run `npm run dev` to open the portfolio at `http://localhost:3000`.
Development uses Webpack so stylesheet URLs are versioned on page loads.
Development JavaScript and CSS use the `/__portfolio_dev` asset prefix to bypass
older bundles cached at the default localhost URLs. Development assets are served
with `Cache-Control: no-store` so normal refreshes load the current React runtime
and page code together. Restart `npm run dev` after changing `next.config.mjs`.
Production keeps the default asset URLs, caching, and Next.js build.

## Resume tab

`components/Resume.tsx` combines Summary, Stack, Experience, Leadership Experience, Projects, Certifications, and Awards in that order. It renders every experience bullet and project detail without collapsing content, using `data/portfolio.ts` as the source of truth. The PDF remains available through the download link in Summary.

Edit `leadershipExperience` in `data/portfolio.ts` for leadership roles, organizations, periods, and achievement bullets. Leave a period empty when dates are not yet confirmed. Add certifications to `certifications` with `id`, `title`, `issuer`, `period`, and an optional `credentialUrl` (a public HTTPS verification link). Until credentials are supplied, the section displays “Certification details coming soon.” These changes do not update the downloadable PDF.

## Inventory project walkthroughs

Count Tag QR, Inventory Count, and Sales Mobility Approval are distinct projects in `data/portfolio.ts`. Their interactive examples live in `components/ProjectExplorer.tsx`: tag quantity represents distinct items, counted quantity belongs to an item record, and local confirmation is separate from departmental approval. Count Tag QR uses a local QR encoder for scannable tag IDs in B1-D-26-0001 format (D/W/F location codes). Apply creates 1-5 tags and advances a per-branch/location/year sequence while the example is open. Department names in the approval preview are illustrative. Preview records stay in memory and do not write to IndexedDB or Infor M3.

## Project descriptions

Every project has a `contributions` array in `data/portfolio.ts`. Resume, all-project lists, and individual project pages render these as bullets. Only Selected Work uses `summary`, `contribution`, and `result`; supply these fields for entries in `selectedProjects`. Other projects need only `contributions` for their description.
