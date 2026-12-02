# Basil Ugochukwu: portfolio

Astro static site. Run `npm install`, then `npm run dev`. Check with `npm run build`. Deploy on Vercel (framework preset: Astro).

## Updating content (no component edits needed)
- Projects: `src/data/work.ts`. Add an object; a page at `/work/<slug>/` is generated. Commented-out entries stay hidden. Add `outcome` only for facts you can prove.
- Links, experience, stage and screen items: `src/data/site.ts`.
- Colours and type: variables at the top of `src/styles/global.css`.

## Contact and tester forms
Both forms post to one endpoint. Create a free Formspree (or Web3Forms) form, then set `PUBLIC_FORM_ENDPOINT` in Vercel environment variables. Submissions arrive in its dashboard and by email, with `form=contact` or `form=tester` to tell them apart. Without the variable, forms open a pre-filled email instead.

## Deploy on Vercel
1. Push this folder to a GitHub repository.
2. On vercel.com choose Add New > Project, import the repository. The framework preset should read Astro; build command `npm run build`, output directory `dist`.
3. Under Settings > Environment Variables add `PUBLIC_FORM_ENDPOINT` (your Formspree URL), then Deploy.
4. Under Settings > Domains attach your domain. Every push to `main` redeploys.

## Lighthouse
Open the live URL in an Incognito Chrome window, press F12, choose the Lighthouse tab, pick Mobile, then Analyze page load. Repeat for Desktop. Alternatively use pagespeed.web.dev, or run `npx lighthouse https://thebasilugo.vercel.app --view`.

## Content map
`src/data/site.ts`: nav, current role, experience, research, writing, education, certifications, skills, links. `src/data/work.ts`: projects. Add an item to the top of any list and it appears on the page and, for experience, on `/resume/`. `src/components/Entry.astro` renders every entry.

## Writing an article
Create `src/content/writing/my-title.md`:

    ---
    title: My title
    date: 2026-12-01
    summary: One sentence for the list.
    ---
    Your text in Markdown.

It appears under Writing and at `/writing/my-title/`. For articles hosted elsewhere (LinkedIn, Medium), add an item to the `writing` list in `src/data/site.ts`.
