# MAXIME website (Nu-Vision High School admissions enquiries)

Open `index.html` to preview. Pure HTML, CSS and JavaScript. No paid services.

## 1. Things to edit
- Yellow `[EDIT: ...]` notes in `index.html`: school description, address, social links.
- `script.js` top: `CONFIG.whatsapp` (digits only, e.g. 2507XXXXXXXX).
- Domain: replace `https://maxime.com/` in `index.html`, `sitemap.xml`, `robots.txt`.
- No statistics are shown because none were supplied. Add only verified numbers.

## 2. Make email delivery work (free, FormSubmit)
1. Publish the site (below), open it, and submit either form once.
2. FormSubmit emails **enzomaximejr@gmail.com** an activation link. Click it (check Spam).
3. From then on, messages arrive in that inbox. Until activated, the site shows an error and
   never claims a message was sent. Forms will not work from a local file, only from the live site.

## 3. Photos
The `images/*.svg` are placeholder artwork so the site works offline. For real photos, download free
ones from unsplash.com or pexels.com, resize to ~1600px wide (under 300 KB, JPG/WebP), and save them
in `images/` with these names: hero.jpg (school building), classroom.jpg, students.jpg,
learning.jpg, science.jpg (laboratory), maths.jpg, languages.jpg, activities.jpg (sports).
The page uses a `.jpg` automatically when present. Do not present stock photos as Nu-Vision itself.

## 4. Publish free
**GitHub:** create an account, New repository (name: maxime-site, Public), Add file > Upload files,
drag in everything inside this folder, Commit.
**Cloudflare Pages:** dash.cloudflare.com > Workers & Pages > Create > Pages > Connect to Git, pick the
repo. Framework preset: None. Build command: empty. Output directory: `/`. Deploy. You get a free
`yourname.pages.dev` address. (Or choose Direct Upload and drop in the folder.)

## 5. Custom domain
Domains are not free (about $10 a year for maxime.com, if available). Buy from any registrar,
then in Cloudflare Pages > your project > Custom domains > Set up a domain, enter it, and follow the
DNS steps (easiest if the domain uses Cloudflare nameservers). HTTPS is automatic. Afterwards update
the domain in the files from step 1 and submit sitemap.xml in Google Search Console.
