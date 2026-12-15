# Portfolio website

A minimal, type-led portfolio with case-study pages, a journal (blog), a colour game, and an admin panel for uploading your work.

**Pages:** Home · Work · Project pages · About · Journal + posts · Play (game) · Contact · 404 · Admin at `/studio`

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
4. On sanity.io/manage → your project → **API → CORS origins**, add `http://localhost:3000` with **Allow credentials** ticked. (Later, add your real domain the same way.)
5. Restart the site (`Ctrl + C`, then `npm run dev`) and open **http://localhost:3000/studio**. Sign in.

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

## 4. Put it online (Vercel)

1. Put this folder on GitHub (see step 5).
2. Go to **vercel.com**, sign in with GitHub, click **Add New › Project**, and pick the repository.
3. Under **Environment Variables**, add `NEXT_PUBLIC_SANITY_PROJECT_ID` and `NEXT_PUBLIC_SANITY_DATASET` (same values as `.env.local`).
4. Click **Deploy**. Then add your Vercel address (and your own domain later) to Sanity's **CORS origins**.

## 5. Version control (Git + GitHub)

This folder is already a Git repository with a first commit. To put it on GitHub:

1. Create a new **private** repository on github.com (don't add a README).
2. In the VS Code terminal:

```bash
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPO.git
git push -u origin main
```

After that, save your work with **Source Control** in VS Code's sidebar: write a message, click **Commit**, then **Sync**.

---

## Security

What's already in place:

- **Strict security headers** on every page (`next.config.mjs`): a Content-Security-Policy that only allows scripts from your own site, fonts from Google and images from Sanity; HTTPS-only (HSTS); no embedding in other sites (clickjacking protection); no MIME sniffing; camera/mic/location blocked; the "X-Powered-By" header removed.
- **No secrets in the code.** The site only *reads* published content using your public project ID. There are no API keys or passwords in any file, and `.env.local` is never committed (it's in `.gitignore`).
- **The admin is protected by Sanity's login.** Only people you invite on sanity.io/manage can edit. The admin page is hidden from search engines.
- **External links** open with `rel="noreferrer"`, so other sites can't control your tab.
- **Automatic dependency checks:** `.github/dependabot.yml` makes GitHub open a pull request when a package has a security fix.

What you should do:

1. **Turn on two-factor login** for your Sanity, GitHub and Vercel accounts. This is the single most important step.
2. Only invite people you trust to your Sanity project, with the lowest role they need.
3. Keep the GitHub repository **private**, and never paste tokens or passwords into code.
4. Merge Dependabot's pull requests when they appear, and run `npm audit` now and then.
5. Only add domains to Sanity's CORS list that you actually use.

Known note: `npm audit` currently reports advisories inside Sanity's *command-line tools* (used when building, not served to visitors). They'll be fixed by updating Sanity when new versions come out — Dependabot will flag it.
