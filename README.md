# Portfolio website

A minimal, type-led portfolio with case-study pages, a journal (blog), a colour game, and an admin panel for uploading your work.

**Pages:** Home · Work · Project pages · About · Journal + posts · Play (game) · Contact · 404 · Admin at `/admin`

---

## 1. Run it on your computer

Open this folder in VS Code, then open the terminal (**Terminal › New Terminal**) and run:

```bash
npm install      # first time only — downloads the building blocks
npm run dev      # starts the site
```

Open **http://localhost:3000** in your browser. Edits you save in VS Code show up instantly.
Press `Ctrl + C` in the terminal to stop it.

Until you connect the admin (step 2), the site shows the sample content from `lib/sample.js`.

## 2. Connect the admin panel (Sanity)

1. Make a free account at **sanity.io**, then go to **sanity.io/manage** and click **Create project**. Choose the **production** dataset.
2. Copy your **Project ID**.
3. In this folder, copy `.env.local.example`, name the copy `.env.local`, and paste the ID after `NEXT_PUBLIC_SANITY_PROJECT_ID=`.
4. On sanity.io/manage → your project → **API → CORS origins**, add `http://localhost:3000` with **Allow credentials** ticked. Before deployment, also add `https://www.alexligal.com.np` with **Allow credentials** ticked.
5. Restart the site (`Ctrl + C`, then `npm run dev`) and open **http://localhost:3000/admin**. Sign in.

In the admin you can:
- **Site settings** — your name, big statement, accent word, intro, about text, services, clients, email, socials, and availability indicator (open to work, finishing a project, or on a project).
- **Projects** — add a project, upload a cover, build the case study from full images, image pairs, text and video. **Drag** projects to change their order.
- **Journal** — write posts with images.

Changes appear on the live site within about a minute.

## 3. Where to change the design

| What | File |
|---|---|
| Colours, fonts, spacing (start here) | `app/globals.css` — the `:root` block at the top |
| Fonts loaded from Google | `app/layout.js` |
| Logo used in the header, intro, and footer | `public/logo.svg` |
| Home page layout | `app/(site)/page.js` |
| Project page layout | `app/(site)/work/[slug]/page.js` |
| Header / menu | `components/Header.js` |
| Footer + contact area | `components/Footer.js` |
| Intro loading animation | `components/SiteLoader.js` and `app/globals.css` |
| The games | `components/ColorGame.js` and `components/CreativeGames.js` |
| What the admin lets you edit | `sanity/schemas/` |

## 4. Deploy to Cloudflare Workers

This project uses [vinext](https://developers.cloudflare.com/workers/framework-guides/web-apps/nextjs/) to run on Cloudflare Workers. vinext is in beta. The original Next.js commands still work; use `npm run dev:vinext` to test the Cloudflare version locally.

1. In Cloudflare, go to **Workers & Pages → Create application → GitHub** and connect `alexligal42/portfolio`. Set the production branch to `main` and the root directory to the repository root.
2. Use these Workers Builds settings:

   | Setting | Value |
   |---|---|
   | Build command | `npm run build:vinext` |
   | Deploy command | `npm run deploy:cloudflare` |

   If Cloudflare asks for a Worker name, use `alexligal-portfolio` to match `cloudflare.config.ts`.
3. This setup uses Workers Cache for page revalidation and a KV namespace for the data cache; it does not use R2. The KV namespace is already created for the Cloudflare account used during setup. If you deploy to another account, create a namespace with `npm exec -- cf kv namespaces create --title alexligal-portfolio-cache` and replace the namespace ID in `cloudflare.config.ts` with the ID returned by Cloudflare.

4. Add `NEXT_PUBLIC_SANITY_PROJECT_ID` and `NEXT_PUBLIC_SANITY_DATASET` to **Workers Builds → Settings → Build variables and secrets**, and also to the site Worker’s **Settings → Variables and Secrets**. Use the same values as `.env.local`; these public Sanity settings are not secrets. `.env.local` is ignored by Git and is not uploaded to Cloudflare.
5. Deploy the `main` branch and test the Worker on its `workers.dev` address. Leave branch preview deployments disabled until separate preview Workers and cache resources are configured.
6. This Worker is configured for `www.alexligal.com.np`; Cloudflare will create its DNS record and certificate on deployment. The existing apex (`alexligal.com.np`) A record is left untouched.
7. In Sanity’s **API → CORS origins**, add `https://alexligal-portfolio.alexligal101.workers.dev` with **Allow credentials** so Studio login works on the deployed preview. Also add `https://www.alexligal.com.np` for the custom domain. Keep `http://localhost:3000` for local Studio use.

To preview the production Worker locally, run `npm run build:vinext`, then `npm run start:vinext`.

## 5. Version control (Git + GitHub)

This project is connected to `https://github.com/alexligal42/portfolio.git` on the `main` branch. The Worker is deployed from this workspace; connect it to the repository under **Workers & Pages → alexligal-portfolio → Settings → Builds** to enable automatic deployments from pushes to `main`.

---

## Security

What's already in place:

- **Strict security headers** on every page (`next.config.mjs`): a Content-Security-Policy that only allows scripts from your own site, fonts from Google and images from Sanity; HTTPS-only (HSTS); no embedding in other sites (clickjacking protection); no MIME sniffing; camera/mic/location blocked; the "X-Powered-By" header removed.
- **No secrets in the code.** The site only *reads* published content using your public project ID. There are no API keys or passwords in any file, and `.env.local` is never committed (it's in `.gitignore`).
- **The admin is protected by Sanity's login.** Only people you invite on sanity.io/manage can edit. The admin page is hidden from search engines.
- **External links** open with `rel="noreferrer"`, so other sites can't control your tab.
- **Automatic dependency checks:** `.github/dependabot.yml` makes GitHub open a pull request when a package has a security fix.

What you should do:

1. **Turn on two-factor login** for your Sanity, GitHub and Cloudflare accounts. This is the single most important step.
2. Only invite people you trust to your Sanity project, with the lowest role they need.
3. Keep the GitHub repository **private**, and never paste tokens or passwords into code.
4. Merge Dependabot's pull requests when they appear, and run `npm audit` now and then.
5. Only add domains to Sanity's CORS list that you actually use.

Known note: `npm audit` currently reports advisories inside Sanity's *command-line tools* (used when building, not served to visitors). They'll be fixed by updating Sanity when new versions come out — Dependabot will flag it.
