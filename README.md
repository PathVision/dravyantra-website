# DravYantra | Official website source

A six-page, dependency-free static website designed for technical and startup-programme reviewers, fleet operators and collaborators. The site separates current development, planned capabilities and unvalidated outcomes.

## Quick local preview
- Extract the ZIP.
- Open **dist/index.html** directly in a browser. All links use relative paths and the demo runs locally.
- For development, install Node.js 22 or newer, open this folder in VS Code, and run:

```bash
npm run build
npm test
npm run dev
```

Visit http://localhost:4173 (no npm dependencies or package installation is necessary). Use Ctrl+C to stop the preview server.

## Publish on GitHub Pages
1. Create a new GitHub repository for the website (choose visibility according to your GitHub plan). Do not overwrite the existing product repository.
2. Copy all source files, including the hidden .github folder, to the repository root.
3. Edit src/config.mjs, setting websiteUrl to the eventual GitHub Pages site address with a trailing slash. Leave blank if unknown for now. Set the external form endpoint after service registration and verification.
4. Commit and push to the main branch:
```bash
git init
git add .
git commit -m "Initial DravYantra website"
git branch -M main
git remote add origin YOUR_REPOSITORY_URL
git push -u origin main
```
5. Under repository Settings → Pages, select GitHub Actions as the publishing source. If the first workflow failed because Pages was not enabled, rerun it from Actions.
6. The included workflow builds, runs tests, uploads dist and deploys. Open the resulting Pages URL.
7. Before public use, test all six pages on desktop and mobile, then test the live contact endpoint with a real test enquiry.

Official reference: https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

### Custom domain later
Configure the custom domain in GitHub Pages settings, complete the DNS verification/configuration required by GitHub, and update websiteUrl. Rebuild to generate canonical URLs and a sitemap. See https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site

## Project layout
- src/config.mjs — configurable contact details, form endpoint, URL, navigation
- src/pages.mjs — content and page structures
- src/components.mjs — reusable layout, navigation, sections and UI
- src/build.mjs — static-site generator
- src/serve.mjs — local server
- src/test.mjs / src/interaction-test.mjs — structural checks and JS unit-style interaction tests
- public/assets — CSS, JS, brand art and optimized image
- docs — maintenance, brand, QA documentation
- dist — built site for direct preview or static hosting
- .github/workflows/deploy.yml — deployment automation

## Important limitations before launch
The external sender is not configured. Email and location links are present; users can download their enquiry and send via email until the provider is connected. No actual external form delivery was tested. The demo is synthetic and not an existing product dashboard. The founder information and engineering role descriptions should be reviewed before publishing. Browser-based responsive verification could not be completed in the build environment because the installed browser executable is missing. Perform the manual QA checklist in docs/maintenance.md before launch.
