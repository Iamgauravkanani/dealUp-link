# dealup09.com website

The DealUp landing page and the smart app link, hosted on GitHub Pages.

| Path | File | What it is |
| --- | --- | --- |
| `/` | `index.html` | Landing page with the 3D hero, features, QR download and FAQ |
| `/applinks/` | `applinks/index.html` | Smart app link: Android → Google Play, iPhone/iPad → App Store, computer → both buttons |
| `/join/?g=…&c=…` | `join/index.html` | Group invite link: opens the app if installed, otherwise the store (the invite is kept through install and signup) |
| `/.well-known/` | `assetlinks.json`, `apple-app-site-association` | Let Android and iPhone open `/join/` links directly in the app. `assetlinks.json` must list the **App signing key** SHA-256 from Play Console |
| `/qr/` | `qr/*.png` | Download QR code and printable poster (both point to `/applinks/`) |
| any other | `404.html` | Not-found page |

Related sites (Firebase Hosting, project `dealup-4bafa`, deployed from the repo root with `firebase deploy`):

- **web.dealup09.com**: DealUp Web (`webapp/`, hosting target `web`, site `dealup-web-test`)
- **admin.dealup09.com**: admin panel (`admin/`, hosting target `admin`, site `dealup-4bafa`)

## Folders

- `css/style.css`: all styles
- `js/main.js`: scroll reveal, 3D tilt cards, nav
- `src/scene.js`: the 3D hero scene. **Edit this file, then build**; `js/scene.min.js` is generated from it.
- `assets/dealup-man.glb`: the realistic 3D man holding the QR phone (4.9 MB, loads after the page). How to rebuild it: `tools/character/README.md`
- `js/draco/`: decoder for the compressed 3D model
- `assets/`: icon, app icons, social share image (`og-image.jpg`)
- `tools/make_qr.py`: regenerates the QR images (needs `pip install segno pillow`)
- `robots.txt`, `sitemap.xml`, `site.webmanifest`, `CNAME` (the domain), `.nojekyll`

## Work on it

```bash
cd website
npm install          # first time only
npm run build        # after editing src/scene.js
npm run serve        # preview at http://localhost:8080
```

## Publish to dealup09.com

```bash
npm run deploy                     # builds, then runs ./deploy.sh
./deploy.sh "Changed FAQ text"     # publish without rebuilding
```

The site is served from the public repo `Iamgauravkanani/dealUp-link`, because the app repo is private
and free GitHub Pages needs a public one. `deploy.sh` copies the public files there and pushes;
the site updates about a minute later. Don't edit that repo directly: changes there are overwritten
by the next deploy.

## Store links

If a store link changes, update it in `applinks/index.html` (`ANDROID_URL`, `IOS_URL`) and in `index.html`
(store buttons and the JSON-LD `downloadUrl`).

## Domain and DNS (GoDaddy)

- `A` records for `@`: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
- `CNAME` for `www`: `iamgauravkanani.github.io`
