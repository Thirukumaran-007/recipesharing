# Recipe Sharing Platform (Public Website)

UI/UX-focused public recipe sharing website (frontend only).

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## Deploy

- Vercel: build `npm run build`, output `dist`
- Netlify: build `npm run build`, publish `dist`

### GitHub Pages (public)

This repo includes a GitHub Actions workflow to deploy to GitHub Pages.

1. Push this project to GitHub.
2. In GitHub: **Settings → Pages**
	- Source: **GitHub Actions**
3. Ensure your default branch is `main` (or update the workflow branch).
4. Push to `main` → the workflow builds and publishes the `dist` folder.

Notes:
- GitHub Pages hosts under a subpath like `https://USERNAME.github.io/REPO_NAME/`.
- This project uses `BASE_PATH` during Pages builds so assets resolve correctly.

### Manual subpath deploy (optional)

If you deploy under a subpath (not root), build with:

```bash
BASE_PATH=/YOUR_SUBPATH/ npm run build
```
